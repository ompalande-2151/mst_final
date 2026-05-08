import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const TrustSection = () => {
  const { t } = useTranslation("blockvalidation");
  const animations = ["fade-up-right", "fade-up", "fade-up-left"];

  const cards = [
    {
      image: getImageUrl("/images/blockValidation/trust/trust-card-1.png"),
      icon: getImageUrl("/images/blockValidation/trust/trust-card-icon-1.png"),
      text: t("blockValidationPage.trustSection.cardOneText"),
    },
    {
      image: getImageUrl("/images/blockValidation/trust/trust-card-2.png"),
      icon: getImageUrl("/images/blockValidation/trust/trust-card-icon-2.png"),
      text: t("blockValidationPage.trustSection.cardTwoText"),
    },
    {
      image: getImageUrl("/images/blockValidation/trust/trust-card-3.png"),
      icon: getImageUrl("/images/blockValidation/trust/trust-card-icon-3.png"),
      text: t("blockValidationPage.trustSection.cardThreeText"),
    },
  ];
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/blockValidation/trust/trust-section-bg-img.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="relative text-white font-orbitron bg-black"
    >
      <div className="z-10 max-w-[1600px] mx-auto px-5 lg:px-10 pxxl:px-0 pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[160px] md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="max-w-[1600px] mx-auto font-48 mb-20 text-center md:text-left"
        >
          {t("blockValidationPage.trustSection.titleTop")}{" "}
          <br className="hidden sm:block" />
          {t("blockValidationPage.trustSection.titleBottom")}
          <span />
        </h2>
        <div className="grid pt-11 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 2xl:gap-20">
          {cards.map((card, index) => {
            let moveCard = index % 2 !== 0;
            return (
              <div
                key={index}
                data-aos={animations[index % animations.length]}
                className={`rounded-[14px] ${
                  moveCard ? "lg:translate-y-[-130px]" : ""
                } ${
                  cards.length === index && "col-span-2"
                } border border-[#FF0000] hover:shadow-[0_0_20px_rgba(255,0,0,0.7)] transition-all duration-300 overflow-hidden bg-black`}
              >
                {/* Top Image */}
                <div className="w-full h-48 overflow-hidden">
                  <img
                    loading="lazy"
                    src={card.image}
                    alt="Card Top"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Bottom Section */}
                <div className="bg-[#350000] border border-[#FF0000] rounded-[10px] m-5 p-6 flex flex-col gap-4">
                  {/* Icon */}
                  <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                    <img
                      loading="lazy"
                      src={card.icon}
                      alt="Icon"
                      className="w-10 h-10"
                    />
                  </div>
                  {/* Text */}
                  <p className="text-white font-18 font-normal font-orbitron leading-[28px]">
                    {card.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
