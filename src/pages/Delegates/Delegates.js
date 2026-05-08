import React, { useCallback, useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { reactIcons } from "../../utils/icons";
import DelegationCard from "./DelegationCard";
import DelegateSideInfo from "./DelegateSideInfo";
import { useNavigate } from "react-router-dom";
import Spinner from "../../components/loaders/Spinner";
import { formatEther } from "viem";
import { daoGetReq } from "../../utils/apiHandlers";
import { formatCompactNumber } from "../../utils/constants";
import { debounce } from "lodash";

function Delegates() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [deleGatesList, setDelegatesList] = useState([]);
  const getDelegates = async (searchQuery) => {
    setIsLoading(true);
    const url = searchQuery ? `/delegate?search=${searchQuery}` : "/delegate";
    const res = await daoGetReq(url);
    const { status, data } = res;
    if (status) {
      const formattedData = data?.data.map((item) => ({
        ...item,
        formattedVotingPower: formatCompactNumber(
          Number(formatEther(item.voting_power))
        )
      }));
      setDelegatesList(formattedData);
    }
    setIsLoading(false);
  };

  const debouncedGetDelegates = useCallback(
    debounce((searchQuery) => {
      getDelegates(searchQuery);
    }, 700),
    []
  );

  useEffect(() => {
    debouncedGetDelegates(search);
    return () => {
      debouncedGetDelegates.cancel();
    };
  }, [search]);

  return (
    <>
      {isLoading && <Spinner />}
      <div className=" text-white  sm:p-6">
        {/* Filter Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#A60101]">
          {/* Filter Options */}
          {/* <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 w-full lg:w-auto">
            <div className="relative w-full md:w-64">
              <span className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white pointer-events-none z-10">
                {reactIcons.arrowDown}
              </span>
              <select className="bg-black border border-[#A60101] text-white px-4 py-2 pr-10 rounded-lg text-sm w-full appearance-none">
                <option>Areas | All Focus Areas</option>
                <option>Public Goods</option>
                <option>Decentralization</option>
                <option>Treasury Management</option>
                <option>Working Groups</option>
                <option>Grants Programs</option>
                <option>Community Outreach</option>
                <option>Protocol</option>
              </select>
            </div>

            <div className="relative w-full md:w-64">
              <span className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white pointer-events-none z-10">
                {reactIcons.arrowDown}
              </span>
              <select className="bg-black border border-[#A60101] text-white px-4 py-2 rounded-lg text-sm w-full">
                <option>Delegates | All Delegates</option>
                <option>Active delegates</option>
              </select>
            </div>

            <div className="relative w-full md:w-64">
              <span className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white pointer-events-none z-10">
                {reactIcons.arrowDown}
              </span>
              <select className="bg-black border border-[#A60101] text-white px-4 py-2 rounded-lg text-sm w-full">
                <option>Sort by | Voting Power</option>
                <option>Sort by: Received Delegations</option>
                <option>Sort by: Random</option>
              </select>
            </div>
          </div> */}

          <div className="flex  items-center gap-2 justify-start ">
            <button
              onClick={() => {
                navigate(-1);
              }}
              className="w-10 h-10 flex-center text-white bg-common rounded-full text-3xl hidden lg:flex"
            >
              {reactIcons.arrowleft}
            </button>{" "}
            <h1 className="text-3xl font-semibold  text-white">Delegates</h1>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Enter address"
              className="w-full bg-black border border-[#A60101] text-white pl-10 pr-4 py-2 rounded-lg text-sm placeholder:text-gray-400"
            />
            <FiSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-red-600" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mx-0 md:mx-40 mb-4 items-stretch">
          {/* Cards Section */}
          <div className="w-full flex md:hidden lg:w-[340px] flex-shrink-0 h-full">
            <DelegateSideInfo />
          </div>
          <div className="w-full">
            <h3 className="text-xl flex md:hidden font-semibold  text-white mb-4">
              Delegates
            </h3>
            <div className="grid grid-cols-1 w-full h-auto md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 flex-1">
              {deleGatesList && deleGatesList.length > 0 ? (
                deleGatesList.map((item, index) => (
                  <DelegationCard item={item} key={index} />
                ))
              ) : (
                <>
                  {!isLoading && (
                    <div className="col-span-full text-center text-gray-400 mt-4">
                      No delegates available
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Sidebar with full height match */}
          <div className="w-full md:flex hidden lg:w-[340px] flex-shrink-0 h-full">
            <DelegateSideInfo />
          </div>
        </div>

        {/* Right Sidebar */}
      </div>
    </>
  );
}

export default Delegates;
