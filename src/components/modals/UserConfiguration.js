import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from "@mui/material";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { isYupError, parseYupError } from "../../utils/Yup";
import { reactIcons } from "../../utils/icons";
import { postAuthReq } from "../../utils/apiHandlers";
import { fractionManagement } from "../../utils/validation";
import Loader from "../loaders/Loader";
import { useSelector } from "react-redux";
const initialState = {
  userLevel: "",
  percentage: null,
  assignPower: ""
};

const UserConfiguration = ({
  handleClose,
  open,
  franchiseId,
  singleFranchise
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState(initialState);
  const [formError, setFormError] = useState(initialState);
  const { userData } = useSelector((state) => state?.user || {});
  const handleCloseModal = () => {
    handleClose();
    setForm(initialState);
    setFormError({});
  };
  // const getCommissionPer =
  //   singleFranchise && singleFranchise.upline_commission_percentage;
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "percentage" ? (value === "" ? "" : Number(value)) : value
    });

    setFormError({
      ...formError,
      [name]: ""
    });
    // if (
    //   getCommissionPer !== null &&
    //   Number(value) > getCommissionPer &&
    //   name === "percentage"
    // ) {
    //   setFormError((prev) => ({
    //     ...prev,
    //     [name]: `Percentage should not exceed ${getCommissionPer}%`,
    //   }));
    // }
  };

  const increase = () => {
    setForm((prevForm) => ({
      ...prevForm,
      percentage: Math.min(prevForm.percentage + 1)
    }));
  };

  const decrease = () => {
    setForm((prevForm) => ({
      ...prevForm,
      percentage: prevForm.percentage > 0 ? prevForm.percentage - 1 : 0
    }));
  };

  const assignUser = async () => {
    setIsLoading(true);
    if (Number(form.percentage) < 6) {
      setFormError((prev) => ({
        ...prev,
        percentage: "Franchise commission should be greater than or equal to 6%"
      }));
      setIsLoading(false);
      return false;
    }
    // if (
    //   getCommissionPer !== null &&
    //   Number(form.percentage) > getCommissionPer
    // ) {
    //   setFormError((prev) => ({
    //     ...prev,
    //     percentage: `Percentage should not exceed ${getCommissionPer}%`
    //   }));
    //   setIsLoading(false);
    //   return false;
    // }
    try {
      const payload = {
        referredAs: form.userLevel,
        commission: form.percentage,
        franchiseId: franchiseId && franchiseId
      };
      setIsLoading(true);

      await fractionManagement.validate(form, {
        abortEarly: false
      });
      const res = await postAuthReq("/users/me/assign/hierarchy", payload);
      const { status, data } = res;
      if (status) {
        toast.success(data?.status);
        handleClose();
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
      <Dialog
        open={open}
        onClose={handleCloseModal}
        scroll={"paper"}
        fullWidth={true}
        maxWidth={"sm"}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <DialogTitle id="scroll-dialog-title">
          {" "}
          <h4 className=" text-center">Franchise Management</h4>
        </DialogTitle>
        <DialogContent dividers={"paper"}>
          <div>
            <div className="max-w-4xl ">
              <div className="w-full grid grid-cols-2 gap-6 mt-4">
                <div className="input_field col-span-2 relative">
                  <label className="font-semibold mb-2 inline-block">
                    User Level
                  </label>
                  <div className="form-select-custom w-60">
                    <select
                      className="w-60"
                      name="userLevel"
                      value={form.userLevel}
                      disabled={userData?.meta?.referredAs != "PowerFranchise"}
                      onChange={handleChange}
                    >
                      <option value="">Select User Level</option>{" "}
                      <option value="Franchise">Franchise</option>
                    </select>
                    <span className="absolute right-2 top-[10px] text-zinc-500 text-[28px] pointer-events-none">
                      {reactIcons.arrowDown}
                    </span>
                    {formError.userLevel && (
                      <div className="form-eror">{formError.userLevel}</div>
                    )}
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="font-semibold inline-block">
                    Sponsor : -
                    {singleFranchise?.upline_firstname +
                      " " +
                      singleFranchise?.upline_lastname}
                  </label>
                </div>
                {singleFranchise.referredAs != "PowerFranchise" && (
                  <div className="input_field col-span-2 relative">
                    <label className="font-semibold mb-2 inline-block">
                      Percentage
                    </label>
                    <div className="flex items-center relative w-60">
                      <input
                        type="number"
                        value={form.percentage}
                        onChange={handleChange}
                        className="w-60"
                        disabled={
                          userData?.meta?.referredAs != "PowerFranchise"
                        }
                        placeholder="Enter Percentage"
                        name="percentage"
                        min={1}
                        onWheel={(e) => e.target.blur()}
                      />
                      <div className="flex items-center flex-col absolute right-1">
                        <button
                          disabled={
                            userData?.meta?.referredAs != "PowerFranchise"
                          }
                          onClick={increase}
                          className="bg-[#f2f2f2] p-1 w-6 h-6 mb-[1px] rounded-[4px_4px_0_0]"
                        >
                          ^
                        </button>
                        <button
                          disabled={
                            userData?.meta?.referredAs != "PowerFranchise"
                          }
                          onClick={decrease}
                          className="rotate-180 bg-[#f2f2f2] p-1 w-6 h-[20px] mt-[1px] rounded-[4px_4px_0_0]"
                        >
                          ^
                        </button>
                      </div>
                    </div>
                    {formError.percentage && (
                      <div className="form-eror">{formError.percentage}</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <button
            type="button"
            onClick={handleCloseModal}
            className={`text-black py-3 px-4 bg-white rounded-md font-semibold border border-[#EE0000] text-12 md:text-16 `}
          >
            Close
          </button>
          {userData?.meta?.referredAs === "PowerFranchise" && (
            <button
              type="button"
              onClick={assignUser}
              disabled={isLoading}
              className="text-white rounded-md font-semibold py-3 px-6 bg-[#EE0000] text-12 md:text-16"
            >
              {isLoading ? <Loader /> : "Submit"}
            </button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UserConfiguration;
