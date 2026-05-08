import { Dialog, DialogActions, DialogContent } from "@mui/material";
import React from "react";
import Loader from "../loaders/Loader";

// const initialState = {
//   upi: '',
//   image: '',
// };
const AddressModal = ({
  open,
  setOpen,
  handleChange,
  isLoading,
  formError,
  addWalletAddress,
  form,
  handleClose
  // form
}) => {
  const closeModal = handleClose || (() => setOpen(false));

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
              Enter the wallet address where you would like to receive your
              rewards.
            </label>
            <input
              type="text"
              placeholder="Enter Your Wallet Address (0x)...."
              name="walletAddress"
              onChange={handleChange}
              // disabled
              value={form?.walletAddress}
              className="!bg-[#fff] border border-[#730000]"
            />
            {formError.walletAddress && (
              <div className="form-eror">{formError.walletAddress}</div>
            )}
          </div>
        </DialogContent>
        <DialogActions>
          <button
            onClick={closeModal}
            type="button"
            className="text-[#730000] py-2 px-3 min-w-[110px] md:min-w-[130px] bg-[white] border border-[#730000]"
          >
            Close
          </button>
          <button
            onClick={addWalletAddress}
            // onClick={() => {
            //   setIsConnectWallet(true);
            //   setOpen(false);
            // }}
            type="button"
            className="text-white py-2 px-3 min-w-[110px] md:min-w-[130px] bg-[#730000]"
          >
            {isLoading ? <Loader /> : "Submit"}
          </button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AddressModal;
