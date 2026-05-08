import React from "react";
// import styles from "./HowItWorks.module.css";
import { getImageUrl } from "../../../utils/apiHandlers";
import useBreakpoint from "../../../utils/useBreakpoint";
import { useTranslation } from "react-i18next";

const HowItWorks = () => {
  const { t } = useTranslation("mstresearch");
  const opportunities = [
    { title: t("howItWorks.steps.0.title") },
    {
      title: t("howItWorks.steps.1.title"),
    },
    { title: t("howItWorks.steps.2.title") },
    {
      title: t("howItWorks.steps.3.title"),
    },
  ];
  const breakpoint = useBreakpoint();

  return (
    <section
      className={`lg:h-[900px] relative bg-black text-white font-orbitron overflow-hidden pt-10 pb-2 lg:py-14 !bg-no-repeat !bg-center `}
      style={{
        backgroundImage:
          breakpoint === "lg" || breakpoint === "xl"
            ? `url(${getImageUrl("/images/ambassador/HIWBg.png")})`
            : "none",
        backgroundSize: "cover",
      }}
    >
      {/* Heading and Content */}
      <div className="max-w-[1600px] px-14 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <h2 className="font-new-64 leading-snug">{t("howItWorks.heading")}</h2>
      </div>

      <div className="relative mt-16 lg:mt-24">
        <div className="relative flex flex-col lg:flex-row gap-y-10 lg:justify-between lg:items-center w-full mt-10 md:mt-16 lg:mt-20">
          {opportunities.map((item, index) => (
            <div
              key={index}
              // className={`flex flex-col items-center text-center max-w-[300px] 2lg:max-w-[350px] mx-auto ${
              //   index === 0 && "lg:translate-y-[550%]"
              // } ${index === 1 && "lg:translate-y-[550%] "} ${
              //   index === 2 && "lg:translate-y-[450%]"
              // } ${index === 3 && "lg:translate-y-[150%]"}`}
              className={`flex items-center lg:text-center max-w-[330px] md:max-w-[280px] 2lg:max-w-[330px] gap-3 lg:gap-0 lg:mx-auto pl-10 lg:px-0 ${
                index === 0 && "lg:translate-y-[580%]"
              } ${index === 1 && "lg:translate-y-[370%]"} ${
                index === 2 && "lg:translate-y-[350%] "
              } ${index === 3 && "lg:translate-y-[150%]"}`}
            >
              <div className="block lg:hidden w-4 h-4 bg-red-600 mb-3 rounded-full border-2 border-red-400 shadow-[0_0_15px_rgba(255,0,0,0.6)] shrink-0" />
              <h3 className="text-[15px] sm:text-[16px] 2lg:text-[17px] font-touche mb-2 text-white text-left whitespace-pre-line">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
