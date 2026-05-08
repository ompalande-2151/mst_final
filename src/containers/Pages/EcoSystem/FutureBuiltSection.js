import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const FutureBuiltSection = () => {
  const { t } = useTranslation("ecosystem");
  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-top bg-no-repeat px-4 py-20 sm:py-28 sm:pt-40 md:px-8 2xl:px-0"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/ecosystem/future-built-section-bg-img.png"
        )})`,
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-5 gap-y-8 md:gap-0 max-w-5xl 2xl:max-w-7xl mx-auto">
        {/* Header */}
        <div className="relative col-span-3 z-10 mx-auto flex max-w-5xl 2xl:max-w-7xl flex-col gap-7">
          <div className="flex flex-col items-start justify-center gap-4">
            <p
              data-aos="fade-right"
              className="border-l-4 rounded-[5px] border-[#FF0000] pl-2 font-satoshi font-medium text-[28px] 2xl:text-[30px] capitalize text-white"
            >
              {t("netizensSection.badge")}
            </p>
            <h2
              data-aos="fade-right"
              className="font-satoshi text-[34px] 2xl:text-[56px] font-bold capitalize leading-normal text-white"
            >
              <span className="font-bold bg-gradient-to-r from-white to-[#FF0000] bg-clip-text text-transparent">
                {t("netizensSection.title1")}{" "}
              </span>{" "}
              {t("netizensSection.title2")} <br className="hidden sm:block" />{" "}
              {t("netizensSection.title3")}
            </h2>
          </div>
          <div
            data-aos="fade-right"
            className="flex max-w-[500px] 2xl:max-w-[700px]"
          >
            <p className="font-grotesk text-[16px] 2xl:text-[20px] font-normal leading-normal text-[#959595]">
              {t("netizensSection.description")}
            </p>
          </div>
        </div>
        <div className="flex justify-center md:hidden items-center col-span-2 relative">
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl(
              "/images/ecosystem/future-built-section-bg-animation.png"
            )}
            className="relative w-[420px] h-[400px] z-20"
          />
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/ecosystem/big-circle.png")}
            className="absolute right-[42%] w-[70px] top-[13%] z-20 animate-bounceCustom will-change-transform"
          />
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/ecosystem/small-circle.png")}
            className="absolute right-[20%] w-[50px] top-[39%] z-20 animate-bounceCustom will-change-transform"
          />
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/ecosystem/small-circle.png")}
            className="absolute right-[69%] w-[50px] top-[39%] z-20 animate-bounceCustom will-change-transform"
          />
        </div>

        {/* for above md */}
        <div className="hidden w-[282px] h-[494px] lg:w-[422px] relative 2xl:static md:block col-span-2">
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl(
              "/images/ecosystem/future-built-section-bg-animation.png"
            )}
            className="absolute right-0 2xl:right-[90px] bottom-[15%] w-[280px] h-[280px] lg:w-[422px] lg:h-[422px] 2xl:w-[700px] 2xl:h-[700px] z-20"
          />
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/ecosystem/big-circle.png")}
            className="absolute top-[33%] lg:top-[6%] right-[40%] 2xl:right-[20%] 2xl:top-[19%] w-[60px] lg:w-[90px] 2xl:w-auto z-20 animate-bounceCustom will-change-transform"
          />
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/ecosystem/small-circle.png")}
            className="absolute right-[19%] 2xl:right-[12%] top-[50%] lg:top-[29%] 2xl:top-[39%] w-[40px] lg:w-[70px] 2xl:w-auto z-20 animate-bounceCustom will-change-transform"
          />
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/ecosystem/small-circle.png")}
            className="absolute right-[67%] 2xl:right-[30%] top-[50%] lg:top-[29%] 2xl:top-[39%] w-[40px] lg:w-[70px] 2xl:w-auto z-20 animate-bounceCustom will-change-transform"
          />
        </div>
      </div>
    </section>
  );
};

export default FutureBuiltSection;
