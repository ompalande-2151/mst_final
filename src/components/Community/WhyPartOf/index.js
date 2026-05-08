import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const WhyPartOf = () => {
  const { t } = useTranslation("community");
  return (
    <section className="relative overflow-hidden text-white font-orbitron bg-black">
      {/* Background wave with gif */}
      <div className="hidden sm:block absolute lg:rotate-[25deg] lg:scale-[1.30] h-full w-full">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#D50000]" />
        <img
          loading="lazy"
          src={getImageUrl(
            "/images/participate/participate-section-bg-gif.gif"
          )}
          className="h-full w-full top-0 left-0 object-cover z-10 mix-blend-luminosity"
          alt="background"
        />
      </div>

      {/* Content */}
      <div className="z-10 relative py-12">
        {/* Heading */}
        <h2
          data-aos="fade-right"
          className="font-new-48 px-5 md:px-10 pxxl:px-[150px] mb-20 text-center md:text-left leading-tight"
        >
          {t("whyPartOf.titleLine1")} <br className="hidden sm:block" />
          {t("whyPartOf.titleLine2")}
        </h2>

        {/* Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 2lg:grid-cols-3 border-t border-b border-white/50">
          {/* Card 1 */}
          <div className="border-l 2lg:border-l-0 border-r md:border-r border-b md:border-b-0 border-white/50 flex flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="min-h-[220px] self-start space-y-4 px-4 md:pl-12 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl("/images/community/why/search.png")}
                  alt="Connection"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-new-22">
                {t("whyPartOf.cards.0.title")}
              </h3>
              <p className="font-touche font-normal text-[16px] text-[#CCCCCC]">
                {t("whyPartOf.cards.0.description")}
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border-l md:border-l-0 border-r border-b md:border-b-0 border-white/50 flex flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="min-h-[220px] self-start space-y-4 px-4 md:pl-12 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl("/images/community/why/compare.png")}
                  alt="Contribution"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-new-22">
                {t("whyPartOf.cards.1.title")}
              </h3>
              <p className="font-touche font-normal text-[16px] text-[#CCCCCC]">
                {t("whyPartOf.cards.1.description")}
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="items-center flex flex-col justify-center gap-4 py-16 2lg:py-24 border-l 2lg:border-l-0 border-t 2lg:border-t-0 border-r 2lg:border-r-0 col-span-1 md:col-span-2 2lg:col-span-1 border-white/50">
            <div
              data-aos="zoom-in"
              className="min-h-[220px] self-start space-y-4 px-4 md:pl-12 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl("/images/community/why/voice.png")}
                  alt="Changemaker"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="font-orbitron font-normal font-new-22">
                {t("whyPartOf.cards.2.title")}
              </h3>
              <p className="font-touche font-normal text-[16px] text-[#CCCCCC]">
                {t("whyPartOf.cards.2.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyPartOf;
