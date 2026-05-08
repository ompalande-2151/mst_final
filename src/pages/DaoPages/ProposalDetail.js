import React, { useEffect, useRef, useState } from "react";
import { FaCopy, FaCalendarAlt, FaRegCopy } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";
import { BiShareAlt } from "react-icons/bi";
import { TbWorldWww } from "react-icons/tb";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { FiExternalLink } from "react-icons/fi";
import { LuCheckCheck } from "react-icons/lu";
import { MdDateRange, MdOutlineCheck } from "react-icons/md";
import { RiFileSettingsLine } from "react-icons/ri";
import { reactIcons } from "../../utils/icons";
import { useNavigate, useParams } from "react-router-dom";
import RadialBarChart from "./RadialBarChart";
import { toast } from "react-toastify";
import { contractAddress } from "../../utils/env";
import bscgovernorAbi from "./abi/bscgovernor.json";
import { useConnectorClient, usePublicClient } from "wagmi";
import { waitForTransactionReceipt, writeContract } from "viem/actions";
import {
  BaseError,
  ContractFunctionRevertedError,
  formatEther,
  getContract,
  keccak256,
  toBytes
} from "viem";
import Spinner from "../../components/loaders/Spinner";
import moment from "moment";
import { daoGetReq } from "../../utils/apiHandlers";
import {
  formatCompactNumber,
  isProposalTimeChecker,
  LiveSvg,
  parseVotingPower
} from "../../utils/constants";
import parse from "html-react-parser";
import govtoken from "./abi/govtoken.json";
import Voted from "./Voted";
import TimeLineChart from "./TimeLineChart";
import Loader from "../../components/loaders/Loader";
import { handleBlockChainError } from "../../components/handleBlockChainError";

const proposalStates = [
  "Pending",
  "Active",
  "Canceled",
  "Defeated",
  "Succeeded",
  "Queued",
  "Expired",
  "Executed"
];

function ProposalDetail() {
  const navigate = useNavigate();
  const tabs = ["Bubble", "TimeLine", "Voted"];
  const [selectedTab, setSelectedTab] = useState("Bubble");
  const publicClient = usePublicClient();
  const { id, proposalId } = useParams();
  const [curentStatus, setCurrentStatus] = useState("");
  const [quorum, setQuorum] = useState(null);
  const [hasVoated, setHasVoated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { data: walletClient } = useConnectorClient();
  const [timeLineData, setTimeLineData] = useState([]);
  const [isLoadingVote, setIsLoadingVote] = useState("");
  const [singleProposals, setSingleProposals] = useState({});
  const [totalGovSupply, setTotalGovSupply] = useState(null);
  const [isLoadingCancel, setIsLoadingCancel] = useState(false);
  const [isLoadingQueue, setIsLoadingQueue] = useState(false);
  const [isLoadingExecute, setIsLoadingExecute] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setSelectedTab("Bubble");
    }, 1500);
  }, []);

  const bscContract = getContract({
    address: contractAddress?.GOVERNOR_ADDR,
    abi: bscgovernorAbi,
    client: publicClient
  });

  useEffect(() => {
    if (
      !walletClient ||
      !publicClient ||
      !contractAddress?.GOVERNOR_ADDR ||
      !singleProposals?.start_block
    ) {
      console.log(
        "Dependencies missing: walletClient, publicClient, GOVERNOR_ADDR, or start_block"
      );
      return;
    }

    const fetchQuorum = async () => {
      try {
        const userAddress = walletClient.account?.address;
        if (!userAddress) {
          toast.error("Wallet not connected.");
          return;
        }
        const quorum = await publicClient.readContract({
          address: contractAddress.GOVERNOR_ADDR,
          abi: bscgovernorAbi,
          functionName: "quorum",
          args: [singleProposals.start_block]
        });

        const formattedTotal = formatEther(quorum);
        setQuorum(formattedTotal);
      } catch (error) {
        console.error(error);
      }
    };

    fetchQuorum();
  }, [
    walletClient,
    publicClient,
    contractAddress,
    singleProposals?.start_block
  ]);

  useEffect(() => {
    if (
      !walletClient ||
      !publicClient ||
      !contractAddress?.GOVERNOR_ADDR ||
      !singleProposals?.start_block
    ) {
      return;
    }
    const fetchTotalGovSupply = async () => {
      try {
        const userAddress = walletClient?.account?.address;
        if (!userAddress) {
          toast.error("Wallet not connected.");
          return;
        }
        const totalSupply = await publicClient.readContract({
          address: contractAddress?.GOV_TOKEN_ADDR,
          abi: govtoken,
          functionName: "getPastTotalSupply",
          args: [singleProposals?.start_block]
        });

        const formattedTotal = formatEther(totalSupply);
        setTotalGovSupply(formattedTotal);
      } catch (error) {
        console.error("Error fetching GovToken totalSupply:", error);
        // toast.error("Failed to fetch total supply");
      }
    };

    fetchTotalGovSupply();
  }, [
    walletClient,
    publicClient,
    contractAddress,
    singleProposals?.start_block
  ]);

  const getSingleProposals = async () => {
    const res = await daoGetReq(`/proposal/${id}`);
    const { status, data } = res;
    if (status) {
      const formattedData = data.map((item) => {
        const delay = +item.voting_delay * 3;
        const period = (+item.voting_delay + +item.voting_period) * 3;
        const created = moment(item.proposal_created);
        return {
          ...item,
          details: JSON.parse(item.description),
          voting_start: created.clone().add(delay, "seconds").toISOString(),
          voting_end: created.clone().add(period, "seconds").toISOString()
        };
      });
      setSingleProposals(formattedData[0]);
    }
  };

  useEffect(() => {
    getSingleProposals();
  }, []);

  useEffect(() => {
    if (!singleProposals) return;
    if (moment().isBefore(moment(singleProposals.voting_end))) {
      const interval = setInterval(() => {
        getSingleProposals();
      }, 1000);
      return () => clearInterval(interval); // clear on unmount
    }
  }, [singleProposals?.voting_end]);

  const statuses = [
    {
      label: "Published onchain",
      completed: singleProposals?.onchain_proposal_id ? true : false,
      date: moment(singleProposals?.proposal_created).format(
        "ddd MMM DD, hh:mm a"
      ),
      user:
        singleProposals?.user_address &&
        singleProposals?.user_address.slice(0, 7) + "..."
    },
    {
      label: isProposalTimeChecker(singleProposals?.voting_start)
        ? "Voting period started"
        : "Voting period start",
      completed:
        isProposalTimeChecker(singleProposals?.voting_start) ||
        curentStatus == "Canceled",
      date: moment(singleProposals?.voting_start).format("ddd MMM DD, hh:mm a")
    },
    {
      label: isProposalTimeChecker(singleProposals?.voting_end)
        ? "Voting period ended"
        : "Voting period end",
      completed:
        isProposalTimeChecker(singleProposals?.voting_end) ||
        curentStatus == "Canceled",
      date: moment(singleProposals?.voting_end).format("ddd MMM DD, hh:mm a")
    },
    {
      label: `Proposal ${curentStatus}`,
      completed:
        (isProposalTimeChecker(singleProposals?.status_updated_at) &&
          isProposalTimeChecker(singleProposals?.voting_end)) ||
        curentStatus == "Canceled",
      date: moment(singleProposals?.status_updated_at).format(
        "ddd MMM DD, hh:mm a"
      )
    }
  ];

  const handleVote = async (support, isLoader) => {
    try {
      const userAddress = walletClient.account?.address;
      if (!userAddress) {
        toast.error("Wallet not connected.");
        return;
      }
      setIsLoadingVote(isLoader);
      const { request } = await publicClient.simulateContract({
        account: userAddress,
        address: contractAddress?.GOVERNOR_ADDR,
        abi: bscgovernorAbi,
        functionName: "castVote",
        args: [proposalId, support]
      });
      const txHash = await writeContract(walletClient, request);
      const receipt = await waitForTransactionReceipt(walletClient, {
        hash: txHash
      });
      if (receipt?.status === "success") {
        toast.success("Vote cast successfully!");
        checkIfVoted();
        setIsLoadingVote("");
        getSingleProposals();
      }
    } catch (error) {
      handleBlockChainError(error, "Error in vote casting");
    } finally {
      setIsLoadingVote("");
    }
  };

  const handleCopy = (address) => {
    navigator.clipboard.writeText(address);
    toast.success("Copied !!");
  };

  const getTimeLineData = async () => {
    setIsLoading(true);
    const res = await daoGetReq(`/proposal/votes-timeline/${id}`);
    const { status, data } = res;
    if (status) {
      setIsLoading(false);
      let total = 0n;
      const updatedVotes = data?.votes.map((vote) => {
        const power = formatEther(vote.votingPower);
        // total += power;
        return {
          ...vote,
          // totalVotingPower: parseVotingPower(total),
          votingPower: parseVotingPower(power)
        };
      });
      setTimeLineData(updatedVotes);
    } else {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getTimeLineData();
  }, []);

  //Vote %
  const totalVotes =
    Number(formatEther(singleProposals?.for_votes || 0)) +
    Number(formatEther(singleProposals?.against_votes || 0)) +
    Number(formatEther(singleProposals?.abstain_votes || 0));

  const totalVotesPercentage = (100 * totalVotes) / totalGovSupply;
  const progressWidth =
    totalVotesPercentage >= 1
      ? totalVotesPercentage.toFixed(1)
      : totalVotesPercentage === 0
      ? 0
      : totalVotesPercentage.toFixed(4);

  // Vote %
  const getVotePercentage = (votes) => {
    const value = Number(formatEther(votes || 0));
    const percentage = (100 * value) / totalGovSupply;
    if (percentage >= 1) return percentage.toFixed(1);
    if (percentage === 0) return 0;
    return percentage.toFixed(4);
  };

  const checkIfVoted = async () => {
    try {
      const userAddress = walletClient.account?.address;
      if (!userAddress) {
        toast.error("Wallet not connected.");
        return;
      }
      const voted = await bscContract.read.hasVoted([proposalId, userAddress]);
      setHasVoated(voted);
    } catch (error) {
      console.error("Error checking voting status:", error);
    }
  };

  const checkCurrentStatus = async () => {
    try {
      const currentStatus = await bscContract.read.state([proposalId]);
      setCurrentStatus(proposalStates[currentStatus]);
    } catch (error) {
      console.error("Error checking voting status:", error);
    }
  };

  useEffect(() => {
    if (proposalId) {
      checkCurrentStatus();
    }
  }, [proposalId]);

  useEffect(() => {
    checkIfVoted();
  }, [walletClient]);

  const handleCancelProposal = async () => {
    try {
      setIsLoadingCancel(true);
      const userAddress = walletClient.account?.address;
      if (!userAddress) {
        toast.error("Wallet not connected.");
        setIsLoadingCancel(false);
        return;
      }
      const { request } = await publicClient.simulateContract({
        account: userAddress,
        address: contractAddress?.GOVERNOR_ADDR,
        abi: bscgovernorAbi,
        functionName: "cancel",
        args: [proposalId]
      });
      const txHash = await writeContract(walletClient, request);
      const receipt = await waitForTransactionReceipt(walletClient, {
        hash: txHash
      });
      if (receipt?.status === "success") {
        toast.success("Proposal cancelled successfully!");
        getSingleProposals();
        checkCurrentStatus();
        // You can optionally refresh proposals list or UI here
      } else {
        toast.error("Failed to cancel proposal.");
      }
    } catch (error) {
      handleBlockChainError(error, "Error in cancel proposal");
    } finally {
      setIsLoadingCancel(false);
    }
  };

  const queueProposal = async () => {
    try {
      setIsLoadingQueue(true);
      const userAddress = walletClient.account?.address;
      if (!userAddress) {
        toast.error("Wallet not connected.");
        setIsLoadingQueue(false);
        return;
      }
      const descriptionBytes = toBytes(singleProposals?.description, "utf-8");
      const descriptionHash = keccak256(descriptionBytes);
      const calldatas = singleProposals?.actions.map((a) => a.calldata);
      const values = singleProposals?.actions.map((a) => a.value);
      const targets = singleProposals?.actions.map((a) => a.target);
      const { request } = await publicClient.simulateContract({
        account: userAddress,
        address: contractAddress?.GOVERNOR_ADDR,
        abi: bscgovernorAbi,
        functionName: "queue",
        args: [targets, values, calldatas, descriptionHash]
      });
      const txHash = await writeContract(walletClient, request);
      const receipt = await waitForTransactionReceipt(walletClient, {
        hash: txHash
      });
      if (receipt?.status === "success") {
        toast.success("Proposal queued successfully!");
        checkCurrentStatus();
      }
    } catch (error) {
      handleBlockChainError(error, "Error in proposal queue");
    } finally {
      setIsLoadingQueue(false);
    }
  };

  const executeProposal = async () => {
    try {
      setIsLoadingExecute(true);
      const userAddress = walletClient.account?.address;
      if (!userAddress) {
        toast.error("Wallet not connected.");
        setIsLoadingExecute(false);
        return;
      }
      const descriptionBytes = toBytes(singleProposals?.description, "utf-8");
      const descriptionHash = keccak256(descriptionBytes);
      const calldatas = singleProposals?.actions.map((a) => a.calldata);
      const values = singleProposals?.actions.map((a) => a.value);
      const targets = singleProposals?.actions.map((a) => a.target);
      const { request } = await publicClient.simulateContract({
        account: userAddress,
        address: contractAddress?.GOVERNOR_ADDR,
        abi: bscgovernorAbi,
        functionName: "execute",
        args: [targets, values, calldatas, descriptionHash]
      });
      const txHash = await writeContract(walletClient, request);
      const receipt = await waitForTransactionReceipt(walletClient, {
        hash: txHash
      });
      if (receipt?.status === "success") {
        toast.success("Proposal execute successfully!");
        checkCurrentStatus();
      }
    } catch (error) {
      handleBlockChainError(error, "Error in proposal execution");
    } finally {
      setIsLoadingExecute(false);
    }
  };

  return (
    <>
      {isLoading && <Spinner />}
      <div className="text-sm font-rubik">
        <div className="min-h-screen text-white font-sans ">
          <div className="straight-gradient-bg px-4 md:px-36 py-8 lg:py-12 border-b border-red-600">
            <div className="flex items-center gap-2 text-white text-base font-medium">
              <span
                onClick={() => navigate("/portal/dao")}
                className="text-[22px] cursor-pointer"
              >
                {reactIcons.home}
              </span>
              {reactIcons.rgtArrow}
              <span
                className="cursor-pointer"
                onClick={() => navigate("/portal/dao/proposal-list")}
              >
                Proposals
              </span>
              {reactIcons.rgtArrow}
              <span className="bg-custom-gradient px-4 py-1 rounded-xl">
                Proposal Details
              </span>
            </div>

            {/* Title and Actions */}
            <div className="flex mt-2 flex-col md:flex-row justify-between items-start md:items-center gap-4 text-white">
              <div>
                <h1 className="text-2xl mt-2 font-semibold leading-tight text-white flex items-center gap-2">
                  {singleProposals?.details?.title}
                  <span className="flex items-center gap-1 text-xs bg-white text-[#942C2C] px-3 capitalize py-1 rounded-lg">
                    <span className="w-2 h-2 bg-[#942C2C] rounded-full"></span>
                    {curentStatus}
                  </span>
                </h1>
                {/* <h1 className="text-2xl mt-1 font-semibold leading-tight text-white">
                  Hardfork Proposal executed
                </h1> */}
                <div className="text-sm mt-3 text-gray-400  flex flex-wrap gap-4 items-center">
                  <div className="flex items-center gap-2">
                    <FaRegCopy
                      onClick={() => handleCopy(proposalId)}
                      className="inline-block cursor-pointer"
                    />
                    <span className="text-white">
                      ID{" "}
                      {proposalId &&
                        proposalId.slice(0, 3) +
                          "..." +
                          proposalId.slice(75, 81)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MdDateRange className="inline-block gap-4" />
                    <span className="text-white">
                      Proposed on:{" "}
                      {moment(singleProposals?.proposal_created).format(
                        "MMM Do, YYYY"
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="mx-1 text-white">
                      <img
                        loading="lazy"
                        src="/image-icon.png"
                        alt="Proposal"
                      />
                    </span>
                    <span className="text-white">
                      by{" "}
                      {singleProposals?.user_address &&
                        singleProposals?.user_address.slice(0, 15) +
                          "....."}{" "}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 relative">
                <button className="button-gradient-bg border text-white border-red-600 px-4 py-2 text-sm rounded flex items-center gap-2">
                  <RiFileSettingsLine className="text-20" /> Proposal{" "}
                  {curentStatus}
                </button>
                {/* <div className="relative group">
                  <button className="button-gradient-bg px-4 py-3 rounded border border-red-600">
                    <BsThreeDotsVertical />
                  </button>

                  <div className="absolute top-full pt-2 right-0 w-56 shadow-lg hidden group-hover:block z-10">
                    <ul className="text-sm bg-white text-black border border-red-600 rounded-lg shadow-lg">
                      {[
                        {
                          icon: <FaCopy className="text-gray-600" />,
                          label: "Copy URL"
                        },
                        {
                          icon: <BiShareAlt className="text-gray-600" />,
                          label: "Share to Farcaster"
                        },
                        {
                          icon: <BiShareAlt className="text-gray-600" />,
                          label: "Share to Lens"
                        },
                        {
                          icon: <TbWorldWww className="text-gray-600" />,
                          label: "View on Block Explorer"
                        }
                      ].map((item, index) => (
                        <li
                          key={index}
                          className="px-4 py-2 cursor-pointer flex items-center gap-2 hover:text-white hover:bg-gradient-to-r hover:from-black hover:via-red-900 hover:to-black"
                        >
                          {item.icon} {item.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div> */}
              </div>
            </div>
          </div>

          {/* Result Section */}
          <div className="flex flex-col-reverse xl:grid xl:grid-cols-3 gap-4 xl:px-36 mb-10 py-4">
            {/* Result details */}
            <div className="xl:col-span-2 space-y-6">
              {/* Header */}
              <div>
                <div className="px-4 py-2  text-white font-semibold text-2xl">
                  Result details
                </div>
                <div className="p-4">
                  <div className="relative flex flex-wrap gap-2 mb-4 text-sm border border-red-700 p-1 rounded-md">
                    {tabs.map((tab) => (
                      <button
                        key={tab}
                        data-tab={tab}
                        onClick={() => setSelectedTab(tab)}
                        className={`flex-1 px-4 py-2 rounded-md font-semibold   text-center ${
                          selectedTab === tab
                            ? "text-white  rounded-md  border border-red-700 button-gradient-bg z-0"
                            : "text-white/70"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  {selectedTab == "Bubble" ? (
                    <>
                      {singleProposals?.for_votes &&
                        singleProposals?.against_votes &&
                        singleProposals?.abstain_votes && (
                          <>
                            {singleProposals?.for_votes &&
                              singleProposals?.against_votes &&
                              singleProposals?.abstain_votes && (
                                <RadialBarChart
                                  forVote={getVotePercentage(
                                    singleProposals?.for_votes || 0
                                  )}
                                  forAgainst={getVotePercentage(
                                    singleProposals?.against_votes || 0
                                  )}
                                  forAbstain={getVotePercentage(
                                    singleProposals?.abstain_votes || 0
                                  )}
                                />
                              )}
                          </>
                        )}
                    </>
                  ) : selectedTab == "TimeLine" ? (
                    <TimeLineChart data={timeLineData} />
                  ) : selectedTab == "Voted" ? (
                    <Voted />
                  ) : (
                    <RadialBarChart forVote={0} forAgainst={0} forAbstain={0} />
                  )}
                </div>
              </div>

              {/* Actions Section */}

              <div className="px-4">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold text-white">Actions</h2>
                  {/* <button className="px-6 py-2 button-gradient-bg text-base rounded-lg border border-red-700 text-white">
                    Raw
                  </button> */}
                </div>
                <div className="overflow-x-auto rounded-lg px-2 border border-red-700">
                  <div className="min-w-[700px]">
                    <div className="grid grid-cols-12 text-white font-semibold py-3 px-4 text-sm">
                      <div className="col-span-5">Type</div>
                      <div className="col-span-4 text-center">Address</div>
                      <div className="col-span-3 text-center">Details</div>
                    </div>
                    <div className="  ">
                      {singleProposals &&
                        singleProposals?.actions &&
                        singleProposals?.actions.map((action, idx) => {
                          return (
                            <>
                              {action &&
                                action?.params &&
                                action?.params?.map((subItem, subIndex) => {
                                  return (
                                    <div
                                      key={idx}
                                      className="grid grid-cols-12 items-center text-white text-sm py-4 px-4 border-t first:border-t-0 border-[#a60101]"
                                    >
                                      <div className="col-span-5 space-y-1 flex items-center gap-2">
                                        <div>
                                          <img
                                            loading="lazy"
                                            src="/images/icon-profile.jpg"
                                            alt="Proposal"
                                            width={20}
                                          />
                                        </div>
                                        <div>
                                          <div className="font-medium">
                                            Custom
                                          </div>
                                          <div className="text-xs gap-1 text-gray-400">
                                            <span className="font-bold text-white">
                                              Key
                                            </span>{" "}
                                            <span className="cursor-pointer">
                                              {" "}
                                              {subItem.name ||
                                                `args${subIndex}`}
                                            </span>{" "}
                                            &nbsp;
                                            <span className="font-bold text-white">
                                              Value
                                            </span>{" "}
                                            <span
                                              className="cursor-pointer"
                                              title={subItem.value}
                                            >
                                              {subItem.value.length > 8
                                                ? subItem.value.slice(0, 8) +
                                                  ".."
                                                : subItem.value}
                                            </span>{" "}
                                            <span className="font-bold text-white">
                                              Target
                                            </span>{" "}
                                            <span
                                              className="cursor-pointer"
                                              title={action.target}
                                            >
                                              {action.target &&
                                                action.target.slice(0, 8) +
                                                  ".."}
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="col-span-4 text-center">
                                        <span
                                          title={action.target}
                                          className="inline-flex cursor-pointer items-center border border-red-600 text-white text-xs px-4 py-2 rounded-lg"
                                        >
                                          {action.target &&
                                            action.target.slice(0, 6) +
                                              ".." +
                                              action.target.slice(38, 42)}
                                          <a
                                            href={`${process.env.REACT_APP_ADDRESS_URL}${action.target}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            <FiExternalLink className="ml-1" />
                                          </a>
                                        </span>
                                      </div>
                                      <div className="col-span-3 text-center font-semibold">
                                        {action.method + "(..)"}
                                      </div>
                                    </div>
                                  );
                                })}
                            </>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </div>
              {/* Proposal Description */}
              <div className="px-4 mb-10">
                <h3 className="text-2xl text-white font-semibold mb-2">
                  Proposal
                </h3>
                <div className="border border-red-600 rounded-lg p-4">
                  <h4 className="text-xl font-semibold text-white mb-1">
                    Description
                  </h4>
                  <p className="text-base !text-white">
                    {singleProposals?.details?.description &&
                      extractDomElements(singleProposals?.details?.description)}
                  </p>
                </div>
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-4 px-4 xl:px-0">
              {singleProposals?.voting_start &&
                singleProposals?.voting_end &&
                moment().isAfter(moment(singleProposals.voting_start)) &&
                moment().isBefore(moment(singleProposals.voting_end)) &&
                curentStatus != "Canceled" && (
                  <div>
                    <div className="p py-2 text-white text-xl font-semibold">
                      Cast Vote
                    </div>
                    <div className="border border-red-700 rounded-lg p-4 space-y-4 mt-4">
                      <div className="flex items-center gap-3">
                        <div className="flex  items-center">
                          {LiveSvg()}
                          <span className="flex text-[#04a928] text-14">
                            Live
                          </span>
                        </div>{" "}
                        <div>
                          Voting End -{" "}
                          {moment(singleProposals?.voting_end).format(
                            "ddd MMM DD, hh:mm a"
                          )}{" "}
                        </div>
                      </div>

                      {!hasVoated ? (
                        <div className="flex w-full">
                          <div className="w-1/3 lg:w-full px-1">
                            <button
                              onClick={() => handleVote(1, "voteFor")}
                              disabled={isLoadingVote}
                              className="font-semibold bg-green-600 w-full text-center py-3"
                            >
                              {isLoadingVote == "voteFor" ? (
                                <Loader />
                              ) : (
                                "Vote For"
                              )}
                            </button>
                          </div>
                          <div className="w-1/3 lg:w-full px-1">
                            <button
                              disabled={isLoadingVote}
                              onClick={() => handleVote(0, "VoteAgainst")}
                              className="font-semibold bg-red-600 w-full text-center py-3"
                            >
                              {isLoadingVote == "VoteAgainst" ? (
                                <Loader />
                              ) : (
                                "Vote Against"
                              )}
                            </button>
                          </div>
                          <div className="w-1/3 lg:w-full px-1">
                            <button
                              disabled={isLoadingVote}
                              onClick={() => handleVote(2, "Abstain")}
                              className="font-semibold bg-purple-600 w-full text-center py-3"
                            >
                              {isLoadingVote == "Abstain" ? (
                                <Loader />
                              ) : (
                                "Abstain"
                              )}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-white text-14">
                          ✅ Thank you, your vote has been submitted.
                        </div>
                      )}
                    </div>
                  </div>
                )}

              {singleProposals?.voting_start &&
                curentStatus != "Canceled" &&
                moment().isBefore(moment(singleProposals?.voting_start)) &&
                walletClient?.account?.address?.toLowerCase() ==
                  singleProposals?.user_address?.toLowerCase() && (
                  <div className="">
                    <div className="p py-2 text-white text-xl font-semibold">
                      Cancel Proposal
                    </div>
                    <div className="border border-red-700 rounded-lg p-4 space-y-4 mt-[17px]">
                      <div className="flex items-center gap-3">
                        <div>
                          Voting Start -{" "}
                          {moment(singleProposals.voting_start).format(
                            "ddd MMM DD, hh:mm a"
                          )}{" "}
                        </div>
                      </div>
                      <div className="flex w-full">
                        <div className="w-1/3 lg:w-full px-1">
                          <button
                            onClick={() => handleCancelProposal()}
                            disabled={isLoadingVote}
                            className="font-semibold bg-red-600 w-full text-center py-3"
                          >
                            {isLoadingCancel ? <Loader /> : "Cancel Proposal"}
                          </button>
                        </div>
                      </div>
                      <div className="text-white text-14">
                        You can cancel your proposal before the voting starts,
                        if you'd like.
                      </div>
                    </div>
                  </div>
                )}

              {curentStatus == "Succeeded" && (
                <div className="">
                  <div className="p py-2 text-white text-xl font-semibold">
                    Proposal
                  </div>
                  <div className="border border-red-700 rounded-lg p-4 space-y-4 mt-[17px]">
                    <div className="text-white text-16">
                      Proposal approved! Please proceed to queue it for
                      execution.
                    </div>
                    <div className="flex w-full">
                      <div className="w-1/3 lg:w-full px-1">
                        <button
                          onClick={() => queueProposal()}
                          disabled={isLoadingVote}
                          className="font-semibold bg-purple-600 w-full text-center py-3"
                        >
                          {isLoadingQueue ? <Loader /> : "Queue Proposal"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {curentStatus == "Queued" && (
                <div className="">
                  <div className="p py-2 text-white text-xl font-semibold">
                    Proposal
                  </div>
                  <div className="border border-red-700 rounded-lg p-4 space-y-4 mt-[17px]">
                    <div className="text-white text-16">
                      The proposal has been queued and is now ready for
                      execution.
                    </div>
                    <div className="flex w-full">
                      <div className="w-1/3 lg:w-full px-1">
                        <button
                          onClick={() => executeProposal()}
                          disabled={isLoadingExecute}
                          className="font-semibold bg-green-600 w-full text-center py-3"
                        >
                          {isLoadingExecute ? <Loader /> : "Execute Proposal"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {moment(singleProposals?.voting_end).isValid() &&
                moment().isAfter(moment(singleProposals.voting_end)) && (
                  <div>
                    <div className="py-2 text-white text-xl font-semibold">
                      Final Votes
                    </div>
                    <div className="border border-red-700 rounded-lg p-4 space-y-4 mt-[17px]">
                      <div className="flex items-center gap-3">
                        <HiOutlineDocumentReport className="text-white text-xl" />
                        <div className="flex-1 h-2 bg-red-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-red-600 rounded-full"
                            style={{
                              width: `${progressWidth}%`
                            }}
                          ></div>
                        </div>
                        <span className="text-white text-sm font-semibold">
                          {progressWidth} %
                        </span>
                      </div>
                      <div className="border border-red-700 rounded-full px-4 py-2 flex justify-between items-center text-sm">
                        <span className="text-white flex items-center gap-2">
                          <LuCheckCheck className="text-red-700 text-18" />{" "}
                          Quorum
                        </span>
                        <span className="text-gray-300">
                          {formatCompactNumber(totalGovSupply)} of{" "}
                          {formatCompactNumber(quorum)}
                        </span>
                      </div>
                      <div className="border border-red-700 rounded-full px-4 py-2 flex justify-between items-center text-sm">
                        <span className="text-white flex items-center gap-2">
                          <LuCheckCheck className="text-red-700 text-18" />
                          Majority support
                        </span>
                        <span
                          className={`${
                            Number(quorum) > Number(totalVotes)
                              ? "text-red-600"
                              : "text-green-400"
                          } font-semibold`}
                        >
                          {Number(quorum) > Number(totalVotes) ? "No" : "Yes"}
                        </span>
                      </div>
                      <div className="border-t border-dashed border-red-700 p-2 text-lg flex flex-col">
                        <div className="text-green-600 font-semibold">
                          • For :{" "}
                          <span className="text-white ml-1">
                            {getVotePercentage(singleProposals?.for_votes)} %
                          </span>
                        </div>
                        <div className="text-red-600 font-semibold">
                          • Against :{" "}
                          <span className="text-white ml-1">
                            {getVotePercentage(singleProposals?.against_votes)}{" "}
                            %
                          </span>
                        </div>
                        <div className="text-purple-600 font-semibold">
                          • Abstain :{" "}
                          <span className="text-white ml-1">
                            {getVotePercentage(singleProposals?.abstain_votes)}{" "}
                            %
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              {/* Status List */}
              <div>
                <div className="py-2 text-white text-xl font-semibold">
                  Status
                </div>
                {/* <h2 className="text-xl font-semibold mb-4 text-white"></h2> */}
                <div className="border border-red-700 rounded-lg p-4 space-y-4 mt-[17px]">
                  <ul className="relative pl-4 border-l border-dashed border-red-600 space-y-6">
                    {statuses.map((status, index) => (
                      <li
                        key={index}
                        className={`relative flex items-start gap-4 ${
                          (curentStatus == "Canceled" && index == 1) ||
                          (curentStatus == "Canceled" && index == 2)
                            ? "hidden"
                            : ""
                        }`}
                      >
                        <div className="absolute -left-[27px] top-0">
                          {status.completed ? (
                            <div className="h-5 w-5 bg-red-600 rounded-full flex items-center justify-center">
                              <MdOutlineCheck />
                            </div>
                          ) : (
                            <div className="h-5 w-5 bg-black border border-white rounded-full"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-white mb-1">
                            {status.label}
                          </h4>
                          <div className="text-xs text-gray-300 flex flex-col">
                            {status.date && (
                              <span className="flex items-center gap-1">
                                <FaCalendarAlt className="text-xs" />{" "}
                                {status.date}
                              </span>
                            )}
                            {status.user && (
                              <span className="text-purple-400 flex items-center gap-2 mt-1">
                                <img
                                  loading="lazy"
                                  src="/image-icon.png"
                                  alt="Proposal"
                                />
                                {status.user}
                              </span>
                            )}
                          </div>
                        </div>
                        {/* <div className="text-right">
                          <button className="button-gradient-bg p-1 rounded border border-red-600">
                            <BsThreeDotsVertical />
                          </button>
                        </div> */}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProposalDetail;

function extractDomElements(description) {
  const transform = (node) => {
    if (node.type === "tag") {
      // if (node.attribs?.style) {
      //   delete node.attribs.style;
      // }

      const customClasses = {
        h1: "!inter-font !text-22 wsm:!text-24 !mt-16 !font-bold !text-white !leading-[24px]",
        h2: "!inter-font !text-20 wsm:!text-22 !mt-16 !font-bold !text-white !leading-[24px]",
        h3: "!inter-font !text-18 wsm:!text-20 !mt-12 !font-semibold !text-white !leading-[24px]",
        p: "!tracking-wide !source-serif !text-18 wmd:!text-16 !text-white !leading-[28px] !mt-[18px]",
        span: "!source-serif !tracking-wide !text-16 wmd:!text-20 !text-white !leading-[28px]",
        ul: "!source-serif !list-disc !mt-6 !pl-5 !space-y-2",
        ol: "!source-serif !list-decimal !mt-6 !pl-5 !space-y-2",
        li: "!source-serif !text-16 wmd:!text-18 !text-white !leading-[28px] !mt-3",
        a: "!source-serif !text-gray-800 !underline hover:!text-white",
        img: "!rounded-md !my-4",
        blockquote:
          "!border-l-4 !pl-4 wmd:!my-5 !my-3  !italic !text-gray-500 !border-gray-300"
      };

      const tag = node.name;
      const className = customClasses[tag] || "";

      if (className) {
        node.attribs.class = className;
      }
    }
  };

  return parse(description, { replace: transform });
}
