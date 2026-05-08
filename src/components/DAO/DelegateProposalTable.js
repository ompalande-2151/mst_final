import React from "react";
import { FaCalendarAlt, FaLink } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { reactIcons } from "../../utils/icons";

function DelegateProposalTable() {
  const navigate = useNavigate();
  const proposals = [
    {
      title: "Proposal To Update Several Parameters For Lorentz",
      date: "08 June, 2024",
      votesFor: "24 M",
      votesAgainst: "0",
      totalVotes: "5.27M",
      addresses: 36,
      status: "Executed"
    },
    // Duplicate to show multiple rows
    {
      title: "Proposal To Update Several Parameters For Lorentz",
      date: "08 June, 2024",
      votesFor: "24 M",
      votesAgainst: "0",
      totalVotes: "5.27M",
      addresses: 36,
      status: "Executed"
    },
    {
      title: "Proposal To Update Several Parameters For Lorentz",
      date: "08 June, 2024",
      votesFor: "24 M",
      votesAgainst: "0",
      totalVotes: "5.27M",
      addresses: 36,
      status: "Executed"
    },
    {
      title: "Proposal To Update Several Parameters For Lorentz",
      date: "08 June, 2024",
      votesFor: "24 M",
      votesAgainst: "0",
      totalVotes: "5.27M",
      addresses: 36,
      status: "Executed"
    }
  ];
  return (
    <div className="bg-[#0f0f0f] mt-4 rounded-xl border border-[#9b1c1c]">
      {/* Scrollable Wrapper */}
      <div className="overflow-x-auto">
        {/* Inner Content with Min Width */}
        <div className="min-w-[800px]">
          {/* Header */}
          <div className="grid grid-cols-12 bg-gradient-to-r from-[#950101] to-[#c30000] text-white font-semibold py-3 px-4 rounded-t-xl text-sm">
            <div className="col-span-5">Proposal</div>
            <div className="col-span-2 text-center">Votes for</div>
            <div className="col-span-2 text-center">My Draft</div>
            <div className="col-span-3 text-center">Voted</div>
          </div>

          {/* Rows */}
          <div className="max-h-[400px] overflow-y-auto">
            {proposals.map((item, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-12 ${
                  proposals.length - 1 == idx && "rounded-b-xl"
                } items-center bg-black text-white text-sm py-4 px-4 border-t border-[#a60101]`}
              >
                <div className="col-span-5 space-y-1">
                  <div
                    className="font-medium cursor-pointer"
                    onClick={() =>
                      navigate("/portal/dao/proposal-detail/" + idx)
                    }
                  >
                    {item.title}
                  </div>
                  <div className="flex items-center text-xs text-gray-400">
                    <FaCalendarAlt className="mr-1" /> {item.date}
                    <span className="ml-3 inline-flex items-center bg-[#fff0f0] text-red-500 text-xs px-2 py-1 rounded-full">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-1"></span>
                      Executed
                    </span>
                    <FaLink className="ml-2 text-gray-400" />
                  </div>
                </div>
                <div className="col-span-2 text-center font-semibold">
                  {item.votesFor}
                </div>
                <div className="col-span-2 text-center font-semibold">
                  {item.votesAgainst}
                </div>
                <div className="col-span-3 text-center">
                  {idx == 2 ? (
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-[#eef7ec] border border-[#c6e1c0]">
                      <span className="text-green-700 text-18">
                        {reactIcons.badgeCheck}
                      </span>
                      <span className="text-green-800 font-semibold text-18">
                        For
                      </span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center  gap-1 px-2 py-1 rounded-xl bg-[#fdf8dc] border border-[#f1e9a9]">
                      <span className="text-yellow-600 text-14">
                        {reactIcons?.exclamation}
                      </span>
                      <span className="text-yellow-800  text-14">
                        Not a member
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DelegateProposalTable;
