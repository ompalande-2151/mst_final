import React, { useEffect, useRef, useState } from "react";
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
import { reactIcons } from "../../utils/icons";
import OtpVerificationModal from "../../components/modals/OtpVerificationModal";
const RegisterPageMobile = () => {
  const navigate = useNavigate();
  const { referralCode } = useParams();
  const [steps, setSteps] = useState(1);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const referralCodeold = queryParams.get("UTH_sponsor");
  const [mobileOtpSent, setMobileOtpSent] = useState(false);
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [aadhartpSent, setAadharOtpSent] = useState(false);
  const [isInvalidAadhaar, setIsInvalidAadhaar] = useState(false);
  const [refrenceId, setRefrenceId] = useState("");
  const [errorMsg, setErrorMsg] = useState({
    term_and_condition: "",
  });
  const [isCheckbox, setIsCheckBox] = useState(false);
  const [stateid, setstateid] = useState({ id: 0, name: "" });
  const [focusedInput, setFocusedInput] = useState(null);
  const [eye, setEye] = useState(false);
  // const [sentOtp, setSentOtp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openOtpVerification, setOpenOtpVerification] = useState(false);
  const [timer, setTimer] = useState(0);
  const [userID, setUserID] = useState({});
  // const [otpLoading, setOtpLoading] = useState(false);
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    address_line_1: "",
    address_line_2: "",
    mobile: "",
    password: "",
    country: "",
    aadhaarOtp: "",
    emailVerificationCode: "",
    mobileVerificationCode: "",
    referralCode: "",
  });
  const [otpType, setOtpType] = useState("");
  const [formError, setFormError] = useState({
    firstname: "",
    lastname: "",
    email: "",
    address_line_1: "",
    mobile: "",
    password: "",
    country: "",
    aadhaarOtp: "",
    emailVerificationCode: "",
    mobileVerificationCode: "",
  });
  const inputRefs = {
    firstname: useRef(null),
    lastname: useRef(null),
    email: useRef(null),
    address_line_1: useRef(null),
    mobile: useRef(null),
    password: useRef(null),
    emailVerificationCode: useRef(null),
  };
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
    }
    setForm({
      ...form,
      [name]: name === "email" ? value.toLowerCase() : value,
    });
    setFormError({
      ...formError,
      [name]: "",
    });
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
    try {
      setIsLoading(true);
      const payload = {
        aadharNumber: form.aadharNumber,
        // captcha: form.captcha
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
        // setMobileOtpSent(true);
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
    <div
      className={`flex justify-center ${
        steps === 1 || steps === 2 ? "items-center " : "items-start"
      }  lg:pt-4 bg-[#0F0F0F] overflow-auto relative h-[100dvh]`}
    >
      <div className="text-white px-5 pt-4 lg:mb-5 w-full max-w-[900px] z-[9999]">
        <div
          className={`pt-2 lg:pt-0 pb-3 ${
            steps === 1 || steps === 2 ? "mb-10 text-center" : ""
          }`}
        >
          <h4 className="text-white text-18 !font-orbitron md:text-[28px] lg:text-[36px]">
            Become a Key Player in the{" "}
            <span className="text-[#EE0000]  text-18 md:text-[36px] lg:text-[40px]">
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
            <div className="lg:grid grid-cols-1  gap-6 mt-4">
              <div className="input_field mb-3 lg:mb-0">
                <label className="mb-2 block">Mobile number</label>
                <div className="relative">
                  <span className="cursor-pointer absolute left-[1px] top-[2px] py-[12.4px] lg:py-[11.4px] px-[6px]  border border-r-black border-y-0 border-l-0">
                    +91
                  </span>
                  <input
                    type="text"
                    placeholder="Enter Mobile Number"
                    name="mobile"
                    onChange={handleChange}
                    ref={inputRefs.mobile}
                    onFocus={() => handleFocus("mobile")}
                    onBlur={handleBlur}
                    maxLength={10}
                    autoComplete="off"
                    className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 pl-[60px] ${
                      focusedInput === "mobile"
                        ? "!border-[#EE0000]"
                        : "border-[#BEBEBE]"
                    }`}
                    onKeyDown={(e) => {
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
                    type="button"
                    disabled={!form?.referralCode || isLoading}
                    onClick={handleSentMobileOtp}
                    className={`ay-center right-[6px] ${
                      mobileOtpSent ? "bg-[#13c513]" : "bg-[#730000]"
                    }  rounded-r-[5px]  hover:bg-primary-100 text-black group w-[80px] h-[38px] flex-center cursor-pointer gap-1`}
                  >
                    <span
                      className={`text-14 text-white group-hover:text-white font-semibold`}
                    >
                      {isLoading ? <Loader /> : mobileOtpSent ? "SENT" : "OTP"}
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
          </div>
        )}

        {steps === 2 && (
          <div className="relative">
            <div className="lg:grid grid-cols-1  gap-6 mt-4">
              <div className="input_field mb-3 lg:mb-0">
                <label className="mb-2 block">Aadhar Number</label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="Enter your 12 digit Aadhar Number"
                    name="aadharNumber"
                    ref={inputRefs.email}
                    // onChange={handleChange}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 12);
                      setForm({ ...form, aadharNumber: value });
                      setIsInvalidAadhaar(false);
                      setFormError({ ...formError, aadharNumber: "" });
                    }}
                    onFocus={() => handleFocus("aadharNumber")}
                    onBlur={handleBlur}
                    maxLength={12}
                    autoComplete="off"
                    value={form.aadharNumber}
                    className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                      focusedInput === "aadharNumber"
                        ? "!border-[#EE0000]"
                        : "border-[#BEBEBE]"
                    }`}
                  />{" "}
                  <button
                    type="button"
                    onClick={handleSentAadhaarOtp}
                    disabled={isLoading}
                    className={`ay-center right-[6px]  rounded-r-[5px] ${
                      aadhartpSent ? "bg-[#13c513]" : "bg-[#730000]"
                    }  hover:bg-primary-100 text-black group w-[80px] h-[38px] flex-center cursor-pointer gap-1`}
                  >
                    <span
                      className={`text-14 text-white group-hover:text-white font-semibold`}
                    >
                      {isLoading ? <Loader /> : aadhartpSent ? "SENT" : "OTP"}
                    </span>
                    {!isLoading && (
                      <span className="text-20 text-white">
                        {reactIcons.rightarrow}
                      </span>
                    )}
                  </button>
                </div>
                <div
                  onClick={() => {
                    setSteps(1);
                    setForm({ ...form, aadharNumber: "" });
                  }}
                  className="text-white cursor-pointer text-end text-12 underline"
                >
                  Back
                </div>
                {formError.aadharNumber && (
                  <div className="form-eror">{formError.aadharNumber}</div>
                )}
              </div>
            </div>
          </div>
        )}
        {steps === 3 && (
          <div className="relative">
            <div className="lg:grid grid-cols-1  gap-6 mt-4">
              <div className="mb-3 lg:mb-0">
                <label className="mb-2 block">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter First Name"
                  ref={inputRefs.firstname}
                  value={form?.firstname}
                  autoComplete="off"
                  name="firstname"
                  onKeyDown={(e) => {
                    if (/[^a-zA-Z ]/.test(e.key)) {
                      e.preventDefault();
                    }
                  }}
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
                  placeholder="Enter Country Name"
                  name="country"
                  ref={inputRefs.country}
                  onKeyDown={(e) => {
                    if (/[^a-zA-Z ]/.test(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  value={form?.country}
                  disabled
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
                  placeholder="Enter State Name"
                  name="state"
                  ref={inputRefs.state}
                  onKeyDown={(e) => {
                    if (/[^a-zA-Z ]/.test(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onFocus={() => handleFocus("state")}
                  autoComplete="off"
                  value={form?.state}
                  disabled
                  onBlur={handleBlur}
                  onChange={handleChange}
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
                  placeholder="Enter City Name"
                  name="city"
                  ref={inputRefs.city}
                  onKeyDown={(e) => {
                    if (/[^a-zA-Z ]/.test(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  value={form?.city}
                  disabled
                  onFocus={() => handleFocus("city")}
                  autoComplete="off"
                  onBlur={handleBlur}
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
                  ref={inputRefs.address_line_1}
                  value={form?.address_line_1}
                  disabled
                  autoComplete="off"
                  onChange={handleChange}
                  onFocus={() => handleFocus("address_line_1")}
                  onBlur={handleBlur}
                  className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                    focusedInput === "address_line_1"
                      ? "!border-[#EE0000]"
                      : "border-[#BEBEBE]"
                  }`}
                />
                {formError.address_line_1 && (
                  <div className="form-eror">{formError.address_line_1}</div>
                )}
              </div>
              <div className="input_field mb-3 lg:mb-0">
                <label className="mb-2 block">Address Line 2</label>
                <input
                  type="text"
                  placeholder="Landmark , Other Details....."
                  name="address_line_2"
                  autoComplete="off"
                  onChange={handleChange}
                  onFocus={() => handleFocus("address_line_2")}
                  onBlur={handleBlur}
                  value={form?.address_line_2}
                  disabled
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
                  value={form.pinCode}
                  disabled
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= 6) {
                      handleChange(e);
                    }
                  }}
                  onFocus={() => handleFocus("pinCode")}
                  onBlur={handleBlur}
                  className={`text-input !bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                    focusedInput === "pinCode"
                      ? "!border-[#EE0000]"
                      : "border-[#BEBEBE]"
                  }`}
                />
                {formError.pinCode && (
                  <div className="form-eror">{formError.pinCode}</div>
                )}
              </div>

              <div className="input_field mb-3 lg:mb-0">
                <label className="mb-2 block">Referral Code</label>
                <input
                  type="text"
                  autoComplete="off"
                  className={`cursor-not-allowed text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14`}
                  value={form?.referralCode}
                  placeholder="Enter referral code"
                  onChange={handleChange}
                  name="referralCode"
                  disabled
                />
              </div>

              <div className="input_field mb-3 lg:mb-0">
                <label className="mb-2 block">Email Address</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter Email"
                    name="email"
                    ref={inputRefs.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus("email")}
                    onBlur={handleBlur}
                    autoComplete="off"
                    value={form.email.toLowerCase()}
                    className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14 ${
                      focusedInput === "email"
                        ? "!border-[#EE0000]"
                        : "border-[#BEBEBE]"
                    }`}
                  />{" "}
                  <button
                    type="button"
                    onClick={handleSentEmailOtp}
                    disabled={isLoading}
                    className={`ay-center right-[6px]  rounded-r-[5px] ${
                      emailOtpSent ? "bg-[#13c513]" : "bg-[#730000]"
                    }  hover:bg-primary-100 text-black group w-[80px] h-[38px] flex-center cursor-pointer gap-1`}
                  >
                    <span
                      className={`text-14   
                                        text-white group-hover:text-white
                                       font-semibold`}
                    >
                      {isLoading ? <Loader /> : emailOtpSent ? "SENT" : "OTP"}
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
                      ref={inputRefs.password}
                      onChange={handleChange}
                      autoComplete="off"
                      onFocus={() => handleFocus("password")}
                      onBlur={handleBlur}
                      onCopy={(e) => e.preventDefault()}
                      onPaste={(e) => e.preventDefault()}
                      onCut={(e) => e.preventDefault()}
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
                <div className="mb-3">
                  <div className="mb-2 flex gap-3">
                    <div className="mt-1">
                      <input
                        type="checkbox"
                        className=""
                        checked={isCheckbox}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <p className="text-[#fff] font-semibold cursor-pointer text-12 leading-[20px]">
                        By clicking this checkbox, you acknowledge that you have
                        read, understood, and agreed to be bound by MST's{" "}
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
                            window?.open("https://mstblockchain.com/kyc-policy")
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
                        , and you consent to comply with all applicable laws and
                        regulations governing these policies
                      </p>
                    </div>
                  </div>
                  {errorMsg.term_and_condition && (
                    <div className="form-eror mt-0 text-[10px]">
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
                    // onClick={() => setSteps(1)}
                    className="text-black py-3 px-4 bg-white rounded-md font-semibold border border-[#730000] text-12 md:text-16"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    onClick={handleSubmit}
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
          </div>
        )}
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
        <div className="fixed right-[165px] bottom-[112px]">
          <img
            loading="lazy"
            src="/images/outlit/smallbox.png"
            alt="Wave background"
            className="w-[50px] opacity-[0.2] select-none lg:opacity-100"
          />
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
        />
      )}
    </div>
  );
};
export default RegisterPageMobile;
