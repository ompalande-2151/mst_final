import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const { t } = useTranslation("ambassador");
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/ambassador/heroBg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="h-screen text-white relative px-5 lg:px-10 2xl:px-0"
    >
      <div className="flex flex-col items-center justify-center h-full relative z-10 max-w-[1100px] mx-auto">
        <div className="p-5 ">
          <h1 className="text-center font-orbitron font-normal font-new-68 mb-4 ">
            {t("heroSection.titleLine1")} <br /> {t("heroSection.titleLine2")}
          </h1>
          <p className="font-new-20 font-touche font-normal text-center">
            {t("heroSection.paragraph")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
