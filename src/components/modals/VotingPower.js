import { Dialog, DialogActions, DialogContent } from "@mui/material";
import React from "react";
import { reactIcons } from "../../utils/icons";
import { isAddress } from "viem";
import toast from "react-hot-toast";
import Loader from "../loaders/Loader";

const VotingPower = ({
  open,
  setOpen,
  setAddressForVoting,
  addressForVoting,
  handleVotingPower,
  address,
  deleGationType,
  setdelegationType,
  isLoading,
  setIsLoading,
  votingPower
}) => {
  const handleSubmit = () => {
    if (!addressForVoting) {
      toast.dismiss();
      toast.error("Please enter wallet address");
      return;
    }
    if (!isAddress(addressForVoting)) {
      toast.dismiss();
      toast.error("Please enter valid address");
      return;
    }
    handleVotingPower();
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
            <div className="text-white font-semibold text-22">Delegate</div>
            {deleGationType == "" && (
              <div className="flex mt-5 flex-col gap-2 justify-center">
                <button
                  onClick={() => {
                    setAddressForVoting(address);
                    setdelegationType("myself");
                  }}
                  className="btn btn-danger min-w-[130px] md:min-w-[200px] bg-[#EE0000]"
                >
                  Myself
                </button>
                <button
                  onClick={() => {
                    setdelegationType("someoneElse");
                  }}
                  className="btn btn-danger min-w-[130px] md:min-w-[200px] bg-[#EE0000]"
                >
                  Someone Else
                </button>
              </div>
            )}
            {deleGationType == "someoneElse" && votingPower != 0 && (
              <div className="input_field mt-4">
                <div className="flex mb-3 justify-between">
                  <label className=" block  text-white text-14 md:text-18 ">
                    Wallet Address
                  </label>
                </div>
                <input
                  type="text"
                  placeholder="Enter wallet address"
                  name="walletAddress"
                  value={addressForVoting}
                  onChange={(e) => setAddressForVoting(e.target.value)}
                  className="bg-[#0F0F0F] border border-[#EE0000]"
                />
              </div>
            )}

            {deleGationType == "myself" && (
              <>
                <div className="flex mb-3 mt-5 justify-between">
                  <label className=" block  text-white text-14 md:text-18 ">
                    Wallet Address
                  </label>
                </div>
                <div className="flex items-center mt-2 gap-3 mb-2">
                  <img
                    loading="lazy"
                    src="/profile-1.png"
                    alt="avatar"
                    className="w-8 h-8 rounded-full bg-white"
                  />
                  <div>
                    <p
                      title={addressForVoting}
                      className="text-white text-lg font-semibold cursor-pointer"
                    >
                      {addressForVoting &&
                        addressForVoting.slice(0, 8) +
                          "..." +
                          addressForVoting.slice(34, 42)}
                    </p>
                  </div>
                </div>
              </>
            )}
            <div
              onClick={() => {
                if (address) {
                  setdelegationType("");
                } else {
                  setdelegationType("myself");
                }
                setOpen(false);
                setIsLoading(false);
                setAddressForVoting("");
              }}
              className="cursor-pointer  absolute top-[-10px] right-[-10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2"
            >
              {reactIcons.close}
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          {deleGationType != "" && (
            <>
              {address != "" && (
                <button
                  onClick={() => {
                    setdelegationType("");
                    setAddressForVoting("");
                  }}
                  disabled={isLoading}
                  type="button"
                  className="btn btn-danger min-w-[80px] md:min-w-[100px] bg-white text-[#ee0000]"
                >
                  Back
                </button>
              )}
              <button
                onClick={() => {
                  handleSubmit();
                }}
                disabled={isLoading}
                type="button"
                className="btn btn-danger min-w-[130px] md:min-w-[200px] bg-[#EE0000]"
              >
                {isLoading ? <Loader /> : "Submit"}
              </button>
            </>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default VotingPower;
