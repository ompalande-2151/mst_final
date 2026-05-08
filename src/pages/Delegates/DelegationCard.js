import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useConnectorClient, usePublicClient } from "wagmi";
import govtoken from "./../DaoPages/abi/govtoken.json";
import { contractAddress } from "../../utils/env";
import { waitForTransactionReceipt, writeContract } from "viem/actions";
import { BaseError, ContractFunctionRevertedError } from "viem";
import VotingPower from "../../components/modals/VotingPower";

function DelegationCard({ item }) {
  const navigate = useNavigate();
  const publicClient = usePublicClient();
  const { data: walletClient } = useConnectorClient();
  const [addressForVoting, setAddressForVoting] = useState("");
  const [deleGationType, setdelegationType] = useState("myself");
  const [openVotingPowerModal, setOpenVotingPowerModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleVotingPower = async () => {
    try {
      setIsLoading(true);
      const userAddress = walletClient.account?.address;
      if (!userAddress) {
        toast.error("Wallet not connected.");
        setIsLoading(false);
        return;
      }
      const { request } = await publicClient.simulateContract({
        account: userAddress,
        address: contractAddress?.GOV_TOKEN_ADDR,
        abi: govtoken,
        functionName: "delegate",
        args: [addressForVoting]
      });
      const txHash = await writeContract(walletClient, request);
      const receipt = await waitForTransactionReceipt(walletClient, {
        hash: txHash
      });
      if (receipt?.status === "success") {
        toast.success("Delegation confirmed!");
        setdelegationType("");
        setOpenVotingPowerModal(false);
      }
    } catch (error) {
      if (error instanceof BaseError) {
        const revertError = error.walk(
          (err) => err instanceof ContractFunctionRevertedError
        );
        if (revertError instanceof ContractFunctionRevertedError) {
          const errorName = revertError.data?.errorName ?? "";
          toast.dismiss();
          toast.error(errorName);
        } else {
          toast.dismiss();
          toast.error(error);
        }
      } else {
        console.error("Error publishing proposal:", error);
      }
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <div className=" border max-h-[222px] border-red-800 rounded-lg w-full">
        <div className="p-4 deep-gradient-bg rounded-t-lg ">
          {/* Top Row */}
          <div className="flex items-center justify-between mb-4">
            <span className="flex items-center gap-1 text-xs bg-white text-[#942C2C] px-3 py-1 rounded-full">
              <span className="w-2 h-2 bg-[#942C2C] rounded-full"></span>
              {Number(item?.formattedVotingPower) < 1000
                ? Number(item?.formattedVotingPower).toFixed(4)
                : item?.formattedVotingPower}{" "}
              govToken
            </span>
            {/* <button className="w-8 h-8 border border-[#A60101] rounded-full flex items-center justify-center text-white hover:bg-white/10">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.03 4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3.16 4.87a4.28 4.28 0 0 0 1.32 5.7A4.24 4.24 0 0 1 2.8 9v.05a4.28 4.28 0 0 0 3.44 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 3.99 2.96A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.18-.01-.36-.02-.54A8.7 8.7 0 0 0 24 4.56a8.5 8.5 0 0 1-2.54.7z" />
              </svg>
            </button> */}
          </div>

          {/* Middle Row */}
          <div className="flex items-center gap-3 mb-6">
            <img
              loading="lazy"
              src="/profile-1.png"
              alt="avatar"
              className="w-10 h-10 rounded-full bg-white"
            />
            <div>
              <p
                // onClick={() => navigate("/portal/dao/delegate-detail/" + "2")}
                className="text-white text-lg font-semibold cursor-pointer"
              >
                {item.address &&
                  item.address.slice(0, 6) + "..." + item.address.slice(38, 42)}
              </p>
              {/* <p className="text-base text-gray-300">No bio provided</p> */}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-red-800 p-4 bg-black rounded-b-lg">
          <p className="text-sm text-white">Trusted by 0 accounts</p>
          <button
            onClick={() => {
              setAddressForVoting(item.address);
              setOpenVotingPowerModal(true);
            }}
            className="border border-[#A60101] button-gradient-bg text-white text-sm px-4 py-1 rounded-md "
          >
            Delegate
          </button>
        </div>
      </div>
      {openVotingPowerModal && (
        <VotingPower
          open={openVotingPowerModal}
          setOpen={setOpenVotingPowerModal}
          setAddressForVoting={setAddressForVoting}
          addressForVoting={addressForVoting}
          handleVotingPower={handleVotingPower}
          address={""}
          deleGationType={deleGationType}
          setdelegationType={setdelegationType}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          votingPower={0}
        />
      )}
    </>
  );
}

export default DelegationCard;
