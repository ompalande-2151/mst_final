import Cookies from "js-cookie";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router-dom";
import Header from "../components/header/Header";
import React, { useEffect, useState } from "react";
import { postAuthReq } from "../utils/apiHandlers";
import Spinner from "../components/loaders/Spinner";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "../redux/Slice/User/user";
import VerifyModal from "../components/modals/VerifyModal";
import RewardsNotification from "./Rewards/RewardsNotification";

const Dashboard = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const accessToken =
    sessionStorage.getItem("referredAs") == "User"
      ? Cookies.get("accessToken")
      : Cookies.get("pfaccessToken");
  const [openVerifyKyc, setOpenVerifyKyc] = useState(true);
  const { userData } = useSelector((state) => state?.user || {});
  const [isOpen, setIsOpen] = useState(
    window?.innerWidth > 1024 ? false : true
  );

  useEffect(() => {
    const handleResize = () => {
      if (window?.innerWidth > 1024) {
        setIsOpen(true);
      }
    };
    window?.addEventListener("resize", handleResize);
    return () => {
      window?.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await dispatch(fetchUserData());
      setLoading(false);
    };
    fetchData();
  }, [dispatch]);

  const isVerify = userData?.isVerified;
  const toggleSidebar = () => {
    setIsOpen((prevState) => !prevState);
  };
  const isTestNet = process.env.REACT_APP_NETWORK;
  const token = useSelector((state) => state.user.token);
  const localFCMToken = token !== localStorage.getItem("fcmToken") || "";
  const setFirebaseToken = async () => {
    const response = await postAuthReq("/users/register-notification-token", {
      token
    });
    if (!response?.status) {
      console.log(response?.error?.message);
    }
  };

  useEffect(() => {
    if (Boolean(accessToken) && token && localFCMToken) {
      localStorage.setItem("fcmToken", token);
      setFirebaseToken();
    }
  }, [token]);

  return (
    <>
      {loading && <Spinner />}
      {/* <Maintenance /> */}
      <div className="overflow-hidden min-h-[100dvh]">
        <Header
          toggleSidebar={toggleSidebar}
          setIsOpen={setIsOpen}
          isOpen={isOpen}
          isVerify={isVerify}
          getToken={accessToken}
          userData={userData}
        />
        <div className={`h-[calc(100dvh-80px)] flex`}>
          <div
            className={`absolute md:relative ${
              !isOpen
                ? "top-[80px] md:top-0 bottom-0 left-0 transition-all duration-75 w-[240px] md:w-[230px] lg:w-[280px]"
                : "w-[0px] lg:w-[60px] transition-all duration-75"
            } z-20 lg:border-r lg:border-r-white`}
          >
            <Sidebar
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              isVerify={isVerify}
              getToken={accessToken}
              isFlagged={userData?.meta?.isFlagged}
            />
          </div>
          <div
            className={`md:flex-1 bg-[#0F0F0F] overflow-hidden relative z-10 w-full ${
              !isOpen && "blur-sm md:blur-0"
            } ${isOpen ? "blur-0" : "md:blur-0"}`}
          >
            <div
              className={` ${
                location.pathname.startsWith("/portal/dao/proposal-detail/") ||
                location.pathname.startsWith("/portal/dao/delegate-detail/")
                  ? "p-0 px-0"
                  : "p-8 px-3 lg:px-12"
              } ${
                location.pathname.startsWith("/portal/dao/login")
                  ? ""
                  : "overflow-auto"
              } h-full  relative`}
            >
              <Outlet />
              {location.pathname === "/portal/rewards" ? (
                <RewardsNotification />
              ) : (
                ""
              )}
            </div>
            <div className="fixed right-0 bottom-0 w-full z-[-2]">
              <img
                loading="lazy"
                src="/images/wave.png"
                alt="Wave background"
                className="w-full select-none"
              />
            </div>
            {location.pathname !== "/" && (
              <>
                <div className="absolute right-[50px] bottom-[40px] z-[-1]">
                  <img
                    loading="lazy"
                    src="/images/outlit/bigbox.png"
                    alt="Wave background"
                    className="w-[85px] opacity-[0.2] select-none lg:opacity-100"
                  />
                </div>
                <div className="absolute right-[165px] bottom-[112px] z-[-1]">
                  <img
                    loading="lazy"
                    src="/images/outlit/smallbox.png"
                    alt="Wave background"
                    className="w-[50px] opacity-[0.2] select-none lg:opacity-100"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {!loading && !isVerify && accessToken && isTestNet !== "testnet" && (
        <VerifyModal open={openVerifyKyc} setOpen={setOpenVerifyKyc} />
      )}
    </>
  );
};

export default Dashboard;
