import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const ChainBuilders = () => {
  const { t } = useTranslation("buildonmst");
  return (
    <section className="max-w-[1600px] border-box mx-auto lg:px-10 px-4 py-10 md:py-20 lg:py-28 text-white">
      <div className="plg:flex items-center justify-between gap-20 lg:mb-20 mb-10">
        <div className="mb-10 plg:mb-0">
          <h4 className="border-l-4 border-[#FF0000] px-3 font-touche font-medium font-new-24 rounded-l-md mb-4 md:mb-0">
            {t("chainBuilders.tagline")}
          </h4>
          <h1 className="font-orbitron font-new-64 ">
            {t("chainBuilders.title")}
          </h1>
        </div>
        <div className="plg:max-w-[600px]">
          <p className="font-touche font-new-17">
            {t("chainBuilders.description")}
          </p>
        </div>
      </div>

      <div className="relative max-w-[1150px] mx-auto flex-shrink-0 border-4 border-[#990000] p-8">
        <div className="relative ">
          <img
            loading="lazy"
            src={getImageUrl("/images/buildOnMst/circle.gif")}
            className="h-[300px] md:h-[350px] lg:h-[450px] w-full object-cover"
            alt=""
          />
          <div className="absolute inset-0 bg-[#ff0000] mix-blend-multiply pointer-events-none" />
        </div>
        <div className="z-50">
          <Link to="https://docs.mstblockchain.com/">
            <ArrowBtn title={t("chainBuilders.button")} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ChainBuilders;
