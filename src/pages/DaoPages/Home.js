import React, { useEffect, useState } from "react";
import { reactIcons } from "../../utils/icons";
import Dashboard from "../../components/DAO/Dashboard";
import Card from "../../components/DAO/Cards";
import ProposalTable from "../../components/DAO/ProposalTable";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import stakehub from "./abi/stakehub.json";
import govtoken from "./abi/govtoken.json";
import bscgovernorAbi from "./abi/bscgovernor.json";
import DelegateModal from "../../components/modals/DelegateModal";
import VotingPower from "../../components/modals/VotingPower";
import {
  useAccount,
  useConnectorClient,
  useDisconnect,
  usePublicClient
} from "wagmi";
import { contractAddress } from "../../utils/env";
import {
  BaseError,
  ContractFunctionRevertedError,
  formatEther,
  getContract,
  parseEther
} from "viem";
import { waitForTransactionReceipt, writeContract } from "viem/actions";
import ContractDetails from "../../components/modals/ContractDetails";
import DelegatesCard from "../../components/DAO/DelegatesCard";
import ProfileCard from "../../components/DAO/ProfileCard";
import Spinner from "../../components/loaders/Spinner";
import { daoGetReq, getAuthReq } from "../../utils/apiHandlers";

const Home = () => {
  const navigate = useNavigate();
  const publicClient = usePublicClient();
  const { disconnect } = useDisconnect();
  const [nodeList, setNodeList] = useState([]);
  const [sentToken, setSentToken] = useState(0);
  const { address, isConnected } = useAccount();
  const [threshold, setThreshold] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingDelegates, setIsLoadingDelegates] = useState(false);
  const [isLoadingVP, setIsLoadingVP] = useState(false);
  const { data: walletClient } = useConnectorClient();
  const [votingPower, setVotingPower] = useState("0");
  const [allProposals, setAllProposals] = useState([]);
  const [votingDelay, setVotingDelay] = useState(null);
  const [votingPeriod, setVotingPeriod] = useState(null);
  const [walletBalance, setWalletBalance] = useState("0");
  const [deleGationType, setdelegationType] = useState("");
  const [contractModal, setContractModal] = useState(false);
  const [operatorAddress, setOperatorAddress] = useState({});
  const [totalGovSupply, setTotalGovSupply] = useState(null);
  const [govTokenBalance, setGovTokenBalance] = useState("0");
  const [addressForVoting, setAddressForVoting] = useState("");
  const [openDelegateModal, setOpenDelegateModal] = useState(false);
  const [openVotingPowerModal, setOpenVotingPowerModal] = useState(false);

  const getAllAddresses = async () => {
    setIsLoading(true);
    const res = await getAuthReq("/nodes/all");
    const { status, data } = res;
    if (status) {
      setIsLoading(false);
      const nodeData = [...(data?.data || [])].sort(
        (a, b) => Number(a.id) - Number(b.id)
      );
      const updateList = nodeData?.map((item) => ({
        label: item.index,
        value: item.operator
      }));
      setNodeList(updateList);
    }
  };
  useEffect(() => {
    getAllAddresses();
  }, []);

  useEffect(() => {
    if (walletClient && publicClient && contractAddress?.GOV_TOKEN_ADDR) {
      fetchTotalGovSupply();
    } else {
      console.warn(
        "Dependencies missing: walletClient, publicClient, or GOV_TOKEN_ADDR"
      );
    }
    //eslint-disable-next-line
  }, [walletClient, publicClient]);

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

  const getProposals = async () => {
    setIsLoading(true);
    const res = await daoGetReq("/proposal/all");
    const { status, data } = res;
    if (status) {
      setIsLoading(false);
      const formattedData = data?.data
        .map((item, index) => {
          return {
            ...item,
            details: JSON.parse(item.description),
            srNumber: index + 1
          };
        })
        .slice(0, 5);
      setAllProposals(formattedData);
    } else {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProposals();
  }, []);

  useEffect(() => {
    const fetchGovernorSettings = async () => {
      try {
        if (!contractAddress) return;
        const delay = await publicClient.readContract({
          address: contractAddress?.GOVERNOR_ADDR,
          abi: bscgovernorAbi,
          functionName: "votingDelay"
        });
        const period = await publicClient.readContract({
          address: contractAddress?.GOVERNOR_ADDR,
          abi: bscgovernorAbi,
          functionName: "votingPeriod"
        });
        setVotingDelay(delay);
        setVotingPeriod(period);
      } catch (error) {
        console.error("Error fetching Governor settings:", error);
      }
    };
    fetchGovernorSettings();
  }, [publicClient]);

  const bscContract = getContract({
    address: contractAddress?.GOVERNOR_ADDR,
    abi: bscgovernorAbi,
    client: publicClient
  });

  const fetchThreshold = async () => {
    try {
      const value = await bscContract.read.proposalThreshold();
      setThreshold(value);
    } catch (error) {
      console.error("Error fetching proposal threshold:", error);
    }
  };

  const fetchGovBalance = async () => {
    try {
      const userAddress = walletClient.account?.address;
      if (!userAddress) return toast.error(" Wallet not connected");
      const balance = await publicClient.readContract({
        address: contractAddress?.GOV_TOKEN_ADDR,
        abi: govtoken,
        functionName: "balanceOf",
        args: [userAddress]
      });
      setGovTokenBalance(balance);
    } catch (error) {
      console.error(" Error fetching GovToken balance:", error);
    }
  };

  const fetchWalletBalance = async () => {
    try {
      const userAddress = walletClient.account?.address;
      if (!userAddress) return;
      const balance = await publicClient.getBalance({
        address: userAddress
      });
      setWalletBalance(balance);
    } catch (error) {
      console.error("Error fetching wallet balance:", error);
    }
  };

  const fetchVotingPower = async () => {
    try {
      const userAddress = walletClient.account?.address;
      if (!userAddress) return;
      const votes = await publicClient.readContract({
        address: contractAddress?.GOV_TOKEN_ADDR,
        abi: govtoken,
        functionName: "getVotes",
        args: [userAddress]
      });
      setVotingPower(votes);
    } catch (error) {
      console.error("Error fetching voting power:", error);
    }
  };

  useEffect(() => {
    fetchGovBalance();
    fetchVotingPower();
    fetchWalletBalance();
    fetchThreshold();
  }, [walletClient]);

  const handleBecomeDelegates = async () => {
    try {
      setIsLoadingDelegates(true);
      const userAddress = walletClient.account?.address;
      if (!userAddress) {
        toast.error("Wallet not connected.");
        setIsLoadingDelegates(false);
        return;
      }
      const { request } = await publicClient.simulateContract({
        account: userAddress,
        address: contractAddress?.STAKE_HUB_ADDR,
        abi: stakehub,
        functionName: "delegate",
        args: [operatorAddress?.value, false],
        value: parseEther(sentToken)
      });
      const txHash = await writeContract(walletClient, request);
      const receipt = await waitForTransactionReceipt(walletClient, {
        hash: txHash
      });
      if (receipt?.status === "success") {
        fetchGovBalance();
        toast.success("Stake confirmed!");
        setOpenDelegateModal(false);
        setSentToken(0);
        setOperatorAddress({});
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
      setIsLoadingDelegates(false);
    }
  };

  const handleVotingPower = async () => {
    try {
      setIsLoadingVP(true);
      const userAddress = walletClient.account?.address;
      if (!userAddress) {
        toast.error("Wallet not connected.");
        setIsLoadingVP(false);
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
        fetchVotingPower();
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
      setIsLoadingVP(false);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      if (!address && !isConnected) {
        navigate("/portal/dao/login");
      }
    }, 1000);
  }, [address, isConnected]);

  const handleCopy = (address) => {
    navigator.clipboard.writeText(address);
    toast.success("Copied !!");
  };

  const handleDisConnect = () => {
    disconnect();
    localStorage.removeItem("daoWalletAddress");
    setTimeout(() => {
      navigate("/portal/dao/login");
    }, 1000);
  };

  return (
    <>
      {isLoading && <Spinner />}
      <div className="  text-sm font-rubik">
        <div className="grid grid-cols-1 md:my-5    lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Dashboard totalGovSupply={totalGovSupply} />
            <div className="space-y-6 block  lg:hidden mt-5">
              <ProfileCard
                address={address}
                votingPower={formatEther(votingPower)}
                govTokenBalance={formatEther(govTokenBalance)}
                handleDisConnect={handleDisConnect}
                handleCopy={handleCopy}
                setOpenDelegateModal={setOpenDelegateModal}
                setOpenVotingPowerModal={setOpenVotingPowerModal}
                reactIcons={reactIcons}
              />
            </div>
            <Card totalNodes={nodeList?.length || 0} />
            <div>
              <div className="flex justify-between ">
                <div className="relative w-max  items-center  flex gap-2">
                  <button className="px-5 py-2  bg-[#a60101]  rounded-t-lg text-sm font-semibold text-white transition-colors duration-200">
                    Proposals
                  </button>
                  <button
                    onClick={() => navigate("/portal/dao/proposal-form")}
                    title="New Proposal"
                    className="border border-red-600  button-gradient-bg  justify-center   text-white text-sm font-medium h-7 w-7 rounded-full flex items-center gap-1"
                  >
                    <span className="text-xl">+ </span>
                  </button>
                </div>

                <div
                  onClick={() => navigate("/portal/dao/proposal-list")}
                  className="px-2 md:px-4   flex h-8 items-center cursor-pointer border border-red-600  button-gradient-bg rounded-[8px] shadow-sm md:text-sm text-12 font-semibold text-white"
                >
                  See all
                </div>
              </div>
              <ProposalTable allProposals={allProposals} />
            </div>
            <DelegatesCard />
          </div>
          <div className="space-y-6    lg:mt-[58px]">
            <div className="hidden lg:block">
              <ProfileCard
                address={address}
                votingPower={formatEther(votingPower)}
                govTokenBalance={formatEther(govTokenBalance)}
                handleDisConnect={handleDisConnect}
                handleCopy={handleCopy}
                setOpenDelegateModal={setOpenDelegateModal}
                setOpenVotingPowerModal={setOpenVotingPowerModal}
                reactIcons={reactIcons}
              />
            </div>
            <div className="border border-red-600 rounded-xl p-4 bg-black  w-full ">
              <div
                onClick={() => setContractModal(true)}
                className="flex items-center cursor-pointer justify-between md:w-[85%] w-full mx-auto bg-black border border-[#DFD3D380] px-3 py-2 rounded-[25px] shadow-sm "
              >
                <div className="flex items-center gap-3">
                  <img
                    loading="lazy"
                    src="/code-img.png"
                    alt="icon"
                    className="h-5 w-5"
                  />
                  <span className="text-sm font-medium text-white">
                    Contracts and parameters
                  </span>
                </div>
                <span className="text-white text-lg">
                  {reactIcons?.rightarrow}
                </span>
              </div>
            </div>
          </div>
        </div>
        {openDelegateModal && (
          <DelegateModal
            open={openDelegateModal}
            setOpen={setOpenDelegateModal}
            setOperatorAddress={setOperatorAddress}
            setSentToken={setSentToken}
            walletBalance={walletBalance}
            operatorAddress={operatorAddress}
            sentToken={sentToken}
            threshold={threshold}
            handleBecomeDelegates={handleBecomeDelegates}
            govTokenBalance={govTokenBalance}
            fetchTotalGovSupply={fetchTotalGovSupply}
            nodeList={nodeList}
            isLoading={isLoadingDelegates}
          />
        )}
        {openVotingPowerModal && (
          <VotingPower
            open={openVotingPowerModal}
            setOpen={setOpenVotingPowerModal}
            setAddressForVoting={setAddressForVoting}
            addressForVoting={addressForVoting}
            handleVotingPower={handleVotingPower}
            address={address}
            deleGationType={deleGationType}
            setdelegationType={setdelegationType}
            isLoading={isLoadingVP}
            setIsLoading={setIsLoadingVP}
            votingPower={formatEther(votingPower)}
          />
        )}

        {contractModal && (
          <ContractDetails
            open={contractModal}
            setOpen={setContractModal}
            delay={votingDelay.toString()}
            period={votingPeriod.toString()}
            threshold={threshold}
            totalGovSupply={totalGovSupply}
          />
        )}
      </div>
    </>
  );
};

export default Home;
