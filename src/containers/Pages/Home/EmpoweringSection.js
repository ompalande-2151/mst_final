import React from "react";
import GetStartedBtn from "./GetStartedBtn";
import { getImageUrl } from "../../../utils/apiHandlers";

const EmpoweringSection = () => {
  return (
    <section
      className="relative z-10 min-h-[1040px] min-[400px]:min-h-[900px] sm:min-h-[750px] 2xl:min-h-[900px] w-full bg-cover bg-bottom bg-no-repeat"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/home/empowering-the-future-bg-img.png"
        )})`
      }}
    >
      {/* Central Circle Block */}
      <div className="absolute bottom-[200px] sm:bottom-[150px] 2xl:bottom-[220px] w-fit left-1/2 -translate-x-1/2">
        <div className="relative w-[250px] h-[250px] sm:w-[250px] sm:h-[250px] 2xl:w-[300px] 2xl:h-[300px] max-[500px]:w-[180px] max-[500px]:h-[180px]">
          {/* Outer Circle */}
          <img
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
            alt="GIF Blend"
            src={getImageUrl("/images/home/empowering-section-bg-gif.gif")}
            className="absolute z-10 rounded-full mix-blend-luminosity
            bottom-[58px] left-[22.5%] h-[135px] w-[135px]
            2xl:bottom-[68px] 2xl:left-[22.3%] 2xl:h-[165px] 2xl:w-[165px]
            max-[500px]:w-[98px] max-[500px]:h-[98px] max-[500px]:bottom-[40px]"
          />

          {/* Inner Logo */}
          <img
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
      </div>

      {/* Text Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl 2xl:max-w-7xl flex-col md:items-start md:justify-between gap-5 px-4 py-20 md:flex-row md:gap-0 md:px-8 2xl:px-0">
        {/* Left Text Block */}
        <div className="flex max-w-xl 2xl:max-w-none flex-col items-start justify-center gap-4">
          <p
            data-aos="fade-up"
            className="border-l-4 rounded-[5px] border-[#FF0000] pl-2 font-satoshi leading-normal font-medium text-[28px] 2xl:text-[30px] capitalize text-white"
          >
            Define What&apos;s Possible with MST
          </p>
          <h2
            data-aos="fade-right"
            className="font-satoshi text-[34px] 2xl:text-[56px] font-bold capitalize leading-normal text-white"
          >
            Empowering the Future <br className="hidden sm:block" /> with{" "}
            <span
              data-aos="fade-down"
              className="font-bold bg-gradient-to-r from-white to-[#FF0000] bg-clip-text text-transparent"
            >
              MST Blockchain
            </span>
          </h2>
        </div>

        {/* Right Description */}
        <div
          data-aos="fade-left"
          className="flex max-w-[400px] 2xl:max-w-[500px] flex-col items-start justify-center gap-4"
        >
          <p className="text-md w-full font-grotesk text-[16px] 2xl:text-[20px] font-medium leading-normal text-[#959595]">
            MST Blockchain is a next-generation decentralised platform that
            ensures fast, secure, and low-cost transactions. It empowers
            developers and businesses to build scalable Web3 solutions with
            complete transparency and trust.
          </p>
          <GetStartedBtn />
        </div>
      </div>
    </section>
  );
};

export default EmpoweringSection;
