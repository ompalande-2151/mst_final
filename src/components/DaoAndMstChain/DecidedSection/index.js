import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";


const DecidedSection = () => {
  const { t } = useTranslation("daoandmstchain");
  const items = t("decidedSection.items", { returnObjects: true });

  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/daoAndMstChain/vote-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron bg-black"
    >
      <div className="max-w-[1600px] px-5 sm:px-10 pxxl:px-0 mx-auto pt-[50px] pb-[60px]">
        <h2
          data-aos="fade-right"
          className="font-48 mb-16 md:mb-20 text-center md:text-left"
        >
          {t("decidedSection.titleTop")}
          <br className="hidden sm:block" />
          {t("decidedSection.titleBottom")}
        </h2>

        <div className="flex flex-col-reverse gap-5 lg:flex-row justify-center">
          <div className="flex-1 flex gap-x-16 justify-between">
            <div className="flex flex-col">
              {items.map((item, idx) => (
                <div key={idx} className="w-full">
                  <div
                    data-aos="fade-right"
                    className="flex gap-x-2 items-center py-8"
                  >
                    {/* Left number with slash */}
                    <span className="mi-w-[40px] text-[#FF0000] font-normal font-orbitron mr-3 sm:mr-6 tracking-wider text-xl sm:text-[28px]">
                      /{item.num}
                    </span>

                    {/* Right text */}
                    <span className=" text-[#CCCCCC] font-touche font-normal font-new-22">
                      {item.text}
                    </span>
                  </div>

                  {/* Gradient border */}
                  <div className="h-[1px] w-full bg-gradient-to-r from-black via-white/80 to-black" />
                </div>
              ))}
            </div>
            <div className="hidden 2lg:block w-[1px] self-stretch bg-gradient-to-b from-black via-white to-black" />
          </div>

          {/* Right image */}
          <div
            data-aos="fade-left"
            className="w-full lg:w-1/2 flex justify-center select-none pointer-events-none"
          >
            <div className="relative h-[420px] w-[420px] sm:h-[500px] sm:w-[500px] lg:h-[600px] lg:w-[600px]">
              <div className="pointer-events-none absolute inset-0 z-0 bg-[#780707]" />
              <img
                loading="lazy"
                src="/images/daoAndMstChain/vote-section-gif.gif"
                className="relative h-full w-full  top-0 left-0 object-cover z-10 mix-blend-luminosity "
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DecidedSection;
