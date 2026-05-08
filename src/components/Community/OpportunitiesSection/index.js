import React from "react";
import styles from "./OpportunitiesSection.module.css";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const OpportunitiesSection = () => {
  const { t } = useTranslation("community");
  const opportunities = [
    {
      title: t("opportunities.items.0.title"),
      description: t("opportunities.items.0.description"),
    },
    {
      title: t("opportunities.items.1.title"),
      description: t("opportunities.items.1.description"),
    },
    {
      title: t("opportunities.items.2.title"),
      description: t("opportunities.items.2.description"),
    },
  ];

  return (
    <section
      className={`min-h-screen lg:h-[1000px] relative bg-black text-white font-orbitron overflow-hidden py-14 !bg-no-repeat bg-cover ${styles.bgImage}`}
      style={{
        background: `url(${getImageUrl(
          "/images/community/bg-opportunities.png"
        )})`,
      }}
    >
      {/* Heading and Content */}
      <div className="max-w-[1600px] px-5 lg:px-14 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div data-aos="fade-right">
          <h2 className="text-4xl md:text-5xl font-bold leading-snug">
            {t("opportunities.headingLine1")} <br />{" "}
            {t("opportunities.headingLine2")}
          </h2>
        </div>
        <div data-aos="fade-left">
          <p className="text-gray-300 leading-relaxed font-touche">
            {t("opportunities.intro")}
          </p>
        </div>
      </div>

      {/* Roadmap Line */}
      <div className="relative mt-24">
        {/* Opportunity Items */}
        <div className="relative flex flex-col lg:flex-row gap-y-14 lg:justify-between lg:items-center w-full mt-10 md:mt-16 lg:mt-20">
          {opportunities.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center max-w-[300px] 2lg:max-w-[350px] mx-auto ${
                index === 0 && "lg:translate-y-[380%]"
              } ${
                index === 1 &&
                "lg:translate-y-[300%] 2lg:translate-y-[350%] pxl:-translate-x-[15%]"
              } ${
                index === 2 && "lg:translate-y-[150%] xxl:-translate-x-[60%]"
              }`}
            >
              <h3 className="text-lg font-semibold mb-2 text-white border-l-4 border-l-red-600 pl-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400 font-touche">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpportunitiesSection;
