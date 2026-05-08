import React, { useEffect, useState } from "react";
import { daoGetReq } from "../../utils/apiHandlers";
import { useParams } from "react-router-dom";
import Spinner from "../../components/loaders/Spinner";
import { formatEther } from "viem";
import { formatCompactNumber } from "../../utils/constants";

const Voted = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [votedList, setVotedList] = useState({});
  const { id } = useParams();
  const getVotedData = async () => {
    setIsLoading(true);
    const res = await daoGetReq(`/proposal/votes/${id}`);
    const { status, data } = res;
    if (status) {
      setIsLoading(false);
      setVotedList(data);
    } else {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    getVotedData();
  }, []);

  return (
    <>
      {isLoading && <Spinner />}
      <div className="w-full bg-black px-2   rounded-lg border border-red-800 flex justify-evenly  flex-col md:flex-row">
        <div className="bg-black text-white  max-h-[250px]  md:max-h-[500px] overflow-y-auto rounded-xl  p-4 w-full max-w-full mx-auto">
          <div className="flex justify-between items-center border-b border-red-800 pb-2 mb-4">
            <span className="text-sm text-gray-300">
              {votedList?.total} addresses
            </span>
            <span className="text-sm text-gray-300">
              {" "}
              {votedList?.totalVotingPower &&
                formatCompactNumber(
                  formatEther(votedList?.totalVotingPower)
                )}{" "}
              votes
            </span>
          </div>

          <div className="space-y-4">
            {votedList?.votes && votedList.votes.length > 0 ? (
              votedList.votes.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      loading="lazy"
                      src="/profile-1.png"
                      alt="avatar"
                      className="w-8 h-8 rounded-full bg-white"
                    />
                    <span className="text-sm hidden md:flex font-medium">
                      {item.voter}
                    </span>
                    <span
                      title={item.voter}
                      className="text-sm md:hidden flex font-medium"
                    >
                      {item.voter &&
                        item.voter.slice(0, 6) +
                          "..." +
                          item.voter.slice(38, 42)}
                    </span>
                  </div>
                  <span
                    className={`text-sm ${
                      item.voteType == "Against"
                        ? "text-red-600"
                        : item.voteType == "For"
                        ? "text-green-600"
                        : "text-purple-600"
                    } font-semibold `}
                  >
                    {formatCompactNumber(formatEther(item.votingPower))}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-gray-400 text-sm text-center py-2">
                No votes yet
              </div>
            )}
          </div>

          {/* <div className="mt-4 text-center">
          <button className="text-sm text-blue-400 hover:underline">
            View all
          </button>
        </div> */}
        </div>
      </div>
    </>
  );
};

export default Voted;
