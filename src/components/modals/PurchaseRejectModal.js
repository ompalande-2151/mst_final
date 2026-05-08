import { Dialog, DialogContent } from "@mui/material";
import React from "react";
import { reactIcons } from "../../utils/icons";

const PurchaseRejectModal = ({ open, setOpen, rejectReason }) => {
  return (
    <>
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
          <button
            className="bg-[#730000] p-2 absolute rounded text-white top-2 right-2"
            onClick={() => setOpen(false)}
          >
            {reactIcons.close}
          </button>
          <h3 className="text-center my-4">Reject Message</h3>
          <p className="text-black leading-[22px] text-center">
            {(rejectReason && rejectReason?.rejectReason) || "N/A"}
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PurchaseRejectModal;
