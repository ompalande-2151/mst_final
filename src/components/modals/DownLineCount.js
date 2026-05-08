import { Dialog, DialogContent } from "@mui/material";
import React from "react";
import { reactIcons } from "../../utils/icons";
import Loader from "../loaders/Loader";

const DownLineCount = ({ open, setOpen, countData, isLoading }) => {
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
          <button
            className="bg-[#730000] p-2 absolute rounded text-white top-2 right-2"
            onClick={() => setOpen(false)}
          >
            {reactIcons.close}
          </button>
          <h3 className="text-center font-semibold my-4">Downline Report</h3>

          <div className=" rounded-2xl p-6 w-full max-w-lg mx-auto shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl p-3 flex flex-col items-center">
                <p className="text-gray-400 text-sm">Downline Count</p>
                <p className="text-white font-bold text-lg">
                  {isLoading ? <Loader /> : countData?.count || 0}
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl p-3 flex flex-col items-center">
                <p className="text-gray-400 text-sm">Total Registered (L1)</p>
                <p className="text-white font-bold text-lg">
                  {isLoading ? <Loader /> : countData?.levelOneCount || 0}
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl p-3 flex flex-col items-center">
                <p className="text-gray-400 text-sm">Purchase Count (L1)</p>
                <p className="text-white font-bold text-lg">
                  {isLoading ? (
                    <Loader />
                  ) : (
                    countData?.purchasedUserCountOnLevelOne || 0
                  )}
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl p-3 flex flex-col items-center">
                <p className="text-gray-400 text-sm">Purchase Amount (L1)</p>
                <p className="text-white font-bold text-lg">
                  {isLoading ? (
                    <Loader />
                  ) : (
                    countData?.userPurchaseSumOnLevelOne || 0
                  )}{" "}
                  INR
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl p-3 flex flex-col items-center">
                <p className="text-gray-400 text-sm">
                  Purchase Count (All Level)
                </p>
                <p className="text-white font-bold text-lg">
                  {isLoading ? (
                    <Loader />
                  ) : (
                    countData?.purchasedUserCountForAllLevel || 0
                  )}
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl p-3 flex flex-col items-center">
                <p className="text-gray-400 text-sm">
                  Purchase Amount (All Level)
                </p>
                <p className="text-white font-bold text-lg">
                  {isLoading ? (
                    <Loader />
                  ) : (
                    countData?.allDownlineUsersPurchaseSum || 0
                  )}{" "}
                  INR
                </p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DownLineCount;
