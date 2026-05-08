import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const { t } = useTranslation("evmblockchain");
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/evm/evm-hero-bg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="h-screen text-white relative px-5 lg:px-10 2xl:px-0"
    >
      <div className="flex flex-col items-center justify-center h-full relative z-10">
        <div className="p-5 backdrop-filter backdrop-blur-lg border border-gray-800">
          <h1 className="text-center font-orbitron font-normal font-new-68 mb-4">
           {t("evm.heroSection.titleLine1")}<br className="hidden sm:block" />
            {t("evm.heroSection.titleLine2")}
          </h1>
          <p className="font-20 lg:font-24 font-touche font-normal text-center">
            {t("evm.heroSection.descriptionLine1")}{" "}
            <br className="hidden sm:block" />
           {t("evm.heroSection.descriptionLine2")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
