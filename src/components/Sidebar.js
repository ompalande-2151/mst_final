import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { dashboardSideBar, dashboardSideBarForClub } from "../utils/constants";
import { reactIcons } from "./../utils/icons";
import { toast } from "react-toastify";
import { isLoggedIn, postAuthReq } from "../utils/apiHandlers";
import Cookies from "js-cookie";
import Loader from "./loaders/Loader";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/Slice/User/user";
import { getAuth, signOut } from "firebase/auth";
import { deleteToken } from "firebase/messaging";
import ReactGA from "react-ga4";
import { messaging } from "../firebaseInit";
import { useDisconnect } from "wagmi";
const Sidebar = ({ isOpen, setIsOpen, isVerify, getToken, isFlagged }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { disconnect } = useDisconnect();
  const [isLoading, setIsLoading] = useState(false);
  const isTestNet = process.env.REACT_APP_NETWORK;
  const handleLogOut = async () => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      const auth = getAuth();
      const res = await postAuthReq("/auth/logout");
      const { data } = res;
      if (data.status === "success") {
        toast.success("Logged Out Successfully");
        dispatch(logout());
        disconnect();
        Cookies.remove("NotificationShow");
        Cookies.remove("__user__authToken_user");
        const referredAs = sessionStorage.getItem("referredAs");
        if (referredAs == "User") {
          Cookies.remove("accessToken");
        } else {
          Cookies.remove("pfaccessToken");
        }
        // Object.keys(Cookies.get()).forEach(function (cookie, attributes) {
        //   Cookies.remove(cookie, attributes);
        // });
        setTimeout(() => {
          sessionStorage.removeItem("referredAs");
        }, 500);
        localStorage.removeItem("fcmToken");
        deleteToken(messaging).then(() => {
          console.log("Old FCM Token deleted");
        });
        signOut(auth)
          .then(function () {
            console.log("sign out firebase success");
          })
          .catch(function (error) {
            console.log("sign out failed firebase", error);
          });
        return navigate("/portal");
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err.message);
      // toast.error(err.message);
    } finally {
      setIsLoading(false);
      navigate("/portal");
    }
  };
  const { userData } = useSelector((state) => state?.user || {});
  const daoWalletAddress = localStorage.getItem("daoWalletAddress");
  const referredAsFranchise = userData?.meta?.referredAs === "Franchise";
  const referredAsPowerFranchise =
    userData?.meta?.referredAs === "PowerFranchise";

  useEffect(() => {
    if (!getToken) {
      toast.success("Session Expired");
      // dispatch(logout());
      disconnect();
      Cookies.remove("NotificationShow");
      Cookies.remove("__user__authToken_user");
      const referredAs = sessionStorage.getItem("referredAs");
      if (referredAs == "User") {
        Cookies.remove("accessToken");
      } else {
        Cookies.remove("pfaccessToken");
      }
      setTimeout(() => {
        sessionStorage.removeItem("referredAs");
      }, 500);
      localStorage.removeItem("fcmToken");
      deleteToken(messaging).then(() => {
        console.log("Old FCM Token deleted");
      });
      return navigate("/portal");
    }
  }, [getToken]);
  const KYC_PATH = "/portal/kyc";
  return (
    <div className="bg-common h-full flex flex-col justify-between overflow-hidden w-full pt-4">
      <div
        className={`pr-1 pl-[17px] flex ${
          !isOpen
            ? "justify-end transition-all duration-75"
            : "justify-start transition-all duration-75"
        }`}
      >
        <button
          onClick={() => {
            if (!isOpen) setIsOpen(true);
            else setIsOpen(false);
          }}
          className="w-10 h-10 flex-center text-white bg-common rounded-full text-3xl hidden lg:flex"
        >
          {!isOpen ? reactIcons.arrowleft : reactIcons.arrowright}
        </button>
      </div>
      <div className="lg:hidden flex items-center pl-[25px]">
        <span
          onClick={() => navigate("/portal/profile")}
          className="bg-white p-2 rounded-full mr-2"
        >
          {reactIcons.user}
        </span>
        <div>
          <p
            className="text-white capitalize mr-2"
            onClick={() => {
              navigate("/portal/profile");
              setIsOpen(true);
            }}
          >
            {userData?.firstname + " " + userData?.lastname || "N/A"}{" "}
          </p>
          <p className="text-red-500 mr-2 mt-1 text-12 font-semibold">
            {/* {userData?.meta?.referredAs == "PowerFranchise"
              ? "Power Franchise"
              : userData?.meta?.commissionPercentage >= 10 &&
                userData?.meta?.commissionPercentage <= 14
              ? "Spartans" //Distributor
              : userData?.meta?.commissionPercentage >= 15 &&
                userData?.meta?.commissionPercentage <= 19
              ? "Spider" //Sub Franchise
              : userData?.meta?.commissionPercentage >= 20
              ? "Avengers" //Franchise
              : ""} */}
            {userData?.meta?.referredAs == "PowerFranchise" &&
            !userData?.isClubUser
              ? "Power Franchise"
              : userData?.meta?.commissionPercentage >= 10 &&
                  userData?.meta?.commissionPercentage <= 14 &&
                  !userData?.isClubUser
                ? "Spartans" //Distributor
                : userData?.meta?.commissionPercentage >= 15 &&
                    userData?.meta?.commissionPercentage <= 19 &&
                    !userData?.isClubUser
                  ? "Spider" //Sub Franchise
                  : userData?.meta?.commissionPercentage >= 20 &&
                      !userData?.isClubUser
                    ? "Avengers" //Franchise
                    : userData?.isClubUser && userData?.currentClubLevel == 1
                      ? "Warriors"
                      : userData?.isClubUser && userData?.currentClubLevel == 2
                        ? "Legends"
                        : ""}
          </p>
        </div>
      </div>
      <div
        className={`flex flex-col gap-1  mt-4 max-h-screen ${
          !isOpen && "overflow-y-auto overflow-x-hidden"
        }  flex-1 pl-2 `}
      >
        {dashboardSideBar.map((item, index) => {
          const isKYC = item.title === "KYC";
          const isFranchise = item.title === "Rank Report";
          const isAffiliate = item.title === "Validator Report";
          const isFlag = item.title === "Flag Report";
          if (isFlag && !isFlagged) {
            return null;
          }
          if (isKYC && isVerify) {
            return null;
          }

          if (
            isFranchise &&
            !(referredAsFranchise || referredAsPowerFranchise)
          ) {
            return null;
          }
          if (isAffiliate && referredAsFranchise) {
            return null;
          }
          const isDisabled =
            isTestNet !== "testnet" &&
            (isKYC ? !(getToken && isVerify) : !isVerify);
          {
            /* afterWalletConnectPath */
          }
          return (
            <NavLink
              key={index}
              to={
                isDisabled
                  ? "#"
                  : item.title === "DAO" && daoWalletAddress
                    ? item.afterWalletConnectPath
                    : item.path
              }
              // to={
              //   !isVerify && item.title !== "KYC"
              //     ? "/portal/kyc"
              //     : item.title === "DAO" && daoWalletAddress
              //       ? item.afterWalletConnectPath
              //       : item.path
              // }
              end
              className={({ isActive }) =>
                `relative py-3 w-full px-4 flex gap-4 items-center cursor-pointer duration-100 rounded-tl-md rounded-bl-md ml-2 ${
                  isActive && !isDisabled
                    ? "bg-[#FFE3E3] text-[#000000]"
                    : isDisabled
                      ? "text-white cursor-not-allowed hover:bg-[#FFE3E3] hover:text-[#000000]"
                      : "text-white hover:bg-[#FFE3E3] hover:text-[#000000]"
                } ${
                  isTestNet !== "testnet" && isKYC && !isVerify
                    ? "bg-[#FFE3E3] cursor-pointer text-black"
                    : ""
                }`
              }
              style={isDisabled ? { pointerEvents: "none" } : {}}
              onClick={() => {
                setIsOpen(true);
                ReactGA.event({
                  category: "Event Tracking",
                  action: item.title,
                  label: window?.location?.pathname,
                  value: 0,
                });
              }}
              title={isOpen && item.title}
            >
              <span className="text-xl">{item.icon}</span>
              {!isOpen && (
                <span className="text-[14px] xl:text-[16px]">{item.title}</span>
              )}
            </NavLink>
          );
        })}

        {userData?.isClubUser &&
          dashboardSideBarForClub.map((item, index) => {
            const isKYC = item.title === "KYC";
            const isFranchise = item.title === "Rank Report";
            const isAffiliate = item.title === "Validator Report";
            const isFlag = item.title === "Flag Report";
            if (isFlag && !isFlagged) {
              return null;
            }
            if (isKYC && isVerify) {
              return null;
            }
            if (
              isFranchise &&
              !(referredAsFranchise || referredAsPowerFranchise)
            ) {
              return null;
            }
            if (isAffiliate && referredAsFranchise) {
              return null;
            }
            const isDisabled =
              isTestNet !== "testnet" &&
              (isKYC ? !(getToken && isVerify) : !isVerify);
            {
              /* afterWalletConnectPath */
            }
            return (
              <NavLink
                key={index}
                to={
                  isDisabled
                    ? "#"
                    : item.title === "DAO" && daoWalletAddress
                      ? item.afterWalletConnectPath
                      : item.path
                }
                end
                className={({ isActive }) =>
                  `relative py-3 w-full px-4 flex gap-4 items-center cursor-pointer duration-100 rounded-tl-md rounded-bl-md ml-2 ${
                    isActive && !isDisabled
                      ? "bg-[#FFE3E3] text-[#000000]"
                      : isDisabled
                        ? "text-white cursor-not-allowed hover:bg-[#FFE3E3] hover:text-[#000000]"
                        : "text-white hover:bg-[#FFE3E3] hover:text-[#000000]"
                  } ${
                    isTestNet !== "testnet" && isKYC && !isVerify
                      ? "bg-[#FFE3E3] cursor-pointer text-black"
                      : ""
                  }`
                }
                style={isDisabled ? { pointerEvents: "none" } : {}}
                onClick={() => {
                  setIsOpen(true);
                  ReactGA.event({
                    category: "Event Tracking",
                    action: item.title,
                    label: window?.location?.pathname,
                    value: 0,
                  });
                }}
                title={isOpen && item.title}
              >
                <span className="text-xl">{item.icon}</span>
                {!isOpen && (
                  <span className="text-[14px] xl:text-[16px]">
                    {item.title}
                  </span>
                )}
              </NavLink>
            );
          })}
      </div>

      <div
        onClick={handleLogOut}
        title={isOpen && "Logout"}
        className="relative py-3 w-full ml-1 font-semibold rounded-tl-md rounded-bl-md px-4 text-white hover:bg-[#FFE3E3]  hover:text-[#000000] flex gap-4 items-center cursor-pointer duration-100"
      >
        <span className="text-xl flex items-center gap-[10px]">
          {isLoading ? (
            <Loader />
          ) : (
            <>
              {reactIcons.logout}
              {!isOpen && (
                <span className="text-[14px] xl:text-[16px]">Logout </span>
              )}
            </>
          )}
        </span>
      </div>
    </div>
  );
};

export default Sidebar;
