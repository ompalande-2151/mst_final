import { Dialog, DialogActions, DialogContent } from "@mui/material";
import React, { useEffect, useState } from "react";
import { getAuthReq } from "../../utils/apiHandlers";
import { reactIcons } from "../../utils/icons";
import { formatEther, parseEther } from "viem";
import toast from "react-hot-toast";
import Loader from "../loaders/Loader";

const DelegateModal = ({
  open,
  setOpen,
  setOperatorAddress,
  setSentToken,
  walletBalance,
  operatorAddress,
  sentToken,
  threshold,
  handleBecomeDelegates,
  govTokenBalance,
  nodeList,
  isLoading
}) => {
  const govToken = formatEther(govTokenBalance);
  const handleSubmit = () => {
    if (!operatorAddress || Object.keys(operatorAddress).length === 0) {
      toast.dismiss();
      toast.error("Please select Node");
      return;
    }
    if (!sentToken) {
      toast.dismiss();
      toast.error("Please enter token amount");
      return;
    }

    if (
      Number.isInteger(govToken)
        ? govToken
        : Math.round(govToken) < formatEther(threshold)
    ) {
      if (parseEther(sentToken) < threshold) {
        toast.dismiss();
        toast.error(
          `A minimum of ${Number(formatEther(threshold)).toFixed(
            2
          )} tokens is required.`
        );
        return;
      }
    }
    handleBecomeDelegates();
  };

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
          <div className="relative">
            <div className="flex mb-3 justify-between">
              <label className=" block font-semibold text-white text-14px md:text-18 ">
                Node
              </label>
            </div>
            <div className="relative w-full lg:w-auto min-w-[150px] mb-3 mt-4  md:min-w-[200px]">
              <span className="absolute top-1/2 transform -translate-y-1/2 right-4 text-white pointer-events-none">
                {reactIcons.arrowDown}
              </span>
              <select
                className="w-full text-sm  md:text-16 h-[50px] border !border-[#730000] bg-[#0F0F0F] text-white pr-10"
                name="typeOfNode"
                id="typeOfNode"
                value={operatorAddress?.value || ""}
                onChange={(e) => {
                  const selectedNode = nodeList.find(
                    (node) => node.value === e.target.value
                  );
                  setOperatorAddress(selectedNode);
                }}
              >
                <option className="bg-[#0F0F0F] hidden text-white">
                  NODE ID
                </option>
                {nodeList?.map((item, index) => (
                  <option
                    className="bg-[#0F0F0F] text-white"
                    key={index}
                    value={item.value}
                    disabled={item.value === "" ? true : false}
                  >
                    NODE {item.label == 9 ? 8 : item.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="input_field mt-4">
              <div className="flex mb-3 justify-between">
                <label className=" block font-semibold text-white text-14px md:text-18 ">
                  Token
                </label>
                <label className=" block font-semibold text-white text-14px md:text-18 ">
                  Balance : {Number(formatEther(walletBalance)).toFixed(4)}
                </label>
              </div>
              <input
                type="number"
                placeholder="Enter Token Amount"
                name="walletAddress"
                value={sentToken}
                onChange={(e) => setSentToken(e.target.value)}
                className="bg-[#0F0F0F] border border-[#730000]"
              />
            </div>
            <div
              onClick={() => {
                setOpen(false);
                setSentToken(0);
                setOperatorAddress({});
              }}
              className="cursor-pointer  absolute top-[-10px] right-[-10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2"
            >
              {reactIcons.close}
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <button
            onClick={() => {
              handleSubmit();
            }}
            disabled={isLoading}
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

export default DelegateModal;
