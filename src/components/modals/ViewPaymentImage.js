import { Dialog, DialogContent } from "@mui/material";
import React from "react";
import { reactIcons } from "../../utils/icons";

const ViewPaymentImage = ({ open, setOpen, viewImg }) => {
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
          <h3 className="text-center text-28 my-4">Payment Screenshot</h3>

          <img
            loading="lazy"
            crossorigin="anonymous"
            src={viewImg?.screenShotUrl || "/images/user.png"}
            alt="user"
            className="w-full h-auto rounded-md mx-auto"
          />
          <button
            className="bg-[#EE0000] p-2 absolute rounded text-white top-2 right-2"
            onClick={() => setOpen(false)}
          >
            {reactIcons.close}
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ViewPaymentImage;
