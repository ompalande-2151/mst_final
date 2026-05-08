import React, { useEffect, useState } from "react";
import { postAuthReq } from "../../utils/apiHandlers";
import { isYupError, parseYupError } from "../../utils/Yup";
import {
  kycInnerValidation,
  otpValidation,
  panCardValidation
} from "../../utils/validation";
import { toast } from "react-toastify";
import Loader from "../../components/loaders/Loader";
import Aadharcard from "./AadharCard";
import PanCard from "./PanCard";
import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "../../redux/Slice/User/user";
// import { reactIcons } from "../../utils/icons";
// import KycCompleted from "./KycCompleted";
const Kyc = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [refrenceId, setRefrenceId] = useState("");
  // const [open, setOpen] = useState(true);
  // const [captchaImg, setCaptchaImg] = useState("");
  // const [isRotating, setIsRotating] = useState(false);
  const [form, setForm] = useState({
    aadharNumber: "",
    // captcha: "",
    otp: "",
    panNumber: "",
    mobileNumber: ""
  });
  const [formError, setFormError] = useState({
    aadharNumber: "",
    // captcha: "",
    otp: "",
    panNumber: "",
    mobileNumber: ""
  });
  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setForm({
  //     ...form,
  //     [name]: value
  //   });
  //   setFormError({
  //     ...formError,
  //     [name]: ""
  //   });
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "aadharNumber") {
      // Only numbers & max 12 digits
      const numericValue = value.replace(/\D/g, "").slice(0, 12);
      setForm({
        ...form,
        [name]: numericValue
      });
      setFormError({
        ...formError,
        [name]: ""
      });
      return;
    }
    setForm({
      ...form,
      [name]: value
    });

    setFormError({
      ...formError,
      [name]: ""
    });
  };

  const handleSentOtp = async () => {
    if (otpLoading) return;
    try {
      setOtpLoading(true);
      const payload = {
        aadharNumber: form.aadharNumber
        // captcha: form.captcha
      };
      await kycInnerValidation.validate(form, {
        abortEarly: false
      });
      const res = await postAuthReq(
        "/kyc/generate-aadhar-otp-for-pre-registered",
        payload
      );
      const { status, data, error } = res;
      if (status) {
        setOtpSent(true);
        setRefrenceId(data?.refrenceId);
        toast.success(data?.message);
      } else {
        toast.error(
          error?.message === "Aadhaar number does not have mobile number"
            ? "Your mobile number is not linked to your Aadhar."
            : error?.message
        );
      }
    } catch (error) {
      if (isYupError(error)) {
        setFormError(parseYupError(error));
      }
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      const payload = {
        otp: form.otp,
        mobileNumber: form.mobileNumber,
        refrenceId: refrenceId,
        aadharNumber: form.aadharNumber,
        dialCode: "+91"
      };
      await otpValidation.validate(form, {
        abortEarly: false
      });
      const res = await postAuthReq(
        "/kyc/verify-aadhar-otp-for-pre-registered",
        payload
      );
      const { status, data } = res;
      if (status) {
        setForm({
          otp: "",
          mobileNumber: ""
        });
        toast.success(
          data?.status == "success"
            ? "Your Aadhaar verification has been successfully completed"
            : data?.status
        );
        dispatch(fetchUserData());
      } else {
        toast.error(res?.error?.message);
      }
    } catch (error) {
      if (isYupError(error)) {
        setFormError(parseYupError(error));
      }
    } finally {
      setIsLoading(false);
    }
  };
  const handleVerifyPanCard = async () => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      const payload = {
        aadhaarNumber: form.aadharNumber,
        panNumber: form.panNumber
      };
      await panCardValidation.validate(form, {
        abortEarly: false
      });
      const res = await postAuthReq("/kyc/pan-varification", payload);
      const { status, data } = res;
      if (status) {
        dispatch(fetchUserData());
        toast.success(data?.status);
        setForm({
          panNumber: ""
        });
      } else {
        toast.error(res?.error?.message);
      }
    } catch (error) {
      if (isYupError(error)) {
        setFormError(parseYupError(error));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setOtpSent(false);
    setForm({
      aadharNumber: "",
      captcha: "",
      otp: "",
      panNumber: ""
    });

    setFormError({});
  };

  const getToken =
    sessionStorage.getItem("referredAs") == "User"
      ? Cookies.get("accessToken")
      : Cookies.get("pfaccessToken");
  const { userData } = useSelector((state) => state?.user || {});
  useEffect(() => {
    dispatch(fetchUserData());
  }, [dispatch]);
  const isVerify = userData && userData?.isVerified;
  const isAadharVerify = userData && userData?.meta?.isAadhaarVerified;

  return (
    <>
      {!isVerify ? (
        <div className="h-[100%]">
          <div className="max-w-[740px] text-white">
            <ul className="flex items-center justify-around">
              <li className="mb-1 block text-12 font-semibold">Step 1</li>
              <li className="mb-1 block text-12 font-semibold">Step 2</li>
            </ul>
            <div className="pb-[20px] relative">
              <div
                className={`flex items-center justify-around overflow-hidden rounded-full border border-[#FF0000] ${
                  isAadharVerify ? "animate-fill border border-none" : ""
                }`}
              >
                <div
                  className={`cursor-default text-14 md:text-20 w-1/2 text-center py-2.5 rounded-full ${
                    !isAadharVerify ? "animate-retract" : ""
                  }`}
                >
                  Aadhaar Card
                </div>
                <div
                  className={`cursor-default text-14 md:text-20 w-1/2 text-center py-2.5 rounded-full ${
                    isAadharVerify ? "" : ""
                  }`}
                >
                  PAN Card
                </div>
                <div
                  className={`absolute ${
                    !isAadharVerify
                      ? "left-[320px] top-[55px]"
                      : "right-0 top-[55px]"
                  }`}
                >
                  {/* <p className="text-12 text-white">Processing</p> */}
                </div>
              </div>
            </div>
            <div className="p-3 mt-5 border border-[#FF0000] rounded transition ease-in-out delay-150">
              {/* <label className="mb-1 block text-10 md:text-12 font-semibold">
                Two Step Verification
              </label> */}
              {/* <div className="flex items-center gap-3 mb-5">
                <button
                  type="submit"
                  className={`rounded py-2.5 px-6 text-10 md:text-12 min-w-[120px] font-semibold cursor-default ${
                    !isAadharVerify
                      ? "bg-gradient-red text-white border border-white"
                      : "text-[#000000CC] border bg-white border-[#FF0000]"
                  }`}
                >
                  Aadhaar Card
                </button>
                <button
                  type="submit"
                  className={`rounded py-2.5 px-6 text-12 min-w-[120px] font-semibold cursor-default ${
                    isAadharVerify
                      ? "bg-gradient-red text-white border border-white"
                      : "text-[#000000CC] border bg-white border-[#FF0000]"
                  }`}
                >
                  PAN Card
                </button>
              </div> */}
              <div>
                {!isAadharVerify && (
                  <Aadharcard
                    form={form}
                    formError={formError}
                    handleChange={handleChange}
                    handleSentOtp={handleSentOtp}
                    otpLoading={otpLoading}
                    optSent={otpSent}
                    // generateCaptcha={generateCaptcha}
                    // isRotating={isRotating}
                    // captchaImg={captchaImg}
                    isVerify={isVerify}
                    getToken={getToken}
                    setFormError={setFormError}
                    setForm={setForm}
                  />
                )}
                {isAadharVerify && (
                  <div className="input_field mt-2 mb-5">
                    <label className="mb-1 block text-12 font-semibold">
                      Enter Aadhaar Card No.
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Enter Aadhaar Number"
                        name="aadharNumber"
                        autoComplete="off"
                        value={form.aadharNumber}
                        onChange={handleChange}
                        className="bg-white min-h-[45px] max-h-[45px] text-black !outline-none rounded border text-14 selection:bg-blue-200 selection:text-black"
                      />
                    </div>
                    {formError.aadharNumber && (
                      <div className="form-eror">{formError.aadharNumber}</div>
                    )}
                  </div>
                )}
                {isAadharVerify && (
                  <PanCard
                    form={form}
                    formError={formError}
                    handleChange={handleChange}
                  />
                )}
                <div className="flex justify-end items-center gap-2 mt-8">
                  {!isAadharVerify && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-white rounded-md font-normal py-2.5 px-8 bg-[#000000] border border-[#730000] md:text-16 text-14 w-1/2 md:w-[140px]"
                      disabled={isVerify && getToken}
                    >
                      Reset
                    </button>
                  )}
                  {!otpSent && !isAadharVerify && (
                    <button
                      type="button"
                      onClick={handleSentOtp}
                      className="text-white py-2.5 px-7 bg-gradient-red rounded-md font-normal border border-[#730000] w-1/2 md:w-[145px]"
                    >
                      {otpLoading ? <Loader /> : "Send OTP"}
                    </button>
                  )}

                  {otpSent && !isAadharVerify && (
                    <button
                      type="button"
                      // onClick={handleSentOtp}
                      onClick={handleVerifyOtp}
                      className="text-white py-2.5 px-8 bg-gradient-red rounded-md font-normal border border-[#730000] w-1/2 md:w-[145px]"
                    >
                      {isLoading ? <Loader /> : "Submit"}
                    </button>
                  )}
                  {}
                  {isAadharVerify && (
                    <button
                      type="button"
                      onClick={handleVerifyPanCard}
                      className="text-white py-2.5 px-8 bg-gradient-red rounded-md font-normal border border-[#730000] w-1/2 md:w-[180px]"
                      disabled={isVerify && getToken}
                    >
                      {isLoading ? <Loader /> : "Submit"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-full">
          <div className="max-w-full md:w-[80%] border border-white p-5 rounded-lg min-h-[500px] flex flex-col justify-center items-center">
            <img
              loading="lazy"
              src="/images/check.png"
              alt="check"
              className="w-20 mx-auto"
            />
            <p className="text-white max-w-[600px] mx-auto text-center leading-[22px] text-12 md:text-14 lg:text-16 mt-5 my-5">
              Thank you for becoming a member of mstblockchain.com and
              successfully completing your KYC process.
            </p>
            <button
              type="button"
              className="btn btn-danger !text-16 md:!text-22  w-full mt-6 bg-[#730000]"
            >
              Your KYC Verification has been done.
            </button>
          </div>
        </div>
      )}
      {/* {isVerify && <KycCompleted setOpen={setOpen} open={open} />} */}
    </>
  );
};
export default Kyc;
