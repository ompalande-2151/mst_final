import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAuthReq } from "../../utils/apiHandlers";
import MainTable from "./child/MainTable";
import { reactIcons } from "../../utils/icons";
import Spinner from "../../components/loaders/Spinner";
import { getQueryString } from "../../utils/function";
import { useSelector } from "react-redux";

const FractionsEarn = () => {
  const { nodeId, date } = useParams();
  const { userData } = useSelector((state) => state?.user || {});
  const take = 5;
  const [isLoading, setIsLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [listData, setListData] = useState({
    count: 0,
    data: [],
  });
  const navigate = useNavigate();

  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };

  const headings = [
    "Sr. no",
    "Node ID",
    "Fraction ID",
    "Date",
    "Time",
    "Amount",
    "Transaction Hash",
  ];

  const getEarnFraction = async (userId) => {
    setIsLoading(true);
    const query = getQueryString({
      skip: (pageNumber - 1) * take,
      take: take,
      earnedAt: date,
      nodeId: nodeId,
      userId: userId,
    });
    const res = await getAuthReq(`/reports/user/reward-by-date?${query}`);
    const { status, data } = res;
    if (status) {
      setListData({ count: data.count, data: data.data });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (userData) {
      getEarnFraction(userData?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageNumber, take, date, nodeId, userData]);

  return (
    <>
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
            Fractions Earn
          </h4>
        </div>

        <div className="">
          <MainTable
            headings={headings}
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
export default FractionsEarn;
