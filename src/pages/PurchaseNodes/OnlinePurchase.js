import React, { useEffect, useState } from "react";
import Spinner from "../../components/loaders/Spinner";
import { formatTime } from "../../utils/constants";
import { useNavigate } from "react-router-dom";
import { postAuthReq } from "../../utils/apiHandlers";
import { toast } from "react-toastify";
import { reactIcons } from "../../utils/icons";

const OnlinePurchase = () => {
  const [timer, setTimer] = useState(null);
  const [onlineOrderDetails, setOnlineOrderDetails] = useState({});

  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const onlineOrderDetails = JSON.parse(
      localStorage.getItem("onlineOrderDetails")
    );
    if (!onlineOrderDetails) return;
    setOnlineOrderDetails(onlineOrderDetails);
  }, []);

  useEffect(() => {
    const expireTime = parseInt(localStorage.getItem("expireTime"), 10);
    const interval = setInterval(() => {
      const now = Date.now();
      const difference = expireTime - now;
      if (difference <= 0) {
        clearInterval(interval);
        setTimer(0);
        localStorage.removeItem("expireTime");
      } else {
        setTimer(difference || 0);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [onlineOrderDetails]);

  const fetchOrderStatus = async () => {
    if (!onlineOrderDetails?.orderId) return;
    try {
      const payload = {
        orderId: onlineOrderDetails?.orderId
      };
      const res = await postAuthReq("/payment/paybridge/order-status", payload);
      if (res?.status) {
        toast.dismiss();
        if (res?.data?.status === "Success") {
          setTimeout(() => {
            localStorage.removeItem("orderId");
            localStorage.removeItem("onlineOrderDetails");
            localStorage.removeItem("expireTime");
            setTimer(0);
            navigate("/portal/dashboard");
          }, 1000);
          toast.success("Payment was successfully completed.");
        }
      } else {
        toast.dismiss();
        const errorMessage = Array.isArray(res?.error?.message)
          ? res?.error?.message[0]
          : res?.error?.message;
        toast.error(errorMessage);
      }
    } catch (error) {
      console.error("Error fetching order status:", error);
    }
  };

  useEffect(() => {
    if (!onlineOrderDetails?.orderId) return;
    fetchOrderStatus();
    const interval = setInterval(() => {
      const expireTime = parseInt(localStorage.getItem("expireTime"), 10);
      const now = Date.now();
      const difference = expireTime - now;
      if (difference <= 0) {
        clearInterval(interval);
        setTimer(0);
        localStorage.removeItem("expireTime");
      } else {
        fetchOrderStatus();
      }
    }, 25000);

    return () => clearInterval(interval);
  }, [onlineOrderDetails?.orderId]);

  const fetchOrderCheckStatus = async () => {
    if (!onlineOrderDetails?.orderId) return;
    setLoading(true);
    try {
      const payload = {
        orderId: onlineOrderDetails?.orderId
      };
      const res = await postAuthReq("/payment/paybridge/order-status", payload);
      if (res?.status) {
        setLoading(true);
        toast.dismiss();
        if (res?.data?.status === "Success") {
          setTimeout(() => {
            localStorage.removeItem("orderId");
            localStorage.removeItem("onlineOrderDetails");
            localStorage.removeItem("expireTime");
            setTimer(0);
            navigate("/portal/dashboard");
          }, 1000);
          toast.success("Payment was successfully completed.");
        } else {
          toast.dismiss();
          toast.error(
            `Your payment is not initiated or still ${res?.data?.data?.status}, Please wait..`
          );
        }
      } else {
        toast.dismiss();
        const errorMessage = Array.isArray(res?.error?.message)
          ? res?.error?.message[0]
          : res?.error?.message;
        toast.error(errorMessage);
      }
    } catch (error) {
      console.error("Error fetching order status:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const orderId = localStorage.getItem("orderId");
    if (!orderId) {
      navigate("/portal/dashboard");
    }
  }, []);

  const handleAction = (navigateTo, delay = 0) => {
    const items = ["orderId", "onlineOrderDetails", "expireTime"];
    const remove = () => items.forEach((i) => localStorage.removeItem(i));
    delay ? setTimeout(remove, delay) : remove();
    navigate(navigateTo);
  };

  const downloadSVGAsPNG = (svgString, fileName = "QRCode.png", scale = 2) => {
    const svgBlob = new Blob([svgString], {
      type: "image/svg+xml;charset=utf-8"
    });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const pngUrl = canvas.toDataURL("image/png");

      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = fileName;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      URL.revokeObjectURL(url);
    };

    img.src = url;
  };

  const decodeBase64SVG = (base64Svg) => {
    const base64 = base64Svg.split(",")[1]; // strip the prefix
    return atob(base64);
  };

  return (
    <div className="">
      {(isLoading ||
        !onlineOrderDetails ||
        Object.keys(onlineOrderDetails).length === 0) && <Spinner />}
      <>
        <div className="flex justify-center  items-center h-[100%] mt-8">
          <div className="text-white px-2 lg:px-3">
            <div className="pb-3">
              <h4 className="text-white  text-center text-16 md:text-[28px] lg:text-[36px]">
                Secures Your Spot on the{" "}
                <span className="text-[#EE0000] text-16 md:text-[28px] lg:text-[36px]">
                  MST Blockchain{" "}
                </span>
                <br />
                Purchase Your Fractions Today!
              </h4>
            </div>
            {timer > 0 && timer != null && (
              <>
                <div className="mt-5">
                  {" "}
                  <p className="text-[#EAEAEA] text-[15px] lg:text-[18px] md:text-18 font-semibold leading-5 lg:leading-7  text-center ">
                    Order Id :{" "}
                    {onlineOrderDetails?.orderId ||
                      localStorage.getItem("orderId")}
                  </p>
                </div>
                <div className="my-2">
                  {" "}
                  <p className="text-[#EAEAEA] text-[15px] lg:text-[18px] md:text-18 font-semibold leading-5 lg:leading-7  text-center ">
                    Number Of Fraction : {onlineOrderDetails?.fractions}
                  </p>
                </div>
                <div className="mb-5">
                  {" "}
                  <p className="text-[#EAEAEA] text-[15px] lg:text-[18px] md:text-18 font-semibold leading-5 lg:leading-7  text-center ">
                    Payable Amount : ₹
                    {Number(onlineOrderDetails?.amount).toFixed(2)}
                  </p>
                </div>
                <div
                  className={` w-full relative  block max-w-[250px] mx-auto mt-5 lg:mt-8  rounded shadow-lg bg-gradient-1 ${
                    onlineOrderDetails?.amount < 2000
                      ? "pt-[25px]"
                      : "py-[25px]"
                  }  lg:px-[25px]   px-[10px]`}
                >
                  <img
                    loading="lazy"
                    src={onlineOrderDetails?.data}
                    alt="QR Code"
                    className="w-[200px] mx-auto bg-white p-0  select-none "
                  />
                  {/* {onlineOrderDetails?.amount < 2000 && (
                    <button
                      onClick={() =>
                        downloadSVGAsPNG(
                          decodeBase64SVG(onlineOrderDetails?.data),
                          "QRCode.png"
                        )
                      }
                      className="mt-4 text-white absolute bg-black right-0 bottom-0   text-28 rounded-full"
                    >
                      {reactIcons.download}
                    </button>
                  )} */}
                  {onlineOrderDetails?.amount < 2000 && (
                    <div className="flex justify-center items-center">
                      <button
                        onClick={() =>
                          downloadSVGAsPNG(
                            decodeBase64SVG(onlineOrderDetails?.data),
                            "QRCode.png"
                          )
                        }
                        className=" text-white mt-2 mb-1 mx-auto bg-black  px-3 py-1   text-18 rounded-[8px]"
                      >
                        Download QR
                      </button>
                    </div>
                  )}
                </div>
                <div className="text-center mt-5 animate-pulse text-20">
                  Expire In : {formatTime(timer)}
                </div>{" "}
                <div className="mt-5">
                  {" "}
                  <p className=" text-12 md:text-18 font-semibold leading-5 lg:leading-7 mt-2 lg:mt-2 text-center">
                    <span className="text-[#EE0000]">Note:</span>{" "}
                    <span className="text-[#EAEAEA]">
                      Your payment will be settled within 10 minutes. After
                      settlement, your fraction count will be updated.
                    </span>
                  </p>
                </div>
                <div className="mt-5">
                  {" "}
                  <p className=" text-12 md:text-18 font-semibold leading-5 lg:leading-7 mt-2 lg:mt-2 text-center">
                    <span className="text-[#EE0000]">Note:</span>{" "}
                    <span className="text-[#EAEAEA]">
                      For payments above ₹2000, you must scan the QR code
                      directly — uploads or scans from the gallery are not
                      supported above ₹2000 payments.
                    </span>
                  </p>
                </div>
                <div className=" mt-7 flex gap-1 items-center justify-center lg:mt-10">
                  <button
                    type="button"
                    onClick={() => {
                      // setOpenPayment(false);
                      localStorage.removeItem("orderId");
                      localStorage.removeItem("onlineOrderDetails");
                      localStorage.removeItem("expireTime");
                      navigate(-1);
                    }}
                    className="text-black rounded-md font-semibold py-3 px-6 border border-[#EE0000] bg-white ml-4 md:text-16 text-12"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      fetchOrderCheckStatus();
                    }}
                    className="text-white rounded-md font-semibold py-3 px-6 bg-[#EE0000] ml-4 md:text-16 text-12"
                  >
                    Done
                  </button>
                </div>
              </>
            )}

            {timer == 0 && timer != null && (
              <>
                <div className="text-center text-22 mt-20  md:text-36">
                  Time's Up !!
                </div>

                <div className="mt-5">
                  {" "}
                  <p className=" text-12px md:text-18 font-semibold leading-5 lg:leading-7 mt-5 lg:mt-8 text-center">
                    <span className="text-[#EE0000]">Note:</span>{" "}
                    <span className="text-[#EAEAEA]">
                      Your payment is expected to be settled within 10 minutes.
                      If it is not processed within this timeframe,
                      <br /> please proceed to submit a manual purchase request.
                    </span>
                  </p>
                </div>
                <div className="flex  justify-center mt-10">
                  <button
                    type="button"
                    onClick={() => handleAction(-1)}
                    className="text-black rounded-md font-semibold py-3 px-6 border border-[#730000] bg-white ml-4 md:text-16 text-12"
                  >
                    Try Again
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleAction("/portal/purchase-receipt/0", 1000)
                    }
                    className="text-white rounded-md font-semibold py-3 px-6 bg-[#730000] ml-4 md:text-16 text-12"
                  >
                    Manual Request
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </>
    </div>
  );
};
export default OnlinePurchase;
