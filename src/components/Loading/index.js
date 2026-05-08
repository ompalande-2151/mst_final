import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-white">
      <video
        src="/loader/MST_logo_video.mp4"
        className="h-[200px] w-[200px] object-cover"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
};

export default Loading;
