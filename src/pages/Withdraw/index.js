import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { reactIcons } from "../../utils/icons";
import { Tooltip, tooltipClasses } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useAccount, useDisconnect, useWalletClient } from "wagmi";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "../../components/loaders/Spinner";
import { getAuthReq, patchReq, postAuthReq } from "../../utils/apiHandlers";
import AddressModal from "../../components/modals/AddressModal";
import { toast } from "react-toastify";
import { fetchUserData } from "../../redux/Slice/User/user";
import { isYupError, parseYupError } from "../../utils/Yup";
import { walletAddress } from "../../utils/validation";
import CopyToClipboard from "react-copy-to-clipboard";
import { currentNetwork } from "../../utils/customNetwork";
import validatorNode from "../../contracts/validatorNode.json";
import { publicActions, parseEther } from "viem";
import WIthdrawHistory from "../../components/WIthdrawHistory";
import { useAppKit } from "@reown/appkit/react";
import InfoModal from "../../components/modals/InfoModal";
import useNodeList from "../../hooks/useNodeList";
const CustomTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    color: "white",
    background:
      "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
    fontSize: "16px",
    padding: "16px",
  },
});
const Withdraw = () => {
  const dispatch = useDispatch();
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { userData } = useSelector((state) => state?.user || {});
  const [triggerApi, setTriggerApi] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [withdrawData, setWithdrawData] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [reftech, setReftech] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);
  const [openInfo1, setOpenInfo1] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState("");
  const skipToastOnDropdown = useRef(false);
  const walletOptions = useMemo(() => {
    if (!userData?.meta?.walletAddress) return [];

    const mainWallet = userData.meta.walletAddress;
    const pastWallets = userData.meta.pastWallets || [];

    // remove duplicates + nulls
    return [mainWallet, ...pastWallets].filter(
      (v, i, a) => v && a.indexOf(v) === i,
    );
  }, [userData]);

  useEffect(() => {
    if (userData?.meta?.walletAddress) {
      setSelectedWallet(userData.meta.walletAddress);
    }
  }, [userData?.meta?.walletAddress]);

  const {
    nodeList,
    contractAddress,
    setContractAddress,
    addressForScanner,
    refetchNodes,
  } = useNodeList(setIsLoading);
  const [form, setForm] = useState({
    amount: "",
    walletAddress: "",
  });
  const [formError, setFormError] = useState({
    walletAddress: "",
  });

  const handleClose = () => {
    setIsOpen(false);
    setForm((prev) => ({
      ...prev,
      walletAddress: "",
    }));
    setFormError((prev) => ({
      ...prev,
      walletAddress: "",
    }));
  };

  let { data: _walletClient } = useWalletClient({
    chainId: currentNetwork.id,
    account: address,
  });

  const walletClient = _walletClient
    ? _walletClient.extend(publicActions)
    : null;

  const getOrderSignature = async () => {
    try {
      const { request } = await walletClient.simulateContract({
        address: contractAddress?.value,
        abi: validatorNode,
        functionName: "withdrawRewards",
        args: [address, parseEther(form.amount)],
        account: address,
      });
      await walletClient.switchChain({
        id: currentNetwork.id,
      });

      const txHash = await walletClient.writeContract(request);

      const transaction = await walletClient.waitForTransactionReceipt({
        hash: txHash,
      });
      return transaction?.transactionHash;
    } catch (error) {
      setIsLoading(false);
      console.error("Error in getOrderSignature:", error);
      return null;
    }
  };

  const totalAvaiForWithdraw =
    Number(Number(withdrawData?.totalRewardFromChain / 2 || 0).toFixed(4)) -
    Number(withdrawData?.totalWithdrwanRewardFromChain || 0);

  const cardData = [
    {
      title: "Total Withdrawal",
      num: parseFloat(
        withdrawData?.totalWithdrwanRewardFromChain || "0",
      ).toFixed(4),
    },
    {
      title: "Total Earning",
      num: Number(withdrawData?.totalRewardFromChain || 0).toFixed(4),
      icon: reactIcons.info,
    },
    {
      title: "Withdrawable Balance",
      num: totalAvaiForWithdraw?.toFixed(4),
    },
    {
      title: "Stake",
      num: Number(withdrawData?.totalRewardFromChain || 0).toFixed(4) / 2,
      icon: reactIcons.info,
    },
  ];

  // input value update function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
    setFormError({
      ...formError,
      [name]: "",
    });
  };

  const getWithdrawData = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getAuthReq(
        `/reports/user/reward-balance?userId=${userData?.id}&nodeId=${contractAddress?.label}&address=${selectedWallet}`,
      );
      const { status, data } = res;
      if (status) {
        setWithdrawData(data);
        setReftech(false);
      }
    } catch (error) {
      console.error("Error fetching withdraw data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [userData?.id, contractAddress?.label, selectedWallet]);

  useEffect(() => {
    if (userData && selectedWallet && userData?.id && contractAddress) {
      getWithdrawData();
    }
  }, [userData, reftech, selectedWallet, contractAddress]);

  // add wallet address function
  const addWalletAddress = async () => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      await walletAddress.validate(form, {
        abortEarly: false,
      });
      let payload = {
        walletAddress: form.walletAddress,
      };
      const res = await patchReq("/users/me", payload);
      const { status, data } = res;
      if (status) {
        toast.success(data.status);
        handleClose();
        dispatch(fetchUserData());
      } else {
        if (Array.isArray(res?.error?.message)) {
          toast.error(res?.error?.message[0]);
        } else {
          toast.error(res?.error?.message);
        }
      }
    } catch (error) {
      if (isYupError(error)) {
        setFormError(parseYupError(error));
      }
    } finally {
      setIsLoading(false);
    }
  };

  // copy wallet address function
  const handleCopyLink = () => {
    toast.success("Copied Successfully");
  };

  // Switch or add network if network was not available
  const switchToCustomNetwork = async () => {
    try {
      if (window?.ethereum) {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: currentNetwork.id }],
        });
      }
    } catch (switchError) {
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [currentNetwork],
          });
        } catch (addError) {
          console.error("Failed to add network", addError);
        }
      } else {
        console.error("Failed to switch network", switchError);
      }
    }
  };

  useEffect(() => {
    if (
      isConnected &&
      selectedWallet &&
      address &&
      address.toLowerCase() !== selectedWallet.toLowerCase()
    ) {
      disconnect();
      if (skipToastOnDropdown.current) {
        skipToastOnDropdown.current = false;
        return;
      }
      toast.error("Please connect with the selected wallet");
    }
  }, [address, isConnected, selectedWallet, disconnect]);

  // Request function for gas fees
  const handleRequest = async (e) => {
    try {
      setIsLoading(true);
      const payLoad = {
        amount: process.env.REACT_APP_REQUEST_FOR_GAS,
      };
      const res = await postAuthReq("/reward/gas-fees-request", payLoad);
      const { status } = res;
      if (status) {
        setIsLoading(false);
        toast.success("Request sent successfully");
        await setReftech(true);
        // getWithdrawData();
      } else {
        if (Array.isArray(res?.error?.message)) {
          toast.error(res?.error?.message[0]);
          toast.error(res?.error?.message);
        }
        toast.error(res?.error?.message);
        setIsLoading(false);
      }
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const withdrawBalanceApi = async () => {
    try {
      const txHash = await getOrderSignature();
      if (txHash) {
        // const payload = {
        //   amount: parseEther(form.amount).toString(),
        //   hash: txHash,
        //   nodeId: contractAddress?.label,
        //   walletAddress: address
        // };

        // const res = await postAuthReq("/reward/user-withdraw", payload);
        // const { status } = res;
        // if (status) {
        await refetchNodes();
        // getWithdrawData();
        setReftech(true);
        setForm({
          ...form,
          amount: "",
        });
        setIsLoading(false);
        toast.success("Withdraw Successfully");
        setTriggerApi((prev) => !prev);
        setReftech(true);
      }
      // }
    } catch (error) {
      setIsLoading(false);
      console.log("Error:", error);
    }
  };

  const handleWithraw = async () => {
    setIsLoading(true);
    // if (form.amount > totalAvaiForWithdraw) {
    //   toast.error("Your withdrawal amount should not exceed the stake amount");
    //   setIsLoading(false);
    //   return false;
    // }
    try {
      // const res = await getAuthReq(
      //   `/reports/user/verify-reward-balance?amount=${form.amount}&userId=${userData?.id}`
      // );
      // const { status } = res;
      // if (status) {
      await withdrawBalanceApi();
      // } else {
      //   setIsLoading(false);
      //   toast.error(res?.error?.message);
      // }
    } catch (error) {
      setIsLoading(false);
      console.log("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toolTipTitle = (
    <>
      <div>
        ✓ You are only allowed to withdraw 50% of your overall reward earnings.
      </div>
      {addressForScanner && (
        <div className="mt-2">
          ✓ You can view your assigned reward balance by clicking on this link.{" "}
          <a
            href={
              process.env.REACT_APP_ADDRESS_URL +
              `0x01FF60B3FfC23e78D172418811B3108DdD6b2564`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            Check
          </a>
        </div>
      )}
    </>
  );

  const toolTipTotalEarning = (
    <>
      <div>
        ✓ The Coin balance will be updated within 48 hours. Once updated, you
        can proceed with the withdraw.
      </div>
    </>
  );
  const withdrawAmount = Number(form.amount);
  const withdrawableBalance = Number(totalAvaiForWithdraw);
  const isWithdrawDisabled =
    !withdrawAmount ||
    withdrawAmount <= 0 ||
    withdrawAmount > withdrawableBalance;
  return (
    <>
      {isLoading && <Spinner />}
      <div className="h-[100%]">
        <div className="flex items-center justify-between mb-3 md:mb-10">
          <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
            Withdraw
          </h4>

          <div className="relative w-[180px] lg:w-auto min-w-[150px]  md:min-w-[200px]">
            <span className="absolute top-1/2 transform -translate-y-1/2 right-4 text-white pointer-events-none">
              {reactIcons.arrowDown}
            </span>
            <select
              className="w-full text-sm  md:text-16 h-[40px] border !border-[#EE0000] bg-transparent text-white pr-10"
              name="typeOfNode"
              id="typeOfNode"
              value={contractAddress?.value || ""}
              onChange={(e) => {
                const selectedNode = nodeList.find(
                  (node) => node.value === e.target.value,
                );
                setContractAddress(selectedNode);
              }}
            >
              {nodeList?.map((item, index) => (
                <option
                  className="bg-[#0F0F0F] text-white"
                  key={index}
                  value={item.value}
                  disabled={item.value === "" ? true : false}
                >
                  NODE {item.label == 9 ? 8 : item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-1">
          {" "}
          <p className=" text-14 md:text-18 font-semibold leading-5 lg:leading-7 mt-5 lg:mt-8 text-start md:text-center">
            <span className="text-[#EE0000]">Note:</span>{" "}
            <span className="text-[#EAEAEA] ">
              To withdraw your coin balance, please filter by the appropriate
              Node ID, as balances are maintained separately for each node.
            </span>
          </p>
        </div>{" "}
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-6 mt-4 mb-4">
          {cardData.map((item, idx) => (
            <div
              key={idx}
              className="relative w-full rounded shadow-lg bg-gradient-1 p-[28px]"
            >
              {item.title == "Total Earning" ? (
                <>
                  {" "}
                  <CustomTooltip title={toolTipTotalEarning}>
                    <div className="cursor-pointer hidden lg:block absolute top-[10px] right-[10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2">
                      {item.icon}
                    </div>
                  </CustomTooltip>
                  <div
                    onClick={() => {
                      setOpenInfo1(true);
                    }}
                    className="cursor-pointer lg:hidden block absolute top-[10px] right-[10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2"
                  >
                    {item.icon}
                  </div>
                </>
              ) : (
                <>
                  {" "}
                  <CustomTooltip title={toolTipTitle}>
                    <div className="cursor-pointer hidden lg:block absolute top-[10px] right-[10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2">
                      {item.icon}
                    </div>
                  </CustomTooltip>
                  <div
                    onClick={() => {
                      setOpenInfo(true);
                    }}
                    className="cursor-pointer lg:hidden block absolute top-[10px] right-[10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2"
                  >
                    {item.icon}
                  </div>
                </>
              )}

              <h3 className="font-semibold text-[24px] md:text-[30px] lg:text-[40px] mb-2 text-white">
                {item.title}
              </h3>
              <p className="text-white text-end text-[18px] md:text-[22px] lg:text-[25px] font-semibold cursor-pointer">
                {item.num}
              </p>
            </div>
          ))}
        </div>
        {address !== undefined ? (
          <div className="w-[100%] max-w-[550px] text-rigth">
            <button
              type="button"
              onClick={async () => disconnect()}
              className="font-bold bg-[#730000] text-white w-[40px] h-[40px] rounded-md flex items-center justify-center ml-auto text-22"
              title="Disconnect Wallet"
            >
              {reactIcons.disconnect}
            </button>
          </div>
        ) : (
          ""
        )}
        {userData?.meta?.walletAddress !== null ? (
          <div className=" grid grid-cols-1 lg:grid-cols-1  gap-4 mt-4">
            <div className="text-white mt-3 max-w-[550px] relative">
              <div className="flex justify-between">
                <label className="mb-1 block text-10 md:text-14">
                  Select Wallet to withdraw{" "}
                </label>

                {selectedWallet && (
                  <CopyToClipboard
                    // text={userData?.meta?.walletAddress}
                    text={selectedWallet}
                    onCopy={handleCopyLink}
                  >
                    <button
                      title="Copy Wallet Address"
                      type="button"
                      className=" cursor-pointer mb-1"
                    >
                      {" "}
                      {reactIcons.copy}
                    </button>
                  </CopyToClipboard>
                )}
              </div>

              <select
                value={selectedWallet}
                onChange={(e) => {
                  const newWallet = e.target.value;
                  if (newWallet !== selectedWallet) {
                    skipToastOnDropdown.current = true;
                    // setPendingWallet(newWallet);
                    setSelectedWallet(newWallet);
                    disconnect();

                    // setShowWalletPopup(true);
                  }
                }}
                className="w-full py- bg-[#ffffff1f] border border-[#BEBEBE] rounded-lg px-3 text-white"
              >
                {walletOptions.map((wallet, index) => (
                  <option
                    key={index}
                    value={wallet}
                    className="bg-[#0F0F0F] text-white flex justify-between"
                  >
                    {/* {wallet === userData?.meta?.walletAddress
                      ? `${wallet.slice(0, 6)}...${wallet.slice(-4)} `
                      : `${wallet.slice(0, 6)}...${wallet.slice(-4)}`}{" "} */}
                    {wallet === userData?.meta?.walletAddress
                      ? `${wallet} `
                      : `${wallet}`}{" "}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute text-2xl right-3 top-[32px] lg:top-[41px] text-white ">
                {reactIcons.arrowDown}
              </div>
              <div className="text-right max-w-[550px]">
                {selectedWallet && (
                  <a
                    // href={
                    //   process.env.REACT_APP_ADDRESS_URL +
                    //   userData?.meta?.walletAddress
                    // }
                    href={
                      selectedWallet
                        ? process.env.REACT_APP_ADDRESS_URL + selectedWallet
                        : "#"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    type="button"
                    className=" text-12 text-[#EE0000] hover:underline"
                  >
                    View in Explorer
                  </a>
                )}
              </div>
            </div>

            <div className="text-white mt-3 hidden">
              <label className="mb-2 block text-10 md:text-14">
                Your Connected Wallet Address
              </label>
              <div className="border border-[#BEBEBE] flex items-center justify-between bg-[#ffffff1f] p-3 rounded-lg max-w-[550px]">
                {/* <div>
                  {userData?.meta?.walletAddress.slice(0, 6) +
                    "..." +
                    userData?.meta?.walletAddress.slice(38, 42)}
                </div> */}
                <div>
                  {address
                    ? `${address.slice(0, 6)}...${address.slice(-4)}`
                    : "Not Connected"}
                </div>
                <CopyToClipboard text={address || ""} onCopy={handleCopyLink}>
                  <button type="button"> {reactIcons.copy}</button>
                </CopyToClipboard>
              </div>
              {address && selectedWallet && (
                <p
                  className={`text-xs mt-1 ${
                    address.toLowerCase() === selectedWallet.toLowerCase()
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {address.toLowerCase() === selectedWallet.toLowerCase()
                    ? "Connected wallet matches selected wallet"
                    : "Connected wallet does NOT match selected wallet"}
                </p>
              )}
              <div className="text-right max-w-[550px]">
                <a
                  // href={
                  //   process.env.REACT_APP_ADDRESS_URL +
                  //   userData?.meta?.walletAddress
                  // }
                  href={
                    address ? process.env.REACT_APP_ADDRESS_URL + address : "#"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  type="button"
                  className=" text-12 text-[#EE0000] hover:underline"
                >
                  View in Explorer
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-white mt-3">
            <label className="mb-2 block text-10 md:text-14">
              Please add your wallet address to make withdrawal
            </label>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="text-white rounded-md font-semibold py-2.5 px-8 bg-[#730000] border border-white md:text-16 text-12 min-w-[140px]"
            >
              Add Address
            </button>
          </div>
        )}
        <div className="input_field w-[100%] max-w-[550px] mt-4">
          <label className="mb-2 block text-10 md:text-14 text-white">
            Enter Amount to Withdraw
          </label>
          <input
            type="text"
            placeholder="Enter Withdraw Amount"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            className="text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-14"
          />
          {withdrawData?.userGasFees === 0 &&
            Number(withdrawData?.totalFractonHold) > 0 && (
              <p className="text-white text-right text-12 my-2">
                You don't have enough MSTC for gas fees{" "}
                <button
                  type="button"
                  className="font-bold text-[#EE0000]"
                  onClick={() => handleRequest()}
                >
                  Request
                </button>
              </p>
            )}

          <div className="text-end mt-3">
            {address !== undefined ? (
              <>
                <button
                  type="button"
                  //disabled={true}
                  onClick={handleWithraw}
                  className={`text-white rounded-md font-semibold py-2.5 px-8 bg-[#730000] border border-white  md:text-16 text-12 w-full ${
                    isWithdrawDisabled
                      ? "bg-gray-500 cursor-not-allowed"
                      : "bg-[#730000]"
                  }`}
                >
                  Withdraw
                </button>
                {withdrawAmount > withdrawableBalance && (
                  <p className="text-red-600 text-start  text-12 mt-1">
                    Withdraw amount cannot be greater than withdrawable balance
                  </p>
                )}
              </>
            ) : (
              <div
                className="text-white rounded-md font-semibold py-2.5 px-8 bg-[#730000] border border-white md:text-16 text-12 text-center"
                onClick={async () => {
                  if (!isConnected) {
                    await open();
                    await switchToCustomNetwork();
                  } else {
                    disconnect();
                  }
                }}
              >
                <button>Connect Wallet</button>
              </div>
            )}
          </div>
        </div>
        {openInfo && (
          <InfoModal
            open={openInfo}
            setOpen={setOpenInfo}
            message={toolTipTitle}
          />
        )}
        {openInfo1 && (
          <InfoModal
            open={openInfo1}
            setOpen={setOpenInfo1}
            message={toolTipTotalEarning}
          />
        )}
        <WIthdrawHistory
          nodeData={contractAddress}
          triggerApi={triggerApi}
          walletAddress={selectedWallet}
        />
      </div>
      {isOpen && (
        <AddressModal
          setOpen={setIsOpen}
          open={isOpen}
          isLoading={isLoading}
          formError={formError}
          handleChange={handleChange}
          addWalletAddress={addWalletAddress}
          form={form}
          handleClose={handleClose}
        />
      )}
    </>
  );
};
export default Withdraw;
