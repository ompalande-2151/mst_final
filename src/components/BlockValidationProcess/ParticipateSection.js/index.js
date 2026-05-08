import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const ParticipateSection = () => {
  const { t } = useTranslation("blockvalidation");
  return (
    <section className="relative overflow-hidden text-white font-orbitron bg-black">
      {/* <div className="absolute rotate-[25deg] scale-110 h-full w-full">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#961111]" />
        <img
          src="/images/participate/participate-section-bg-gif.gif"
          className="h-full w-full top-0 left-0 object-cover z-10 mix-blend-luminosity"
          alt=""
        />
      </div> */}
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
      <div className="z-10 pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[160px] md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="max-w-[1600px] mx-auto font-new-48 mb-20 text-center md:text-left px-5 lg:px-10 pxxl:px-0"
        >
           {t("blockValidationPage.participateSection.titleTop")} <br className="hidden sm:block" />
          {t("blockValidationPage.participateSection.titleBottom")}
          <span />
        </h2>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 2lg:grid-cols-3 z-10 relative border-t border-b border-white/50">
          <div className="border-l 2lg:border-l-0 border-r md:border-r-0 border-b md:border-b-0 border-white/50 flex h-full flex-col justify-center gap-4 py-16 2lg:py-24">
            <div data-aos="zoom-in" className="space-y-4 pl-[10%] pr-2">
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                <img
                  loading="lazy"
                  src={getImageUrl("/images/participate/block-reward-1.png")}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24">
                {t("blockValidationPage.participateSection.blockRewardTitle")}
              </h3>
              <p className="font-touche font-normal text-[17px] text-[#CCCCCC]">
               {t("blockValidationPage.participateSection.blockRewardDescription")}
              </p>
            </div>
          </div>
          <div className="flex h-full border-r border-l border-white/50 flex-col justify-center gap-4 py-16 2lg:py-24">
            <div data-aos="zoom-in" className="space-y-4 pl-[10%] pr-2">
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                <img
                  loading="lazy"
                  src={getImageUrl("/images/participate/transaction-1.png")}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24">
                {t("blockValidationPage.participateSection.transactionFeesTitle")}
              </h3>
              <p className="font-touche font-normal text-[17px] text-[#CCCCCC]">
                 {t("blockValidationPage.participateSection.transactionFeesDescription")}
              </p>
            </div>
          </div>
          <div className="col-span-1 md:col-span-2 2lg:col-span-1 border-t 2lg:border-t-0 border-l 2lg:border-l-0 border-r 2lg:border-r-0 border-white/50 flex h-full flex-col justify-center gap-4 py-16 2lg:py-24">
            <div data-aos="zoom-in" className="space-y-4 pl-[10%] pr-2">
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                <img
                  loading="lazy"
                  src={getImageUrl("/images/participate/reputation-1.png")}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24"> {t("blockValidationPage.participateSection.reputationTitle")}</h3>
              <p className="font-touche font-normal text-[17px] text-[#CCCCCC]">
                 {t("blockValidationPage.participateSection.reputationDescription")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParticipateSection;
