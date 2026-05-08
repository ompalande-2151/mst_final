import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const { t } = useTranslation("blockvalidation");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/blockValidation/block-validation-hero-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="h-screen text-white relative px-5 lg:px-10 2xl:px-0"
    >
      {/* <div className="absolute h-full w-full">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#780707]" />
        <img
          src="/images/blockValidation/block-validation-hero-bg.png"
          className="relative h-full w-full  top-0 left-0 object-cover z-10 mix-blend-luminosity "
          alt=""
        />
      </div> */}

      <div className="flex flex-col items-center justify-center h-full relative z-10">
        <h1 className="text-center font-orbitron font-normal font-new-68">
          {t("blockValidationPage.heroSection.titleTop")}{" "}
          <br className="hidden sm:block" />
          {t("blockValidationPage.heroSection.titleBottom")}
          <br />
        </h1>
        <p className="font-24 font-touche text-center md:text-left font-normal">
          {t("blockValidationPage.heroSection.subtitle")}
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
