import React, { useCallback, useEffect, useState } from "react";
import DateRangePickerCustom from "../../components/Forms/DateRangePickerCustom";
import moment from "moment";
import { getAuthReq } from "../../utils/apiHandlers";
import Spinner from "../../components/loaders/Spinner";
import { getQueryString } from "../../utils/function";
import { useSelector } from "react-redux";
import useDateFilter from "../../hooks/useDateFilter";
import { FlagReportTable } from "../pageListAsync";

const Fractions = () => {
  const take = 5;
  const [isLoading, setIsLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [listData, setListData] = useState({
    count: 0,
    data: []
  });

  const { userData } = useSelector((state) => state?.user || {});
  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };

  const headings = [
    "Sr. no",
    "Flag Id",
    "Reason",
    "Description",
    "Status",
    "Query"
  ];

  //   useEffect(() => {
  //     const getFractions = async () => {
  //       const query = getQueryString({
  //         skip: (pageNumber - 1) * take,
  //         take: take,
  //         userId: userData?.id
  //       });
  //       const res = await getAuthReq(`/grievance-stats/user-flags?${query}`);
  //       const { status, data } = res;
  //       if (status) {
  //         setListData({ count: Number(data.totalCount), data: data.data });
  //       }
  //       setIsLoading(false);
  //     };
  //     if (userData?.id) {
  //       getFractions();
  //     }
  //   }, [pageNumber, take, userData?.id]);

  const getFractions = useCallback(async () => {
    if (!userData?.id) return;

    setIsLoading(true);
    try {
      const query = getQueryString({
        skip: (pageNumber - 1) * take,
        take: take,
        userId: userData?.id
      });

      const res = await getAuthReq(`/grievance-stats/user-flags?${query}`);
      const { status, data } = res;

      if (status) {
        setListData({ count: Number(data.totalCount), data: data.data });
      }
    } catch (err) {
      console.error("Error fetching fractions:", err);
    } finally {
      setIsLoading(false);
    }
  }, [pageNumber, take, userData?.id]); // ✅ dependencies

  // ✅ Call effect when dependencies change
  useEffect(() => {
    getFractions();
  }, []);

  return (
    <>
      {isLoading && <Spinner />}

      <div className="h-[100%]">
        <div className="flex items-center justify-between mb-3 md:mb-10">
          <h4 className="text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
            Flag Report
          </h4>
        </div>

        <div className="">
          <FlagReportTable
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
export default Fractions;
