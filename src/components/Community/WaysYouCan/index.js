import React from "react";
import { useTranslation } from "react-i18next";

const WaysYouCan = () => {
  const { t } = useTranslation("community");
  return (
    <section className="text-white font-orbitron bg-black">
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto py-12">
        {/* Heading */}
        <h2
          data-aos="fade-right"
          className="font-new-48 mb-10 md:mb-20 text-center md:text-left"
        >
          {t("waysYouCan.titleLine1")} <br className="hidden sm:block" />
          {t("waysYouCan.titleLine2")}
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-white/30">
          {/* Card 1 */}
          <div className="border-b md:border-b border-r md:border-r border-white/30 p-8">
            <h3 className="border-l-4 border-[#FF0000] pl-3 mb-3 font-20">
              {t("waysYouCan.cards.0.title")}
            </h3>
            <p className="font-touche text-[16px] text-[#CCCCCC] pl-3">
              {t("waysYouCan.cards.0.description")}
            </p>
          </div>

          {/* Card 2 */}
          <div className="border-b md:border-b border-white/30 p-8">
            <h3 className="border-l-4 border-[#FF0000] pl-3 mb-3 font-20">
              {t("waysYouCan.cards.1.title")}
            </h3>
            <p className="font-touche text-[16px] text-[#CCCCCC] pl-3">
              {t("waysYouCan.cards.1.description")}
            </p>
          </div>

          {/* Card 3 */}
          <div className="border-r md:border-r border-b lg:border-b-0 border-white/30 p-8">
            <h3 className="border-l-4 border-[#FF0000] pl-3 mb-3 font-20">
              {t("waysYouCan.cards.2.title")}
            </h3>
            <p className="font-touche text-[16px] text-[#CCCCCC] pl-3">
              {t("waysYouCan.cards.2.description")}
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-8">
            <h3 className="border-l-4 border-[#FF0000] pl-3 mb-3 font-20">
              {t("waysYouCan.cards.3.title")}
            </h3>
            <p className="font-touche text-[16px] text-[#CCCCCC] pl-3">
              {t("waysYouCan.cards.3.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaysYouCan;
