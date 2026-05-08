import React, { useCallback, useEffect, useState } from "react";
import DateRangePickerCustom from "../../components/Forms/DateRangePickerCustom";
import moment from "moment";
import { getAuthReq } from "../../utils/apiHandlers";
import { reactIcons } from "../../utils/icons";
import Spinner from "../../components/loaders/Spinner";
import { getQueryString } from "../../utils/function";
import { debounce } from "lodash";
import WithdrawalStatusTable from "./WithdrawalStatusTable";
import { useSelector } from "react-redux";
import useDateFilter from "../../hooks/useDateFilter";
const headings = [
  "Sr. no",
  "Email",
  "Mobile",
  "Account Number",
  "IFSC Code",
  "Date",
  "Status",
  "Amount"
];
const WithdrawalStatus = ({ triggerApi }) => {
  const take = 5;
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { userData } = useSelector((state) => state?.user || {});
  const { selectedFromDate, selectedToDate, dateRangeFilterUi } =
    useDateFilter();

  const [listData, setListData] = useState({
    count: 0,
    data: []
  });

  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };
  const fetchAllWithdraw = async () => {
    setIsLoading(true);
    const query = getQueryString({
      skip: (pageNumber - 1) * take,
      take: take,
      startDate: moment(selectedFromDate).startOf("day").toISOString(),
      endDate: moment(selectedToDate).endOf("day").toISOString(),
      search: search,
      userId: userData?.id
    });
    const res = await getAuthReq(`/payout/user/payouts?${query}`);
    const { status, data } = res;
    if (status) {
      setListData({ count: Number(data.count), data: data.data });
    }
    setIsLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetchUsers = useCallback(
    debounce(() => fetchAllWithdraw(), 500), // 500ms debounce delay
    [
      pageNumber,
      take,
      selectedFromDate,
      selectedToDate,
      search,
      userData?.id,
      triggerApi
    ]
  );

  useEffect(() => {
    if (userData?.id) {
      debouncedFetchUsers();
    }
    return () => {
      debouncedFetchUsers.cancel();
    };
  }, [debouncedFetchUsers, userData?.id]);
  return (
    <>
      {isLoading && <Spinner />}
      <div className="flex flex-col lg:flex-row lg:items-center  justify-between w-full xl:w-auto mb-5 mt-5">
        <div>
          <h4 className="cursor-pointer text-white text-start md:text-start text-16 md:text-[24px] lg:text-[24px] mb-4 md:mb-0">
            Withdraw History
          </h4>
        </div>
        {/* <div className="flex flex-col md:flex-row gap-4 items-center"> */}
        <div className="hidden md:flex flex-col md:flex-row justify-end gap-4 items-center">
          {dateRangeFilterUi()}
          <div className="relative md:w-[220px] w-1/2">
            <input
              className="p-2 pl-3 pr-8 rounded-lg border border-[#EE0000] bg-transparent text-white h-[45px]"
              type="text"
              value={search}
              placeholder="Search"
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />
            <span className="absolute text-18 top-[calc(50%-9px)] right-3 text-white">
              {reactIcons.search}
            </span>
          </div>
        </div>
        <div className=" md:hidden  block ">
          {dateRangeFilterUi()}
          <div className="flex justify-end ">
            <div className="relative  w-[240px] mt-2">
              <input
                className="p-2 pl-3 pr-8 rounded-lg border border-[#EE0000] bg-transparent text-white h-[45px]"
                type="text"
                value={search}
                placeholder="Search"
                onChange={(e) => {
                  setSearch(e.target.value);
                }}
              />
              <span className="absolute text-18 top-[calc(50%-9px)] right-3 text-white">
                {reactIcons.search}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <WithdrawalStatusTable
          headings={headings}
          pageNumber={pageNumber}
          listData={listData}
          handlePage={handlePage}
          take={take}
          setPageNumber={setPageNumber}
        />
      </div>
    </>
  );
};

export default WithdrawalStatus;
