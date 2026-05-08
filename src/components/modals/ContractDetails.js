import { Dialog, DialogContent } from "@mui/material";
import React from "react";
import { reactIcons } from "../../utils/icons";
import { toast } from "react-toastify";
import { formatCompactNumber, getReadableTime } from "../../utils/constants";
import { formatEther } from "viem";

const ContractDetails = ({
  open,
  setOpen,
  delay,
  period,
  threshold,
  totalGovSupply
}) => {
  const handleCopy = (address) => {
    navigator.clipboard.writeText(address);
    toast.success("Copied !!");
  };

  const contractInfo = [
    {
      label: "GOVERNOR",
      address: "0x0000000000000000000000000000000000002004"
    },
    { label: "TOKEN", address: "0x0000000000000000000000000000000000002005" },
    { label: "TIMELOCK", address: "0x0000000000000000000000000000000000002006" }
  ];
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
              "linear-gradient(292deg, #ff0000 0%, #000000 75%, #000000 100%)",
            color: "#ffffff",
            border: "1px solid #ff0000"
          }
        }}
      >
        <DialogContent dividers={true}>
          <div className="text-14 md:p-2 p-0 relative">
            <div className="text-14  relative">
              <div className="mb-6">
                <h2 className="text-22 text-white font-semibold mb-2">
                  Contracts and parameters
                </h2>
                <hr className="my-4 border-gray-600" />
                {/* Parameters */}
                <div className="mb-4">
                  <h3 className="font-semibold text-white text-18 mb-3">
                    Parameters
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Proposal threshold</span>
                      <span>{formatEther(threshold)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Supply</span>
                      <span>{formatCompactNumber(totalGovSupply)} </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Proposal delay</span>
                      <span>{getReadableTime(Number(delay) * 3)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Voting period</span>
                      <span>{getReadableTime(Number(period) * 3)}</span>
                    </div>
                  </div>
                  <p className="text-xs mt-3 text-gray-300">
                    Parameters are governed by the community.{" "}
                    {/* <span className="underline cursor-pointer">
                      Learn more.
                    </span> */}
                  </p>
                </div>

                <hr className="my-4 border-gray-600" />

                {/* Contracts */}
                <div className="mb-4">
                  <h3 className="font-semibold text-18 text-white mb-3 flex items-center justify-between">
                    Contracts
                    <span className="text-xs bg-yellow-400 text-black py-1 px-2 rounded-md">
                      MST Blockchain Chain
                    </span>
                  </h3>
                  <div className="space-y-3">
                    {contractInfo.map(({ label, address }) => (
                      <div
                        key={label}
                        className="flex items-center justify-between bg-gray-800 p-2 rounded-md"
                      >
                        <span className="bg-gray-700 px-2 py-1 rounded text-xs">
                          {label}
                        </span>
                        <div className="flex gap-1 md:gap-0 max-w-[75%]">
                          <span
                            title={address}
                            className="text-xs md:flex hidden truncate"
                          >
                            {address}
                          </span>
                          <span
                            title={address}
                            className="text-xs md:hidden flex"
                          >
                            {address.slice(0, 6)}...{address.slice(-4)}
                          </span>
                          <span
                            className="cursor-pointer text-[14px] md:px-2 px-1 text-white h-full"
                            onClick={() => handleCopy(address)}
                            title="Copy Address"
                          >
                            {reactIcons.copy}
                          </span>
                          <a
                            href={`${process.env.REACT_APP_ADDRESS_URL}${address}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:underline text-16"
                          >
                            {reactIcons?.goArrow}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Close Button */}
              {/* <div
                onClick={() => setOpen(false)}
                className="cursor-pointer absolute top-[-10px] right-[-10px] text-white text-[20px] md:text-[25px] lg:text-[30px] pl-2"
              >
                {reactIcons.close}
              </div> */}
            </div>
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

export default ContractDetails;
