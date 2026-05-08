import React, { useEffect, useState } from "react";
import DateRangePickerCustom from "../Forms/DateRangePickerCustom";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { getAuthReq } from "../../utils/apiHandlers";
import { reactIcons } from "../../utils/icons";
import WalletAddressTable from "./WalletAddressTable";
import Spinner from "../loaders/Spinner";
import { useSelector } from "react-redux";
import useDateFilter from "../../hooks/useDateFilter";
const headings = ["Sr. no", "Email", "Mobile", "Date", "New Address", "Status"];
const WalletAddressLogs = ({ triggerApi, handleAddressLogs }) => {
  const take = 5;
  const navigate = useNavigate();
  const [pageNumber, setPageNumber] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const { selectedFromDate, selectedToDate, dateRangeFilterUi } =
    useDateFilter();

  const { userData } = useSelector((state) => state?.user || {});
  const [listData, setListData] = useState({
    count: 0,
    data: []
  });

  const handleNavigate = (item, idx) => {
    navigate(`/report/${idx}`, {
      state: {
        ...item
      }
    });
  };
  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };
  const fetchAllWithdraw = async (skip, take) => {
    setIsLoading(true);
    let start = moment(selectedFromDate).startOf("day").toISOString();
    let end = moment(selectedToDate).endOf("day").toISOString();

    const res = await getAuthReq(
      `/wallet-address/user/history-log?skip=${skip}&take=${take}&startDate=${start}&endDate=${end}&userId=${userData?.id}`
    );
    const { status, data } = res;
    if (status) {
      console.log(data, "data");
      setListData({ count: Number(data.count), data: data.data });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchAllWithdraw((pageNumber - 1) * take, take);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pageNumber,
    take,
    selectedFromDate,
    selectedToDate,
    triggerApi,
    userData?.id
  ]);
  return (
    <>
      {isLoading && <Spinner />}
      <div className="flex flex-col lg:flex-row lg:items-center  justify-between w-full xl:w-auto mb-5 mt-10">
        <div>
          <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px] mb-4 md:mb-0 flex items-center gap-2">
            <button
              onClick={handleAddressLogs}
              className="btn-gradient w-8 h-8 border border-white rounded-full flex items-center justify-center text-14"
              type="button"
            >
              {reactIcons.arrowleft}
            </button>
            Wallet Address Logs
          </h4>
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {dateRangeFilterUi()}
        </div>
      </div>
      <div className="">
        <WalletAddressTable
          headings={headings}
          handleNavigate={handleNavigate}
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

export default WalletAddressLogs;
