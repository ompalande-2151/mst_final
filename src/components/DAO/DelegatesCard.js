import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { reactIcons } from "../../utils/icons";
import { daoGetReq } from "../../utils/apiHandlers";
import Spinner from "../loaders/Spinner";
import { formatCompactNumber } from "../../utils/constants";
import { formatEther } from "viem";

const DelegatesCard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [deleGatesList, setDelegatesList] = useState([]);

  const getDelegates = async () => {
    setIsLoading(true);
    const res = await daoGetReq("/delegate");
    const { status, data } = res;
    if (status) {
      setIsLoading(false);
      const formattedData = data?.data
        .map((item) => ({
          ...item,
          formattedVotingPower: formatCompactNumber(
            Number(formatEther(item.voting_power))
          )
        }))
        .slice(0, 3);
      setDelegatesList(formattedData);
    } else {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    getDelegates();
  }, []);

  const delegates = ["/profile-1.png", "/profile-2.png", "/profile-3.png"];
  return (
    <>
      {isLoading && <Spinner />}
      <div className="mt-6">
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-semibold text-18 text-white">Rising Delegates</h2>
          <button
            className="px-2 md:px-4   flex h-8 items-center cursor-pointer border border-red-600  button-gradient-bg rounded-[8px] shadow-sm md:text-sm text-12 font-semibold text-white"
            onClick={() => navigate("/portal/dao/delegates")}
            // className="text-sm text-blue-600 cursor-pointer"
          >
            See all
          </button>
        </div>
        <div className="grid grid-cols-1 mt-3 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {deleGatesList && deleGatesList.length > 0 ? (
            deleGatesList.map((item, index) => (
              <div
                key={index}
                className="deep-gradient-bg border border-red-600 rounded-xl p-4 flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <img
                    loading="lazy"
                    src={delegates[index]}
                    alt="avatar"
                    className="h-10 w-10 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-sm cursor-pointer text-gray-400">
                      {item.address &&
                        item.address.slice(0, 6) +
                          "..." +
                          item.address.slice(38, 42)}
                    </p>
                    <p className="text-sm text-white">
                      {typeof item.formattedVotingPower === "number" &&
                      !Number.isInteger(item.formattedVotingPower)
                        ? item.formattedVotingPower.toFixed(4)
                        : item.formattedVotingPower}{" "}
                      govToken
                    </p>
                  </div>
                </div>
                <span className="text-[22px] text-white">
                  {reactIcons?.goArrow}
                </span>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 mt-4">
              No delegates available
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default DelegatesCard;
