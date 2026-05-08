import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const BurnEventsSection = () => {
  const { t } = useTranslation("transparency");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/transparency/burn-events-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="min-h-screen text-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center mx-auto justify-between min-h-screen px-5 md:px-0 py-4 md:py-16">
        <div data-aos="fade-right" className="w-full md:pl-[6%] mb-12 md:mb-0">
          <p className="font-24 font-touche font-medium text-white border-l-4 border-[#FF0000] pl-3 rounded-[4px] mb-4">
            {t("burnEventsSection.tag")}
          </p>

          <h1 className="font-48 font-normal font-orbitron leading-tight mb-9">
            {t("burnEventsSection.titleLine1")} <br />
            {t("burnEventsSection.titleLine2")}
          </h1>

          <p className="text-white font-20 font-touche font-normal mb-5">
            {t("burnEventsSection.desc1")}
          </p>

          <p className="text-white font-touche font-20 font-normal mb-11">
            {t("burnEventsSection.desc2Part1")}{" "}
            <span className="text-white font-semibold">{t("burnEventsSection.desc2Date")}</span>{" "}
            {t("burnEventsSection.desc2Part2")}{" "}
            <span className="text-white font-semibold">
            {t("burnEventsSection.desc2Amount")}
            </span>
            .
          </p>

          <div
            style={{
              background: `url(${getImageUrl(
                "/images/transparency/burn-section-card-bg.png"
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="border border-white rounded-[10px] px-6 w-fit py-8 text-sm font-touche overflow-x-auto"
          >
            <p className="font-medium text-[16px] md:text-[18px] lg:[20px] mb-2">
              {t("burnEventsSection.burnAddressLabel")}{" "}
            </p>
            <p className="font-medium text-[12px] md:text-[14px] lg:[16px]">
              0x0000000000000000000000000000000000001004
            </p>
          </div>
        </div>

        <div className="w-full flex justify-end">
          <img
            loading="lazy"
            src={getImageUrl("/images/transparency/burn-events-bg-img.png")}
            alt="Burn Cube"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default BurnEventsSection;
