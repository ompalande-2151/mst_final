import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const SecureFractionSection = () => {
  const { t } = useTranslation("fractionalnode");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/fractionalNode/secure-fraction-section-bg-img.png",
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className=" min-h-[500px] md:min-h-[700px] flex justify-center items-center text-white relative px-5 lg:px-10 2xl:px-0"
    >
      <div className="flex flex-col px-9 py-6 backdrop-blur-[5px] w-fit  items-center justify-center h-auto relative z-10">
        <h1
          data-aos="fade-left"
          className="text-center font-orbitron font-new-48 mb-5 md:mb-0"
        >
          {t("fractionalNode.secureFractionSection.titleLine1")}
          <br className="hidden sm:block" />
          {t("fractionalNode.secureFractionSection.titleLine2")}
        </h1>
        <p data-aos="fade-right" className="font-20 font-touche  text-center">
          {t("fractionalNode.secureFractionSection.descriptionLine1")}
          <br className="hidden sm:block" />
          {t("fractionalNode.secureFractionSection.descriptionLine2")}
        </p>
        <div data-aos="fade-left" className="pt-4 hidden">
          <Link to="/portal">
            {" "}
            <ArrowBtn
              title={t("fractionalNode.secureFractionSection.buttonText")}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SecureFractionSection;
