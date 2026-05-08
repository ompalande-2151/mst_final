import React, { useCallback, useEffect, useState } from "react";
import { getAuthReq } from "../../utils/apiHandlers";
import Spinner from "../../components/loaders/Spinner";
import { getQueryString, numberWithCommas } from "../../utils/function";
import { debounce } from "lodash";
import { DownlineCouponTable, MyCouponTable } from "../pageListAsync";

const headings = ["Sr. no", "Coupon Code", "Status"];

const Eligibleheadings = ["Sr. no", "Coupon Code", "Status"];

const CouponReport = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [drawCoupon, setDrawCoupon] = useState(true);
  const take = 6;
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
  const [listData, setListData] = useState({
    count: 0,
    data: [],
  });
  const [coupon, setCoupon] = useState([]);
  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };

  const fetchCoupons = async () => {
    setIsLoading(true);

    const query = getQueryString({
      skip: (pageNumber - 1) * take,
      take: take,
      search: search,
      type: drawCoupon ? "SelfPurchase" : "L1TeamReward",
    });

    const res = await getAuthReq(`/coupons/my-coupons?${query}`);
    const { status, data } = res;

    if (status) {
      const filtered = data.items.filter((item) =>
        drawCoupon
          ? item.type === "SelfPurchase"
          : item.type === "L1TeamReward",
      );

      setListData({
        count: drawCoupon
          ? data.selfPurchaseCouponsCount
          : data.l1TeamRewardCouponsCount,
        data: filtered,
      });

      setCoupon(data);
    }

    setIsLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetchCoupons = useCallback(
    debounce(() => {
      fetchCoupons();
    }, 500),
    [pageNumber, take, search, drawCoupon],
  );

  useEffect(() => {
    debouncedFetchCoupons();

    return () => {
      debouncedFetchCoupons.cancel();
    };
  }, [debouncedFetchCoupons]);

  //

  const handleReferralTypeChange = (isWithdrawal) => {
    setDrawCoupon(isWithdrawal);
    setPageNumber(1);
    setSearch("");
  };

  return (
    <>
      {isLoading && <Spinner />}
      <h2 className="text-white  text-16 md:text-[24px] lg:text-[24px] mb-2">
        Coupons
      </h2>
      <div className="flex gap-4  items-center">
        <div className="w-full max-w-[370px] text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 p-4">
          <div className="text-white font-semibold text-[18px] lg:text-[22px] mb-2">
            My Coupon
          </div>
          <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-4 breac">
            {coupon.selfPurchaseCouponsCount}
          </p>
        </div>

        <div className="w-full max-w-[370px] text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 p-4">
          <div className="text-white font-semibold text-[18px] lg:text-[22px] mb-2">
            Downline Coupon
          </div>
          <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-4 breac">
            {coupon.l1TeamRewardCouponsCount}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 justify-start w-full mt-7 md:mt-10">
        <button
          type="button"
          onClick={() => handleReferralTypeChange(true)}
          className={`text-white py-1.5 md:py-2.5  flex px-3 md:px-6 rounded-lg  items-center justify-center gap-2 border relative text-12 md:text-14 font-normal whitespace-nowrap ${
            drawCoupon ? "gradient-background" : ""
          }`}
        >
          My Coupon
        </button>
        <button
          type="button"
          onClick={() => handleReferralTypeChange(false)}
          className={`text-white  py-1.5 md:py-2.5 px-3 md:px-6 rounded-lg  items-center justify-center gap-2 border relative text-12 md:text-14 font-normal whitespace-nowrap ${
            !drawCoupon ? "gradient-background" : ""
          }`}
        >
          Downline Coupon
        </button>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center  justify-between w-full xl:w-auto mb-5 mt-5">
        <div>
          <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px] mb-4 md:mb-0">
            {drawCoupon ? "My Coupon" : "Downline Coupon"}
          </h4>
        </div>
        {/* <div className="flex flex-col md:flex-row gap-4 items-center">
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
        </div> */}
      </div>

      {drawCoupon ? (
        <div className="">
          <MyCouponTable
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
          <DownlineCouponTable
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

export default CouponReport;
