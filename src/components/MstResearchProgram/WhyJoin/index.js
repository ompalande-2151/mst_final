import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";
// import ArrowBtn from "../../Common/ArrowBtn";

const WhyJoin = () => {
  const { t } = useTranslation("mstresearch");
  const points = t("whyJoin.points", { returnObjects: true });

  const leftPoints = points.filter((_, index) => index % 2 === 0); // 0,2
  const rightPoints = points.filter((_, index) => index % 2 !== 0); // 1,3
  return (
    <section
      className="relative z-10 min-h-[1100px] md:min-h-[1300px] lg:min-h-[900px] w-full !bg-[250%_auto] lg:!bg-cover !bg-bottom !bg-no-repeat"
      style={{
        background: `url(${getImageUrl(
          "/images/home/empowering-the-future-bg-img.png"
        )})`,
      }}
    >
      {/* Central Circle Block */}
      <div className="absolute select-none pointer-events-none bottom-[110px] sm:bottom-[210px] 2xl:bottom-[220px] left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-5 w-full">
        <div className="relative w-[250px] h-[250px] sm:w-[250px] sm:h-[250px] 2xl:w-[300px] 2xl:h-[300px] max-[500px]:w-[180px] max-[500px]:h-[180px]">
          {/* Outer Circle */}
          <img
            loading="lazy"
            alt="Circle Outer"
            src={getImageUrl("/images/home/empowering-section-circle-img.png")}
            className="w-full h-full"
          />

          {/* Red Background Circle */}
          <div
            className="absolute z-0 rounded-full bg-[#FF0404]
                bottom-[58px] left-[22.5%] h-[135px] w-[135px]
                2xl:bottom-[68px] 2xl:left-[22.3%] 2xl:h-[165px] 2xl:w-[165px]
                max-[500px]:w-[98px] max-[500px]:h-[98px] max-[500px]:bottom-[40px]"
          ></div>

          {/* Animated GIF with Blend */}
          <img
            loading="lazy"
            alt="GIF Blend"
            src={getImageUrl("/images/home/empowering-section-bg-gif.gif")}
            className="absolute z-10 rounded-full mix-blend-luminosity
                bottom-[58px] left-[22.5%] h-[135px] w-[135px]
                2xl:bottom-[68px] 2xl:left-[22.3%] 2xl:h-[165px] 2xl:w-[165px]
                max-[500px]:w-[98px] max-[500px]:h-[98px] max-[500px]:bottom-[40px]"
          />

          {/* Inner Logo */}
          <img
            loading="lazy"
            alt="Inner Logo"
            src={getImageUrl(
              "/images/home/empowering-section-circle-inner-img.png"
            )}
            className="absolute z-10
                bottom-[100px] left-[39.2%] h-[50px] w-[50px]
                2xl:bottom-[118px] 2xl:w-[65px] 2xl:h-[65px]
                max-[500px]:w-[36px] max-[500px]:h-[36px] max-[500px]:bottom-[75px]"
          />
        </div>
        {/* <ArrowBtn title="Join the MST Research Program" /> */}
      </div>

      {/* Text Content */}
      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col md:items-start md:justify-between gap-5 px-5 pxxl:px-0 lg:px-10 pt-14 pb-8 md:py-20 md:flex-row md:gap-0">
        {/* Left Text Block */}
        <div className="flex flex-col items-start justify-center gap-4">
          <h2
            data-aos="fade-right"
            className="font-orbitron font-new-48 font-normal capitalize leading-normal text-white"
          >
            {t("whyJoin.heading")}
            <br />
          </h2>
        </div>
      </div>

      {/* <div className="grid px-5 lg:px-10 grid-cols-1 lg:grid-cols-2 max-w-[1600px] mx-auto gap-0 lg:gap-[380px]">
        <div className="col-span-1 flex flex-col gap-0 lg:gap-8">
          <div
            data-aos="fade-right"
            className="flex relative py-8 justify-start items-center gap-12"
          >
            <div className="font-orbitron font-normal font-34 text-[#FF0000]">
              /01
            </div>
            <div className="font-touche font-normal text-[#CCCCCC] text-[17px]">
              Influence the direction of next-generation blockchain technology.
            </div>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
          </div>
          <div
            data-aos="fade-right"
            className="flex relative py-8 justify-start items-center gap-12"
          >
            <div className="font-orbitron font-normal font-34 text-[#FF0000]">
              /03
            </div>
            <div className="font-touche font-normal text-[#CCCCCC] text-[17px]">
              Build credibility as a thought leader in the MST ecosystem.
            </div>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
          </div>
        </div>
        <div className="col-span-1 flex flex-col gap-0 lg:gap-8">
          <div
            data-aos="fade-left"
            className="flex relative py-8 justify-start items-center gap-12"
          >
            <div className="font-orbitron font-normal font-34 text-[#FF0000]">
              /02
            </div>
            <div className="font-touche font-normal text-[#CCCCCC] text-[17px]">
              Bridge the gap between theory and real-world adoption.
            </div>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
          </div>
          <div
            data-aos="fade-left"
            className="flex relative py-8 justify-start items-center gap-12"
          >
            <div className="font-orbitron font-normal font-34 text-[#FF0000]">
              /04
            </div>
            <div className="font-touche font-normal text-[#CCCCCC] text-[17px]">
              Be part of a global network driving decentralized innovation.
            </div>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
          </div>
        </div>
      </div> */}

      <div className="grid px-5 lg:px-10 grid-cols-1 lg:grid-cols-2 max-w-[1600px] mx-auto gap-0 lg:gap-[380px]">
        {/* LEFT COLUMN → /01, /03 */}
        <div className="col-span-1 flex flex-col gap-0 lg:gap-8">
          {leftPoints.map((item, index) => (
            <div
              key={index}
              data-aos="fade-right"
              className="flex relative py-8 justify-start items-center gap-12"
            >
              <div className="font-orbitron font-normal font-34 text-[#FF0000]">
                {item.number}
              </div>

              <div className="font-touche font-normal text-[#CCCCCC] text-[17px]">
                {item.text}
              </div>

              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN → /02, /04 */}
        <div className="col-span-1 flex flex-col gap-0 lg:gap-8">
          {rightPoints.map((item, index) => (
            <div
              key={index}
              data-aos="fade-left"
              className="flex relative py-8 justify-start items-center gap-12"
            >
              <div className="font-orbitron font-normal font-34 text-[#FF0000]">
                {item.number}
              </div>

              <div className="font-touche font-normal text-[#CCCCCC] text-[17px]">
                {item.text}
              </div>

              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJoin;
