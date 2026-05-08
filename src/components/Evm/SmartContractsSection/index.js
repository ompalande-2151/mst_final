import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const SmartContractsSection = () => {
  const { t } = useTranslation("evmblockchain");
  const animations = ["fade-up-right", "fade-up", "fade-up-left"];
 const data = t("evmblockchain.smartContractsSection", { returnObjects: true }) || {};

const cards = [
  data.card1 || {},
  data.card2 || {},
  data.card3 || {}
];
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/evm/familiar-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron bg-black"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px]  md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="font-48 mb-10 md:mb-20 text-center md:text-left"
        >
          {t("evmblockchain.smartContractsSection.titleLine1")} <br className="hidden sm:block" />
             {t("evmblockchain.smartContractsSection.titleLine2")}
        </h2>
        <div className="relative w-full">
          <div className="relative max-w-7xl mx-auto grid grid-cols-1  lg:grid-cols-3 gap-8 md:gap-14 md:px-6 items-center">
            {cards.map((card, index) => (
              <div
                key={index}
                data-aos={animations[index % animations.length]}
                style={{
                backgroundImage: `url(${getImageUrl(card.bgImg)})`,
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
                className={`relative p-6 group border border-[#CCCCCC] rounded-[14px] hover:scale-110 transition-all ease-in-out shadow-[0_0_15px_rgba(255,0,0,0.3)] hover:shadow-[0_0_25px_rgba(255,0,0,0.5)] flex flex-col text-center
                  ${index === 0 ? "justify-start" : "justify-end"}
                  ${
                    index === 1
                      ? "h-[400px] md:h-[520px] w-full"
                      : "h-[400px] w-full"
                  }
                `}
              >
                <p className="text-[#CCCCCC] font-touche font-normal font-20 leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartContractsSection;
