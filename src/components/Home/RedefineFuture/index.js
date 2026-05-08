import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const RedefineFuture = () => {
  const { t } = useTranslation("homepage");
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/home/squaredBg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[80px] md:pb-[120px] sm:pb-[90px] box-border">
        <h2
          data-aos="fade-right"
          className="font-48 mb-20 text-center md:text-left"
        >
          {t("Lets_Redefine_Future")} <br className="hidden sm:block" />
          {t("The_Future")}
        </h2>

        {/* Top Row */}
        <div className="w-full mx-auto flex flex-col lg:flex-row gap-9">
          {/* Left Card */}
          <div
            data-aos="fade-right"
            style={{
              background: `url(${getImageUrl(
                "/images/redefineFuture/bg1.png"
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="w-full lg:w-[55%] px-5 sm:px-8 pt-7 border border-primary-300 rounded-[14px]"
          >
            <div className="mx-2 sm:mx-4 w-full sm:w-[80%]">
              <h3 className="font-20 border-l-2 pl-3 mb-[11px] border-primary-200 rounded">
                {t("Supports_Solidity")} :
              </h3>
              <p className="font-17 font-touche mb-[11px]">
                {t("Leading_Language_Smart_Contract")}
              </p>

              <p className="font-14 font-touche">{t("Solidity_Description")}</p>
            </div>
            <div className="rounded-xl overflow-hidden border border-primary-300 my-8 sm:my-16">
              <img
                loading="lazy"
                src={getImageUrl("/images/home/card1Bg2.png")}
                alt="wave"
                className="bg-cover w-full h-full"
              />
            </div>
          </div>

          {/* Right Card */}
          <div
            data-aos="fade-left"
            style={{
              background: `url(${getImageUrl(
                "/images/redefineFuture/bg2.png"
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="w-full lg:w-[45%] px-5 sm:px-8 pt-7 border border-primary-300 rounded-[14px]"
          >
            <div className="mx-2 sm:mx-4 w-full sm:w-[90%]">
              <h3 className="font-20 border-l-2 pl-3 mb-[11px] border-primary-200 rounded">
                {t("SARAL_Protocol")} :
              </h3>
              <p className="font-17 font-touche mb-[11px]">
                {t("Simplifying_Web3_Access")}
              </p>
              <p className="font-14 font-touche">
                {t("SARAL_Protocol_Description")}
              </p>
            </div>
            <div className="relative max-w-[260px] mx-auto mt-6 sm:mt-0 pointer-events-none select-none">
              <img
                loading="lazy"
                src={getImageUrl("/public/gif/card2.gif")}
                className="h-full w-full object-cover"
                alt=""
              />
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="w-full flex flex-col lg:flex-row gap-9 mt-10">
          {/* Left Card */}
          <div
            data-aos="fade-right"
            style={{
              background: `url(${getImageUrl(
                "/images/redefineFuture/bg3.png"
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="w-full lg:w-[65%] px-5 sm:px-8 pt-7 border border-primary-300 rounded-[14px]"
          >
            <div className="mx-2 sm:mx-4 w-full sm:w-[80%]">
              <h3 className="font-20 border-l-2 pl-3 mb-[11px] border-primary-200 rounded">
                {t("WASMify")} :
              </h3>
              <p className="font-17 font-touche mb-[11px]">
                {t("Securely_Connecting_Blockchains")}
              </p>
              <p className="font-14 font-touche">{t("WASMify_Description")}</p>
            </div>
            <div className="relative max-w-[430px] mx-auto mt-6 sm:mt-0 pointer-events-none select-none">
              <img
                loading="lazy"
                src={getImageUrl("/public/gif/card3.gif")}
                className="h-full w-full object-cover"
                alt=""
              />
            </div>
          </div>

          {/* Right Card */}
          <div
            data-aos="fade-left"
            style={{
              background: `url(${getImageUrl(
                "/images/redefineFuture/bg4.png"
              )})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="w-full lg:w-[35%] px-5 sm:px-8 pt-7 border border-primary-300 rounded-[14px]"
          >
            <div className="mx-2 sm:mx-4 w-full sm:w-[80%]">
              <h3 className="font-20 border-l-2 pl-3 mb-[11px] border-primary-200 rounded">
                {t("MSTC")} :
              </h3>
              <p className="font-17 font-touche mb-[11px]">
                {t("MSTC_Heading")}
              </p>
              <p className="font-14 font-touche">{t("MSTC_Description")}</p>
            </div>
            <div className="rounded-[18px] overflow-hidden mt-8 mb-10">
              <img
                loading="lazy"
                src={getImageUrl("/images/redefineFuture/card4.png")}
                alt="wave"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RedefineFuture;
