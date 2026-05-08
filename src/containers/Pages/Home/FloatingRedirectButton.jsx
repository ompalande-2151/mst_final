import React, { useEffect, useState } from "react";

const ROBOT_IMAGES = {
  "center-open": "/images/home/mstBuddy/robot-eye-open.png",
  "center-close": "/images/home/mstBuddy/robot-eye-close.png",
};

const FloatingExternalLink = () => {
  const [isBlinking, setIsBlinking] = useState(false);

  const eyeState = isBlinking ? "center-close" : "center-open";

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 280);
    }, 2600);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <a
      href="https://buddy.mstblockchain.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-20 right-5 sm:bottom-20 md:bottom-24 md:right-7 z-[9999]"
    >
      <svg
        viewBox="0 0 120 120"
        className="
       
          absolute -top-8 -left-8
          h-32 w-32
          pointer-events-none
        "
      >
        <defs>
          <path id="curve" d="M 20,60 A 40,40 0 1,1 100,60" />
        </defs>

        <text className="fill-white text-[10px] font-semibold">
          <textPath href="#curve" startOffset="50%" textAnchor="middle">
            TALK TO YOUR BUDDY
          </textPath>
        </text>
      </svg>

      <div
        className="
          relative
          flex h-16 w-16 items-center justify-center
          rounded-full border border-white/20
          bg-gradient-to-bl from-[#460513a4] via-black/80 to-black
          backdrop-blur-lg
          shadow-2xl
          transition-transform duration-200
          hover:scale-110
        "
      >
        <img
          src={ROBOT_IMAGES[eyeState]}
          alt="MST Buddy"
          className="
            h-9 w-10
            transition-opacity duration-150 animate-pulse
          "
        />
      </div>
    </a>
  );
};

export default FloatingExternalLink;
