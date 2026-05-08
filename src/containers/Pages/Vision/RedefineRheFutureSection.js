import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const RedefineRheFutureSection = () => {
  const { t } = useTranslation("vision");
  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-top bg-no-repeat px-4 py-20 sm:py-28 sm:pt-40 md:px-8 2xl:px-0"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/vision/redefine-the-future-background-img.png"
        )})`,
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-5 gap-y-8 md:gap-0 max-w-5xl 2xl:max-w-7xl mx-auto">
        <div className="block relative md:hidden mx-auto col-span-2">
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl(
              "/images/vision/redefine-the-future-animation-bg.png"
            )}
            className="w-full max-h-[343px]"
          />
          {/* <div className="absolute left-0 lg:left-auto xl:left-[170px] w-[250px] h-[250px] z-0 bg-[#FF0000]"></div> */}
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/vision/redefine-section-bg-gif.gif")}
            className="absolute top-0 w-full z-20"
          />
        </div>
        <div className="hidden md:block col-span-2">
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl(
              "/images/vision/redefine-the-future-animation-bg.png"
            )}
            className="absolute left-0 lg:left-auto md:left-[70px] xl:left-[170px] lg:w-[300px] lg:h-[300px] 2xl:w-[500px] 2xl:h-[500px] md:w-[250px] md:h-[250px] z-10"
          />
          {/* <div className="absolute left-0 lg:left-auto xl:left-[170px] w-[250px] h-[250px] z-0 bg-[#FF0000]"></div> */}
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/vision/redefine-section-bg-gif.gif")}
            className="absolute left-0 lg:left-auto md:left-[70px] xl:left-[170px] lg:w-[300px] lg:h-[300px] 2xl:w-[500px] 2xl:h-[500px] md:w-[250px] md:h-[250px] z-20"
          />
        </div>
        <div className="relative col-span-3 z-20 mx-auto flex max-w-5xl 2xl:max-w-7xl flex-col gap-7">
          <div className="flex flex-col items-start justify-center gap-4">
            <h2
              data-aos="fade-left"
              className="font-satoshi text-[34px] 2xl:text-[56px] font-bold capitalize leading-normal text-white"
            >
              {t("topSection.title1")}
              <br className="hidden sm:block" />
              {t("topSection.title2")}
            </h2>
          </div>
          <div
            data-aos="fade-left"
            className="flex max-w-[500px] 2xl:max-w-[700px]"
          >
            <p className="font-grotesk text-[16px] 2xl:text-[20px] font-normal leading-normal text-[#959595]">
              {t("topSection.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RedefineRheFutureSection;
