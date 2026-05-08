import React, { useEffect, useState } from "react";
import { getAuthReq } from "../../utils/apiHandlers";

const headings = ["Sr. no", "Name", "Total Paid"];

const LeaderboardPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const take = 6;

  const [listData, setListData] = useState({
    count: 0,
    data: [],
  });

  const fetchLeaderboard = async () => {
    setIsLoading(true);

    try {
      const res = await getAuthReq(`/reports/leaderboard/top-fraction-buyers`);
      const response = res?.data || res;
      if (response?.status === "success") {
        setListData({
          count: response.count,
          data: response.data,
        });
      }
    } catch (err) {
      console.error(err);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [pageNumber]);

  return (
    <div className="p-4 text-white">
      <h2 className="text-white text-16 md:text-[24px] mb-4">Leaderboard</h2>

      {/* TABLE */}
      <div className="overflow-x-auto custom-scroll">
        <table className="text-xs leading-6 font-normal min-w-[800px] w-full">
          {/* HEADER */}
          <thead>
            <tr className="bg-gradient-red text-12 md:text-14 text-white">
              {headings.map((item, index) => (
                <th key={item}>
                  <div
                    className={`py-2 flex items-center justify-center font-semibold ${
                      index !== headings.length - 1
                        ? "border-r border-white"
                        : ""
                    }`}
                  >
                    {item}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {listData.data.length > 0 ? (
              listData.data.map((item, index) => (
                <tr
                  key={index}
                  className="bg-[#181B1D] text-12 md:text-14 h-[42px] border-2 border-[#393939] text-white"
                >
                  <td>
                    <div className="text-center border-r border-white">
                      {(pageNumber - 1) * take + index + 1}
                    </div>
                  </td>

                  <td>
                    <div className="text-center border-r border-white">
                      {`${item?.firstname || ""} ${item?.lastname || ""}`}
                    </div>
                  </td>

                  <td>
                    <div className="text-center">
                      ₹ {Number(item?.totalPaidAmount || 0).toLocaleString()}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="text-white text-center py-4">
                  {isLoading ? "Loading..." : "Not Available"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaderboardPage;
