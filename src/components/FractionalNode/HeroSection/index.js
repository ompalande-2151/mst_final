import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const { t } = useTranslation("fractionalnode");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/fractionalNode/fractional-node-hero-bg.png",
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="h-screen text-white relative px-5 lg:px-10 2xl:px-0"
    >
      <div className="flex flex-col items-center justify-center h-full relative z-10">
        <h1 className="text-center font-orbitron font-normal font-new-68">
          {t("fractionalNode.hero.title")}
        </h1>
        <p className="font-new-24 font-touche font-normal text-center">
          {t("fractionalNode.hero.descriptionLines1")}{" "}
          <br className="hidden sm:block" />{" "}
          {t("fractionalNode.hero.descriptionLines2")}
        </p>
        <div className="pt-4 hidden">
          <Link to="/portal">
            {" "}
            <ArrowBtn title={t("fractionalNode.hero.cta")} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
