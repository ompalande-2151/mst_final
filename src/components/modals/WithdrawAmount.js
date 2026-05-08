import { Dialog, DialogActions, DialogContent } from "@mui/material";
import React, { useEffect, useState } from "react";
import { postAuthReq } from "../../utils/apiHandlers";
import { toast } from "react-toastify";
import { isYupError, parseYupError } from "../../utils/Yup";
import { withdrawAmountValidation } from "../../utils/validation";
import { reactIcons } from "../../utils/icons";

const WithdrawAmount = ({ open, setOpen, bankData, hanldeRefresh = null }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    amount: ""
  });

  const [focusedInput, setFocusedInput] = useState(null);

  const handleFocus = (name) => {
    setFocusedInput(name);
  };
  const handleBlur = () => {
    setFocusedInput(null);
  };
  const [formError, setFormError] = useState({
    fundAccountId: "",
    amount: ""
  });
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
    setFormError({
      ...formError,
      [name]: ""
    });
  };
  const handleSubmit = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    try {
      await withdrawAmountValidation.validate(form, {
        abortEarly: false
      });
      const payload = {
        // fundAccountId: form.fundAccountId,
        amount: Number(form.amount)
      };
      const res = await postAuthReq("/payout/manual", payload);
      const { status } = res;
      if (status) {
        toast.success("Withdraw Request Sent Successfully");
        hanldeRefresh();
        setForm({});
        setFormError({});
        setOpen(false);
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

  const handleCancelButton = () => {
    setForm({
      amount: ""
    });
    setFormError({});
    setOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => handleCancelButton()}
        scroll={"paper"}
        fullWidth={true}
        maxWidth={"sm"}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <DialogContent dividers={true}>
          <div className="">
            <div className="text-black text-2xl font-bold mb-5"> Withdraw</div>
            <form>
              {bankData?.length > 0 ? (
                <>
                  <label className="mb-2 block text-black text-10 md:text-14">
                    Bank Account
                  </label>
                  <div className="max-h-[235px] overflow-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {bankData?.map((account) => (
                        <div
                          key={account.id}
                          className="border relative cursor-pointer rounded-md p-2 border-green-600"
                        >
                          <p className="text-[11px]">
                            Account Holder Name: {account.accountHolderName}
                          </p>
                          <p className="text-[11px]">
                            Bank Name: {account.bankName}
                          </p>
                          <p className="text-[11px]">
                            Account Number: {account.accountNumber}
                          </p>
                          <p className="text-[11px]">
                            IFSC Code: {account.ifscCode}
                          </p>

                          <div className="absolute right-[-1px] top-[-1px] bg-green-600 text-white p-[2px] rounded-full text-10">
                            {reactIcons.check}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="input_field mt-3 md:mt-2 lg:mt-3">
                    <label className="mb-2 block text-black text-10 md:text-14">
                      Amount
                    </label>
                    <input
                      type="text"
                      placeholder="Enter amount"
                      name="amount"
                      onBlur={handleBlur}
                      value={form.amount}
                      autoComplete="off"
                      onFocus={() => handleFocus("amount")}
                      onChange={handleChange}
                      className={` text-black border text-14 ${
                        focusedInput === "amount"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                    {formError.amount && (
                      <div className="form-eror">{formError.amount}</div>
                    )}
                  </div>
                </>
              ) : (
                <p className="text-center">
                  Please add bank account to make withdraw
                </p>
              )}
            </form>
          </div>
        </DialogContent>
        <DialogActions>
          <button
            onClick={handleCancelButton}
            className="btn btn-danger bg-white text-black min-w-[130px] md:min-w-[200px] border border-[#EE0000]"
          >
            Cancel
          </button>
          {bankData?.length > 0 ? (
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              // disabled="true"
              type="button"
              className="btn btn-danger min-w-[130px] md:min-w-[200px] bg-[#EE0000]"
            >
              Submit
            </button>
          ) : (
            ""
          )}
        </DialogActions>
        {/* <p style={{ color: "red", padding: "20px", fontSize: "14px" }}>
          Due to some technical error at our Payment partner side, withdrwals
          are on hold for next 48 hours.
        </p> */}
      </Dialog>
    </>
  );
};

export default WithdrawAmount;
