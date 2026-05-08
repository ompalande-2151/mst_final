import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { reactIcons } from "../../utils/icons";
import moment from "moment";
import { formatEther } from "viem";
import { formatCompactNumber } from "../../utils/constants";
import Loader from "../loaders/Loader";

function ProposalTable({ allProposals }) {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(10);
  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  const visibleProposals = allProposals.slice(0, visibleCount);

  return (
    <>
      <div className="bg-[#0f0f0f] mt-4 rounded-xl border border-[#9b1c1c]">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-12 bg-gradient-to-r from-[#950101] to-[#c30000] text-white font-semibold py-3 px-4 rounded-t-xl text-sm">
              <div className="col-span-5">Proposal</div>
              <div className="col-span-2 text-center">Votes for</div>
              <div className="col-span-2 text-center">Votes against</div>
              <div className="col-span-3 text-end pr-10">Voted</div>
            </div>

            <div className="min-h-[400px] overflow-y-auto">
              {visibleProposals.length > 0 ? (
                visibleProposals.map((item, idx) => (
                  <div
                    key={idx}
                    className={`grid grid-cols-12 ${
                      visibleProposals.length - 1 === idx && "rounded-b-xl"
                    } items-center bg-black text-white text-sm py-4 px-4 border-t border-[#a60101]`}
                  >
                    <div className="col-span-5 space-y-1">
                      <div
                        className="font-medium hover:underline flex gap-2 cursor-pointer"
                        onClick={() => {
                          if (item?.onchain_proposal_id) {
                            navigate(
                              `/portal/dao/proposal-detail/${item?.id}/${item?.onchain_proposal_id}`
                            );
                          }
                        }}
                      >
                        {item?.onchain_proposal_id == null &&
                          moment(item.proposal_created).isSame(
                            moment(),
                            "day"
                          ) && <Loader />}{" "}
                        {item?.details?.title}
                      </div>
                      <div className="flex items-center text-xs text-gray-400">
                        <span className="mr-1">{reactIcons.calendar}</span>
                        {moment(item.proposal_created).format("DD MMMM, YYYY")}
                        <span className="ml-3 inline-flex items-center bg-[#fff0f0] text-red-500 capitalize text-xs px-2 py-1 rounded-full">
                          <span className="h-2 w-2 bg-red-500 rounded-full mr-1"></span>
                          {item?.chain_state}
                        </span>
                        {/* <span className="ml-2 text-gray-400">
                        {reactIcons.link}
                      </span> */}
                      </div>
                    </div>
                    <div className="col-span-2 text-green-600 text-center font-semibold">
                      {Number(formatEther(item?.for_votes || 0)) > 1000
                        ? formatCompactNumber(
                            Number(formatEther(item?.for_votes || 0))
                          )
                        : Number(formatEther(item?.for_votes || 0)) == 0
                        ? formatCompactNumber(formatEther(item?.for_votes || 0))
                        : Number(formatEther(item?.for_votes || 0)).toFixed(2)}
                    </div>
                    <div className="col-span-2 text-[#ee0000] text-center font-semibold">
                      {Number(formatEther(item?.against_votes || 0)) > 1000
                        ? formatCompactNumber(
                            Number(formatEther(item?.against_votes || 0))
                          )
                        : Number(formatEther(item?.against_votes || 0)) == 0
                        ? formatCompactNumber(
                            formatEther(item?.against_votes || 0)
                          )
                        : Number(formatEther(item?.against_votes || 0)).toFixed(
                            2
                          )}

                      {/* {formatCompactNumber(formatEther(item?.against_votes || 0))} */}
                    </div>
                    <div className="col-span-3 text-center">
                      <div className="flex justify-end pr-5 items-center gap-2">
                        {(() => {
                          const totalVotes =
                            Number(formatEther(item?.for_votes || 0)) +
                            Number(formatEther(item?.against_votes || 0)) +
                            Number(formatEther(item?.abstain_votes || 0));

                          return totalVotes > 1000
                            ? formatCompactNumber(totalVotes)
                            : totalVotes % 1 === 0
                            ? totalVotes
                            : totalVotes.toFixed(2);
                        })()}

                        <span className="text-xs bg-[#F2ECFC] text-[#5B2B9E] px-2 py-1 border border-[#D8C3F5] rounded-full">
                          {item?.vote_count || 0}{" "}
                          <span className="text-[#5B2B9E]">ADDRESSES</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-400 py-6">
                  No proposal data
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {visibleCount < allProposals.length && (
        <div className="mt-5 flex justify-center items-center">
          <button
            onClick={handleViewMore}
            className="border border-red-600 button-gradient-bg text-white text-sm font-medium px-4 py-2 rounded-full flex items-center gap-1"
          >
            View More
          </button>
        </div>
      )}
    </>
  );
}

export default ProposalTable;
