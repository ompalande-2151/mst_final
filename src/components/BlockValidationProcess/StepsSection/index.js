import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const roadmapItems = [
//   {
//     id: 1,
//     title: "Transaction Submission",
//     description: "User sends transaction → goes into pending list (mempool).",
//     align: "right",
//   },
//   {
//     id: 2,
//     title: "Validator Selection",
//     description: "System picks the validator for this block.",
//     align: "left",
//   },
//   {
//     id: 3,
//     title: "Transaction Verification",
//     description:
//       "Validator checks balances, signatures, and smart contract results.",
//     align: "right",
//   },
//   {
//     id: 4,
//     title: "Block Creation",
//     description: "Valid transactions are bundled into a new block.",
//     align: "left",
//   },
//   {
//     id: 5,
//     title: "Block Broadcasting",
//     description: "Block is shared with all validators for confirmation.",
//     align: "right",
//   },
//   {
//     id: 6,
//     title: "Finalization",
//     description: "Block is added to the blockchain and can’t be changed.",
//     align: "left",
//   },
// ];

const StepsSection = () => {
  const { t } = useTranslation("blockvalidation");
  const roadmapItems = t("blockValidationPage.stepsSection.items", {
    returnObjects: true,
  });
  return (
    <section className="relative w-full bg-[linear-gradient(to_right,_#720000,_black,_black,_#720000)] py-20 text-white overflow-hidden">
      <div className="px-5 sm:px-6 lg:px-10 pxxl:px-0 relative z-10">
        {/* Centered Red Mask and GIF */}
        <div className="absolute select-none pointer-events-none bottom-0 left-1/2 -translate-x-1/2 z-0 w-[100px] h-[1240px] sm:w-[220px] md:w-[270px] lg:w-[330px] xl:w-[500px] 2xl:w-[650px] aspect-[650/910] bg-[#FF0000]" />
        <img
          loading="lazy"
          alt="Timeline animation"
          src={getImageUrl("/images/vision/timeline-section-bg-gif.gif")}
          className="absolute select-none pointer-events-none bottom-0 left-1/2 -translate-x-1/2 z-10 w-[100px] h-[1240px] sm:w-[220px] md:w-[270px] lg:w-[330px] xl:w-[500px] 2xl:w-[650px] aspect-[650/910] mix-blend-luminosity"
        />

        {/* Header */}
        <div
          data-aos="fade-right"
          className="text-left mx-auto max-w-[1600px] mb-20 relative z-30"
        >
          <h2 className="text-[30px] sm:text-[48px] xl:text-[56px] text-center md:text-left font-orbitron font-normal leading-normal text-white">
            {t("blockValidationPage.stepsSection.titleTop")}{" "}
            <br className="hidden sm:block" />
            {t("blockValidationPage.stepsSection.titleBottom")}
          </h2>
        </div>

        {/* Timeline Items */}
        <div className="relative z-30 mx-auto max-w-5xl">
          {/* Vertical Line: Only on md+ */}
          <div className="hidden lg:block absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white z-0" />

          {roadmapItems.map((item) => (
            <div
              key={item.id}
              className={`relative z-10 mb-20 flex flex-col lg:flex-row items-center ${
                item.align === "right" ? "lg:justify-end" : "lg:justify-start"
              }`}
            >
              {/* Text Block */}
              <div
                data-aos={item.align === "right" ? "fade-left" : "fade-right"}
                className={`w-full md:w-1/2 max-w-xs md:max-w-sm p-6 rounded-[14px] border border-[#FF0000] flex flex-col gap-2 ${
                  item.align === "right"
                    ? "md:order-1 text-left md:pr-8"
                    : "md:order-2 text-left md:pl-8"
                }`}
              >
                <h3 className="font-24 font-orbitron font-bold bg-gradient-to-b from-[#FFFFFF] to-[#FF0000] bg-clip-text text-transparent">
                  {item.title}
                </h3>
                <p className="text-[14px] font-touche font-normal text-[#CCCCCC]">
                  {item.description}
                </p>
              </div>

              {/* Numbered Circle - Only on md+ */}
              <div className="top-0 -translate-y-full absolute left-1/2 transform -translate-x-1/2 z-20">
                <div className="relative flex h-8 w-8 items-center justify-center">
                  <div className="absolute h-10 w-10 rounded-full bg-white blur-lg"></div>
                  <div className="relative z-10 flex h-8 w-8 items-center justify-center bg-white rounded-full text-black text-sm font-normal font-inter shadow-md">
                    {item.id}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
