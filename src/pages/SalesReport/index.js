import React, { useCallback, useEffect, useState } from "react";
import { getAuthReq } from "../../utils/apiHandlers";
import Spinner from "../../components/loaders/Spinner";
import { getQueryString, numberWithCommas } from "../../utils/function";
import { debounce } from "lodash";
import { reactIcons } from "../../utils/icons";
import {
  EligibleReferralTable,
  RemainingReferralTable,
} from "../pageListAsync";
import { useSelector } from "react-redux";

const headings = [
  "Sr. no",
  "Level",
  "Full Name",
  "Email",
  "Mobile",
  "Sales Amount",
  // "Remaining Sales Amount",
];

const Eligibleheadings = [
  "Sr. no",
  "Level",
  "Full Name",
  "Email",
  "Mobile",
  "Sales Amount",
];

const SalesReport = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [withdrawal, setWithdrawal] = useState(true);
  const [triggerApi, setTriggerApi] = useState(false);
  const take = 6;
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
  const [listData, setListData] = useState({
    count: 0,
    data: [],
  });
  const [mySales, setMySales] = useState([]);
  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };

  const fetchAllEligible = async (type) => {
    setIsLoading(true);
    const query = getQueryString({
      skip: (pageNumber - 1) * take,
      take: take,
      search: search,
    });

    const endpoint =
      type === "eligible"
        ? `/reports/affiliate-sales/eligibleV1`
        : `/reports/affiliate-sales/ineligibleV1`;

    const res = await getAuthReq(`${endpoint}?${query}`);
    const { status, data } = res;
    if (status) {
      setListData({ count: Number(data.count), data: data.data });
    }
    setIsLoading(false);
  };
  const { userData, loading } = useSelector((state) => state.user);
  console.log("sa", userData);
  const fetchMySales = async () => {
    setIsLoading(true);
    const res = await getAuthReq("/reports/me/affiliate-salesV1");
    const { status, data } = res;
    if (status) {
      setMySales(data);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchMySales();
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetchUsers = useCallback(
    debounce(() => {
      const type = withdrawal ? "eligible" : "ineligible";
      fetchAllEligible(type);
    }, 500),
    [pageNumber, take, search, withdrawal, triggerApi],
  );

  useEffect(() => {
    debouncedFetchUsers();
    return () => {
      debouncedFetchUsers.cancel();
    };
  }, [debouncedFetchUsers]);

  const handleReferralTypeChange = (isWithdrawal) => {
    setWithdrawal(isWithdrawal);
    setPageNumber(1);
    setSearch("");
  };
  const userRank = mySales?.[0]?.rank;
  const rankValues = {
    VALIDATOR: 700000,
    SPARTAN: 1400000,
    SPIDER: 2100000,
    AVENGER: 3500000,
    WARRIOR: 5500000,
    LEGEND: 10100000,
  };
  const paidAmount = Number(mySales?.[0]?.paid_amount || 0);
  const TARGET = 700000;

  const targetLeft = Math.max(TARGET - paidAmount, 0);

  const DIRECT_TARGET = 1000000;
  const directReferralAmount = Number(
    mySales?.[0]?.direct_referral_sales_amount || 0,
  );
  const directTargetLeft = Math.max(DIRECT_TARGET - directReferralAmount, 0);

  const TEAM_TARGET = rankValues[userRank] ?? 0;

  const teamSalesAmount = Number(mySales?.[0]?.team_sales_amount || 0);

  const teamTargetLeft = Math.max(TEAM_TARGET - teamSalesAmount, 0);
  return (
    <>
      {isLoading && <Spinner />}
      {/* <div className=" text-14   font-semibold">
        <spna className="text-[#EE0000]">Note: </spna>
        <span className="text-white">
          The sale event you have participated in has now ended.
        </span>
      </div> */}
      <div className=" gap-4 mt-3">
        {mySales.map((item, index) => {
          return (
            <div
              key={index}
              className="w-full max-w-[370px] text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 p-4"
            >
              <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
                My Sales
              </div>
              <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-4 breac">
                {Number(item?.sales_amount || 0) === 0
                  ? numberWithCommas(0)
                  : numberWithCommas(
                      Number(item?.sales_amount)?.toFixed(2)?.toLocaleString(),
                    )}{" "}
              </p>
            </div>
          );
        })}

        {/* <div className="w-full max-w-[370px] justify-self-center text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 p-4">
          <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
            Self Business
          </div>
          <div className=" text-white grid grid-cols-2 gap-4">
            <div className="text-[16px] lg:text-[20px]">
              <p>Target Left</p>
              <span>
                {numberWithCommas(targetLeft).replace("₹", "").trim()} INR
              </span>
            </div>
            <div className="text-[16px] lg:text-[20px]">
              <p>Total</p>
              <span>
                {numberWithCommas(TARGET).replace("₹", "").trim()} INR
              </span>
            </div>
          </div>
        </div> */}
        {/* {userRank !== "VALIDATOR" && (
          <>
            <div className="w-full max-w-[370px] justify-self-center text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 p-4">
              <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
                Direct Referral Business
              </div>
              <div className=" text-white grid grid-cols-2 gap-4">
                <div className="text-[16px] lg:text-[20px]">
                  <p>Target Left</p>
                  <span>
                    {numberWithCommas(directTargetLeft).replace("₹", "").trim()}{" "}
                    INR
                  </span>
                </div>
                <div className="text-[16px] lg:text-[20px]">
                  <p>Total</p>
                  <span>
                    {numberWithCommas(DIRECT_TARGET).replace("₹", "").trim()}{" "}
                    INR
                  </span>
                </div>
              </div>
            </div>
            <div className="w-full max-w-[370px] justify-self-center text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 p-4">
              <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
                Team Business
              </div>
              <div className=" text-white grid grid-cols-2 gap-4">
                <div className="text-[16px] lg:text-[20px]">
                  <p>Target Left</p>
                  <span>
                    {numberWithCommas(teamTargetLeft).replace("₹", "").trim()}{" "}
                    INR
                  </span>
                </div>
                <div className="text-[16px] lg:text-[20px]">
                  <p>Total</p>
                  <span>
                    {numberWithCommas(TEAM_TARGET).replace("₹", "").trim()} INR
                  </span>
                </div>
              </div>
            </div>
          </>
        )} */}
      </div>

      <div className="flex items-center gap-2 justify-start w-full mt-7 md:mt-10">
        <button
          type="button"
          onClick={() => handleReferralTypeChange(true)}
          className={`text-white py-1.5 md:py-2.5  flex px-3 md:px-6 rounded-lg  items-center justify-center gap-2 border relative text-12 md:text-14 font-normal whitespace-nowrap ${
            withdrawal ? "gradient-background" : ""
          }`}
        >
          Qualified Referral
        </button>
        <button
          type="button"
          onClick={() => handleReferralTypeChange(false)}
          className={`text-white  py-1.5 md:py-2.5 px-3 md:px-6 rounded-lg  items-center justify-center gap-2 border relative text-12 md:text-14 font-normal whitespace-nowrap ${
            !withdrawal ? "gradient-background" : ""
          }`}
        >
          Disqualified Referral
        </button>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center  justify-between w-full xl:w-auto mb-5 mt-5">
        <div>
          <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px] mb-4 md:mb-0">
            {withdrawal ? "Qualified Referral" : "Disqualified Referral"}
          </h4>
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative md:w-[220px] w-[70%]">
            <input
              className="p-2 pl-3 pr-8 rounded-lg border border-[#EE0000] bg-primary-100 text-white h-[40px] md:h-[48px]"
              type="text"
              value={search}
              placeholder="Search"
              onChange={(e) => {
                setPageNumber(1);
                setSearch(e.target.value);
              }}
            />
            <span className="absolute text-18 top-[calc(50%-9px)] right-3 text-white">
              {reactIcons.search}
            </span>
          </div>
        </div>
      </div>

      {withdrawal ? (
        <div className="">
          <EligibleReferralTable
            headings={Eligibleheadings}
            pageNumber={pageNumber}
            listData={listData}
            handlePage={handlePage}
            take={take}
            setPageNumber={setPageNumber}
          />
        </div>
      ) : (
        <div className="">
          <RemainingReferralTable
            headings={headings}
            pageNumber={pageNumber}
            listData={listData}
            handlePage={handlePage}
            take={take}
            setPageNumber={setPageNumber}
          />
        </div>
      )}
    </>
  );
};

export default SalesReport;
