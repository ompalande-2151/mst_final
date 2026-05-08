import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { getImageUrl } from "../../../utils/apiHandlers";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const DeploySection = () => {
  const { t } = useTranslation("evmblockchain");
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/evm/deploy-section-bg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron bg-black"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px] md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="font-48 text-center md:text-left mb-4"
        >
          {t("deploySection.titleLine1")}
          <br className="hidden sm:block" />
          {t("deploySection.titleLine2")}
        </h2>
        <p
          data-aos="fade-right"
          className="mb-4 font-touche font-24 text-[#CCCCCC] font-normal"
        >
          {t("deploySection.descriptionLine1")}{" "}
          <br className="hidden sm:block" />
          {t("deploySection.descriptionLine2Prefix")}{" "}
          <span className="text-white font-medium">
            {t("deploySection.toolHighlight1")}
          </span>{" "}
          {t("deploySection.descriptionLine2Middle")}{" "}
          <span className="text-white font-medium">
            {t("deploySection.toolHighlight2")}
          </span>{" "}
          —{t("deploySection.descriptionLine3Prefix")}{" "}
          <br className="hidden sm:block" />
          {t("deploySection.descriptionLine4")}
        </p>
        <div data-aos="fade-right" className="mb-10 md:mb-20 w-fit">
          <Link to="https://docs.mstblockchain.com/" target="_blank">
            <ArrowBtn title={t("deploySection.ctaButton")} />
          </Link>
        </div>
        <div
          data-aos="fade-left"
          className="pt-2 w-full min-h-[250px] flex items-start md:items-center justify-end px-3 select-none pointer-events-none"
        >
          <div className="w-[1000px] h-full shadow-[0_1px_20px_8px_rgba(255,0,0,0.4)] rounded-[30px]">
            <img
              loading="lazy"
              src={getImageUrl("/images/evm/deploy-section-img.png")}
              alt="Mst"
              className="w-full h-full object-contain rounded-[30px] shrink-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeploySection;
