import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

export default function GovernanceSection() {
  const { t } = useTranslation("daoandmstchain");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/daoAndMstChain/governance-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="min-h-screen flex items-center justify-center px-5 lg:px-10 pxxl:px-0"
    >
      <div className="grid grid-cols-3 grid-rows-5 lg:grid-rows-3 gap-6 max-w-[1600px] w-full text-white font-touche">
        {/* Top */}
        <div
          data-aos="fade-down"
          className="col-span-3 lg:col-span-1 lg:col-start-2 row-start-1 flex flex-col-reverse lg:flex-col items-center justify-center lg:justify-end text-center"
        >
          <p className="text-sm sm:text-base md:text-lg max-w-[250px]">
            {t("governanceSection.topText")}
          </p>
          <div className="w-[80px] sm:w-[100px] lg:w-[125px] h-[80px] sm:h-[100px] lg:h-[125px] rounded-full mt-3">
            <img
              loading="lazy"
              src={getImageUrl(
                "/images/daoAndMstChain/governance-circle-img-1.png"
              )}
              alt="Governance Img"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Center Circle with Heading + GIF */}
        <div className="col-span-3 lg:col-span-1 lg:col-start-2 row-start-3 lg:row-start-2 flex items-center justify-center relative">
          <div className="absolute lg:static inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-[450px] h-[350px] rounded-full border-4 border-transparent flex items-center justify-center font-orbitron ">
              <h2 className="text-center text-[24px] sm:text-[26px] 2lg:text-[32px] z-30 font-medium leading-tight drop-shadow-[2px_2px_2px_rgba(0,0,0,0.8)]">
                {t("governanceSection.centerTitleLine1")}
                <br />
                {t("governanceSection.centerTitleLine2")}
              </h2>
              <div className="w-[360px] h-[310px] 2lg:w-[400px] 2lg:h-[350px] absolute pointer-events-none select-none">
                <div className="pointer-events-none absolute inset-0 z-0  scale-95"></div>
                <img
                  loading="lazy"
                  className="relative h-full w-full top-0 left-0 object-cover z-10 mix-blend-luminosity"
                  src="/images/daoAndMstChain/governance-section-gif.gif"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          data-aos="fade-up"
          className="col-span-3 lg:col-span-1 lg:col-start-2 row-start-5 lg:row-start-3 flex flex-col justify-start items-center text-center"
        >
          <div className="w-[80px] sm:w-[100px] lg:w-[125px] h-[80px] sm:h-[100px] lg:h-[125px] rounded-full mb-3">
            <img
              loading="lazy"
              src="/images/daoAndMstChain/governance-circle-img-3.png"
              alt="Governance Img"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-sm sm:text-base md:text-lg max-w-[250px]">
            {t("governanceSection.bottomText")}
          </p>
        </div>

        {/* Left */}
        <div
          data-aos="fade-right"
          className=" col-span-3 lg:col-span-1  lg:col-start-1 row-start-2 flex flex-col-reverse lg:flex-row items-center justify-end lg:justify-center text-center lg:text-right"
        >
          <p className="text-sm sm:text-base md:text-lg max-w-[220px] sm:mr-3">
            {t("governanceSection.leftText")}
          </p>
          <div className="w-[80px] sm:w-[100px] lg:w-[125px] h-[80px] sm:h-[100px] lg:h-[125px] rounded-full mt-3 sm:mt-0">
            <img
              loading="lazy"
              src="/images/daoAndMstChain/governance-circle-img-4.png"
              alt="Governance Img"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right */}
        <div
          data-aos="fade-left"
          className="mt-16 lg:mt-0 col-span-3 lg:col-span-1 lg:col-start-3 row-start-4 lg:row-start-2 flex flex-col lg:flex-row items-center justify-center text-center lg:text-left"
        >
          <div className="w-[80px] sm:w-[100px] lg:w-[125px] h-[80px] sm:h-[100px] lg:h-[125px] rounded-full mb-3 sm:mb-0">
            <img
              loading="lazy"
              src="/images/daoAndMstChain/governance-circle-img-2.png"
              alt="Governance Img"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-sm sm:text-base md:text-lg max-w-[220px] sm:ml-3">
            {t("governanceSection.rightText")}
          </p>
        </div>
      </div>
    </section>
  );
}
