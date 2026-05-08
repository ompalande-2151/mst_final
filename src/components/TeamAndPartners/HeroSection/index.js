import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const{t} = useTranslation("teampartner")
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/teamAndPartners/hero-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="min-h-screen text-white relative px-5 lg:px-10 pxxl:px-0"
    >
      <div className="flex flex-col max-w-[1600px] items-start mx-auto justify-center min-h-screen relative py-20 gap-10 z-10">
        <h1 className="text-center w-full md:text-left font-orbitron font-normal font-new-68">
         {t("hero.title")}
        </h1>
        <div className="max-w-4xl">
          <p className="font-new-20 font-touche font-normal text-center md:text-left">
           {t("hero.description1")}
          </p>
          <p className="mt-12 font-new-20 font-touche font-medium text-white text-center md:text-left">
            {t("hero.description2")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
