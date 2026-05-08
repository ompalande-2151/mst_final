import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const TimelineSection = () => {
  const { t } = useTranslation("vision");
  const roadmapItems = [
    {
      id: 1,
      year: "2024",
      quarter: t("topSection.timeline.items.0.quarter"),
      title: t("topSection.timeline.items.0.description"),
      align: "right",
    },
    {
      id: 2,
      year: "2024",
      quarter: t("topSection.timeline.items.0.quarter"),
      title: t("topSection.timeline.items.0.description"),
      align: "left",
    },
    {
      id: 3,
      year: "2025",
      quarter: t("topSection.timeline.items.0.quarter"),
      title: t("topSection.timeline.items.0.description"),
      align: "right",
    },
    {
      id: 4,
      year: "2025",
      quarter: t("topSection.timeline.items.1.quarter"),
      title: t("topSection.timeline.items.1.description"),
      align: "left",
    },
    {
      id: 5,
      year: "2026",
      quarter: t("topSection.timeline.items.0.quarter"),
      title: t("topSection.timeline.items.0.description"),
      align: "right",
    },
  ];

  return (
    <section className="relative w-full bg-[linear-gradient(to_right,_#720000,_black,_black,_#720000)] py-20 text-white overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Red Mask and GIF */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-0 w-[100px] h-[890px] sm:w-[220px] md:w-[270px] lg:w-[330px] xl:w-[500px] 2xl:w-[650px] aspect-[650/910] bg-[#FF0000]" />
        <img
          loading="lazy"
          alt="Timeline animation"
          src={getImageUrl("/images/vision/timeline-section-bg-gif.gif")}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 w-[100px] h-[890px] sm:w-[220px] md:w-[270px] lg:w-[330px] xl:w-[500px] 2xl:w-[650px] aspect-[650/910] mix-blend-luminosity"
        />

        {/* Header */}
        <div className="text-center mb-16 relative z-30">
          <h2 className="text-[34px] sm:text-[48px] xl:text-[56px] font-satoshi font-medium leading-normal text-white">
            {t("topSection.timeline.title")}{" "}
            <span className="font-bold bg-gradient-to-r from-white to-[#FF0000] bg-clip-text text-transparent">
              {t("topSection.timeline.subtitle")}
            </span>
          </h2>
          <p className="mt-4 max-w-xl font-grotesk mx-auto text-[#959595] text-[16px] sm:text-[18px] lg:text-[20px] font-normal">
            {t("topSection.timeline.description")}
          </p>
        </div>

        {/* Timeline Items */}
        <div className="relative z-30">
          {/* Vertical Line: Only on md+ */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white z-0" />

          {roadmapItems.map((item) => (
            <div
              key={item.id}
              className={`relative z-10 mb-20 flex flex-col md:flex-row items-center ${
                item.align === "right" ? "md:justify-end" : "md:justify-start"
              }`}
            >
              {/* Text Block */}
              <div
                className={`w-full md:w-1/2 max-w-xs flex flex-col gap-2 ${
                  item.align === "right"
                    ? "md:order-1 text-left md:pr-8"
                    : "md:order-2 text-left md:pl-8"
                }`}
              >
                <h4 className="text-[20px] sm:text-[22px] font-satoshi font-bold bg-[linear-gradient(to_bottom,white,#ff818c)] bg-clip-text text-transparent">
                  {item.year}
                </h4>
                <h3 className="text-[20px] sm:text-[22px] font-satoshi font-bold bg-[linear-gradient(to_bottom,white,#ff818c)] bg-clip-text text-transparent">
                  {item.quarter}
                </h3>
                <p className="text-[16px] font-grotesk font-regular text-white">
                  {item.title}
                </p>
              </div>

              {/* Numbered Circle - Only on md+ */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 z-20">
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

export default TimelineSection;
