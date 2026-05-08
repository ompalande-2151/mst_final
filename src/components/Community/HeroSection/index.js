import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const { t } = useTranslation("community");
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/community/bg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="h-screen text-white relative px-5 lg:px-10 2xl:px-0"
    >
      <div className="flex flex-col items-center justify-center h-full relative z-10">
        <div className="p-5 backdrop-filter backdrop-blur-lg border border-gray-800">
          <h1 className="text-center font-orbitron font-normal font-new-68 mb-4 ">
            {t("hero.title")}
          </h1>
          <p className="font-new-20 font-touche font-normal text-center max-w-xl mx-auto">
            {t("hero.description")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
