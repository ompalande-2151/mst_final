import { Dialog, DialogContent } from "@mui/material";
import React, { useEffect, useState } from "react";
import { reactIcons } from "../../utils/icons";

const VideoPlay = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("videoPlayEnable2");
    if (data) {
      const parsedData = JSON.parse(data);
      const threeDaysInMs = 1 * 24 * 60 * 60 * 1000; // 1 days in milliseconds

      if (Date.now() - parsedData.timestamp > threeDaysInMs) {
        localStorage.removeItem("videoPlayEnable2");
        setOpen(true);
      }
    } else {
      setOpen(true);
    }
  }, []);

  const handleVideoPlay = () => {
    localStorage.setItem(
      "videoPlayEnable2",
      JSON.stringify({ value: true, timestamp: Date.now() })
    );
    setOpen(false);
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
      >
        <DialogContent dividers={true}>
          <div className="flex justify-between">
            <div className="text-xl font-bold text-black">
              Important Announcement
            </div>
            <button
              onClick={handleVideoPlay}
              className="flex h-5 w-[20px] items-center justify-center rounded-full border border-[#EE0000] bg-white text-black"
            >
              {reactIcons.close}
            </button>
          </div>
          <div
            className="relative mt-3 w-full"
            style={{ paddingTop: "56.25%" }}
          >
            <iframe
              className="absolute left-0 top-0 h-full w-full"
              src={"https://www.youtube.com/embed/JrWHiRf90Zc"}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default VideoPlay;
