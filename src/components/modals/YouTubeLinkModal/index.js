import { Dialog, DialogContent } from "@mui/material";
import React, { useEffect, useState } from "react";
import { reactIcons } from "../../../utils/icons";
import { QRCodeCanvas } from "qrcode.react";

const YouTubeLinkModal = ({}) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const data = localStorage.getItem("videoPlayEnable");
    if (data) {
      const parsedData = JSON.parse(data);
      const threeDaysInMs = 1 * 24 * 60 * 60 * 1000; // 1 days in milliseconds

      if (Date.now() - parsedData.timestamp > threeDaysInMs) {
        localStorage.removeItem("videoPlayEnable");
        setOpen(true);
      }
    } else {
      setOpen(true);
    }
  }, []);

  const handleVideoPlay = () => {
    localStorage.setItem(
      "videoPlayEnable",
      JSON.stringify({ value: true, timestamp: Date.now() })
    );
    setOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        scroll="paper"
        fullWidth={true}
        maxWidth="sm"
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{
          zIndex: 9999,
          "& .MuiDialog-root": {
            zIndex: 9999
          },
          "& .MuiBackdrop-root": {
            zIndex: 9998
          },
          "& .MuiPaper-root": {
            background:
              "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
            border: "1px solid #730000",
            zIndex: 10000
          }
        }}
      >
        <DialogContent dividers={true}>
          {" "}
          <div className="flex justify-between">
            <div className="text-xl font-bold text-white"></div>
            <button
              onClick={handleVideoPlay}
              className="flex h-5 w-[20px] items-center justify-center rounded-full border border-[#730000] bg-white text-black"
            >
              {reactIcons.close}
            </button>
          </div>
          <div className="lg:text-xl text-center select-none text-[16px] mt-2 font-bold text-white">
            Please click on the below link or scan QR to join our channel.
            {/* Reward Disclaimer */}
          </div>
          {/* <p className="text-grey-90 text-[14px] text-center my-4">
            Any validator rewards, if applicable, are generated solely according
            to the MST protocol rules and are not guaranteed. Validation
            participation does not constitute an investment, deposit, or
            financial product. Returns are not assured and may vary based on
            network performance and protocol parameters.
          </p> */}
          {/* <img
            loading="lazy"
            className="bg-white p-1 mt-4 w-40 mx-auto select-none pointer-events-none"
            alt="MST Blockchain whatsapp channel"
            src="/images/whatsappqr.png"
          /> */}
          <div className="flex mt-3 justify-center">
            <QRCodeCanvas
              value={"https://whatsapp.com/channel/0029Vb6jTUk0VycBIjCEe11x"}
              size={160}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
              includeMargin={true}
            />
          </div>
          {/* <div className="text-white flex mt-3 justify-center text-28">
            <span>{reactIcons.whatsapp}</span>
          </div> */}
          <div
            className=" mt-2 flex justify-center gap-1 font-semibold select-none text-xl w-full cursor-pointer mb-3 text-blue-500 underline"
            onClick={() =>
              window?.open(
                "https://whatsapp.com/channel/0029Vb6jTUk0VycBIjCEe11x",
                "_blank"
              )
            }
          >
            <span className="mt-1">{reactIcons.whatsapp}</span> Whatsapp channel
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default YouTubeLinkModal;
