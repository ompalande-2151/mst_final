import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const WhatWeFocus = () => {
  const { t } = useTranslation("mstresearch");
  return (
    <section className="relative overflow-hidden text-white font-orbitron bg-black">
      {/* Background */}
      <div className="hidden sm:block absolute lg:rotate-[25deg] lg:scale-[1.30] h-full w-full">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#D50000]" />
        <img
          loading="lazy"
          src={getImageUrl(
            "/images/participate/participate-section-bg-gif.gif"
          )}
          className="h-full w-full top-0 left-0 object-cover z-10 mix-blend-luminosity"
          alt=""
        />
      </div>

      {/* Content */}
      <div className="z-10 pt-[88px] md:pt-[70px] sm:pt-[50px] pb-14">
        {/* Heading */}
        <h2
          data-aos="fade-right"
          className="max-w-[1600px] mx-auto font-48 mb-20 text-center md:text-left px-5 lg:px-10 pxxl:px-0"
        >
          {t("whatWeFocus.titleLine1")} <br className="hidden sm:block" />
          {t("whatWeFocus.titleLine2")}
        </h2>

        {/* Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 2lg:grid-cols-4 z-10 relative border-t border-b border-white/50">
          {/* Core Blockchain Research */}
          <div className="border-l md:border-l-0 border-r md:border-r-0 2lg:border-r border-b md:border-b-0 border-white/50 flex h-full flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="space-y-4 md:pl-[10%] px-2 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/public/images/mstResearchProgram/core-blockchain-img.png"
                  )}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24">
                {t("whatWeFocus.items.0.title")}
              </h3>
              <p className="font-touche font-normal text-[17px] text-[#CCCCCC]">
                {t("whatWeFocus.items.0.description")}
              </p>
            </div>
          </div>
          <div className="flex h-full border-r md:border-r-0 2lg:border-r border-l border-white/50 flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="space-y-4 md:pl-[10%] px-2 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/public/images/mstResearchProgram/applied-research-img.png"
                  )}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24">
                {t("whatWeFocus.items.1.title")}
              </h3>
              <p className="font-touche font-normal text-[17px] text-[#CCCCCC]">
                {t("whatWeFocus.items.1.description")}
              </p>
            </div>
          </div>
          {/* Cross-Disciplinary Studies */}
          <div className="col-span-1 border-x md:border-x-0 border-t 2lg:border-t-0 border-white/50 flex h-full flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="space-y-4 md:pl-[10%] px-2 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/public/images/mstResearchProgram/cross-disciplinary-img.png"
                  )}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24">
                {t("whatWeFocus.items.2.title")}
              </h3>
              <p className="font-touche font-normal text-[17px] text-[#CCCCCC]">
                {t("whatWeFocus.items.2.description")}
              </p>
            </div>
          </div>
          {/* Policy & Governance */}
          <div className="md:border-l border-x md:border-x-0 border-t 2lg:border-t-0 border-white/50 flex h-full flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="space-y-4 md:pl-[10%] px-2 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/public/images/mstResearchProgram/policy-img.png"
                  )}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24">
                {t("whatWeFocus.items.3.title")}
              </h3>
              <p className="font-touche font-normal text-[17px] text-[#CCCCCC]">
                {t("whatWeFocus.items.3.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeFocus;
