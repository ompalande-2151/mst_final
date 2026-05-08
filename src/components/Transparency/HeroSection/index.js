import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const{t} = useTranslation("transparency")
  return (
    <section className="min-h-screen text-white relative px-5 lg:px-10 pxxl:px-0 overflow-hidden">
      {/* <div className="absolute h-full w-full">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#780707]" />
        <img
          src="/images/blockValidation/block-validation-hero-bg.png"
          className="relative h-full w-full  top-0 left-0 object-cover z-10 mix-blend-luminosity "
          alt=""
        />
      </div> */}

      <div className="relative flex flex-col lg:flex-row pt-[150px] min-h-screen lg:pt-0 max-w-[1600px] border-box lg:px-10 2xl:px-0 mx-auto items-center">
        <div className="flex flex-col items-start justify-center h-full relative z-10">
          <h1 className="w-full text-center md:text-left font-orbitron font-normal text-[32px] sm:text-[40px] lg:text-[52px] 2xl:text-[68px]">
           {t("heroSection.titleLine1")} <br className="hidden sm:block" />
             {t("heroSection.titleLine2")}
            <br />
          </h1>
          <p className="font-24 font-touche font-normal md:text-left mt-5 text-center">
            {t("heroSection.description")}
          </p>
        </div>
        <div className="w-full md:w-[600px] h-[250px] xs:h-[330px] sm:h-[450px] lg:h-[350px] xl:h-[450px] flex justify-center relative select-none pointer-events-none">
          <div className="pointer-events-none absolute inset-0 z-0 bg-[#FF0000]"></div>
          <img
            loading="lazy"
            className="h-full w-full object-cover z-10 mix-blend-luminosity"
            src={getImageUrl("/images/transparency/transparency-gif.gif")}
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
