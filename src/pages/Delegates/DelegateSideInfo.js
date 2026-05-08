import React, { useEffect, useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { formatEther, getContract } from "viem";
import govtoken from "./../DaoPages/abi/govtoken.json";
import bscgovernorAbi from "./../DaoPages/abi/bscgovernor.json";
import { contractAddress } from "../../utils/env";
import { useConnectorClient, usePublicClient } from "wagmi";
import { toast } from "react-toastify";
import { formatCompactNumber } from "../../utils/constants";

function DelegateSideInfo() {
  const publicClient = usePublicClient();
  const { data: walletClient } = useConnectorClient();
  const [totalGovSupply, setTotalGovSupply] = useState(null);
  const [threshold, setThreshold] = useState(null);
  const bscContract = getContract({
    address: contractAddress?.GOVERNOR_ADDR,
    abi: bscgovernorAbi,
    client: publicClient
  });

  useEffect(() => {
    const fetchTotalGovSupply = async () => {
      try {
        const userAddress = walletClient?.account?.address;
        if (!userAddress) {
          toast.error("Wallet not connected");
          return;
        }
        const total = await publicClient.readContract({
          address: contractAddress?.GOV_TOKEN_ADDR,
          abi: govtoken,
          functionName: "totalSupply"
        });
        const formattedTotal = formatEther(total);
        setTotalGovSupply(Math.round(formattedTotal));
      } catch (error) {
        toast.error("Failed to fetch total supply");
      }
    };

    if (walletClient && publicClient && contractAddress?.GOV_TOKEN_ADDR) {
      fetchTotalGovSupply();
    } else {
      console.warn(
        "Dependencies missing: walletClient, publicClient, or GOV_TOKEN_ADDR"
      );
    }
  }, [walletClient, publicClient]);

  const fetchThreshold = async () => {
    try {
      const value = await bscContract.read.proposalThreshold();
      setThreshold(value);
    } catch (error) {
      console.error("Error fetching proposal threshold:", error);
    }
  };

  useEffect(() => {
    fetchThreshold();
  }, []);
  return (
    <div className="space-y-4">
      <div className=" border border-red-800 rounded-lg w-full">
        <div className="p-4  rounded-t-lg ">
          {/* Who are the delegates? */}
          <div className="mb-4">
            <p className="font-semibold text-20 text-white mb-2">
              Who are the delegates?
            </p>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <p className="text-white leading-[22px] text-16">
              Delegates create and vote on proposals. Token holders can update
              their delegate at any time.
            </p>
          </div>
        </div>

        {/* Bottom Row */}
        {/* <div className="flex items-center justify-between border-t border-red-800 p-4">
          <p className="text-sm text-white"></p>
          <button className="border border-[#A60101] button-gradient-bg text-white text-sm px-4 py-1 rounded-md flex items-center gap-1">
            Learn more
            <FaExternalLinkAlt />
          </button>
        </div> */}
      </div>

      {/* Final Votes */}

      {/* Details */}
      <p className="font-semibold text-xl text-white mt-2">Details</p>
      <div className="bg-[#111] border border-red-800 rounded-lg p-4 text-sm">
        {/* <p className="font-semibold text-white mb-2">Details</p> */}
        <div className="space-y-1 text-white text-xs">
          <p className="flex justify-between py-1">
            <span className="text-[#FABABA]">Total Supply</span>
            <span className="text-white">
              {formatCompactNumber(totalGovSupply)}
            </span>
          </p>

          <p className="flex justify-between py-1">
            <span className="text-[#FABABA]">Proposal Threshold</span>
            <span className="text-white">
              {threshold && formatEther(threshold)}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default DelegateSideInfo;
