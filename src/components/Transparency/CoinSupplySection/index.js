import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { getImageUrl } from "../../../utils/apiHandlers";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const CoinSupplySection = () => {
  const { t } = useTranslation("transparency");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/transparency/coin-supply-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="relative min-h-screen flex items-center justify-center w-full py-16"
    >
      <div className="max-w-[1600px] mx-auto border-box px-5 lg:px-10 pxxl:px-0">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left text */}
          <div data-aos="fade-right">
            <p className="font-24 font-touche font-medium text-white border-l-4 border-[#FF0000] pl-3 rounded-[4px] mb-5">
              {t("coinSupplySection.tag")}
            </p>
            <h2 className="font-new-48 font-orbitron font-normal leading-tight text-white mb-7">
              {t("coinSupplySection.titleLine1")} <br />
              {t("coinSupplySection.titleLine2")}
              <br />
              {t("coinSupplySection.titleLine3")}
            </h2>
            <p className="font-20 text-white font-orbitron font-normal">
              {t("coinSupplySection.liveStats")}
            </p>
          </div>

          {/* Right description */}
          <div
            data-aos="fade-left"
            className="text-[#CCCCCC] text-[17px] font-touche font-normal leading-relaxed"
          >
            <p>{t("coinSupplySection.desc1")}</p>
            <p className="mt-4">{t("coinSupplySection.desc2")}</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {/* Card 1 */}
          <div
            data-aos="fade-right"
            style={{
              background: `url(${getImageUrl(
                "/images/transparency/coin-supply-card-bg-1.png"
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="border border-[#5E0000] rounded-[14px] text-white flex flex-col items-start justify-center gap-2 p-[50px_20px]"
          >
            <h3 className="font-new-24 font-touche text-white font-bold">
              {t("coinSupplySection.card1Title")}
            </h3>
            <p className="text-[16px] font-bold font-touche text-white">
              {t("coinSupplySection.card1Value")}
            </p>
          </div>

          {/* Card 2 */}
          <div
            data-aos="fade-up"
            style={{
              background: `url(${getImageUrl(
                "/images/transparency/coin-supply-card-bg-2.png"
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="border border-[#5E0000] rounded-lg text-white flex flex-col items-start justify-center gap-2 p-[50px_20px]"
          >
            <h3 className="font-new-24 font-touche text-white font-bold">
              {t("coinSupplySection.card2Title")}
            </h3>
            <p className="text-[16px] font-bold font-touche text-white">
              {t("coinSupplySection.card2Value")}
            </p>
          </div>

          {/* Card 3 */}
          <div
            data-aos="fade-left"
            style={{
              background: `url(${getImageUrl(
                "/images/transparency/coin-supply-card-bg-3.png"
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="border border-[#5E0000] rounded-lg text-white flex flex-col items-start justify-center gap-2 p-[50px_20px]"
          >
            <h3 className="font-new-24 font-touche text-white font-bold">
              {t("coinSupplySection.card3Title")}
            </h3>
            <p className="text-[16px] text-white font-touche font-medium break-all">
              {t("coinSupplySection.card3ValueLine1")} <br />
              {t("coinSupplySection.card3ValueLine2")}
            </p>
          </div>
        </div>

        {/* Bottom Button */}
        <div className="mt-11 flex justify-center md:justify-end">
          <div className="w-fit">
            <Link to="https://mstscan.com">
              <ArrowBtn className="m-0" title={t("coinSupplySection.button")} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoinSupplySection;
