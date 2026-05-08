import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const DaoWorksSection = () => {
  const { t } = useTranslation("daoandmstchain");
  const steps = t("daoWorksSection.steps", { returnObjects: true });
  // const steps = [
  //   {
  //     number: 1,
  //     title: "Proposal Creation",
  //     description: "A member submits a change idea.",
  //   },
  //   {
  //     number: 2,
  //     title: "Community Review",
  //     description: "Proposal is discussed openly.",
  //   },
  //   {
  //     number: 3,
  //     title: "Voting Period",
  //     description: "Token holders cast votes proportional to their stake.",
  //   },
  //   {
  //     number: 4,
  //     title: "Result & Execution",
  //     description:
  //       "If approved, smart contracts execute changes automatically.",
  //   },
  // ];
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/daoAndMstChain/dao-works-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron bg-black"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[60px] md:pt-[70px] sm:pt-[50px] pb-[60px] md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="font-48 mb-20 text-center md:text-left"
        >
          {t("daoWorksSection.titleTop")} <br className="hidden sm:block" />
          {t("daoWorksSection.titleBottom")}
        </h2>
        <div className="relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div data-aos="fade-right">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 gap-x-8">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex flex-col items-start gap-4"
                  >
                    {/* Number Circle */}
                    <div className="mb-2  w-fit rounded-full bg-gradient-to-b from-[rgba(81,81,97,1)] to-[rgba(33,49,49,0)] p-[1px]">
                      <div className="flex h-12 w-12 items-center text-[32px] leading-none justify-center rounded-full bg-gradient-to-b from-black via-black to-[#FF0000] font-glancyr font-medium text-[#FF0000]">
                        <span className="mt-2"> {step.number}</span>
                      </div>
                    </div>
                    {/* Text */}
                    <div>
                      <h3 className="text-white font-normal font-orbitron font-24 mb-1">
                        {step.title}
                      </h3>
                      <p className="text-[#CCCCCC] font-touche font-normal text-[16px] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Graphic */}
            <div
              data-aos="fade-left"
              className="flex justify-center relative select-none pointer-events-none"
            >
              <div className="relative h-[600px] w-[600px] border border-red-700 shadow-[0_0px_20px_rgba(255,0,0,0.6)]">
                <div className="pointer-events-none absolute inset-0 z-0 bg-[#780707]" />
                <img
                  loading="lazy"
                  src={getImageUrl("/images/daoAndMstChain/dao-works-gif.gif")}
                  className="relative h-full w-full top-0 left-0 object-cover z-10 mix-blend-luminosity "
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DaoWorksSection;
