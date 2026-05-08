import React, { useEffect, useState } from "react";
import DateRangePickerCustom from "../Forms/DateRangePickerCustom";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { getAuthReq } from "../../utils/apiHandlers";
import Spinner from "../loaders/Spinner";
import WithdrawTable from "./WithdrawTable";
import { reactIcons } from "../../utils/icons";
import { useSelector } from "react-redux";
import useDateFilter from "../../hooks/useDateFilter";
import useNodeList from "../../hooks/useNodeList";
const headings = [
  "Sr. no",
  "Node ID",
  "Date",
  // "Email",
  "Transaction Hash",
  "Amount",
];
const WIthdrawHistory = ({ nodeData, triggerApi, walletAddress }) => {
  const take = 5;
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state?.user || {});
  const [typeOfNodeId, setTypeOfNodeId] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const { selectedToDate, selectedFromDate, dateRangeFilterUi } =
    useDateFilter();
  const { nodeList } = useNodeList(setIsLoading);
  const [listData, setListData] = useState({
    count: 0,
    data: [],
  });

  const handleNavigate = (item, idx) => {
    navigate(`/report/${idx}`, {
      state: {
        ...item,
      },
    });
  };
  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };
  const fetchAllWithdraw = async (skip, take, userId) => {
    if (!walletAddress) return;
    setIsLoading(true);
    let start = moment(selectedFromDate).startOf("day").toISOString();
    let end = moment(selectedToDate).endOf("day").toISOString();
    let nodeIdParam = "";
    if (nodeData && nodeData?.label) {
      nodeIdParam = `&nodeId=${nodeData?.label}`;
    }
    const res = await getAuthReq(
      `/reports/user/reward-withdraw-history?skip=${skip}&take=${take}&startDate=${start}&endDate=${end}${
        nodeIdParam && nodeIdParam
      }&userId=${userId}&address=${walletAddress}`,
    );
    const { status, data } = res;
    if (status) {
      setListData({ count: data.count, data: data.data });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (userData && nodeData && walletAddress) {
      fetchAllWithdraw((pageNumber - 1) * take, take, userData?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pageNumber,
    take,
    selectedFromDate,
    selectedToDate,
    triggerApi,
    userData,
    nodeData,
    walletAddress,
  ]);

  return (
    <>
      {isLoading && <Spinner />}{" "}
      <div className="flex flex-col lg:flex-row lg:items-center  justify-between w-full xl:w-auto mb-5 mt-10">
        <div>
          <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px] mb-4 md:mb-0">
            Withdraw History
          </h4>
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex items-center justify-end w-full gap-2 md:w-auto">
            {dateRangeFilterUi()}
          </div>

          <div className="relative w-full lg:w-auto min-w-[150px]  md:min-w-[200px] hidden">
            <span className="absolute top-1/2 transform -translate-y-1/2 right-4 text-white pointer-events-none">
              {reactIcons.arrowDown}
            </span>
            <select
              className="w-full text-sm  md:text-16 h-[40px] border !border-[#EE0000] bg-transparent text-white pr-10"
              name="typeOfNode"
              id="typeOfNode"
              value={typeOfNodeId}
              onChange={(e) => {
                fetchAllWithdraw((pageNumber - 1) * take, take, e.target.value);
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
      </div>
      <div className="">
        <WithdrawTable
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

export default WIthdrawHistory;
