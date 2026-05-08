import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const VerifySection = () => {
  const { t } = useTranslation("transparency");
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 items-center min-h-fit text-white px-5 py-4 md:py-16 md:px-0">
      <div
        data-aos="fade-right"
        className="w-full md:pl-[6%] md:text-left mb-12 md:mb-0"
      >
        <p className="font-24 font-touche font-medium text-white border-l-4 border-[#FF0000] pl-3 rounded-[4px] mb-5">
          {t("verifySection.tag")}
        </p>

        <h2 className="font-new-48 font-normal font-orbitron leading-tight mb-4">
          {t("verifySection.titleLine1")} <br />
          {t("verifySection.titleLine2")}
        </h2>

        <p className="text-white font-touche font-normal font-20 mb-8">
          {t("verifySection.desc1")}
        </p>

        <div className="w-fit">
          <Link to="https://mstscan.com" target="_blank">
            {" "}
            <ArrowBtn title={t("verifySection.button")} />
          </Link>
        </div>
      </div>

      <div className="w-full flex justify-end">
        <img
          loading="lazy"
          src={getImageUrl("/images/transparency/verify-section-bg-img.png")}
          alt="Verify Explorer Touchscreen"
          className="w-full object-cover"
        />
      </div>
    </section>
  );
};

export default VerifySection;
