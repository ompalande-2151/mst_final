import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const SecureFractionSection = () => {
  const { t } = useTranslation("buildonmst");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/fractionalNode/secure-fraction-section-bg-img.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className=" min-h-[500px] md:min-h-[700px] flex justify-center items-center text-white relative px-5"
    >
      <div className="flex flex-col px-9 py-6 backdrop-blur-[5px] w-fit  items-center justify-center h-auto relative z-10">
        <h1 className="text-center font-orbitron font-new-48 mb-5 md:mb-0">
          {t("secureFraction.titleLine1")}
          <br className="hidden sm:block" />
          {t("secureFraction.titleLine2")}
        </h1>
        <p className="font-20 font-touche  text-center">
          {t("secureFraction.descriptionLine1")}
          <br className="hidden sm:block" />
          {t("secureFraction.descriptionLine2")}
        </p>
        <div className="pt-4">
          <ArrowBtn title={t("secureFraction.button")} />
        </div>
      </div>
    </section>
  );
};

export default SecureFractionSection;
