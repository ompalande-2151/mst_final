import React from "react";
import tableBodyData from "../../../helpers/pdfjson.json";
const tableHeading = [
  "Year",
  "Per Block",
  "Min",
  "Hour",
  "Day",
  "Year",
  "Total Mining Coin",
  "Active Node",
  "Total Sell Node",
  "Daily Reward Coin",
];
const head = ["Market Supply", "Price", "Valuation", "Token price in INR"];
const bodyData = ["8,401,387,500", "USD 0.02", "$168,027,750.00", "₹ 1.66"];
const PdfTable = () => {
  return (
    <>
      <div className="w-full md:max-w-[700px] overflow-x-auto scrollbar-hidden">
        <table className="lg:w-full md:w-full w-[500px] overflow-x-auto rounded-md">
          <thead className="bg-gradient-1">
            <tr>
              {head.map((e, index) => (
                <th
                  key={index}
                  className="text-white font-semibold text-sm md:text-14 px-3 py-2 text-left"
                >
                  {e}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-[#000000]">
            <tr>
              {bodyData.map((e, index) => (
                <td
                  key={index}
                  className="text-white text-sm md:text-14 font-semibold px-3 py-2"
                >
                  {e}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="overflow-x-auto bg-gradient-1 text-white px-5 py-3 mt-3 rounded-lg">
        <div className="min-w-[1000px]">
          <table className="w-full table-auto">
            <thead>
              <tr className="">
                {tableHeading.map((e) => (
                  <th className="text-[13px] text-center border-b border-b-white pb-2">
                    {e}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableBodyData &&
                tableBodyData?.data?.map((e, idx) => (
                  <tr key={idx} className="border-b border-b-red-500">
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.year}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.perBlock}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.min}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.hour}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.day}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {/* {moment.duration(e.years).asYears()} */}
                      {e.years}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.totalMiningCoin?.toLocaleString()}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.activeNode}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.totalSellNode}
                    </td>
                    <td className="text-12 text-center border-b border-b-white pb-2">
                      {e.dailyRewardCoin}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          <div className="note py-3">
            <p className="text-white text-12 md:text-14">
              NOTE: Figures shown in the chart represents the status when
              Blockchain is fully up with all 21 Nodes.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default PdfTable;
