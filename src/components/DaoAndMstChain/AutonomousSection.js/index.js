import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const AutonomousSection = () => {
  const { t } = useTranslation("daoandmstchain");
  return (
    <section className="text-white font-orbitron bg-black">
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[50px] md:pt-[70px] sm:pt-[50px] pb-[80px] md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="font-48 mb-20 text-center md:text-left"
        >
          {t("autonomousSection.titleTop")} <br className="hidden sm:block" />
          {t("autonomousSection.titleBottom")}
          <span />
        </h2>
        <div className="grid gap-7 grid-cols-1 lg:grid-cols-6">
          <div className="col-span-2 flex flex-col gap-14">
            <div
              data-aos="fade-down-right"
              className="relative flex flex-col min-h-[300px] rounded-[14px] shadow-[0_0_28px_0_rgba(255,0,0,0.7)]"
            >
              <div className="absolute rounded-[14px] h-full w-full">
                <div className="pointer-events-none rounded-[14px] absolute inset-0 z-0 bg-[#780707]" />
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/images/daoAndMstChain/autonomous-card-bg-1.png"
                  )}
                  className="relative h-full w-full rounded-[14px] top-0 left-0 object-cover bg-right bg-no-repeat z-10 mix-blend-luminosity "
                  alt=""
                />
              </div>
              <div className="flex p-8 w-[60%] md:w-[85%] flex-col gap-2 z-20">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-5 border border-white rounded-[18px] w-fit">
                  <img
                    loading="lazy"
                    src={getImageUrl(
                      "images/daoAndMstChain/autonomous-card-icon.png"
                    )}
                    alt="Icon"
                    className="w-12 h-12"
                  />
                </div>
                <p className="text-sm 2lg:text-base font-touche">
                  {t("autonomousSection.cardOneText")}
                </p>
              </div>
            </div>
            <div
              data-aos="fade-up-right"
              className="relative rounded-[14px] shadow-[0_0_28px_0_rgba(255,0,0,0.7)] flex flex-col bg-black min-h-[300px]"
            >
              <div className="absolute rounded-[14px] h-full w-full">
                <div className="pointer-events-none rounded-[14px] absolute inset-0 z-0 bg-[#780707]" />
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/images/daoAndMstChain/autonomous-card-bg-2.png"
                  )}
                  className="relative h-full w-full rounded-[14px] top-0 left-0 object-cover bg-right bg-no-repeat z-10 mix-blend-luminosity "
                  alt=""
                />
              </div>
              <div className="flex p-8 w-[75%] flex-col gap-2 z-20">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-5 border border-white rounded-[18px] w-fit">
                  <img
                    loading="lazy"
                    src={getImageUrl(
                      "images/daoAndMstChain/autonomous-card-icon.png"
                    )}
                    alt="Icon"
                    className="w-12 h-12"
                  />
                </div>
                <p className="text-sm 2lg:text-base font-touche">
                  {t("autonomousSection.cardTwoText")}
                </p>
              </div>
            </div>
          </div>
          <div
            data-aos="zoom-in"
            className="col-span-2 flex items-center justify-center pointer-events-none select-none"
          >
            <img
              loading="lazy"
              src={getImageUrl(
                "/images/daoAndMstChain/autonomous-center-card-img.png"
              )}
              alt=""
              className=""
            />
          </div>
          <div className="col-span-2 flex flex-col gap-14">
            <div
              data-aos="fade-down-left"
              className="relative rounded-[14px] flex shadow-[0_0_28px_0_rgba(255,0,0,0.7)] flex-col bg-black min-h-[300px]"
            >
              <div className="absolute rounded-[14px] h-full w-full">
                <div className="pointer-events-none rounded-[14px] absolute inset-0 z-0 bg-[#780707]" />
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/images/daoAndMstChain/autonomous-card-bg-3.png"
                  )}
                  className="relative h-full w-full rounded-[14px] top-0 left-0 object-cover bg-right bg-no-repeat z-10 mix-blend-luminosity "
                  alt=""
                />
              </div>
              <div className="flex p-8 w-[75%] flex-col gap-2 z-20">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-5 border border-white rounded-[18px] w-fit">
                  <img
                    loading="lazy"
                    src={getImageUrl(
                      "images/daoAndMstChain/autonomous-card-icon.png"
                    )}
                    alt="Icon"
                    className="w-12 h-12"
                  />
                </div>
                <p className="text-sm 2lg:text-base font-touche">
                  {t("autonomousSection.cardThreeText")}
                </p>
              </div>
            </div>
            <div
              data-aos="fade-up-left"
              className="relative rounded-[14px] flex shadow-[0_0_28px_0_rgba(255,0,0,0.7)] flex-col bg-black min-h-[300px]"
            >
              <div className="absolute rounded-[14px] h-full w-full">
                <div className="pointer-events-none rounded-[14px] absolute inset-0 z-0 bg-[#780707]" />
                <img
                  loading="lazy"
                  src={getImageUrl(
                    "/images/daoAndMstChain/autonomous-card-bg-4.png"
                  )}
                  className="relative rounded-[14px] h-full w-full top-0 left-0 object-cover bg-right bg-no-repeat z-10 mix-blend-luminosity "
                  alt=""
                />
              </div>
              <div className="flex p-8 w-[75%] flex-col gap-2 z-20">
                <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-5 border border-white rounded-[18px] w-fit">
                  <img
                    loading="lazy"
                    src={getImageUrl(
                      "images/daoAndMstChain/autonomous-card-icon.png"
                    )}
                    alt="Icon"
                    className="w-12 h-12"
                  />
                </div>
                <p className="text-sm 2lg:text-base font-touche">
                  {t("autonomousSection.cardFourText")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutonomousSection;
