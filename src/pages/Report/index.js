import React, { useCallback, useEffect, useState } from "react";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import Card from "../../components/Forms/Card";
import { getAuthReq, postAuthReq } from "../../utils/apiHandlers";
import MainTable from "./child/MainTable";
import { reactIcons } from "../../utils/icons";
import Spinner from "../../components/loaders/Spinner";
import { useSelector } from "react-redux";
import useDateFilter from "../../hooks/useDateFilter";
import { toast } from "react-toastify";
import { DashboardCards } from "../../components";
import useNodeList from "../../hooks/useNodeList";

const Report = () => {
  const take = 5;
  const navigate = useNavigate();
  const merchantOrderId = localStorage.getItem("merchantOrderId");
  const { userData } = useSelector((state) => state?.user || {});
  const [typeOfNodeId, setTypeOfNodeId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoading1, setIsLoading1] = useState(false);
  const [typeOfReport, setTypeOfReport] = useState("genesis");
  const [pageNumber, setPageNumber] = useState(1);
  const [dashboardData, setDashboardData] = useState({});
  const [racingCardsData, setRacingCardsDataData] = useState({});
  const { selectedFromDate, selectedToDate, dateRangeFilterUi } =
    useDateFilter();
  const { nodeList } = useNodeList(setIsLoading);
  console.log("🚀 ~ file: index.js:28 ~ Report ~ nodeList:", nodeList);
  const [listData, setListData] = useState({
    count: 0,
    data: [],
  });

  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };

  const headings = [
    "Sr. no",
    "Node ID",
    "Date",
    "Total Validated Block",
    "Hash Count",
    "View",
  ];
  const handleNavigate = (item, idx) => {
    navigate(`/portal/report/${idx}`, {
      state: {
        ...item,
      },
    });
  };

  const fetchDashboardReport = useCallback(async (userData) => {
    try {
      setIsLoading1(true);
      const res = await getAuthReq(
        `/reports/user/dashboard?userId=${userData?.id}&stageId=1`,
      );
      const { status, data } = res;

      if (status) {
        setDashboardData(data);
      }
    } catch (error) {
      console.error("Error fetching dashboard report:", error);
    } finally {
      setIsLoading1(false);
    }
  }, []);

  const commission = userData?.meta?.commissionPercentage;
  const referredAs = userData?.meta?.referredAs;
  const currentClubLevel = userData?.currentClubLevel;
  const target =
    referredAs == "PowerFranchise" && currentClubLevel == null
      ? "club_one"
      : referredAs == "PowerFranchise" && currentClubLevel == 1
        ? "club_two"
        : referredAs == "PowerFranchise" && currentClubLevel == 2
          ? "club_three"
          : referredAs == "Franchise" &&
              commission >= 20 &&
              currentClubLevel == null
            ? "club_one"
            : referredAs == "Franchise" &&
                commission >= 20 &&
                currentClubLevel == 1
              ? "club_two"
              : referredAs == "Franchise" &&
                  commission >= 20 &&
                  currentClubLevel == 2
                ? "club_three"
                : referredAs == "User" && commission == null
                  ? "distributor"
                  : Number(commission) == 10
                    ? "sub_franchise"
                    : Number(commission) == 15
                      ? "franchise"
                      : "";

  const fetchRacingCards = useCallback(
    async (userData) => {
      try {
        setIsLoading(true);
        const res = await getAuthReq(
          `/automate-commission/get-next-target-detail?userId=${userData?.id}&target=${target}`,
        );
        const { status, data } = res;
        if (status) {
          setRacingCardsDataData(data?.data);
        }
      } catch (error) {
        console.error("Error fetching racing cards:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [target],
  );

  const fetchAllReport = useCallback(
    async (skip, take, nodeID) => {
      try {
        setIsLoading(true);
        const start = moment(selectedFromDate).startOf("day").toISOString();
        const end = moment(selectedToDate).endOf("day").toISOString();
        const nodeIdParam = nodeID ? `&nodeId=${nodeID}` : "";

        const res = await getAuthReq(
          `/reports/all?skip=${skip}&take=${take}&startDate=${start}&endDate=${end}${nodeIdParam}`,
        );
        const { status, data } = res;
        if (status) {
          setListData({ count: data.count, data: data.data });
        }
      } catch (error) {
        console.error("Error fetching report:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [selectedFromDate, selectedToDate],
  );

  useEffect(() => {
    if (userData && Object.keys(userData).length > 0) {
      fetchDashboardReport(userData);
    }
  }, [userData]);

  useEffect(() => {
    if (
      userData &&
      Object.keys(userData).length > 0 &&
      userData?.currentClubLevel < 3
    ) {
      fetchRacingCards(userData);
    }
  }, [userData]);

  useEffect(() => {
    if (nodeList.length > 1) {
      setTypeOfNodeId(nodeList[1].label);
    }
  }, [nodeList]);

  useEffect(() => {
    fetchAllReport((pageNumber - 1) * take, take, typeOfNodeId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageNumber, take, selectedFromDate, selectedToDate, typeOfNodeId]);

  useEffect(() => {
    const fetchOrderStatus = async () => {
      if (!merchantOrderId && !userData.id) return;
      try {
        const payload = {
          userId: userData.id,
          orderId: merchantOrderId,
        };
        const res = await postAuthReq(
          "/payment/phone-pay/order-status",
          payload,
        );
        if (res?.status) {
          toast.dismiss();
          if (res?.data?.state === "COMPLETED") {
            toast.success("Payment was successfully completed.");
          } else if (res?.data?.state === "PENDING") {
            toast.error("Payment is still pending.");
          } else {
            toast.error("Payment has failed.");
          }
          setTimeout(() => {
            localStorage.removeItem("merchantOrderId");
          }, 2000);
        } else {
          toast.dismiss();
          const errorMessage = Array.isArray(res?.error?.message)
            ? res?.error?.message[0]
            : res?.error?.message;
          toast.error(
            errorMessage == "Internal server error"
              ? "Order Id Not Found"
              : errorMessage,
          );
          if (res?.error.status == 500) {
            localStorage.removeItem("merchantOrderId");
          }
        }
      } catch (error) {
        console.error("Error fetching order status:", error);
      }
    };
    if (merchantOrderId && userData.id) {
      fetchOrderStatus();
    }
    //eslint-disable-next-line
  }, [userData.id]);

  return (
    <>
      {isLoading && <Spinner />}
      <div className="h-[100%]">
        {userData?.meta?.commissionPercentage <= 30 &&
          userData?.meta?.referredAs !== "PowerFranchise" &&
          !userData?.isClubUser && (
            <>
              <div className="flex items-center justify-between mb-3  md:mb-5">
                <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
                  Rank Report (Target :{" "}
                  {racingCardsData?.checkingForTarget == "distributor"
                    ? "Spartans"
                    : racingCardsData?.checkingForTarget == "sub_franchise"
                      ? "Spider"
                      : racingCardsData?.checkingForTarget == "franchise"
                        ? "Avengers"
                        : racingCardsData?.checkingForTarget == "club_one"
                          ? "Warriors Club"
                          : racingCardsData?.checkingForTarget == "club_two"
                            ? "Legends Club"
                            : racingCardsData?.checkingForTarget == "club_three"
                              ? "Super Legends Club"
                              : ""}
                  )
                </h4>
              </div>
              <div>
                <DashboardCards
                  data={racingCardsData}
                  type={target}
                  isLoading={isLoading}
                />
              </div>
            </>
          )}

        {userData?.meta?.commissionPercentage >= 20 &&
          userData?.meta?.referredAs !== "PowerFranchise" &&
          userData?.isClubUser &&
          userData?.currentClubLevel != 3 && (
            <>
              <div className="flex items-center justify-between mb-3  md:mb-5">
                <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
                  Rank Report (Target :{" "}
                  {racingCardsData?.checkingForTarget == "distributor"
                    ? "Spartans"
                    : racingCardsData?.checkingForTarget == "sub_franchise"
                      ? "Spider"
                      : racingCardsData?.checkingForTarget == "franchise"
                        ? "Avengers"
                        : racingCardsData?.checkingForTarget == "club_one"
                          ? "Warriors Club"
                          : racingCardsData?.checkingForTarget == "club_two"
                            ? "Legends Club"
                            : racingCardsData?.checkingForTarget == "club_three"
                              ? "Super Legends Club"
                              : ""}
                  )
                </h4>
              </div>
              <div>
                <DashboardCards
                  data={racingCardsData}
                  type={target}
                  isLoading={isLoading}
                />
              </div>
            </>
          )}

        {userData?.meta?.referredAs == "PowerFranchise" &&
          userData?.meta?.commissionPercentage == null &&
          userData?.currentClubLevel != 3 && (
            <>
              <div className="flex items-center justify-between mb-3  md:mb-5">
                <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
                  Rank Report (Target :{" "}
                  {racingCardsData?.checkingForTarget == "club_one"
                    ? "Warriors Club"
                    : racingCardsData?.checkingForTarget == "club_two"
                      ? "Legends Club"
                      : racingCardsData?.checkingForTarget == "club_three"
                        ? "Super Legends Club"
                        : ""}
                  )
                </h4>
              </div>
              <div>
                <DashboardCards
                  data={racingCardsData}
                  type={target}
                  isLoading={isLoading}
                />
              </div>
            </>
          )}

        <div className="flex items-center justify-between mb-3 mt-5 md:mt-10 md:mb-5">
          <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
            Block Report
          </h4>
        </div>
        <div>
          <Card
            data={dashboardData}
            userData={userData}
            isLoading={isLoading1}
          />
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-end w-full xl:w-auto mb-5 mt-10">
          {dateRangeFilterUi()}

          <div className="relative w-full hidden lg:w-auto min-w-[150px]  md:min-w-[200px]">
            <span className="absolute top-1/2 transform -translate-y-1/2 right-4 text-white pointer-events-none">
              {reactIcons.arrowDown}
            </span>
            <select
              className="w-full text-sm  md:text-16 h-[42px] border !border-[#EE0000] bg-transparent text-white pr-10"
              name="typeOfOrder"
              id="typeOfOrder"
              value={typeOfReport}
              onChange={(e) => setTypeOfReport(e.target.value)}
            >
              {[
                { label: "Genesis", value: "genesis" },
                { label: "Alchemy", value: "alchemy" },
                { label: "Nexus", value: "nexus" },
                { label: "Vertex", value: "vertex" },
                { label: "Nirvana", value: "nirvana" },
              ].map((item, index) => (
                <option
                  key={index}
                  value={item.value}
                  disabled={item.value === "genesis" ? false : true}
                  className="bg-[#0F0F0F] text-white"
                >
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="relative w-full lg:w-auto min-w-[150px]  md:min-w-[200px]">
            <span className="absolute top-1/2 transform -translate-y-1/2 right-4 text-white pointer-events-none">
              {reactIcons.arrowDown}
            </span>
            <select
              className="w-full text-sm md:text-16 h-[40px] border !border-[#EE0000] bg-transparent text-white pr-10"
              name="typeOfNode"
              id="typeOfNode"
              value={typeOfNodeId}
              onChange={(e) => {
                setTypeOfNodeId(e.target.value);
              }}
            >
              {nodeList.map((item, index) => (
                <option
                  key={index}
                  value={item.label}
                  disabled={item?.value ? false : true}
                  className="bg-[#0F0F0F] text-white"
                >
                  Node {item.label == 9 ? 8 : item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="">
          <MainTable
            headings={headings}
            handleNavigate={handleNavigate}
            pageNumber={pageNumber}
            listData={listData}
            handlePage={handlePage}
            take={take}
            setPageNumber={setPageNumber}
          />
        </div>
      </div>
    </>
  );
};
export default Report;
