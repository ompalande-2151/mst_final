import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const FamiliarSection = () => {
  const { t } = useTranslation("evmblockchain");
  const data = t("participate.familiarSection", { returnObjects: true });
  return (
    <section className="relative overflow-hidden text-white font-orbitron bg-black">
      <div className="hidden sm:block absolute lg:rotate-[25deg] lg:scale-[1.30] h-full w-full pointer-events-none select-none">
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

      <div className="z-10 pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[100px] md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="max-w-[1600px] mx-auto px-5 lg:px-10 pxxl:px-0 font-new-48 mb-20 text-center md:text-left "
        >
          {data.titleLine1} <br className="hidden sm:block" />
          {data.titleLine2}
          <span />
        </h2>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 2lg:grid-cols-4 z-10 relative border-t border-b border-white/50 ">
          <div className=" border-r md:border-r-0 2lg:border-r border-b md:border-b-0 border-white/50 flex h-full flex-col px-10 pxxl:px-0 justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="space-y-4 md:pl-[10%] px-2 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/images/participate/evm-compatible-img.png"
                  )}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3>{data.cards.card1.title}</h3>
              <p>{data.cards.card1.description}</p>
            </div>
          </div>

          <div className="flex h-full border-r border-l-0 md:border-l  border-white/50 flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="space-y-4 md:pl-[10%] px-2 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/images/participate/large-developer-img.png"
                  )}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3>{data.cards.card2.title}</h3>
              <p>{data.cards.card2.description}</p>
            </div>
          </div>

          <div className="col-span-1 border-t 2lg:border-t-0 border-white/50 flex h-full flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="space-y-4 md:pl-[10%] px-2 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/images/participate/secure-and-proven-img.png"
                  )}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3>{data.cards.card3.title}</h3>
              <p>{data.cards.card3.description}</p>
            </div>
          </div>

          <div className="md:border-l border-t 2lg:border-t-0 border-white/50 flex h-full flex-col justify-center gap-4 py-16 2lg:py-24">
            <div
              data-aos="zoom-in"
              className="space-y-4 md:pl-[10%] px-2 text-center md:text-left"
            >
              <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mx-auto md:mx-0">
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/images/participate/rich-libraries-img.png"
                  )}
                  alt="Icon"
                  className="w-10 h-10"
                />
              </div>
              <h3>{data.cards.card4.title}</h3>
              <p>{data.cards.card4.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamiliarSection;
