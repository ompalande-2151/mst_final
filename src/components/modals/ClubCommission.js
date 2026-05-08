import { Dialog, DialogContent } from "@mui/material";
import React from "react";
import { reactIcons } from "../../utils/icons";
import Loader from "../loaders/Loader";

const ClubCommission = ({ open, setOpen, isLoading, monthStateAmount }) => {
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
        sx={{
          "& .MuiPaper-root": {
            background:
              "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
            color: "#ffffff",
            border: "1px solid #730000"
          }
        }}
      >
        <DialogContent dividers={true}>
          <div className=" p-2 relative">
            <h3 className="text-center text-16 my-4">Club Commission Amount</h3>
            <p className="text-white text-14 text-center font-bold text-lg">
              {isLoading ? (
                <Loader />
              ) : Number(monthStateAmount) === 0 ||
                isNaN(Number(monthStateAmount)) ? (
                "0 INR"
              ) : (
                Math.round(Number(monthStateAmount) * 100) / 100 + " INR"
              )}
            </p>

            <div
              onClick={() => setOpen(false)}
              className="cursor-pointer absolute top-[-10px] right-[-10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2"
            >
              {reactIcons.close}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ClubCommission;
