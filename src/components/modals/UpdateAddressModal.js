import { Dialog, DialogActions, DialogContent } from "@mui/material";
import React, { useEffect } from "react";
import Loader from "../loaders/Loader";
import { formatTime } from "../../utils/constants";

// const initialState = {
//   upi: '',
//   image: '',
// };
const UpdateAddressModal = ({
  open,
  setOpen,
  otpOpen,
  setOtpOpen,
  handleChange,
  isLoading,
  formError,
  hanldeUpdateWallet,
  hanldeSendCode,
  handleClose,
  form,
  timer,
  setTimer
}) => {
  const closeModal = handleClose || (() => setOpen(false));

  useEffect(() => {
    if (timer <= 0) return;
    const newTimer = setInterval(() => {
      setTimer((prev) => prev - 1000);
    }, 1000);
    return () => clearInterval(newTimer);
  }, [timer]);
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   // try {
  //   //   setFormError({});
  //   //   await QrCodeValidation.validate(form, {
  //   //     abortEarly: false,
  //   //   });
  //   //   const res = await api.addQrCode(form);
  //   //   if (res.data.status === 'success') {
  //   //     setIsLoading(false);
  //   //     toast.success('Added Successfully');
  //   //     _setImage('');
  //   //     handleCloseModal();
  //   //   } else {
  //   //     setIsLoading(false);
  //   //   }
  //   // } catch (error) {
  //   //   if (isYupError(error)) {
  //   //     setFormError(parseYupError(error));
  //   //   } else {
  //   //     toast.error(error.data.message);
  //   //   }

  //   //   setIsLoading(false);
  //   // }
  // };

  return (
    <>
      <Dialog
        open={open}
        onClose={closeModal}
        scroll={"paper"}
        fullWidth={true}
        maxWidth={"sm"}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <DialogContent dividers={true}>
          <div className="input_field mt-2">
            <label className=" block font-semibold text-black text-14px md:text-18 mb-5">
              Update the wallet address where you would like to continue with
              your purchase & rewards.
            </label>
            <input
              type="text"
              placeholder="Enter Your Wallet Address (0x)...."
              name="walletAddress"
              onChange={handleChange}
              value={form?.walletAddress}
              className="bg-[#fff] border border-[#730000] mb-5"
            />
            {formError.walletAddress && (
              <div className="form-eror">{formError.walletAddress}</div>
            )}
            {otpOpen ? (
              <>
                <div className="text-red-600 text-12">
                  {" "}
                  *OTP is sent on your registered mobile number
                </div>
                <input
                  type="text"
                  placeholder="Enter Your OTP"
                  name="mobileVerificationOtp"
                  onChange={handleChange}
                  value={form?.mobileVerificationOtp}
                  className="bg-[#fff] border border-[#730000]"
                  maxLength={6}
                />
                {formError.mobileVerificationOtp && (
                  <div className="form-eror">
                    {formError.mobileVerificationOtp}
                  </div>
                )}
                <div className="flex justify-between">
                  {" "}
                  <div className="text-red-600 text-12">
                    {" "}
                    {/* *OTP is sent on your registered mobile number */}
                  </div>
                  <p className=" text-12  mt-1">
                    <span className="text-black">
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
                        onClick={hanldeSendCode}
                      >
                        Resend OTP
                      </span>
                    )}
                  </p>{" "}
                </div>
              </>
            ) : (
              ""
            )}
          </div>
          <div>
            <p className="text-[11px] mt-6">
              <strong>Note:</strong> Wallet updates are allowed only once 
              . Address validation may take up to 3 hours. Please ensure the
              wallet address is accurate and active to avoid failed
              transactions. In case of loss of wallet private keys, we will not
              be responsible for any reward loss.
            </p>
          </div>
        </DialogContent>
        <DialogActions>
          <>
            <button
              onClick={closeModal}
              type="button"
              className="text-[#730000] py-2 px-3 min-w-[110px] md:min-w-[130px] bg-[white] border border-[#730000]"
            >
              Close
            </button>
            {otpOpen ? (
              <button
                onClick={hanldeUpdateWallet}
                type="button"
                className="text-white py-2 px-3 min-w-[110px] md:min-w-[130px] bg-[#730000]"
              >
                {isLoading ? <Loader /> : "Submit"}
              </button>
            ) : (
              <button
                onClick={hanldeSendCode}
                type="button"
                className="text-white py-2 px-3 min-w-[110px] md:min-w-[130px] bg-[#730000]"
              >
                {isLoading ? <Loader /> : "Send Code"}
              </button>
            )}
          </>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UpdateAddressModal;
