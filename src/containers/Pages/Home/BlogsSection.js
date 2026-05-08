import React from "react";

import NewSliderComp from "./NewSliderComp";
import { useTranslation } from "react-i18next";

const BlogsSection = () => {
  const { t } = useTranslation("homepage")
  return (
    <section className="relative z-20 flex min-h-screen flex-col items-start justify-center py-10 text-white ">
      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-full w-full bg-[radial-gradient(circle_at_-18%_-70%,_rgba(255,0,0,0.4),_transparent_60%)]"></div>
      <h2
        data-aos="fade-up"
        className="font-new-48 max-w-[1680px] px-5 lg:px-10 pxxl:px-0 border-box mx-auto mb-10 sm:mb-20 text-center md:text-left text-white font-orbitron leading-tight md:leading-[75px] w-full"
      >
        {t("BlogSection_Title1")} <br className="hidden sm:block" />{" "}
        {t("BlogSection_Title2")}
      </h2>

      <NewSliderComp />
    </section>
  );
};

export default BlogsSection;
