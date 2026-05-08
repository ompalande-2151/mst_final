import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const {t} = useTranslation("daoandmstchain")
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/daoAndMstChain/dao-and-mst-chain-hero-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center"
      }}
      className="h-screen text-white relative px-5 lg:px-10 2xl:px-0"
    >
      <div className="flex flex-col items-center justify-center gap-8 md:gap-4 h-full relative z-10 pt-20">
        <div className="relative h-[300px] w-[300px] md:h-[400px] md:w-[400px] rounded-full overflow-hidden">
          <div className="pointer-events-none absolute inset-0 z-0 bg-red-500" />
          <img
            loading="lazy"
            src={getImageUrl("/images/daoAndMstChain/dao-and-mst-hero-gif.gif")}
            className="relative h-full w-full  top-0 left-0 object-cover z-10 mix-blend-luminosity scale-105 "
            alt=""
          />
        </div>
        <h1 className="text-center font-orbitron font-normal font-new-68">
         {t("heroSection.title")}
        </h1>
        <p className="font-new-24 font-touche font-normal text-center">
           {t("heroSection.subtitle")}
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
