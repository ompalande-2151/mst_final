import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const BuildsTogether = () => {
  const { t } = useTranslation("community");
  return (
    <section className="relative overflow-hidden text-white font-orbitron bg-gradient-to-tr from-black to-red-950/50">
      {/* Background wave with gif
      <div className="hidden sm:block absolute lg:rotate-[25deg] lg:scale-[1.30] h-full w-full">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#D50000]" />
        <img
          src="/images/participate/participate-section-bg-gif.gif"
          className="h-full w-full top-0 left-0 object-cover z-10 mix-blend-luminosity"
          alt="background"
        />
      </div> */}

      {/* Content */}
      <div className="z-10 relative py-12">
        {/* Heading */}
        <h2
          data-aos="fade-right"
          className="font-new-48 px-5 md:px-10 pxxl:px-[150px] mb-20 text-center md:text-left leading-tight"
        >
          {t("buildsTogether.titleLine1")}
          <br className="hidden sm:block" />
          {t("buildsTogether.titleLine2")}
        </h2>

        {/* Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 border-t border-b border-white/50">
          {/* Card 1 */}
          <div className="border-r border-l md:border-l-0 border-b md:border-b-0 border-white/50 flex flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="max-w-[95%] md:max-w-[85%] lg:max-w-[70%] 2lg:max-w-[50%] mx-auto space-y-4 px-6 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl("/images/community/why/search.png")}
                  alt="Connection"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24">
                {t("buildsTogether.cards.0.title")}
              </h3>
              <p className="font-touche font-normal text-[16px] text-[#CCCCCC]">
                {t("buildsTogether.cards.0.description")}
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border-l md:border-l-0 border-r md:border-r-0 border-b md:border-b-0 border-white/50 flex flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="max-w-[95%] md:max-w-[85%] lg:max-w-[70%] 2lg:max-w-[50%] mx-auto space-y-4 px-6 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl("/images/community/why/compare.png")}
                  alt="Contribution"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-24">
                {t("buildsTogether.cards.1.title")}
              </h3>
              <p className="font-touche font-normal text-[16px] text-[#CCCCCC]">
                {t("buildsTogether.cards.1.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildsTogether;
