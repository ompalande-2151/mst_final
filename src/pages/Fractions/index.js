import React, { useEffect, useState } from "react";

import DateRangePickerCustom from "../../components/Forms/DateRangePickerCustom";
import moment from "moment";
import { getAuthReq } from "../../utils/apiHandlers";
import MainTable from "./child/MainTable";
import Spinner from "../../components/loaders/Spinner";
import { getQueryString } from "../../utils/function";
import { useSelector } from "react-redux";
import useDateFilter from "../../hooks/useDateFilter";

const Fractions = () => {
  const take = 5;
  const [isLoading, setIsLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [listData, setListData] = useState({
    count: 0,
    data: []
  });
  const { selectedFromDate, selectedToDate, dateRangeFilterUi } =
    useDateFilter();
  const { userData } = useSelector((state) => state?.user || {});
  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };

  const headings = [
    "Sr. no",
    "Date",
    "GST number",
    "Fraction owned",
    "Payment ID",
    "Amount",
    "GST Amount",
    "Paid Amount"
  ];

  useEffect(() => {
    const getFractions = async () => {
      const query = getQueryString({
        skip: (pageNumber - 1) * take,
        take: take,
        startDate: moment(selectedFromDate).startOf("day").toISOString(),
        endDate: moment(selectedToDate).endOf("day").toISOString(),
        userId: userData?.id
      });
      const res = await getAuthReq(`/purchase/user-fraction?${query}`);
      const { status, data } = res;
      if (status) {
        setListData({ count: Number(data.total), data: data.data });
      }
      setIsLoading(false);
    };
    if (userData?.id) {
      getFractions();
    }
  }, [pageNumber, take, selectedFromDate, selectedToDate, userData?.id]);

  return (
    <>
      {isLoading && <Spinner />}

      <div className="h-[100%]">
        <div className="flex items-center justify-between mb-3 md:mb-10">
          <h4 className="text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
            Fractions
          </h4>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-end w-full xl:w-auto mb-5 mt-10">
          {dateRangeFilterUi()}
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
export default Fractions;
