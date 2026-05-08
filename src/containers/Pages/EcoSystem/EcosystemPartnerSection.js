import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const EcosystemPartnerSection = () => {
  const { t } = useTranslation("ecosystem");
  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-top bg-no-repeat pb-20 md:pb-20 py-20 sm:py-28 sm:pt-40 md:px-8 2xl:px-0"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/ecosystem/ecosystem-section-bg-img.png"
        )})`,
      }}
    >
      <div className="grid grid-cols-1 gap-y-8 md:gap-0 md:grid-cols-5 max-w-5xl 2xl:max-w-7xl mx-auto">
        {/* Header */}
        <div className="col-span-2 block mx-auto md:hidden relative">
          <div className="w-[320px] h-[320px] bg-[#FF0000]"></div>
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/ecosystem/ecosystem-section-gif.gif")}
            className="w-[320px] h-[320px] mix-blend-luminosity -mt-[320px] object-cover z-20"
          />
        </div>

        {/* above md */}
        <div className="hidden md:block col-span-2">
          <div className="w-[250px] h-[250px] lg:w-[450px] lg:h-[450px] 2xl:w-[600px] 2xl:h-[600px] absolute top-[40%] lg:top-auto left-[70px] xl:left-[90px] z-0 bg-[#FF0000]"></div>
          <img
            loading="lazy"
            alt="Animation Img"
            src={getImageUrl("/images/ecosystem/ecosystem-section-gif.gif")}
            className="absolute w-[250px] h-[250px] lg:w-[450px] lg:h-[450px] top-[40%] lg:top-auto left-[70px] xl:left-[90px] 2xl:w-[600px] 2xl:h-[600px] mix-blend-luminosity z-20"
          />
        </div>
        <div className="relative col-span-3 px-4 z-30 mx-auto flex max-w-5xl 2xl:max-w-7xl flex-col gap-7">
          <div className="flex flex-col items-start justify-center gap-4">
            <p
              data-aos="fade-left"
              className="border-l-4 rounded-[5px] border-[#FF0000] pl-2 font-satoshi font-medium text-[28px] 2xl:text-[30px] capitalize text-white"
            >
              {t("ecosystemPartner.title")}
            </p>
            <h2
              data-aos="fade-left"
              className="font-satoshi text-[34px] 2xl:text-[56px] font-bold capitalize leading-normal text-white"
            >
              {t("ecosystemPartner.heading1")}{" "}
              <br className="hidden sm:block" />{" "}
              {t("ecosystemPartner.heading2")}
              <span className="font-bold bg-gradient-to-r from-white to-[#FF0000] bg-clip-text text-transparent">
                {" "}
                {t("ecosystemPartner.heading3")}
              </span>
            </h2>
          </div>
          <div
            data-aos="fade-left"
            className="flex max-w-[500px] 2xl:max-w-[700px]"
          >
            <p className="font-grotesk text-[16px] 2xl:text-[20px] font-normal leading-normal text-[#959595]">
              {t("ecosystemPartner.description")}
            </p>
          </div>
          <button
            data-aos="fade-left"
            className="relative group w-fit inline-flex animate-ai-glow items-center justify-center gap-2 rounded-[18px] px-8 py-3 font-glancyr text-[13px] font-normal text-white shadow-xl transition-all duration-300 sm:text-[16px]"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.9), rgba(255,0,0,0.2) 60%, rgba(255,0,0,0.4) 100%)",
              backgroundColor: "#000",
              boxShadow: `
          inset 0 0 10px rgba(255, 0, 0, 0.3),
          0 4px 20px rgba(255, 0, 0, 0.5),
          0 0 10px rgba(255, 0, 0, 0.7)
        `,
              color: "#fff",
              backdropFilter: "blur(10px)",
            }}
          >
            {t("ecosystemPartner.cta")}
            <img
              loading="lazy"
              src={getImageUrl("/images/home/top/top-main-btn.png")}
              className="group-hover:translate-x-1 ease-in-out transition-all"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default EcosystemPartnerSection;
