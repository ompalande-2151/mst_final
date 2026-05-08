import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const RedefineSection = () => {
  const { t } = useTranslation("evmblockchain");
  const data = t("redefineSection", { returnObjects: true });
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/evm/redefine-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto lg:pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[60px] md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="font-48 mb-10 md:mb-20 text-center md:text-left"
        >
          {data.titleLine1} <br className="hidden sm:block" />
          {data.titleLine2}
        </h2>
        <div className="relative w-full">
          {/* <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative p-5 rounded-xl border border-red-700 shadow-[0_0_15px_rgba(255,0,0,0.4)] bg-black/20 backdrop-blur-sm flex items-start space-x-3"
              >
                <img src={feature.icon} alt="" className="w-6 h-6" />
                <p className="text-white text-sm leading-snug">
                  {feature.text}
                </p>
              </div>
            ))}
          </div> */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              data-aos="fade-down-right"
              style={{
                background: `url(${getImageUrl(
                  "/images/evm/redefine-card-bg-1.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="min-h-[350px] rounded-[24px] shadow-[0_0_9px_0_rgba(255,0,0,1)] p-5"
            >
              <div className="w-full flex justify-start items-center">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mb-4">
                  <img
                    loading="lazy"
                    src={getImageUrl("images/evm/redefine-card-icon-1.png")}
                    alt="Icon"
                    className="w-10 h-10"
                  />
                </div>
              </div>
              <p className="text-white font-new-24 font-normal font-orbitron text-left leading-snug">
                {data.cards?.card1?.title1} <br className="hidden sm:block" />
                {data.cards?.card1.title2}
              </p>
            </div>
            <div
              data-aos="fade-down-left"
              style={{
                background: `url(${getImageUrl(
                  "/images/evm/redefine-card-bg-2.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="min-h-[350px] rounded-[24px] shadow-[0_0_9px_0_rgba(255,0,0,1)] p-5"
            >
              <div className="w-full flex justify-end items-center">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mb-4">
                  <img
                    loading="lazy"
                    src={getImageUrl("images/evm/redefine-card-icon-2.png")}
                    alt="Icon"
                    className="w-10 h-10"
                  />
                </div>
              </div>
              <p className="text-white font-new-24 text-right font-normal font-orbitron leading-snug">
                {data.cards?.card2?.title1}
                <br className="hidden sm:block" /> {data.cards?.card2?.title2}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 mt-6 gap-6">
            <div
              data-aos="fade-up-right"
              style={{
                background: `url(${getImageUrl(
                  "/images/evm/redefine-card-bg-3.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="min-h-[350px] col-span-2 rounded-[24px] shadow-[0_0_9px_0_rgba(255,0,0,1)] p-5"
            >
              <div className="w-full flex justify-start items-center">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mb-4">
                  <img
                    loading="lazy"
                    src={getImageUrl("images/evm/redefine-card-icon-3.png")}
                    alt="Icon"
                    className="w-10 h-10"
                  />
                </div>
              </div>
              <p className="text-white font-new-24 text-left font-normal font-orbitron leading-snug">
                  {data.cards?.card3?.title}
              </p>
            </div>
            <div
              data-aos="fade-up"
              style={{
                background: `url(${getImageUrl(
                  "/images/evm/redefine-card-bg-4.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="min-h-[350px] col-span-2 md:col-span-1 w-full rounded-[24px] shadow-[0_0_9px_0_rgba(255,0,0,1)] p-5"
            >
              <div className="w-full flex justify-center items-center">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mb-4">
                  <img
                    loading="lazy"
                    src={getImageUrl("images/evm/redefine-card-icon-4.png")}
                    alt="Icon"
                    className="w-10 h-10"
                  />
                </div>
              </div>
              <p className="text-white font-new-24 text-center font-normal font-orbitron leading-snug">
                {data.cards?.card4?.title}
              </p>
            </div>
            <div
              data-aos="fade-up-left"
              style={{
                background: `url(${getImageUrl(
                  "/images/evm/redefine-card-bg-5.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="min-h-[350px] col-span-2 rounded-[24px] shadow-[0_0_9px_0_rgba(255,0,0,1)] p-5"
            >
              <div className="w-full flex justify-end items-center">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mb-4">
                  <img
                    loading="lazy"
                    src={getImageUrl("images/evm/redefine-card-icon-5.png")}
                    alt="Icon"
                    className="w-10 h-10"
                  />
                </div>
              </div>
              <p className="text-white font-new-24 text-right font-normal font-orbitron leading-snug">
                 {data.cards?.card5?.title1}<br className="hidden sm:block" />
                {data.cards?.card5?.title2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RedefineSection;
