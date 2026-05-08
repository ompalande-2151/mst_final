import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const PublicBlockchain = () => {
  const { t } = useTranslation("homepage");
  return (
    <section className="text-white font-orbitron bg-black">
      <div className="max-w-[1600px] border-box px-5 lg:px-10 pxxl:px-0 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px] md:pb-[120px] sm:pb-[90px] pb-[50px]">
        <h2
          data-aos="fade-left"
          className="font-new-48 mb-14 lg:mb-20 text-center md:text-right"
        >
          {t("Public_Blockchain_Line_1")} <br className="hidden sm:block" />{" "}
          {t("Public_Blockchain_Line_2")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 items-stretch md:gap-6">
          {/* Left Column */}
          <div
            data-aos="fade-right"
            style={{
              background: `url(${getImageUrl(
                "/images/home/publicBlockchain/left-card-bg.png",
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="col-span-2 w-full px-5 py-7 border border-primary-300 rounded-[14px] flex flex-col mb-6 md:mb-0"
          >
            <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit mb-2">
              <img
                loading="lazy"
                src="/images/home/publicBlockchain/validator-icon.png"
                alt="Icon"
                className="w-10 h-10"
              />
            </div>
            <h3 className="font-26 mb-[11px]">{t("Become_Validator")}</h3>
            <div className="relative max-w-[260px] hidden md:block mx-auto mt-6 sm:mt-0 flex-shrink-0">
              <img
                loading="lazy"
                src={getImageUrl("/gif/validator-gif.gif")}
                className="h-full w-full object-cover"
                alt=""
              />
              <div className="absolute inset-0 bg-[#780707] mix-blend-multiply pointer-events-none" />
            </div>
            <p className="font-14 w-full sm:w-[90%] font-touche mb-[11px] text-[#cccccc] flex-grow">
              {t("MST_Blockchain_Intro_1")}{" "}
              <span className="font-semibold text-white">
                {t("No_Code_Validator")}
              </span>{" "}
              {t("MST_Blockchain_Intro_2")}{" "}
              <span className="font-semibold text-white">
                {t("No_Coding_Required")}
              </span>
            </p>
            <Link
              to="/fractional-node"
              className="font-medium font-16 flex items-center justify-start gap-[8px] sm:gap-[10px] mt-auto"
            >
              {t("Start_Validator_Journey")}
              <span>
                <img
                  loading="lazy"
                  src={getImageUrl("/images/rightArrow.svg")}
                  className="w-5 "
                  alt=""
                />
              </span>
            </Link>
          </div>

          {/* Right Column */}
          <div className="col-span-3 flex flex-col gap-6">
            <div
              data-aos="fade-down-left"
              style={{
                background: `url(${getImageUrl(
                  "/images/home/publicBlockchain/right-card-bg-1.png",
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="w-full px-5 py-7 border border-primary-300 rounded-[14px] flex-1 flex flex-col"
            >
              <h3 className="font-26 mb-[11px] flex gap-4 items-center">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                  <img
                    loading="lazy"
                    src="/images/home/publicBlockchain/ecosystem-icon.png"
                    alt="Icon"
                    className="w-10 h-10"
                  />
                </div>
                {t("Join_Ecosystem")}
              </h3>
              <p className="font-14 w-full sm:w-[85%] font-touche mb-[11px] text-[#cccccc] flex-grow">
                {t("Join_Ecosystem_Desc_1")}{" "}
                {/* <span className="font-semibold text-white">
                  {t("Join_Ecosystem_Reward")}
                </span>{" "} */}
                {t("Join_Ecosystem_Desc_2")}
              </p>
              <Link
                // to="/portal/register"
                className="font-medium font-16 flex items-center justify-start gap-[8px] sm:gap-[10px] mt-auto"
              >
                {t("Join_Ecosystem_Button")}
                <span>
                  <img
                    loading="lazy"
                    src={getImageUrl("/images/rightArrow.svg")}
                    className="w-5 hidden"
                    alt=""
                  />
                </span>
              </Link>
            </div>

            <div
              data-aos="fade-up-left"
              style={{
                background: `url(${getImageUrl(
                  "/images/home/publicBlockchain/right-card-bg-2.png",
                )})`,

                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="w-full px-5 py-7 border border-primary-300 rounded-[14px] flex-1 flex flex-col"
            >
              <h3 className="font-26 mb-[11px] flex gap-4 items-center">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                  <img
                    loading="lazy"
                    src="/images/home/publicBlockchain/explore-the-chain-icon.png"
                    alt="Icon"
                    className="w-10 h-10"
                  />
                </div>
                {t("Explore_Chain")}
              </h3>
              <p className="font-14 w-full sm:w-[85%] font-touche mb-[11px] text-[#cccccc] flex-grow">
                {t("Explore_Chain_Desc_1")}{" "}
                <span className="font-semibold text-white">
                  {t("Explore_Chain_MSTScan")}
                </span>{" "}
                {t("Explore_Chain_Desc_2")}
              </p>
              <a
                href="https://mstscan.com"
                target="_blank"
                className="font-medium font-16 flex items-center justify-start gap-[8px] sm:gap-[10px] mt-auto"
              >
                {t("Explore_Chain_Button")}
                <span>
                  <img
                    loading="lazy"
                    src={getImageUrl("/images/rightArrow.svg")}
                    className="w-5"
                    alt=""
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicBlockchain;
