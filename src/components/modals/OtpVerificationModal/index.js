import { Dialog, DialogContent } from "@mui/material";
import React, { useEffect } from "react";
import { reactIcons } from "../../../utils/icons";
import OtpInput from "react-otp-input";
import { formatTime } from "../../../utils/constants";
import { toast } from "react-toastify";
import Loader from "../../loaders/Loader";
const OtpVerificationModal = ({
  form,
  setForm,
  handleSentEmailOtp,
  handleSentMobileOtp,
  type,
  open,
  setOpen,
  formError,
  setFormError,
  timer,
  setTimer,
  setMobileOtpSent,
  setEmailOtpSent,
  setAadharOtpSent,
  handleSubmit,
  state,
  handleMobileOtpVerify,
  handleadharVerifyOtp,
  handleSentAadhaarOtp,
  isLoading,
}) => {
  useEffect(() => {
    if (timer <= 0) return;
    const newTimer = setInterval(() => {
      setTimer((prev) => prev - 1000);
    }, 1000);
    return () => clearInterval(newTimer);
  }, [timer]);

  const handleOtpSubmit = () => {
    if (type == "email") {
      if (
        form?.emailVerificationCode &&
        form?.emailVerificationCode.length == 6
      ) {
        toast.dismiss();
        toast.success("Otp submitted successfully");
        setTimer(0);
        setEmailOtpSent(false);
        setTimeout(() => {
          setOpen(false);
        }, 1000);
      } else {
        setFormError({ emailVerificationCode: "Please enter 6-digit otp" });
      }
    } else if (type == "Aadhaar") {
      if (form?.aadhaarOtp && form?.aadhaarOtp.length == 6) {
        handleadharVerifyOtp();
        setAadharOtpSent(false);
      } else {
        setFormError({ aadhaarOtp: "Please enter 6-digit otp" });
      }
    } else {
      if (
        form?.mobileVerificationCode &&
        form?.mobileVerificationCode.length == 6
      ) {
        toast.dismiss();
        // setMobileOtpSent(false);
        handleMobileOtpVerify();
        setTimer(0);
        // setTimeout(() => {
        //   setOpen(false);
        // }, 1000);
      } else {
        setFormError({ mobileVerificationCode: "Please enter 6-digit otp" });
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        state === "bankOtp" ? handleSubmit() : handleOtpSubmit();
      }
    };

    window?.addEventListener("keydown", handleKeyDown);

    return () => {
      window?.removeEventListener("keydown", handleKeyDown);
    };
  }, [state, handleSubmit, handleOtpSubmit]);

  return (
    <>
      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
          setMobileOtpSent(false);
          setEmailOtpSent(false);
          setAadharOtpSent(false);
        }}
        scroll="paper"
        fullWidth={true}
        maxWidth="sm"
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{
          zIndex: 9999,
          "& .MuiDialog-root": {
            zIndex: 9999,
          },
          "& .MuiBackdrop-root": {
            zIndex: 9998,
          },
          "& .MuiPaper-root": {
            background:
              "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
            border: "1px solid #730000",
            zIndex: 10000,
          },
        }}
      >
        <DialogContent dividers={true}>
          <div className="flex justify-between">
            <div className="text-xl font-bold text-white"></div>
            <button
              onClick={() => {
                setOpen(false);
                setTimer(0);
                setMobileOtpSent(false);
                setEmailOtpSent(false);
                setAadharOtpSent(false);
                if (type == "Aadhaar") {
                  setForm((prev) => ({ ...prev, aadhaarOtp: "" }));
                }
                if (type == "email") {
                  setForm((prev) => ({ ...prev, emailVerificationCode: "" }));
                }
                if (type == "mobile") {
                  setForm((prev) => ({ ...prev, mobileVerificationCode: "" }));
                }
              }}
              className="flex h-6 w-[24px] items-center justify-center rounded-full border border-[#730000] bg-white text-black"
            >
              {reactIcons.close}
            </button>
          </div>
          <div className="max-w-sm mt-4 mx-auto mb-8">
            <h1 className="font-medium text-20 lg:text-24 text-white  text-center mb-2">
              Enter One Time Password
            </h1>
            <p className="text-12 lg:text-16 text-white  text-center mb-8">
              We have sent you a 6 digit OTP on your{" "}
              {type == "email"
                ? "email"
                : type == "Aadhaar"
                  ? "registered mobile number"
                  : "Mobile Number"}{" "}
              {type == "email"
                ? form?.email.slice(0, 3)
                : type == "Aadhaar"
                  ? ""
                  : form?.mobile.slice(0, 3)}
              {type == "Aadhaar" ? "" : "*****"}
              {type == "email"
                ? form?.email.slice(-10)
                : type == "Aadhaar"
                  ? ""
                  : form?.mobile.slice(-3)}
            </p>
          </div>
          <div>
            <OtpInput
              autoFocus
              value={
                type == "email"
                  ? form?.emailVerificationCode
                  : type == "Aadhaar"
                    ? form?.aadhaarOtp
                    : form?.mobileVerificationCode
              }
              onChange={(otp) => {
                if (type == "email") {
                  setForm((prev) => ({ ...prev, emailVerificationCode: otp }));
                  setFormError((prev) => ({
                    ...prev,
                    emailVerificationCode: "",
                  }));
                } else if (type == "Aadhaar") {
                  setForm((prev) => ({ ...prev, aadhaarOtp: otp }));
                  setFormError((prev) => ({
                    ...prev,
                    aadhaarOtp: "",
                  }));
                } else {
                  setForm((prev) => ({ ...prev, mobileVerificationCode: otp }));
                  setFormError((prev) => ({
                    ...prev,
                    mobileVerificationCode: "",
                  }));
                }
              }}
              containerStyle={{ width: "100%" }}
              inputStyle={{
                paddingLeft: "0.5rem",
                paddingRight: "0.5rem",
                color: "white",
                width: "100%",
                height: "50px",
                borderRadius: "6px",
                outline: "none",
                border: `1px solid ${
                  formError.emailVerificationCode
                    ? "#C31515"
                    : formError.aadhaarOtp
                      ? "#C31515"
                      : formError.mobileVerificationCode
                        ? "#C31515"
                        : "white"
                } `,
                background: "transparent",
                boxShadow:
                  "0px 2.73px 2.73px 0px #C31515, 8.88px 5.46px 21.17px 0px #C31515",
              }}
              numInputs={6}
              isInputNum={true}
              renderSeparator={<span className="mr-3"> </span>}
              renderInput={(inputProps, index) => (
                <input
                  {...inputProps}
                  key={index}
                  placeholder="-"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  className="text-white"
                  onKeyPress={(event) => {
                    if (!/[0-9]/.test(event.key)) {
                      event.preventDefault();
                    }
                  }}
                />
              )}
            />
            {type == "email"
              ? formError.emailVerificationCode && (
                  <p className="text-16 mt-3 text-white">
                    {formError?.emailVerificationCode}
                  </p>
                )
              : type == "Aadhaar"
                ? formError.aadhaarOtp && (
                    <p className="text-16 mt-3 text-white">
                      {formError?.aadhaarOtp}
                    </p>
                  )
                : formError.mobileVerificationCode && (
                    <p className="text-16 mt-3 text-white">
                      {formError?.mobileVerificationCode}
                    </p>
                  )}
          </div>
          <div className="flex justify-end">
            <p className=" text-12  mt-5">
              <span className="text-white">
                {" "}
                Didn&apos;t receive the code?{" "}
              </span>
              {timer > 0 ? (
                <span className="text-blue-500 underline">
                  Resend Again ({formatTime(timer)})
                </span>
              ) : (
                <span
                  className="text-blue-500 cursor-pointer underline"
                  disabled={isLoading}
                  onClick={() => {
                    type == "email"
                      ? handleSentEmailOtp()
                      : type == "Aadhaar"
                        ? handleSentAadhaarOtp()
                        : handleSentMobileOtp();
                    if (type == "Aadhaar") {
                      setForm((prev) => ({ ...prev, aadhaarOtp: "" }));
                    }
                    if (type == "email") {
                      setForm((prev) => ({
                        ...prev,
                        emailVerificationCode: "",
                      }));
                    }
                    if (type == "mobile") {
                      setForm((prev) => ({
                        ...prev,
                        mobileVerificationCode: "",
                      }));
                    }
                  }}
                >
                  Resend OTP
                </span>
              )}
            </p>{" "}
          </div>
          <div className="flex justify-center mt-3 mb-0 lg:mb-0">
            <button
              type="button"
              disabled={isLoading}
              onClick={state == "bankOtp" ? handleSubmit : handleOtpSubmit}
              className="text-black py-2 px-4 bg-white rounded-md font-semibold border border-[#730000] text-12 md:text-14"
            >
              {isLoading ? <Loader /> : "Submit"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default OtpVerificationModal;
