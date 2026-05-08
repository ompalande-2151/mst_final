import React, { useEffect, useState } from "react";
import { getAuthReq } from "../../utils/apiHandlers";

const PayoutCards = ({ userData }) => {
  const [incomeData, setIncomeData] = useState({});

  const getFranchiseIncomeData = async () => {
    const res = await getAuthReq("/users/me/profit-from-downline");
    const { status, data } = res;
    if (status) {
      setIncomeData(data);
    }
  };
  useEffect(() => {
    getFranchiseIncomeData();
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 mt-3">
      <div className="w-full max-w-full text-center rounded overflow-hidden shadow-lg bg-gradient-1 p-4">
        <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
          Total Income
        </div>
        <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5 breac">
          {Number(incomeData?.netTotalDownlineProfit || 0) === 0
            ? "0"
            : Number(incomeData?.netTotalDownlineProfit)
                ?.toFixed(2)
                ?.toLocaleString()}{" "}
          INR
        </p>
      </div>
      <div className="w-full max-w-full text-center rounded overflow-hidden shadow-lg bg-gradient-1 p-4">
        <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
          Withdrawn Income
        </div>
        <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5 breac">
          {Number(incomeData?.totalWithdrawal || 0) === 0
            ? "0"
            : Number(incomeData?.totalWithdrawal)
                ?.toFixed(2)
                ?.toLocaleString()}{" "}
          INR
        </p>
      </div>
      <div className="w-full max-w-full text-center rounded overflow-hidden shadow-lg bg-gradient-1 p-4">
        <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
          Available Income
        </div>
        <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5 breac">
          {Number(incomeData?.remainingCommission || 0) === 0
            ? "0"
            : Number(incomeData?.remainingCommission)
                ?.toFixed(2)
                ?.toLocaleString()}{" "}
          INR
        </p>
      </div>
    </div>
  );
};
export default PayoutCards;
