import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const TopSection = () => {
  const { t } = useTranslation("vision");
  return (
    <section
      className="relative bg-cover min-h-screen bg-no-repeat z-30 overflow-hidden bg-black"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/vision/vision-top-section-bg.png"
        )})`,
      }}
    >
      <div className="relative px-4 pb-20 xl:container">
        <div className="relative z-10 min-h-screen grid grid-cols-4 items-center pt-[100px] gap-4">
          <div className="col-span-4 md:col-span-2 flex flex-col gap-8">
            <h1 className="z-20 font-satoshi text-[42px] font-medium leading-[48px] text-white xl:text-[58px] xl:leading-[64px] 2xl:text-[68px] 2xl:leading-[79px]">
              {t("topSection.title1")} <br className="hidden sm:block" />
              {t("topSection.title2")}
            </h1>
            <p className="text-md w-full font-grotesk text-[16px] 2xl:text-[20px] font-medium leading-normal text-[#959595]">
              {t("topSection.description")}
            </p>
          </div>
          <div className="col-span-2"></div>
        </div>
      </div>
    </section>
  );
};

export default TopSection;
