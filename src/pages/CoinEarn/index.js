import React, { useEffect, useState } from "react";
import DateRangePickerCustom from "../../components/Forms/DateRangePickerCustom";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { getAuthReq } from "../../utils/apiHandlers";
import MainTable from "./child/MainTable";
import { reactIcons } from "../../utils/icons";
import Spinner from "../../components/loaders/Spinner";
import { getQueryString } from "../../utils/function";
import { useSelector } from "react-redux";
import useDateFilter from "../../hooks/useDateFilter";
import useNodeList from "../../hooks/useNodeList";

const CoinEarn = () => {
  const take = 5;
  const { userData } = useSelector((state) => state?.user || {});
  const [typeOfNodeId, setTypeOfNodeId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [listData, setListData] = useState({
    count: 0,
    data: []
  });
  const navigate = useNavigate();
  const { selectedFromDate, selectedToDate, dateRangeFilterUi } =
    useDateFilter();

  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };

  const { nodeList } = useNodeList(setIsLoading);

  const headings = ["Sr. no", "Node ID", "Date", "Time", "Amount", "View"];
  const handleNavigate = (item) => {
    navigate(
      `/portal/fraction-earn/${moment(item?.earning_date).format(
        "YYYY-MM-DD"
      )}/${item.node_id}`
    );
  };

  const getCoins = async (userId) => {
    setIsLoading(true);
    const query = getQueryString({
      skip: (pageNumber - 1) * take,
      take: take,
      startDate: moment(selectedFromDate).startOf("day").toISOString(),
      endDate: moment(selectedToDate).endOf("day").toISOString(),
      nodeId: typeOfNodeId,
      userId: userId
    });
    const res = await getAuthReq(`/reports/user/all-reward?${query}`);
    const { status, data } = res;
    if (status) {
      setListData({ count: data.count, data: data.data });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (userData?.id) {
      getCoins(userData?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pageNumber,
    take,
    selectedFromDate,
    selectedToDate,
    typeOfNodeId,
    userData?.id
  ]);

  return (
    <>
      {/* <ComingSoon /> */}
      {isLoading && <Spinner />}
      <div className="h-[100%]">
        <div className="flex items-center justify-between mb-3 md:mb-10">
          <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px] flex gap-2 items-center">
            <button
              className="btn-gradient w-8 h-8 border border-white rounded-full flex items-center justify-center text-14"
              onClick={() => navigate(-1)}
            >
              {reactIcons.leftArrow}
            </button>
            Total Coin Earn
          </h4>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-end w-full xl:w-auto mb-5 mt-10">
          {dateRangeFilterUi()}

          <div className="relative w-full lg:w-auto  min-w-[180px] md:min-w-[200px]">
            <span className="absolute top-1/2 transform -translate-y-1/2 right-4 text-white pointer-events-none">
              {reactIcons.arrowDown}
            </span>
            <select
              className="w-full  text-base md:text-16 h-[40px] border !border-[#EE0000] bg-transparent text-white pr-10"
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
export default CoinEarn;
