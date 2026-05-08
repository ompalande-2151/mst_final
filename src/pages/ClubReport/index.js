import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Spinner from "../../components/loaders/Spinner";
import { getAuthReq } from "../../utils/apiHandlers";
import moment from "moment";
import { Pagination } from "@mui/material";
import InfoModal from "../../components/modals/InfoModal";
import { reactIcons } from "../../utils/icons";
import DateTimePicker from "../../components/DateTimePicker";
import { ClubCommission } from "../../components";
import Loader from "../../components/loaders/Loader";

const headings = [
  "Sr. no",
  "Round",
  "Target Collection",
  "Collection",
  "Collection Shifted Above",
  "Collection Taken",
  "Overall Collections",
  "From Date",
  "To Date",
  "Settled",
  "Club Commission",
];

// overallCollection

const ClubReport = () => {
  const { userData } = useSelector((state) => state?.user || {});
  const [open, setOpen] = useState(false);
  const [monthStateAmount, setMonthStateAmount] = useState("");
  const [selectedFromDate, setSelectedFromDate] = useState(
    moment().subtract(3, "months").startOf("day").toDate(),
  );

  const [selectedToDate, setSelectedToDate] = useState(
    moment().endOf("day").toDate(),
  );

  const handleDateChangeFromDate = (date) => {
    setSelectedFromDate(date);
  };
  const handleDateChangeToDate = (date) => {
    setSelectedToDate(date);
  };

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingAmount, setisLoadingAmount] = useState(false);
  const [isLoadingCards, setIsLoadingCards] = useState(false);
  const [refetch, setRefetch] = useState(false);
  const [openInfo, setOpenInfo] = useState({ 1: false, 2: false });
  const take = 9;

  const [pageNumber, setPageNumber] = useState({ 1: 1, 2: 1 });
  const [listData, setListData] = useState({
    1: { count: 0, data: [] },
    2: { count: 0, data: [] },
  });
  const [cardData, setCardData] = useState({
    1: { data: {} },
    2: { data: {} },
  });

  const fetchClubStats = useCallback(
    async (clubLevel) => {
      const start = moment(selectedFromDate).startOf("day").toISOString();
      const end = moment(selectedToDate).endOf("day").toISOString();
      try {
        setIsLoading(true);
        const res = await getAuthReq(
          `/automate-commission/club-member/stats?userId=${Number(
            userData?.id,
          )}&clubLevel=${clubLevel}&skip=${
            (pageNumber[clubLevel] - 1) * take
          }&take=${take}&startDate=${start}&endDate=${end}`,
        );
        const { status, data } = res;
        if (status) {
          setListData((prev) => ({
            ...prev,
            [clubLevel]: { count: data?.count, data: data?.data },
          }));
        } else {
          console.error("Failed to fetch club data:", res);
        }
      } catch (error) {
        console.error("Error fetching club data:", error);
      } finally {
        setIsLoading(false);
        setRefetch(false);
      }
    },
    [
      selectedFromDate,
      selectedToDate,
      userData?.id,
      pageNumber,
      take,
      getAuthReq,
    ],
  );

  const fetchClubCardsData = useCallback(
    async (clubLevel) => {
      try {
        setIsLoadingCards(true);
        const res = await getAuthReq(
          `/automate-commission/club-member-overall/${clubLevel}`,
        );
        const { status, data } = res;
        if (status) {
          setCardData((prev) => ({
            ...prev,
            [clubLevel]: { data: data },
          }));
        } else {
          console.error("Failed to fetch club data:", res);
        }
      } catch (error) {
        console.error("Error fetching club data:", error);
      } finally {
        setIsLoadingCards(false);
        setRefetch(false);
      }
    },
    [getAuthReq],
  );

  const handleMonthAmount = useCallback(async (monthStateId) => {
    try {
      setisLoadingAmount(true);
      const res = await getAuthReq(
        `/automate-commission/club-member-stat/${Number(monthStateId)}`,
      );
      const { status, data } = res;
      if (status) {
        setMonthStateAmount(data?.currentMonthProfit);
      } else {
        console.error("Failed to fetch club data:", res);
      }
    } catch (error) {
      console.error("Error fetching club data:", error);
    } finally {
      setisLoadingAmount(false);
      setRefetch(false);
    }
  }, []);

  useEffect(() => {
    if (!userData?.id) return;
    const fetchData = async () => {
      // await fetchClubStats(1);
      // if (userData?.currentClubLevel === 2) {
      //   await fetchClubStats(2);
      // }
      for (let i = 1; i <= userData?.currentClubLevel; i++) {
        await fetchClubStats(i);
      }
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    userData?.id,
    userData?.currentClubLevel,
    refetch,
    selectedFromDate,
    selectedToDate,
    pageNumber,
    take,
  ]);

  useEffect(() => {
    if (!userData?.id) return;
    const fetchCardsData = async () => {
      // await fetchClubCardsData(1);
      // if (userData?.currentClubLevel === 2) {
      //   await fetchClubCardsData(2);
      // }
      for (let i = 1; i <= userData?.currentClubLevel; i++) {
        await fetchClubCardsData(i);
      }
    };
    fetchCardsData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    userData?.id,
    userData?.currentClubLevel,
    refetch,
    selectedFromDate,
    selectedToDate,
    pageNumber,
    take,
  ]);

  const renderTooltip = (clubLevel) => (
    <>
      <div className="text-18 font-medium mb-3">Excluded Leg Emails</div>
      <ul className="list-disc pl-5">
        {listData[clubLevel]?.data?.excludedLegEmails?.map((item, i) => (
          <li className="mb-1 text-16" key={i}>
            {item?.email}
          </li>
        ))}
      </ul>
    </>
  );

  const ClubTable = ({ title, clubLevel }) => {
    const club = listData[clubLevel];
    const page = pageNumber[clubLevel];
    const handlePageChange = (e, value) =>
      setPageNumber((p) => ({ ...p, [clubLevel]: value }));

    return (
      <>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between w-full xl:w-auto mb-5 mt-10">
          <h6 className="cursor-pointer flex text-white text-start text-18 md:text-[24px] lg:text-[28px]">
            {title}
            <div
              onClick={() =>
                setOpenInfo((prev) => ({ ...prev, [clubLevel]: true }))
              }
              className="cursor-pointer mt-1 text-white text-[20px] md:text-[25px] lg:text-[30px] pl-2"
            >
              {reactIcons?.info}
            </div>
          </h6>
        </div>

        <div className="overflow-x-auto custom-scroll">
          <table className="text-xs leading-6 font-normal min-w-[1000px] w-full">
            <thead>
              <tr className="bg-gradient-red rounded-lg text-white">
                {headings.map((item, index) => (
                  <th key={item}>
                    <div
                      className={`py-1 my-1 flex items-center justify-center text-left font-semibold ${
                        index === headings.length - 1
                          ? "border-r-0"
                          : "border-white border-r"
                      }`}
                    >
                      {item}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {club?.data?.stats?.length > 0 ? (
                club.data.stats.map((item, index) => (
                  <tr
                    key={index}
                    className="bg-[#181B1D] h-[42px] border-2 border-[#393939] text-white mb-2"
                  >
                    <td className="text-center border-r border-white">
                      {(page - 1) * take + index + 1}
                    </td>
                    <td className="text-center border-r border-white">
                      {item?.round}
                    </td>
                    <td className="text-center border-r border-white">
                      {item?.targetCollection}
                    </td>
                    <td className="text-center border-r border-white">
                      {item?.collection}
                    </td>
                    <td className="text-center border-r border-white">
                      {item?.collectionShiftedAbove}
                    </td>
                    <td className="text-center border-r border-white">
                      {item?.collectionTaken}
                    </td>
                    <td className="text-center border-r border-white">
                      {item?.overallCollection}
                    </td>
                    <td className="text-center border-r border-white">
                      {moment.utc(item?.fromDate).format("DD-MM-YYYY")}
                    </td>
                    <td className="text-center border-r border-white">
                      {moment.utc(item?.toDate).format("DD-MM-YYYY")}
                    </td>
                    <td className="text-center border-r border-white">
                      {item?.isPaid ? "Yes" : "No"}
                    </td>
                    <td className="text-center  ">
                      <span
                        onClick={() => {
                          handleMonthAmount(item?.id);
                          setOpen(true);
                        }}
                        className="flex text-16 cursor-pointer justify-center items-center py-1"
                      >
                        {reactIcons.eyeVisible}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="text-white text-center py-4">
                    Report Not Available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="py-4 flex justify-end items-center">
          <Pagination
            count={Math.ceil(club?.count / take)}
            page={page}
            onChange={handlePageChange}
            hideNextButton={page >= Math.ceil(club?.count / take)}
            hidePrevButton={page <= 1}
            sx={{
              "& .MuiPaginationItem-root": {
                background: "transparent",
                color: "white",
              },
              "& .Mui-selected": {
                background:
                  "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
                color: "#fff",
                fontWeight: "bold",
              },
            }}
          />
        </div>

        <InfoModal
          open={openInfo[clubLevel]}
          setOpen={(v) => setOpenInfo((prev) => ({ ...prev, [clubLevel]: v }))}
          message={renderTooltip(clubLevel)}
        />
      </>
    );
  };

  return (
    <>
      {isLoading && <Spinner />}
      <div className="h-[100%]">
        <div className="flex md:flex-row flex-col justify-between">
          <h4 className="cursor-pointer mb-2 md:mb-0 text-white text-start text-20 md:text-[26px] lg:text-[30px]">
            Club Report
          </h4>
          <div className="flex items-center justify-end gap-3 my-2">
            <div className="text-white">From</div>{" "}
            <DateTimePicker
              label="Start Date"
              selectedDate={selectedFromDate}
              onChange={handleDateChangeFromDate}
            />
            <div className="text-white">To</div>{" "}
            <DateTimePicker
              label="End Date"
              selectedDate={selectedToDate}
              onChange={handleDateChangeToDate}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 mt-5">
          <div className="w-full max-w-full text-center rounded overflow-hidden shadow-lg bg-gradient-1 p-4">
            <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
              Warriors Club Commission
            </div>
            <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5">
              {isLoadingCards ? (
                <Loader />
              ) : Number(cardData?.[1]?.data?.totalProfit || 0) === 0 ||
                isNaN(Number(cardData?.[1]?.data?.totalProfit)) ? (
                "0 INR"
              ) : (
                Math.round(Number(cardData?.[1]?.data?.totalProfit) * 100) /
                  100 +
                " INR"
              )}
            </p>
          </div>

          {userData?.currentClubLevel === 2 && (
            <div className="w-full relative max-w-full text-center rounded overflow-hidden shadow-lg bg-gradient-1 p-4">
              <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
                Legends Club Commission
              </div>
              <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5 breac">
                {isLoadingCards ? (
                  <Loader />
                ) : Number(cardData?.[2]?.data?.totalProfit || 0) === 0 ||
                  isNaN(Number(cardData?.[2]?.data?.totalProfit)) ? (
                  "0 INR"
                ) : (
                  Math.round(Number(cardData?.[2]?.data?.totalProfit) * 100) /
                    100 +
                  " INR"
                )}
              </p>
            </div>
          )}
          {userData?.currentClubLevel >= 3 && (
            <div className="w-full ...">
              <div className="text-white font-bold ...">
                Super Legends Club Commission
              </div>
              <p className="text-white font-semibold ...">
                {isLoadingCards ? (
                  <Loader />
                ) : Number(cardData?.[3]?.data?.totalProfit || 0) === 0 ||
                  isNaN(Number(cardData?.[3]?.data?.totalProfit)) ? (
                  "0 INR"
                ) : (
                  Math.round(Number(cardData?.[3]?.data?.totalProfit) * 100) /
                    100 +
                  " INR"
                )}
              </p>
            </div>
          )}
        </div>

        <ClubTable title="Warriors Club" clubLevel={1} />
        {userData?.currentClubLevel === 2 && (
          <ClubTable title="Legends Club" clubLevel={2} />
        )}
        {userData?.currentClubLevel === 3 && (
          <ClubTable title="Super Legends Club" clubLevel={3} />
        )}
      </div>
      {open && (
        <ClubCommission
          open={open}
          setOpen={setOpen}
          isLoading={isLoadingAmount}
          monthStateAmount={monthStateAmount}
        />
      )}
    </>
  );
};

export default ClubReport;
