import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";

const GetStartedBtn = () => {
  return (
    <button
      className="relative group inline-flex animate-ai-glow items-center justify-center gap-2 rounded-[18px] px-8 py-3 font-glancyr text-[13px] font-normal text-white shadow-xl transition-all duration-300 md:text-[14px] xl:text-[16px]"
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.9), rgba(255,0,0,0.2) 60%, rgba(255,0,0,0.4) 100%)",
        backgroundColor: "#000",
        boxShadow: `
          inset 0 0 10px rgba(255, 0, 0, 0.3),
          0 4px 20px rgba(255, 0, 0, 0.5),
          0 0 10px rgba(255, 0, 0, 0.7)
        `,
        color: "#fff",
        backdropFilter: "blur(10px)"
      }}
    >
      Get Started
      <img
        src={getImageUrl("/images/home/top/top-main-btn.png")}
        className="group-hover:translate-x-1 ease-in-out transition-all"
      />
    </button>
  );
};

export default GetStartedBtn;
