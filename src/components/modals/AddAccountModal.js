import { Dialog, DialogActions, DialogContent } from "@mui/material";
import React, { useEffect, useState } from "react";
import { patchReq, postAuthReq, postReq } from "../../utils/apiHandlers";
import { toast } from "react-toastify";
import { isYupError, parseYupError } from "../../utils/Yup";
import { addAccountValidation } from "../../utils/validation";
import { reactIcons } from "../../utils/icons";
import OtpVerificationModal from "./OtpVerificationModal";
const initialState = {
  accountHolderName: "",
  bankName: "",
  accountNumber: "",
  confirmAccountNumber: "",
  ifscCode: "",
  mobileVerificationCode: ""
};
const AddAccountModal = ({
  open,
  setOpen,
  userData,
  bankData,
  hanldeRefresh = null
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);
  const [form, setForm] = useState(initialState);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [accountId, setAccountId] = useState("");
  const [timer, setTimer] = useState(0);
  const [openOtpVerification, setOpenOtpVerification] = useState(false);
  const [otpType, setOtpType] = useState("");
  const handleFocus = (name) => {
    setFocusedInput(name);
  };
  const handleBlur = () => {
    setFocusedInput(null);
  };
  const [formError, setFormError] = useState(initialState);
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "accountNumber" && value.length > 18) {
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

  useEffect(() => {
    if (userData && userData?.mobile) {
      setForm({ ...form, mobile: userData?.mobile });
    }
  }, [userData]);
  const handleSubmit = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    try {
      await addAccountValidation.validate(form, {
        abortEarly: false
      });
      if (!form?.mobileVerificationCode) {
        setFormError({
          ...formError,
          mobileVerificationCode: "Please enter otp"
        });
        return;
      }
      const payload = {
        ...form,
        name: userData?.firstname + " " + userData?.lastname
      };
      const res = await postAuthReq("/payout/fund-account", payload);
      const { status } = res;
      if (status) {
        toast.success("Account Added Successfully");
        setForm({});
        setFormError({});
        setOpenOtpVerification(false);
        setFormError({});
        setOpen(false);
        hanldeRefresh();
        setTimer(0);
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

  const handleSentMobileOtp = async (e) => {
    if (isLoading) return;
    if (timer == 0) {
      try {
        setIsLoading(true);
        await addAccountValidation.validate(form, {
          abortEarly: false
        });
        const payload = {
          mobile: userData?.mobile,
          type: "bank_account_update",
          country: "India"
        };
        const res = await postReq("/auth/send-code", payload);
        const { status, data } = res;
        if (status) {
          setTimer(data?.mobile?.timeout);
          setForm({ ...form, mobileVerificationCode: "" });
          setOpenOtpVerification(true);
          toast.success("OTP Send Successfully");
          setOtpType("Mobile");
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
        `Resend verification code on ${userData?.mobile} not allowed with in 5 minutes`
      );
    }
  };
  const handleCancelButton = () => {
    setForm({});
    setFormError({});
    setOpen(false);
  };

  const handleDelete = async (id) => {
    const res = await patchReq("/payout/delete-fund-account?", {
      accountId: id
    });
    const { status } = res;
    if (status) {
      toast.success("Account Deleted Successfully");
      setOpenConfirmation(false);
      hanldeRefresh();
    }
  };

  return (
    <>
      {!openOtpVerification && (
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          scroll={"paper"}
          fullWidth={true}
          maxWidth={"sm"}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <DialogContent dividers={true}>
            <div className="">
              <div className="text-black text-2xl font-bold">Add Account</div>
              <form className="">
                <form>
                  {bankData?.length > 0 && (
                    <>
                      <label className="mb-2 block text-black text-10 md:text-14">
                        Bank Account
                      </label>
                      <div className="max-h-[235px] overflow-auto">
                        <div className="grid grid-cols-1 md:grid-cols-1 gap-2">
                          {bankData?.map((account) => (
                            <div
                              key={account.id}
                              className={`border relative cursor-pointer rounded-md p-2 ${
                                form?.fundAccountId === account?.id
                                  ? "border-green-600"
                                  : "border-black"
                              }`}
                            >
                              <p className="text-[18px]">
                                Account Holder Name: {account.accountHolderName}
                              </p>
                              <p className="text-[18px]">
                                Bank Name: {account.bankName}
                              </p>
                              <p className="text-[18px]">
                                Account Number: {account.accountNumber}
                              </p>
                              <p className="text-[18px]">
                                IFSC Code: {account.ifscCode}
                              </p>

                              <div
                                onClick={() => {
                                  setOpenConfirmation(true);
                                  setAccountId(account?.id);
                                }}
                                className="absolute flex justify-center items-center right-[-1px] top-[-1px] text-red-600  p-[2px] rounded-full text-22"
                              >
                                {reactIcons.delete}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </form>
                {bankData?.length == 0 && (
                  <>
                    {" "}
                    <div className="input_field mt-3 md:mt-2 lg:mt-3">
                      <label className="mb-2 block text-black text-10 md:text-14">
                        Account Holder Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Account Holder Name"
                        name="accountHolderName"
                        onBlur={handleBlur}
                        value={form.accountHolderName}
                        min={0}
                        autoComplete="off"
                        onFocus={() => handleFocus("accountHolderName")}
                        onChange={handleChange}
                        onWheel={(e) => e.target.blur()}
                        className={` text-black border text-14 ${
                          focusedInput === "accountHolderName"
                            ? "!border-[#730000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      {formError.accountHolderName && (
                        <div className="form-eror">
                          {formError.accountHolderName}
                        </div>
                      )}
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3">
                      <label className="mb-2 block text-black text-10 md:text-14">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Bank Name"
                        name="bankName"
                        onBlur={handleBlur}
                        value={form.bankName}
                        min={0}
                        autoComplete="off"
                        onFocus={() => handleFocus("bankName")}
                        onChange={handleChange}
                        onWheel={(e) => e.target.blur()}
                        className={` text-black border text-14 ${
                          focusedInput === "bankName"
                            ? "!border-[#730000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      {formError.bankName && (
                        <div className="form-eror">{formError.bankName}</div>
                      )}
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3">
                      <label className="mb-2 block text-black text-10 md:text-14">
                        Bank Account Number
                      </label>
                      <input
                        type="password"
                        placeholder="Enter Bank Account Number"
                        name="accountNumber"
                        onBlur={handleBlur}
                        value={form.accountNumber}
                        min={0}
                        autoComplete="off"
                        onFocus={() => handleFocus("accountNumber")}
                        onChange={handleChange}
                        onWheel={(e) => e.target.blur()}
                        className={` text-black border text-14 ${
                          focusedInput === "accountNumber"
                            ? "!border-[#730000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      {formError.accountNumber && (
                        <div className="form-eror">
                          {formError.accountNumber}
                        </div>
                      )}
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3">
                      <label className="mb-2 block text-black text-10 md:text-14">
                        Confirm Bank Account Number
                      </label>
                      <input
                        type="number"
                        placeholder="Enter Confirm Bank Account Number"
                        name="confirmAccountNumber"
                        onBlur={handleBlur}
                        value={form.confirmAccountNumber}
                        min={0}
                        autoComplete="off"
                        onFocus={() => handleFocus("confirmAccountNumber")}
                        onChange={handleChange}
                        onWheel={(e) => e.target.blur()}
                        className={` text-black border text-14 ${
                          focusedInput === "confirmAccountNumber"
                            ? "!border-[#730000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      {formError.confirmAccountNumber && (
                        <div className="form-eror">
                          {formError.confirmAccountNumber}
                        </div>
                      )}
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3">
                      <label className="mb-2 block text-black text-10 md:text-14">
                        IFSC Code
                      </label>
                      <input
                        type="text"
                        placeholder="Enter IFSC Code"
                        name="ifscCode"
                        onBlur={handleBlur}
                        value={form.ifscCode}
                        min={0}
                        maxLength={15}
                        autoComplete="off"
                        onFocus={() => handleFocus("ifscCode")}
                        onChange={handleChange}
                        className={` text-black border text-14 ${
                          focusedInput === "ifscCode"
                            ? "!border-[#730000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      {formError.ifscCode && (
                        <div className="form-eror">{formError.ifscCode}</div>
                      )}
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3">
                      <label className="mb-2 block text-black text-10 md:text-14">
                        Mobile Number
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Mobile Number"
                        name="mobile"
                        value={userData.mobile}
                        min={0}
                        disabled
                        maxLength={20}
                        autoComplete="off"
                        className={` text-black border text-14  border-[#BEBEBE] `}
                      />
                    </div>{" "}
                  </>
                )}
              </form>
            </div>
            {bankData?.length > 0 && (
              <div className="text-15 text-red-600 leading-5 mt-2">
                Note: Kindly delete your existing bank account before adding a
                new one, as only one bank account is allowed at a time.
              </div>
            )}
          </DialogContent>
          {bankData?.length == 0 && (
            <DialogActions>
              <>
                {" "}
                <button
                  onClick={handleCancelButton}
                  className="btn btn-danger bg-white text-black min-w-[130px] md:min-w-[200px] border border-[#730000]"
                >
                  Cancel
                </button>
                <button
                  // onClick={handleSubmit}
                  onClick={handleSentMobileOtp}
                  disabled={isLoading}
                  type="button"
                  className="text-white py-2 px-3 min-w-[110px] md:min-w-[130px] bg-[#730000]"
                >
                  Submit
                </button>
              </>
            </DialogActions>
          )}
        </Dialog>
      )}
      <Dialog
        open={openConfirmation}
        onClose={() => setOpenConfirmation(false)}
        scroll={"paper"}
        fullWidth={true}
        maxWidth={"xs"}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <DialogContent dividers={true}>
          <div className="my-2">
            Are you sure you want to delete the account?
          </div>
        </DialogContent>
        <DialogActions>
          <button
            onClick={() => setOpenConfirmation(false)}
            className="btn btn-danger bg-white text-black min-w-[120px] md:min-w-[150px] border border-[#730000]"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDelete(accountId)}
            disabled={isLoading}
            type="button"
            className="btn btn-danger min-w-[120px] md:min-w-[150px] bg-[#730000]"
          >
            Delete
          </button>
        </DialogActions>{" "}
      </Dialog>

      {openOtpVerification && (
        <OtpVerificationModal
          form={form}
          setForm={setForm}
          handleSentEmailOtp={""}
          handleSentMobileOtp={handleSentMobileOtp}
          type={otpType}
          open={openOtpVerification}
          setOpen={setOpenOtpVerification}
          formError={formError}
          setFormError={setFormError}
          timer={timer}
          setTimer={setTimer}
          handleSubmit={handleSubmit}
          state="bankOtp"
        />
      )}
    </>
  );
};

export default AddAccountModal;
