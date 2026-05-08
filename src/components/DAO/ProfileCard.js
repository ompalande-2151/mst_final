import React from "react";
import { formatEther } from "viem";
import { formatCompactNumber } from "../../utils/constants";

export default function ProfileCard({
  address,
  votingPower,
  govTokenBalance,
  handleDisConnect,
  handleCopy,
  setOpenDelegateModal,
  setOpenVotingPowerModal,
  reactIcons
}) {
  const formattedBalance = (balance) => {
    return Number(balance) < 1000
      ? Number(balance).toFixed(4)
      : formatCompactNumber(balance);
  };

  return (
    <div className="bg-black border border-red-600 rounded-xl px-4 pb-4 pt-3 w-full space-y-4 shadow-sm">
      {/* Heading */}
      <div className="flex border-b pb-2 border-red-600 justify-between">
        <h2 className="text-sm font-semibold text-white">My voting power</h2>
        <h2
          title="Disconnect Wallet"
          onClick={handleDisConnect}
          className="text-24 cursor-pointer font-semibold text-red-600"
        >
          {reactIcons.disconnect}
        </h2>
      </div>

      {/* Avatar + Address */}
      <div className="flex items-center gap-3">
        <img
          loading="lazy"
          src="/profile-1.png"
          alt="avatar"
          className="h-10 w-10 rounded-full"
        />
        <div>
          <p className="font-semibold text-sm text-white">
            {address && `${address.slice(0, 6)}...${address.slice(38, 42)}`}
          </p>
          <p className="text-xs flex text-gray-500">
            {address && `${address.slice(0, 6)}...${address.slice(38, 42)}`}
            <span
              className="px-3 cursor-pointer text-[14px] text-white h-full"
              onClick={() => handleCopy(address)}
              title="Copy Address"
            >
              {reactIcons.copy}
            </span>
          </p>
        </div>
      </div>

      <div className="">
        {/* Voting Info */}
        {/* {votingPower != 0 ? (
        ""
      ) : ( */}

        <div className="flex mb-1 gap-1">
          <p className="text-sm text-white">Gov Token: –</p>
          <p className="text-sm font-semibold text-red-700">
            {formattedBalance(govTokenBalance)} govToken
            {govTokenBalance == 0 && " not delegated"}
          </p>
        </div>
        {/* )} */}
        {votingPower != 0 && (
          <div className="flex gap-1">
            <p className="text-sm text-white">Voting Power: –</p>
            <p className="text-sm font-semibold text-red-700">
              {formattedBalance(votingPower)} govToken
            </p>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="space-y-2">
        <button
          onClick={() => setOpenDelegateModal(true)}
          className="w-full bg-red-600 text-white font-medium py-2 rounded-md hover:bg-red-700"
        >
          Stake
        </button>
        <button
          onClick={() => setOpenVotingPowerModal(true)}
          className="w-full border border-red-600 text-white font-medium py-2 rounded-md"
        >
          Delegate
        </button>
        {/* <button className="w-full border border-red-600 text-white font-medium py-2 rounded-md">
          View details
        </button> */}
      </div>
    </div>
  );
}
