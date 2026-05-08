import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const PowerYourPlatformSection = () => {
  const { t } = useTranslation("ecosystem");
  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-top bg-no-repeat px-4 py-20 sm:py-28 sm:pt-40 md:px-8 2xl:px-0"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/ecosystem/power-your-platform-section-bg-img.png"
        )})`,
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-5 gap-y-8 md:gap-0 max-w-5xl 2xl:max-w-7xl mx-auto">
        <div className="block md:hidden mx-auto col-span-2">
          <div className="w-full sm:w-[395px] h-[395px] z-0 bg-[#FF0000]"></div>
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl(
              "/images/ecosystem/power-your-platform-section-gif.gif"
            )}
            className="w-full sm:w-[400px] h-[400px] -mt-[400px] mix-blend-luminosity z-20"
          />
        </div>
        <div className="hidden md:block col-span-2">
          <div className="w-[345px] h-[345px] xl:w-[445px] xl:h-[445px] 2xl:w-[695px] 2xl:h-[695px] absolute top-[28%] 2xl:top-0 left-0 lg:left-auto xl:left-[70px] 2xl:left-0 z-0 bg-[#FF0000]"></div>
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl(
              "/images/ecosystem/power-your-platform-section-gif.gif"
            )}
            className="absolute left-0 lg:left-auto xl:left-[70px] 2xl:left-0 w-[350px] h-[350px] xl:w-[450px] xl:h-[450px] 2xl:w-[700px] 2xl:h-[700px] top-[28%] 2xl:top-0 mix-blend-luminosity z-20"
          />
        </div>
        <div className="relative col-span-3 z-20 mx-auto flex max-w-5xl 2xl:max-w-7xl flex-col gap-7">
          <div className="flex flex-col items-start justify-center gap-4">
            <p
              data-aos="fade-left"
              className="border-l-4 rounded-[5px] border-[#FF0000] pl-2 font-satoshi font-medium text-[28px] 2xl:text-[30px] capitalize text-white"
            >
              {t("platformsSection.badge")}
            </p>
            <h2
              data-aos="fade-left"
              className="font-satoshi text-[34px] 2xl:text-[56px] font-bold capitalize leading-normal text-white"
            >
              <span className="font-bold bg-gradient-to-r from-white to-[#FF0000] bg-clip-text text-transparent">
                {t("platformsSection.title1")}{" "}
              </span>{" "}
              {t("platformsSection.title2")},
              <br className="hidden sm:block" />
              {t("platformsSection.title3")}
            </h2>
          </div>
          <div
            data-aos="fade-left"
            className="flex max-w-[500px] 2xl:max-w-[700px]"
          >
            <p className="font-grotesk text-[16px] 2xl:text-[20px] font-normal leading-normal text-[#959595]">
              {t("platformsSection.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PowerYourPlatformSection;
