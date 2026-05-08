// import GetStartedBtn from "@/containers/Pages/Home/GetStartedBtn";
import React, { useEffect, useRef, useState } from "react";
import { EcoSystem, GetStartedBtn } from "../../../containers/pageListAsync";
import { getImageUrl } from "../../../utils/apiHandlers";

const TopAnimation = () => {
  const [network, setNetwork] = useState("Select MST Mainnet or Testnet");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <section
      className="relative z-30 overflow-hidden min-h-screen w-full bg-cover bg-top bg-no-repeat py-20 pb-0 sm:pb-0 lg:pb-20 sm:py-28 sm:pt-40 md:px-8 xl:px-0"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/ecosystem/ecosystem-partner-section-bg-img.png"
        )})`
      }}
    >
      <div className="relative max-w-5xl 2xl:max-w-7xl mx-auto">
        <div className="relative z-30 flex flex-col px-5 items-center lg:items-start xl:items-center gap-4">
          <h1 className="text-center font-glancyr text-[42px] font-medium leading-[48px] bg-[linear-gradient(to_right,#C00000,white,#FF0000)] bg-clip-text text-transparent xl:text-[58px] xl:leading-[64px] 2xl:text-[68px] 2xl:leading-[79px]">
            AI-Powered
          </h1>
          <h1 className="xl:text-center text-center lg:text-left font-satoshi text-[42px] font-medium leading-[48px] text-white xl:text-[58px] xl:leading-[64px] 2xl:text-[68px] 2xl:leading-[79px]">
            Where Blockchain Meets <br className="hidden sm:block" />
            The Future.
          </h1>

          <GetStartedBtn />

          <div className="mx-auto lg:mx-0 xl:mx-auto mt-5 w-full max-w-sm xl:max-w-xl rounded-[18px] bg-white p-[1px]">
            <div className="flex items-center rounded-[18px] bg-[#3e0000] p-[2px]">
              {/* Input Field */}
              <input
                ref={inputRef}
                type="text"
                value={network}
                onChange={(e) => setNetwork(e.target.value)}
                className="h-[46px] w-full rounded-[18px] bg-[#3e0000] px-5 py-3 text-sm text-white placeholder-white outline-none"
              />

              {/* Ask AI Button */}
              <div className="inline-block rounded-[18px] bg-white p-[1px]">
                <button className="flex w-[100px] items-center justify-center gap-2 whitespace-nowrap rounded-[17px] bg-[#3E0000] px-5 py-3 font-inter text-sm font-semibold text-white transition">
                  Ask AI{" "}
                  <img
                    loading="lazy"
                    src={getImageUrl("/images/home/AI-img.png")}
                    alt="Ask AI"
                    className="h-4 w-4"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive - Below content (flex) */}
        <div className="lg:hidden mt-16 flex flex-col items-center justify-center relative z-20">
          <div className="w-full sm:w-[450px] h-[500px] bg-[#FF0000]" />
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl(
              "/images/ecosystem/ecosystem-partner-section-bg-gif.gif"
            )}
            className="w-full sm:w-[450px] h-[500px] mix-blend-luminosity object-cover -mt-[500px] z-20"
          />
        </div>
      </div>
      {/* Mask + GIF */}
      <div className="lg:block hidden">
        <div className="w-[480px] h-[648px] 2xl:w-[593px] 2xl:h-[800px] absolute bottom-0 right-0 z-0 bg-[#FF0000]" />
        <img
          loading="lazy"
          alt="Animation Img"
          src={getImageUrl(
            "/images/ecosystem/ecosystem-partner-section-bg-gif.gif"
          )}
          className="absolute w-[480px] h-auto 2xl:h-auto 2xl:w-auto right-0 bottom-0 mix-blend-luminosity z-20"
        />
      </div>
    </section>
  );
};

export default TopAnimation;
