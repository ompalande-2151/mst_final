import React, { useEffect, useState } from "react";
import AddressModal from "../../components/modals/AddressModal";
import {
  getAuthReq,
  getReq,
  patchReq,
  postAuthReq,
} from "../../utils/apiHandlers";
import { isYupError, parseYupError } from "../../utils/Yup";
import { nodesPurchaseValidation, walletAddress } from "../../utils/validation";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "../../redux/Slice/User/user";
import Loader from "../../components/loaders/Loader";
import Spinner from "../../components/loaders/Spinner";
import { useNavigate } from "react-router-dom";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { reactIcons } from "../../utils/icons";
import { numberWithCommas } from "../../utils/function";
import PaymentModeModal from "../../components/modals/PaymentModeModal";
import { roundIfPaiseExists } from "../../utils/constants";

const PurchaseNodes = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const GST_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

  const { userData } = useSelector((state) => state?.user || {});
  const [focusedInput, setFocusedInput] = useState(null);
  const [open, setOpen] = useState(false);
  const [openPaymentMode, setOpenPaymentMode] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [openPayment, setOpenPayment] = useState(false);
  const [accountDetails, setAccountDetails] = useState({});
  const [calculateGst, setCalculateGst] = useState(0);
  const [totalPriceOfFraction, setTotalPriceOfFraction] = useState(0);
  const [totalPriceInclusiveGst, setTotalPriceInclusiveGst] = useState("");
  const [payType, setPayType] = useState("");
  const [fraction, setFraction] = useState();
  const [fractionPrice, setFractionPrice] = useState(null);
  const [paymentMethodOpen, setPaymentMethodOpen] = useState(false);
  const [paymentMethodType, setPaymentMethodType] = useState("ViaUPI");
  const [gstName, setGstName] = useState("");
  const [gstError, setGstError] = useState("");
  // const [activeQr, setActiveQr] = useState("");

  const [form, setForm] = useState({
    numberOfFractionToBuy: 1,
    nodePrice: "",
    totalPriceOfEnteredFraction: "",
    youWillPay: "",
    walletAddress: "",
    gstNumber: "",
  });
  const [formError, setFormError] = useState({
    walletAddress: "",
    numberOfFractionToBuy: "",
  });

  const handleClose = () => {
    setOpen(false);
    setForm((prev) => ({
      ...prev,
      walletAddress: "",
    }));
    setFormError((prev) => ({
      ...prev,
      walletAddress: "",
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "gstNumber" && value.length > 15) {
      return;
    } else {
      setGstName("");
    }
    setForm({
      ...form,
      [name]: value,
    });
    setFormError({
      ...formError,
      [name]: "",
    });
  };

  useEffect(() => {
    const getCurrentFractionPrice = async () => {
      // const res = await postAuthReq(
      //   "/purchase/node-fraction-price",
      //   form.fraction
      // );
      const res = await getReq("/fractions/price");
      const { status, data } = res;
      if (status) {
        setFraction(data);
        setFractionPrice(data);
      }
    };
    getCurrentFractionPrice();
  }, [form.fraction]);

  useEffect(() => {
    const orderId = localStorage.getItem("orderId");
    if (orderId && orderId == "NOORDERID") {
      setOpenPaymentMode(false);
      setOpenPayment(true);
      setPayType("Offline");
    }
  }, []);

  useEffect(() => {
    const _calculateGstForPrice =
      totalPriceOfFraction && totalPriceOfFraction * (18 / 100);
    const _totalPriceInclusiveGST =
      totalPriceOfFraction &&
      totalPriceOfFraction + totalPriceOfFraction * (18 / 100);
    setCalculateGst(_calculateGstForPrice);
    setTotalPriceInclusiveGst(_totalPriceInclusiveGST);
  }, [totalPriceOfFraction]);

  const fractionCalculatedPrise = fractionPrice;
  // +
  // fractionPrice?.index *
  //   Number(fractionPrice?.fractionPriceIncrementConstant);

  useEffect(() => {
    if (form.numberOfFractionToBuy > 0) {
      const _totalPriceOfFraction =
        fractionCalculatedPrise &&
        fractionCalculatedPrise * form.numberOfFractionToBuy;
      setTotalPriceOfFraction(_totalPriceOfFraction);
    } else {
      setTotalPriceOfFraction(0);
    }
  }, [form.numberOfFractionToBuy, fractionCalculatedPrise]);

  const addWalletAddress = async () => {
    if (isLoading) return;
    try {
      setLoading(true);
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
      setLoading(false);
    }
  };

  const getAccountNumber = async () => {
    const response = await getAuthReq("/payment/manual-payment-account-detail");
    const { data, status } = response;
    if (status) {
      setAccountDetails(data);
    }
  };

  useEffect(() => {
    getAccountNumber();
  }, []);

  // const getQR = async () => {
  //   const response = await getAuthReq("/payment-qr/active");
  //   const { data, status } = response;
  //   if (status) {
  //     if (data?.data?.length) {
  //       setActiveQr(data?.data[0]?.qrImage);
  //     }
  //   }
  // };

  // useEffect(() => {
  //   getQR();
  // }, []);

  const handleBuyNodes = async () => {
    if (form?.numberOfFractionToBuy > 0) {
      if (form?.numberOfFractionToBuy < 101) {
        const { walletAddress, ...rest } = form;
        const payload = {
          ...rest,
          nodePrice: fraction?.currentNodeFractionPrice,
          totalPriceOfEnteredFraction: totalPriceOfFraction,
          youWillPay: parseFloat(totalPriceInclusiveGst.toFixed(2)),
          gstAmount: parseFloat(calculateGst.toFixed(2)),
          gstNumber: form.gstNumber,
        };
        await nodesPurchaseValidation.validate(payload, {
          abortEarly: false,
        });
        setOpenPaymentMode(false);
        localStorage.setItem("orderId", "NOORDERID");
        setOpenPayment(true);
      } else {
        toast.dismiss();
        toast.error("Maximum fraction purchase limit is 100");
      }
    } else {
      toast.dismiss();
      toast.error("Minimum fraction purchase limit is 1");
    }
  };

  const handleBuyOnlineNodes = async () => {
    if (form.gstNumber) {
      const gstValue = form.gstNumber.toUpperCase().trim();
      if (!GST_REGEX.test(gstValue)) {
        toast.dismiss();
        toast.error("Please enter a valid GST number");
        return;
      }
    }
    const fraction = form?.numberOfFractionToBuy;
    if (fraction > 0) {
      if (fraction < 101) {
        const payload = {
          fractionToBuy: fraction,
          userId: userData.id,
        };
        try {
          setLoading(true);
          await nodesPurchaseValidation.validate(form, {
            abortEarly: false,
          });
          const res = await postAuthReq(
            "/payment/paybridge/initiate",
            form?.gstNumber
              ? { ...payload, gstNumber: form.gstNumber }
              : payload,
          );
          const { status, data } = res;
          if (status) {
            localStorage.setItem("expireTime", data?.expirationTime);
            localStorage.setItem("orderId", data?.orderId);
            localStorage.setItem("onlineOrderDetails", JSON.stringify(data));
            setOpenPaymentMode(false);
            setOpenPayment(true);
            setPayType("Online");
            setTimeout(() => {
              navigate("/portal/online-purchase");
            }, 1000);
          } else {
            toast.dismiss();
            const errorMessage = Array.isArray(res?.error?.message)
              ? res.error.message[0]
              : res?.error?.message;
            toast.error(errorMessage);
            setLoading(false);
          }
        } catch (error) {
          if (isYupError(error)) {
            setFormError(parseYupError(error));
            setLoading(false);
          }
        } finally {
          setLoading(false);
        }
      } else {
        toast.dismiss();
        toast.error("Maximum fraction purchase limit is 100");
      }
    } else {
      toast.dismiss();
      toast.error("Minimum fraction purchase limit is 1");
    }
  };

  const handleConnecWallet = async () => {
    try {
      await nodesPurchaseValidation.validate(form, {
        abortEarly: false,
      });
      setOpen(true);
    } catch (error) {
      if (isYupError(error)) {
        setFormError(parseYupError(error));
      }
    }
  };

  const handleFocus = (name) => {
    setFocusedInput(name);
  };

  const handleBlur = () => {
    setFocusedInput(null);
  };

  const handleCopyLink = () => {
    toast.dismiss();
    toast.success("Copied Successfully");
  };

  const bankDetails = [
    {
      keyName: "Bank Account Name",
      value: accountDetails?.accountName,
    },
    {
      keyName: "Account Number",
      value: accountDetails?.accountNumber,
    },
    {
      keyName: "IFSC Code",
      value: accountDetails?.accountIfscCode,
    },
    {
      keyName: "Account Type",
      value: accountDetails?.accountType,
    },
    {
      keyName: "Bank Name",
      value: accountDetails?.bankName,
    },
  ];

  const handlePayment = async () => {
    setOpenPaymentMode(false);
    if (form?.numberOfFractionToBuy > 0) {
      if (form?.numberOfFractionToBuy < 101) {
        try {
          setLoading(true);
          const payload = {
            gstAmount: parseFloat(calculateGst.toFixed(2)),
            userId: userData.id,
            amount: parseFloat(totalPriceOfFraction.toFixed(2)),
            paidAmount: parseFloat(totalPriceInclusiveGst.toFixed(2)),
            fractionToBuy: form.numberOfFractionToBuy,
          };

          const res = await postAuthReq(
            "/payment/phone-pay/initiate",
            form?.gstNumber
              ? { ...payload, gstNumber: form?.gstNumber }
              : payload,
          );
          const { status, data } = res;
          if (status) {
            if (data && data.redirectionUrl) {
              localStorage.setItem("merchantOrderId", data?.merchantOrderId);
              window.location.href = data.redirectionUrl;
            }
          } else {
            if (Array.isArray(res?.error?.message)) {
              toast.dismiss();
              toast.error(res?.error?.message[0]);
            } else {
              toast.dismiss();
              toast.error(res?.error?.message);
            }
          }
        } catch (error) {
          if (isYupError(error)) {
            setFormError(parseYupError(error));
          }
        } finally {
          setLoading(false);
        }
      } else {
        toast.error("Maximum fraction purchase limit is 100");
      }
    } else {
      toast.error("Minimum fraction purchase limit is 1");
    }
  };

  const checkGstNumber = async (gstNumber) => {
    const response = await postAuthReq("/kyc/gst-number-varification", {
      gstNumber: gstNumber,
    });
    const { data, status, error } = response;
    if (status) {
      setGstName(data?.tradeName);
      setGstError("");
    } else {
      setGstError(error?.message);
      setGstName("");
    }
  };

  useEffect(() => {
    if (form?.gstNumber && form?.gstNumber.length == 15) {
      checkGstNumber(form?.gstNumber);
    } else {
      setGstName("");
      setGstError("");
    }
  }, [form?.gstNumber]);

  return (
    <>
      {isLoading && <Spinner />}
      <div>
        {!openPayment && (
          <div className="md:text-end text-center ">
            <button
              className="text-white rounded-md font-semibold py-3 px-6 bg-[#730000] ml-4 md:text-16 text-12"
              type="button"
              onClick={() => {
                navigate("/portal/purchase-receipt/0");
                localStorage.removeItem("gstNumber");
              }}
            >
              Report Unreceived Fractions
            </button>
          </div>
        )}

        {!openPayment && (
          <div className="flex justify-center items-start lg:items-center h-[100%] mt-8">
            <div className="text-white px-3">
              <div className="pb-3">
                <h4 className="text-white font-bold text-start md:text-center text-16 md:text-[28px] lg:text-[36px]">
                  Secures Your Spot on the{" "}
                  <span className="text-[#EE0000] text-16 md:text-[28px] lg:text-[36px]">
                    MST Blockchain{" "}
                  </span>
                  <br />
                  Purchase Your Fractions Today!
                </h4>
              </div>
              <div className="w-full max-w-[670px] mx-auto relative z-[9999]">
                <form className="">
                  <div className="w-full gap-6 mt-4 ">
                    <div className="mt-3 md:mt-2 lg:mt-3 bg-[#0F0F0F]  border border-[#BEBEBE] p-[12px] rounded-md">
                      <div className="flex justify-between items-center">
                        <span className="text-[13px]">
                          Current Fraction Price
                        </span>
                        <div>
                          <span className="text-16 md:text-18 lg:text-20 font-semibold">
                            {fractionCalculatedPrise
                              ? fractionCalculatedPrise?.toFixed(2)
                              : 0}
                          </span>
                          <span className="text-white ml-4 font-semibold text-20">
                            INR
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3">
                      <label className="mb-2 block text-10 md:text-14">
                        Enter the number of fraction to buy
                      </label>
                      <input
                        type="number"
                        placeholder="0"
                        name="numberOfFractionToBuy"
                        onBlur={handleBlur}
                        onFocus={() => handleFocus("numberOfFractionToBuy")}
                        onChange={handleChange}
                        min={1}
                        value={form.numberOfFractionToBuy}
                        className={`bg-[#0F0F0F] border text-14 ${
                          focusedInput === "numberOfFractionToBuy"
                            ? "!border-[#EE0000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      {formError.numberOfFractionToBuy && (
                        <div className="form-eror">
                          {formError.numberOfFractionToBuy}
                        </div>
                      )}
                    </div>

                    <div className="mt-2">
                      <label className="mb-2 block text-10 md:text-14">
                        Total price of entered fraction
                      </label>
                      <div className="mt-3 md:mt-2 lg:mt-3 bg-[#0F0F0F] border border-[#BEBEBE] p-[12px] rounded-md">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-16 md:text-18 lg:text-20 font-semibold break-all">
                              {totalPriceOfFraction
                                ? totalPriceOfFraction.toFixed(2)
                                : 0}
                            </span>
                            <span className="text-white ml-4 font-semibold text-20">
                              INR
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2">
                      <label className="mb-2 block text-10 md:text-14">
                        GST (18%)
                      </label>
                      <div className="mt-3 md:mt-2 bg-[#0F0F0F] lg:mt-3 border border-[#BEBEBE] p-[12px] rounded-md">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-16 md:text-18 lg:text-20 font-semibold break-all">
                              {calculateGst ? calculateGst.toFixed(2) : 0}
                            </span>
                            <span className="text-white ml-4 font-semibold text-20">
                              INR
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2">
                      <label className="mb-2 block text-10 md:text-14">
                        You will pay
                      </label>
                      <div className="mt-3 md:mt-2 lg:mt-3 bg-[#0F0F0F] border border-[#BEBEBE] p-[12px] rounded-md">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-16 md:text-18 lg:text-20 font-semibold break-all">
                              {totalPriceInclusiveGst
                                ? Number(totalPriceInclusiveGst).toFixed(2)
                                : 0}
                            </span>
                            <span className="text-white ml-4 font-semibold text-20">
                              INR
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3">
                      <label className="mb-2 block text-10 md:text-14">
                        GST Number (optional)
                      </label>
                      <input
                        type="text"
                        placeholder="Enter GST Number"
                        name="gstNumber"
                        onBlur={handleBlur}
                        onFocus={() => handleFocus("gstNumber")}
                        onChange={handleChange}
                        min={1}
                        value={form.gstNumber}
                        className={`bg-[#0F0F0F] !text-white border text-14 ${
                          focusedInput === "gstNumber"
                            ? "!border-[#EE0000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      {(gstError || gstName) && (
                        <span
                          className={`${
                            gstError
                              ? "text-red-500 text-12"
                              : "text-green-500 text-12"
                          }`}
                        >
                          {gstError ? `Error: ${gstError}` : `Name: ${gstName}`}
                        </span>
                      )}
                    </div>
                    {userData && !userData?.meta?.walletAddress && (
                      <div>
                        <p className="text-[#FFFFFF] text-10 md:text-14 lg:text-16 mt-2">
                          Please provide your wallet address in which you
                          receive all your rewards before payment.{" "}
                        </p>
                      </div>
                    )}
                    <hr className="border-t-[#535353] mt-4" />
                    {userData && userData?.meta?.walletAddress && (
                      <div className="mt-4 cursor-pointer">
                        <p className="text-white text-14">
                          Wallet Address :{" "}
                          {userData && userData?.meta?.walletAddress}{" "}
                        </p>
                      </div>
                    )}
                    <div className="col-span-2 flex justify-end mt-8">
                      <button
                        type="button"
                        onClick={() => navigate("/portal/dashboard")}
                        className="text-black py-0 md:py-3 px-4 bg-white rounded-md font-semibold border border-[#730000] md:text-16 text-[8px]"
                      >
                        Cancel
                      </button>
                      {userData && !userData?.meta?.walletAddress && (
                        <button
                          type="button"
                          onClick={handleConnecWallet}
                          className="text-white rounded-md font-semibold py-3 px-6 bg-[#730000] ml-4 md:text-16 text-[8px]"
                        >
                          Connect Wallet
                        </button>
                      )}
                      {userData && userData?.meta?.walletAddress && (
                        <button
                          type="button"
                          // onClick={handleBuyNodes}
                          onClick={() => {
                            if (form.gstNumber && form.gstNumber.length != 15) {
                              toast.dismiss();
                              toast.error("Please enter valid gst number");
                              return;
                            }
                            if (gstError) {
                              toast.dismiss();
                              toast.error("Please enter valid gst number");
                              return;
                            }
                            setPaymentMethodOpen(false);
                            setPaymentMethodType("");
                            setOpenPaymentMode(true);
                            if (form.gstNumber) {
                              localStorage.setItem("gstNumber", form.gstNumber);
                            }
                          }}
                          className="text-white rounded-md font-semibold py-3 px-6 bg-[#730000] ml-4 md:text-16 text-12"
                        >
                          {isLoading ? (
                            <Loader />
                          ) : (
                            <span>
                              Pay Now{" "}
                              {totalPriceInclusiveGst > 0 &&
                                numberWithCommas(
                                  roundIfPaiseExists(totalPriceInclusiveGst),
                                )}
                            </span>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              </div>
              {open && (
                <AddressModal
                  setOpen={setOpen}
                  open={open}
                  isLoading={isLoading}
                  formError={formError}
                  handleChange={handleChange}
                  addWalletAddress={addWalletAddress}
                  form={form}
                  handleClose={handleClose}
                />
              )}
            </div>
          </div>
        )}

        {openPayment && (
          <div>
            <div className="flex justify-center items-start lg:items-center h-[100%] mt-8">
              <div className="text-white px-2 lg:px-3">
                <div className="pb-3">
                  <h4 className="text-white text-start md:text-center text-16 md:text-[28px] lg:text-[36px]">
                    Secures Your Spot on the{" "}
                    <span className="text-[#EE0000] text-16 md:text-[28px] lg:text-[36px]">
                      MST Blockchain{" "}
                    </span>
                    <br />
                    Purchase Your Fractions Today!
                  </h4>
                </div>

                {payType == "Offline" && (
                  <>
                    {" "}
                    <div className="my-5">
                      {" "}
                      <p className="text-[#EAEAEA] text-[14px] lg:text-[16px] md:text-18 font-semibold leading-5 lg:leading-7 mt-5 lg:mt-7 md:text-center text-start ">
                        Kindly proceed with payment to the below{" "}
                        {paymentMethodType == "ViaACCOUNT"
                          ? "Account Number"
                          : "QR code"}
                      </p>
                    </div>
                    <div className="my-5">
                      {" "}
                      <p className="text-[#EAEAEA] text-[15px] lg:text-[18px] md:text-18 font-semibold leading-5 lg:leading-7 mt-5 lg:mt-7 md:text-center text-start ">
                        Payable Amount : ₹
                        {Number(totalPriceInclusiveGst).toFixed(2)}
                      </p>
                    </div>
                    {paymentMethodType == "ViaACCOUNT" && (
                      <>
                        {" "}
                        <div className=" w-full hidden lg:block   lg:max-w-[700px] mx-auto mt-5 lg:mt-8  rounded shadow-lg bg-gradient-1 lg:py-[25px] lg:px-[25px]  py-[25px] px-[10px]">
                          {bankDetails.map((item, index) => {
                            return (
                              <div
                                key={index}
                                className="grid grid-cols-2 mb-1"
                              >
                                <p>{item?.keyName} :</p>
                                <p className="text-white flex gap-2">
                                  {" "}
                                  {item?.value}{" "}
                                  <CopyToClipboard
                                    text={item?.value}
                                    onCopy={handleCopyLink}
                                  >
                                    <span className="cursor-pointer text-white">
                                      {reactIcons.copy}
                                    </span>
                                  </CopyToClipboard>
                                </p>
                              </div>
                            );
                          })}
                        </div>
                        <div className=" w-full  block lg:hidden lg:max-w-[450px] mx-auto mt-5 lg:mt-8  rounded shadow-lg bg-gradient-1 lg:py-[25px] lg:px-[25px]  py-[10px] px-[10px]">
                          {bankDetails.map((item, index) => {
                            return (
                              <div key={index} className=" mb-2 text-center">
                                <p>{item?.keyName} </p>
                                <p className="text-white justify-center mt-1 flex gap-2">
                                  {" "}
                                  {item?.value}{" "}
                                  <CopyToClipboard
                                    text={item?.value}
                                    onCopy={handleCopyLink}
                                  >
                                    <span className="cursor-pointer text-white">
                                      {reactIcons.copy}
                                    </span>
                                  </CopyToClipboard>
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                    {paymentMethodType == "ViaUPI" && (
                      <div className="w-full relative  block max-w-[250px] mx-auto mt-5 lg:mt-8  rounded shadow-lg bg-gradient-1 py-[25px] lg:px-[25px]   px-[10px]">
                        <img
                          src="/images/au-bank-qr-code.png"
                          alt="QR Code"
                          className="w-[200px] mx-auto bg-white p-0  select-none "
                        />
                      </div>
                    )}
                    <div className="mt-5">
                      {" "}
                      <p className=" text-12px md:text-18 font-semibold leading-5 lg:leading-7 mt-5 lg:mt-8 text-center">
                        <span className="text-[#EE0000]">Note:</span>{" "}
                        <span className="text-[#EAEAEA]">
                          Once the payment is completed, it is mandatory to
                          generate a manual purchase request to verify the
                          transaction.
                        </span>
                      </p>
                    </div>{" "}
                    <div className=" mt-7 flex gap-1 items-center justify-center lg:mt-10">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenPayment(false);
                          localStorage.removeItem("orderId");
                          localStorage.removeItem("onlineOrderDetails");
                          localStorage.removeItem("expireTime");
                          setPaymentMethodOpen(false);
                          setPaymentMethodType("");
                          localStorage.removeItem("paymentMethod");
                          navigate("/portal/purchase-node");
                        }}
                        className="text-black rounded-md font-semibold py-3 px-6 border border-[#730000] bg-white ml-4 md:text-16 text-12"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (payType == "Offline") {
                            navigate(
                              `/portal/purchase-receipt/${form?.numberOfFractionToBuy}`,
                            );
                            localStorage.removeItem("orderId");
                          }
                        }}
                        className="text-white rounded-md font-semibold py-3 px-6 bg-[#730000] ml-4 md:text-16 text-12"
                      >
                        {isLoading ? (
                          <Loader />
                        ) : payType == "Offline" ? (
                          "Purchase Receipt"
                        ) : (
                          "Submit"
                        )}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      {openPaymentMode && (
        <PaymentModeModal
          open={openPaymentMode}
          setOpen={setOpenPaymentMode}
          handlePhonePay={handlePayment}
          handleMannualPay={handleBuyNodes}
          handleBuyOnlineNodes={handleBuyOnlineNodes}
          setPayType={setPayType}
          setPaymentMethod={setPaymentMethodOpen}
          paymentMethod={paymentMethodOpen}
          setPaymentMethodType={setPaymentMethodType}
          totalPriceInclusiveGst={totalPriceInclusiveGst}
        />
      )}
    </>
  );
};
export default PurchaseNodes;
