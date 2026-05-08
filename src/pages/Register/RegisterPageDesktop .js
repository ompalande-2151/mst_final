import React, { useEffect, useState } from "react";
import { isYupError, parseYupError } from "../../utils/Yup";
import {
  aadhaarOtpValidation,
  addBuyersValidation,
  emailOtpValidation,
  kycValidation,
  mobileOtpValidation,
} from "../../utils/validation";
import { toast } from "react-toastify";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { patchReq, postReq } from "../../utils/apiHandlers";
import Cookies from "js-cookie";
import Loader from "../../components/loaders/Loader";
import Footer from "../../components/Footer";
import { reactIcons } from "../../utils/icons";
import OtpVerificationModal from "../../components/modals/OtpVerificationModal";

const RegisterPageDesktop = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const referralCodeold = queryParams.get("UTH_sponsor");
  const { referralCode } = useParams();
  const [focusedInput, setFocusedInput] = useState(null);
  const [eye, setEye] = useState(false);
  const [openOtpVerification, setOpenOtpVerification] = useState(false);
  const [isInvalidAadhaar, setIsInvalidAadhaar] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [mobileOtpSent, setMobileOtpSent] = useState(false);
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [aadhartpSent, setAadharOtpSent] = useState(false);
  const [refrenceId, setRefrenceId] = useState("");
  const [userID, setUserID] = useState({});
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    address_line_1: "",
    address_line_2: "",
    mobile: "",
    password: "",
    aadhaarOtp: "",
    emailVerificationCode: "",
    mobileVerificationCode: "",
    referralCode: "",
  });
  const [formError, setFormError] = useState({
    firstname: "",
    lastname: "",
    email: "",
    address_line_1: "",
    mobile: "",
    password: "",
    aadhaarOtp: "",
    emailVerificationCode: "",
    mobileVerificationCode: "",
  });
  const [otpType, setOtpType] = useState("");
  const [errorMsg, setErrorMsg] = useState({
    state: "",
    city: "",
    term_and_condition: "",
  });
  const [isCheckbox, setIsCheckBox] = useState(false);
  const [steps, setSteps] = useState(1);
  const handleFocus = (name) => {
    setFocusedInput(name);
  };

  useEffect(() => {
    if (referralCode) {
      setForm({ ...form, referralCode: referralCode });
    }
    if (referralCodeold) {
      setForm({ ...form, referralCode: referralCodeold });
    }
  }, [referralCode, referralCodeold]);

  const handleBlur = () => {
    setFocusedInput(null);
  };
  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    if (type === "checkbox") {
      setIsCheckBox(checked);

      if (checked) {
        setErrorMsg((prev) => ({ ...prev, term_and_condition: "" }));
      } else {
        setErrorMsg((prev) => ({
          ...prev,
          term_and_condition: "Please check terms and conditions",
        }));
      }
    } else {
      setForm({
        ...form,
        [name]: name === "email" ? value.toLowerCase() : value,
      });
      setFormError({
        ...formError,
        [name]: "",
      });
    }
  };

  const handleSubmit = async (e) => {
    // e.preventDefault();
    if (isLoading) return;
    try {
      setIsLoading(true);
      setErrorMsg({ term_and_condition: "" });
      await addBuyersValidation.validate(form, {
        abortEarly: false,
      });
      if (!form?.emailVerificationCode) {
        setFormError({ email: "Please verify your email by otp" });
        return;
      }
      if (!form?.mobileVerificationCode) {
        setFormError({ mobile: "Please verify your mobile by otp" });
        return;
      }
      if (!isCheckbox) {
        setErrorMsg({
          term_and_condition: "Please check terms and conditions",
        });
        return;
      }
      const payload = {
        email: form?.email,
        emailVerificationCode: form?.emailVerificationCode,
        password: form?.password,
        userId: userID,
      };
      const res = await patchReq("/auth/update-user-registration", payload);
      const { status, data } = res;
      if (status) {
        Cookies.set("accessToken", data.accessToken);
        navigate("/portal/kyc");
        sessionStorage.setItem("referredAs", "User");
        localStorage.removeItem("referralCode");
        toast.success("Register Successfully");
      } else {
        if (Array.isArray(res?.error?.message)) {
          toast.error(res?.error?.message[0]);
          toast.error(res?.error?.message);
        }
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

  const handleSentEmailOtp = async (e) => {
    if (isLoading) return;
    if (timer == 0) {
      try {
        setIsLoading(true);
        await emailOtpValidation.validate(form, {
          abortEarly: false,
        });
        const payload = {
          email: form.email,
          type: "register",
        };
        const res = await postReq("/auth/send-code", payload);
        const { status, data } = res;
        if (status) {
          setTimer(data?.email?.timeout);
          setOtpType("email");
          setForm({ ...form, emailVerificationCode: "" });
          setEmailOtpSent(true);
          setOpenOtpVerification(true);
          toast.success("OTP Send Successfully");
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
        setIsLoading(false);
      }
    } else {
      toast.error(
        `Resend verification code on ${form?.email} not allowed with in 5 minutes`,
      );
    }
  };

  const handleSentMobileOtp = async (e) => {
    if (isLoading) return;
    // if (!form?.referralCode) {
    //   toast.dismiss();
    //   toast.error("No referral code found. You cannot register without one.");
    //   return;
    // }
    if (timer == 0) {
      try {
        setIsLoading(true);
        await mobileOtpValidation.validate(form, {
          abortEarly: false,
        });
        const payload = {
          mobile: "+91" + form.mobile,
          type: "register",
          country: "India",
        };
        const res = await postReq("/auth/send-code", payload);
        const { status, data } = res;
        if (status) {
          setTimer(data?.mobile?.timeout);
          setOtpType("Mobile");
          setForm({ ...form, mobileVerificationCode: "" });
          setMobileOtpSent(true);
          setOpenOtpVerification(true);
          toast.success("OTP Send Successfully");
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
        setIsLoading(false);
      }
    } else {
      toast.error(
        `Resend verification code on ${
          "+91" + form?.mobile
        } not allowed with in 5 minutes`,
      );
    }
  };

  const handleMobileOtpVerify = async (e) => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      const payload = {
        mobile: "+91" + form.mobile,
        code: form.mobileVerificationCode,
      };
      const res = await postReq("/auth/verify-mobile-otp", payload);
      const { status, data } = res;
      if (status) {
        setSteps(2);
        setOpenOtpVerification(false);
        setMobileOtpSent(false);
        toast.success("Mobile Verified Successfully");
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
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSentAadhaarOtp = async () => {
    if (isLoading || isInvalidAadhaar) {
      return;
    }
    // if (!/^[2-9]{1}[0-9]{11}$/.test(form.aadharNumber)) {
    //   toast.error("Enter valid Aadhaar number");
    //   return;
    // }
    try {
      setIsLoading(true);
      const payload = {
        aadharNumber: form.aadharNumber,
      };
      await kycValidation.validate(form, {
        abortEarly: false,
      });
      const res = await postReq("/kyc/generate-aadhar-otp", payload);
      const { status, data, error } = res;
      if (status && data?.isAadhaarHashExist) {
        setUserID(data?.isAadhaarHashExist?.userId);
        toast.success(data?.message);
        setForm({
          ...form,
          firstname: data?.isAadhaarHashExist?.user?.firstname,
          lastname: "",
          address_line_1: data?.isAadhaarHashExist?.address_line_1,
          address_line_2: data?.isAadhaarHashExist?.address_line_2,
          state: data?.isAadhaarHashExist?.state,
          country: data?.isAadhaarHashExist?.user?.country,
          city: data?.isAadhaarHashExist?.city,
          pinCode: data?.isAadhaarHashExist?.pinCode,
        });
        setSteps(3);
      }
      if (status && !data?.isAadhaarHashExist) {
        setAadharOtpSent(true);
        setRefrenceId(data?.refrenceId);
        toast.success(data?.message);
        setOtpType("Aadhaar");
        setOpenOtpVerification(true);
      } else {
        if (error?.message == "Invalid UID. Please enter valid UID") {
          setIsInvalidAadhaar(true);
          handleFocus("aadharNumber");
        }
        toast.dismiss();
        toast.error(
          error?.message === "Aadhaar number does not have mobile number"
            ? "Your mobile number is not linked to your Aadhar."
            : error?.message,
        );
      }
    } catch (error) {
      if (isYupError(error)) {
        setFormError(parseYupError(error));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleadharVerifyOtp = async () => {
    if (isLoading) return;

    try {
      setIsLoading(true);
      const payload = {
        otp: form.aadhaarOtp,
        mobileNumber: "+91" + form.mobile,
        refrenceId: refrenceId,
        referralCode: form?.referralCode,
        isJoinedUsingReferral: true,
        dialCode: "+91",
        aadharNumber: form.aadharNumber,
      };
      await aadhaarOtpValidation.validate(form, {
        abortEarly: false,
      });
      const res = await postReq("/kyc/verify-aadhar-otp", payload);
      const { status, data } = res;
      if (status) {
        setSteps(3);
        setUserID(data?.userId);
        setForm({
          ...form,
          firstname: data?.data?.name,
          lastname: "",
          address_line_1:
            data?.data?.address?.house + " " + data?.data?.address?.street,
          address_line_2: data?.data?.address?.landmark
            ? data?.data?.address?.landmark +
              " " +
              data?.data?.address?.locality
            : data?.data?.address?.subDistrict + " " + data?.data?.address?.vtc,
          state: data?.data?.address?.state,
          country: data?.data?.address?.country,
          city: data?.data?.address?.district,
          pinCode: data?.data?.address?.pin,
        });
        toast.dismiss();
        setTimer(0);
        setTimeout(() => {
          setOpenOtpVerification(false);
        }, 1000);
        toast.success(
          data?.status == "success"
            ? "Your Aadhaar verification has been successfully completed"
            : data?.status,
        );
      } else {
        // setIsInvalidAadhaar(true);
        console.log(res?.error?.message, "res?.error?.message");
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

  return (
    <>
      <div
        className={`flex justify-center  ${
          steps === 1 || steps === 2 ? "items-center " : "items-start"
        }  lg:pt-4 bg-[#0F0F0F] overflow-auto relative h-[100dvh]`}
      >
        <div className="text-white px-5 pt-4 lg:mb-5 w-full max-w-[920px] z-[9999]">
          <div
            className={`pt-2  lg:pt-0 pb-3 ${
              steps === 1 || steps === 2 ? "mb-16 text-center" : ""
            }`}
          >
            <h4 className="text-white  text-18 !font-orbitron md:text-[28px] lg:text-[36px]">
              Become a Key Player in the{" "}
              <span className="text-[#EE0000]  text-18 md:text-[32px] lg:text-[36px]">
                MST Blockchain{" "}
              </span>{" "}
              {steps == 1
                ? "Enter your mobile number to take the first step toward securing your place in the MST Blockchain."
                : steps == 2
                  ? "Complete Aadhaar verification to proceed securely on the MST Blockchain and unlock your access."
                  : "Fill Out The form below to secure your Node today!"}
            </h4>
          </div>

          {steps === 1 && (
            <div className="relative">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSentMobileOtp();
                }}
              >
                <div className="max-w-[500px] mx-auto">
                  <div className="input_field max-w-[465px] relative mb-3 lg:mb-0">
                    <label className="mb-2 block">Mobile number </label>
                    <div className="relative">
                      <span className="cursor-pointer absolute left-[1px] top-[2px] py-[16.4px] lg:py-[11.4px] px-[6px]  border border-r-black border-y-0 border-l-0">
                        +91
                      </span>
                      <input
                        type="text"
                        placeholder="Enter Mobile Number"
                        name="mobile"
                        maxLength={10}
                        onChange={handleChange}
                        onFocus={() => handleFocus("mobile")}
                        onBlur={handleBlur}
                        autoComplete="off"
                        className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 pl-[60px] ${
                          focusedInput === "mobile"
                            ? "!border-[#EE0000]"
                            : "border-[#BEBEBE]"
                        }`}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") return;
                          if (
                            !/[0-9]/.test(e.key) &&
                            e.key !== "Backspace" &&
                            e.key !== "Tab"
                          ) {
                            e.preventDefault();
                          }
                        }}
                      />
                      <button
                        type="submit"
                        disabled={isLoading || !form?.referralCode}
                        className={`ay-center right-[6px] ${
                          mobileOtpSent ? "bg-[#13c513]" : "bg-[#730000]"
                        } rounded-r-[5px] hover:bg-primary-100 text-black group w-[80px] h-[38px] flex-center cursor-pointer gap-1`}
                      >
                        <span
                          className={`text-14 text-white group-hover:text-white font-semibold`}
                        >
                          {isLoading ? (
                            <Loader />
                          ) : mobileOtpSent ? (
                            "SENT"
                          ) : (
                            "OTP"
                          )}
                        </span>
                        {!isLoading && (
                          <span className="text-20 text-white">
                            {reactIcons.rightarrow}
                          </span>
                        )}
                      </button>
                    </div>

                    {formError.mobile && (
                      <div className="form-eror">{formError.mobile}</div>
                    )}
                  </div>
                </div>
              </form>
            </div>
          )}

          {steps === 2 && (
            <div className="relative">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSentAadhaarOtp();
                }}
              >
                <div className="max-w-[500px] mx-auto">
                  <div className="input_field max-w-[465px] relative mb-3 lg:mb-0">
                    <label className="mb-2 block">Aadhar Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="Enter your 12 digit Aadhar Number"
                        name="aadharNumber"
                        onChange={(e) => {
                          const value = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 12);
                          setForm({ ...form, aadharNumber: value });
                          setIsInvalidAadhaar(false);
                          setFormError({ ...formError, aadharNumber: "" });
                        }}
                        maxLength={12}
                        value={form.aadharNumber}
                        onFocus={() => handleFocus("aadharNumber")}
                        onKeyDown={(e) => {
                          if (e.key === " ") {
                            e.preventDefault();
                          }
                        }}
                        onBlur={handleBlur}
                        autoComplete="off"
                        className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                          focusedInput === "aadharNumber"
                            ? "!border-[#EE0000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      <button
                        type="submit"
                        disabled={isLoading}
                        className={`ay-center right-[6px] ${
                          aadhartpSent ? "bg-[#13c513]" : "bg-[#730000]"
                        } rounded-r-[5px] hover:bg-primary-100 text-black group w-[80px] h-[38px] flex-center cursor-pointer gap-1`}
                      >
                        <span
                          className={`text-14 text-white group-hover:text-white font-semibold`}
                        >
                          {isLoading ? (
                            <Loader />
                          ) : aadhartpSent ? (
                            "SENT"
                          ) : (
                            "OTP"
                          )}
                        </span>
                        {!isLoading && (
                          <span className="text-20 text-white">
                            {reactIcons.rightarrow}
                          </span>
                        )}
                      </button>
                    </div>
                    <div className="text-white cursor-pointer text-end text-12 underline mt-0.5">
                      <span
                        onClick={() => {
                          setSteps(1);
                          setForm({ ...form, aadharNumber: "" });
                        }}
                      >
                        Back
                      </span>
                    </div>
                    {formError.aadharNumber && (
                      <div className="form-eror -mt-1">
                        {formError.aadharNumber}
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
          )}

          {steps === 3 && (
            <div className="relative">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit();
                }}
              >
                <div className="lg:grid grid-cols-2 gap-6 mt-4">
                  <div className="mb-3 lg:mb-0">
                    <label className="mb-2 block">Full Name</label>
                    <input
                      type="text"
                      placeholder="Enter First Name"
                      autoComplete="off"
                      name="firstname"
                      disabled
                      value={form?.firstname}
                      onFocus={() => handleFocus("firstname")}
                      onBlur={handleBlur}
                      onChange={handleChange}
                      className={`text-input bg-[#786e6e4d] text-white text-12 lg:text-14 border ${
                        focusedInput === "firstname"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                    {formError.firstname && (
                      <div className="form-eror">{formError.firstname}</div>
                    )}
                  </div>
                  <div className="mb-3 lg:mb-0">
                    <label className="mb-2 block">Country</label>
                    <input
                      type="text"
                      placeholder="Enter Country"
                      name="country"
                      disabled
                      value={form?.country}
                      onKeyDown={(e) => {
                        if (/[^a-zA-Z ]/.test(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      onFocus={() => handleFocus("country")}
                      autoComplete="off"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      className={`text-input bg-[#786e6e4d] text-white border-[#BEBEBE] text-12 lg:text-14 border ${
                        focusedInput === "country"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                    {formError.country && (
                      <div className="form-eror">{formError.country}</div>
                    )}
                  </div>
                  <div className="mb-3 lg:mb-0">
                    <label className="mb-2 block">State</label>
                    <input
                      type="text"
                      placeholder="Enter State"
                      name="state"
                      onKeyDown={(e) => {
                        if (/[^a-zA-Z ]/.test(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      onFocus={() => handleFocus("state")}
                      autoComplete="off"
                      onBlur={handleBlur}
                      disabled
                      onChange={handleChange}
                      value={form?.state}
                      className={`text-input bg-[#786e6e4d] text-white border-[#BEBEBE] text-12 lg:text-14 border ${
                        focusedInput === "state"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                    {formError.state && (
                      <div className="form-eror">{formError.state}</div>
                    )}
                  </div>
                  <div className="mb-3 lg:mb-0">
                    <label className="mb-2 block">City</label>
                    <input
                      type="text"
                      placeholder="Enter City"
                      name="city"
                      disabled
                      onKeyDown={(e) => {
                        if (/[^a-zA-Z ]/.test(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      onFocus={() => handleFocus("city")}
                      autoComplete="off"
                      onBlur={handleBlur}
                      value={form?.city}
                      onChange={handleChange}
                      className={`text-input bg-[#786e6e4d] text-white border-[#BEBEBE] text-12 lg:text-14 border ${
                        focusedInput === "city"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                    {formError.city && (
                      <div className="form-eror">{formError.city}</div>
                    )}
                  </div>

                  <div className="input_field mb-3 lg:mb-0">
                    <label className="mb-2 block">Address Line 1</label>
                    <input
                      type="text"
                      placeholder="House No., Street No...."
                      name="address_line_1"
                      autoComplete="off"
                      disabled
                      onChange={handleChange}
                      value={form?.address_line_1}
                      onFocus={() => handleFocus("address_line_1")}
                      onBlur={handleBlur}
                      className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                        focusedInput === "address_line_1"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                    {formError.address_line_1 && (
                      <div className="form-eror">
                        {formError.address_line_1}
                      </div>
                    )}
                  </div>
                  <div className="input_field mb-3 lg:mb-0">
                    <label className="mb-2 block">Address Line 2</label>
                    <input
                      type="text"
                      placeholder="Landmark , Other Details....."
                      name="address_line_2"
                      autoComplete="off"
                      disabled
                      onChange={handleChange}
                      value={form?.address_line_2}
                      onFocus={() => handleFocus("address_line_2")}
                      onBlur={handleBlur}
                      className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                        focusedInput === "address_line_2"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                  </div>

                  <div className="input_field mb-3 lg:mb-0">
                    <label className="mb-2 block">Pincode</label>
                    <input
                      type="number"
                      placeholder="Enter pincode"
                      name="pinCode"
                      autoComplete="off"
                      disabled
                      value={form?.pinCode}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value.length <= 6) {
                          handleChange(e);
                        }
                      }}
                      onFocus={() => handleFocus("pinCode")}
                      onBlur={handleBlur}
                      className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                        focusedInput === "pinCode"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                    {formError.pinCode && (
                      <div className="form-eror">{formError.pinCode}</div>
                    )}
                  </div>
                  {/* {(referralCode ||
                    referralCodeold ||
                    (form?.referralCode &&
                      form?.referralCode !==
                        process.env.REACT_APP_REFERAL_CODE)) && ( */}
                  <div className="input_field mb-3 lg:mb-0">
                    <label className="mb-2 block">Referral Code</label>
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="Enter referral code"
                      value={form?.referralCode}
                      onChange={handleChange}
                      name="referralCode"
                      disabled
                      className={`cursor-not-allowed text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14`}
                    />
                  </div>

                  <div className="input_field  mb-3 lg:mb-0">
                    <label className="mb-2 block">Email Address</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Enter Email"
                        name="email"
                        onChange={handleChange}
                        value={form?.email?.toLowerCase()}
                        onFocus={() => handleFocus("email")}
                        onKeyDown={(e) => {
                          if (e.key === " ") {
                            e.preventDefault();
                          }
                        }}
                        onBlur={handleBlur}
                        autoComplete="off"
                        className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                          focusedInput === "email"
                            ? "!border-[#EE0000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={handleSentEmailOtp}
                        disabled={isLoading}
                        className={`ay-center right-[6px] ${
                          emailOtpSent ? "bg-[#13c513]" : "bg-[#730000]"
                        }  rounded-r-[5px]  hover:bg-primary-100 text-black group w-[80px] h-[38px] flex-center cursor-pointer gap-1`}
                      >
                        <span
                          className={`text-14  
                        text-white group-hover:text-white
                       font-semibold`}
                        >
                          {emailOtpSent ? "SENT" : "OTP"}{" "}
                        </span>
                        {!isLoading && (
                          <span className="text-20 text-white">
                            {reactIcons.rightarrow}
                          </span>
                        )}
                      </button>
                    </div>
                    {formError.email && (
                      <div className="form-eror">{formError.email}</div>
                    )}
                  </div>
                  <div className="mb-3 lg:mb-0">
                    <div className="input_field relative">
                      <label className="mb-2 block">Password</label>
                      <div className="flex items-center">
                        <input
                          type={eye ? "text" : "password"}
                          placeholder="Password"
                          name="password"
                          onChange={handleChange}
                          autoComplete="off"
                          onFocus={() => handleFocus("password")}
                          onBlur={handleBlur}
                          onCopy={(e) => e.preventDefault()}
                          onPaste={(e) => e.preventDefault()}
                          onCut={(e) => e.preventDefault()}
                          onKeyDown={(e) => {
                            if (
                              (e.ctrlKey || e.metaKey) &&
                              ["v", "c", "x", "V", "C", "X"].includes(e.key)
                            ) {
                              e.preventDefault();
                            }
                            if (e.key === " ") {
                              e.preventDefault();
                            }
                          }}
                          className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] flex-1 pr-12 text-12 lg:text-14 ${
                            focusedInput === "password"
                              ? "!border-[#EE0000]"
                              : "border-[#BEBEBE]"
                          }`}
                        />
                        <button
                          type="button"
                          className="absolute right-4 top-[68%] transform -translate-y-1/2 cursor-pointer z-0 no-focus-ring"
                          onClick={() => setEye(!eye)}
                        >
                          {eye ? (
                            <AiFillEye className="text-2xl text-theme-text" />
                          ) : (
                            <AiFillEyeInvisible className="text-2xl text-theme-text" />
                          )}
                        </button>
                      </div>
                    </div>
                    {formError.password && (
                      <div className="form-eror">{formError.password}</div>
                    )}
                  </div>
                  <div className="col-span-2 flex flex-col lg:flex-row justify-between items-center mt-4 lg:mt-0">
                    <div className="">
                      <div className="flex justify-center gap-3 items-center mt-5 mb-2">
                        <input
                          type="checkbox"
                          checked={isCheckbox}
                          onChange={handleChange}
                        />
                        <p className="text-[#fff] leading-5 font-semibold cursor-pointer text-12 text-start">
                          By clicking this checkbox, you acknowledge that you
                          have read, understood, and agreed to be bound by MST's{" "}
                          <span
                            className="cursor-pointer text-12 border-b"
                            onClick={() =>
                              window?.open("https://mstblockchain.com/terms")
                            }
                          >
                            Terms & Conditions
                          </span>{" "}
                          ,{" "}
                          <span
                            className="cursor-pointer text-12 border-b"
                            onClick={() =>
                              window?.open(
                                "https://mstblockchain.com/kyc-policies",
                              )
                            }
                          >
                            Know Your Customer (KYC) policy
                          </span>{" "}
                          , and{" "}
                          <span
                            className="cursor-pointer text-12 border-b"
                            onClick={() =>
                              window?.open(
                                "https://mstblockchain.com/aml-policies",
                              )
                            }
                          >
                            Anti-Money Laundering (AML) policy
                          </span>
                          , and you consent to comply with all applicable laws
                          and regulations governing these policies.
                        </p>
                      </div>
                      {errorMsg.term_and_condition && (
                        <div className="form-eror mt-0">
                          {errorMsg.term_and_condition}
                        </div>
                      )}
                      <div className="hidden lg:flex mt-5 mb-5">
                        <p
                          className="text-[#EE0000] font-semibold cursor-pointer text-16"
                          onClick={() => navigate("/portal/login")}
                        >
                          Already have an account? Click here to Login
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-6 mb-0 lg:mb-0">
                      <button
                        type="button"
                        onClick={() => navigate("/portal")}
                        disabled={isLoading}
                        // onClick={() => setSteps(1)}
                        className="text-black py-3 px-4 bg-white rounded-md font-semibold border border-[#730000] text-12 md:text-16"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        // onClick={handleSubmit}
                        disabled={isLoading}
                        className="text-white rounded-md border border-white font-semibold py-3 px-6 bg-[#730000] text-12 md:text-16"
                      >
                        {isLoading ? <Loader /> : "Register"}
                      </button>
                    </div>

                    <div className="flex lg:hidden mt-4">
                      <p
                        className="text-[#EE0000] font-semibold cursor-pointer text-12 text-center mb-3"
                        onClick={() => navigate("/portal/login")}
                      >
                        Already have an account? Click here to Login
                      </p>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          )}
          <div
            className={`block  ${
              steps === 1 || steps === 2 ? "mt-20" : " mt-5"
            }`}
          >
            <Footer />
          </div>
        </div>
        <div className="fixed right-[8px] lg:right-[0px] bottom-0">
          <div className="fixed right-[8px] lg:right-[0px] bottom-0">
            <img
              loading="lazy"
              src="/images/wave.png"
              alt="Loading"
              className="select-none"
            />
          </div>
          <div className="fixed right-[50px] bottom-[40px]">
            <img
              loading="lazy"
              src="/images/outlit/bigbox.png"
              alt="Wave background"
              className="w-[85px] opacity-[0.2] select-none lg:opacity-100"
            />
          </div>
          <div className="fixed right-[165px]  bottom-[112px]">
            <img
              loading="lazy"
              src="/images/outlit/smallbox.png"
              alt="Wave background"
              className="w-[50px] opacity-[0.2] select-none lg:opacity-100"
            />
          </div>
        </div>
      </div>
      {openOtpVerification && (
        <OtpVerificationModal
          form={form}
          setForm={setForm}
          handleSentEmailOtp={handleSentEmailOtp}
          handleSentMobileOtp={handleSentMobileOtp}
          type={otpType}
          open={openOtpVerification}
          setOpen={setOpenOtpVerification}
          formError={formError}
          setFormError={setFormError}
          timer={timer}
          setTimer={setTimer}
          setMobileOtpSent={setMobileOtpSent}
          setEmailOtpSent={setEmailOtpSent}
          setAadharOtpSent={setAadharOtpSent}
          handleMobileOtpVerify={handleMobileOtpVerify}
          handleadharVerifyOtp={handleadharVerifyOtp}
          handleSentAadhaarOtp={handleSentAadhaarOtp}
          isLoading={isLoading}
        />
      )}
    </>
  );
};
export default RegisterPageDesktop;
