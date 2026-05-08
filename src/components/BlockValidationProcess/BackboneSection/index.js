import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const BackboneSection = () => {
  const { t } = useTranslation("blockvalidation");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/blockValidation/backbone-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron bg-black"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px]">
        <h2
          data-aos="fade-right"
          className="font-new-48 mb-10 md:mb-20 text-center md:text-left"
        >
          {t("blockValidationPage.backboneSection.titleTop")}{" "}
          <br className="hidden sm:block" />
          {t("blockValidationPage.backboneSection.titleBottom")}
          <span />
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div data-aos="fade-right" className="col-span-1 relative">
            <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent"></div>

            <div className="relative">
              <div className="relative px-6 py-14">
                <p className="font-20 font-touche font-normal border-l-4 border-[#FF0000] pl-3 rounded-[4px]">
                  {t("blockValidationPage.backboneSection.pointOne")}
                </p>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
              </div>

              <div className="relative mt-4 px-6 py-14">
                <p className="font-20 font-touche font-normal border-l-4 border-[#FF0000] pl-3 rounded-[4px]">
                  {t("blockValidationPage.backboneSection.pointTwo")}
                </p>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
              </div>

              <div className="relative mt-4 px-6 py-14">
                <p className="font-20 font-touche font-normal border-l-4 border-[#FF0000] pl-3 rounded-[4px]">
                  {t("blockValidationPage.backboneSection.pointThree")}
                </p>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
              </div>
            </div>
          </div>

          <div
            data-aos="fade-left"
            className="col-span-1 flex justify-center select-none pointer-events-none"
          >
            <img
              loading="lazy"
              src={getImageUrl("/images/blockValidation/backbone-img.png")}
              alt="Img"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BackboneSection;
