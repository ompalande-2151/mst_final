import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const { t } = useTranslation("about");
  const desc = t("aboutMst.topSection.descriptionLines", {
    returnObjects: true,
  });
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/aboutUs/about-hero-bg-img.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="min-h-screen text-white relative px-5 lg:px-10 pxxl:px-0"
    >
      <div className="flex flex-col max-w-[1600px] items-start mx-auto justify-center min-h-screen relative py-20 gap-10 z-10">
        <h1 className="text-center w-full md:text-left font-orbitron font-normal font-new-68">
          {t("aboutMst.topSection.title")}
        </h1>
        <p className="font-new-20 font-touche font-normal text-center md:text-left">
          {desc.map((line, i) => (
            <span key={i}>
              {line}
              <br className="hidden sm:block" />
            </span>
          ))}
        </p>
        <p className="font-new-24 font-touche font-medium text-white text-center md:text-left">
         {t("aboutMst.topSection.footerLine1")}{" "}
          <br className="hidden sm:block" />
         {t("aboutMst.topSection.footerLine2")}
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
