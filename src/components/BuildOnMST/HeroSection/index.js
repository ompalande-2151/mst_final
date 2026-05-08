import React from "react";
import { useTranslation } from "react-i18next";
import { getImageUrl } from "../../../utils/apiHandlers";

const HeroSection = () => {
  const { t } = useTranslation("buildonmst");
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/buildOnMst/buildonmst.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="h-screen text-white relative px-5 "
    >
      <div className="flex flex-col items-center justify-center h-full relative z-10">
        <div className="p-5 backdrop-filter backdrop-blur-lg border border-gray-800">
          <h1 className="text-center font-orbitron font-new-74   mb-4 ">
            {t("buildOnMst.hero.title")}
          </h1>
          <p className="font-20 lg:font-24 font-touche font-normal text-center">
            {t("buildOnMst.hero.description.line1")}{" "}
            <br className="hidden sm:block" />
            {t("buildOnMst.hero.description.line2")}
            <br className="hidden sm:block" />
            {t("buildOnMst.hero.description.line3")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
