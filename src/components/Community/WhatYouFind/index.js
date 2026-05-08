import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const SmartContractsSection = () => {
  const {t} = useTranslation("community")
  const cards = [
    {
      title:t("smartContracts.cards.0.title"),
      description:t("smartContracts.cards.0.description"),
      bgImg: getImageUrl("/images/community/find/find1.png")
    },
    {
      title: t("smartContracts.cards.1.title"),
      description: t("smartContracts.cards.0.description"),
      bgImg: getImageUrl("/images/community/find/find2.png")
    },
    {
      title:  t("smartContracts.cards.2.title"),
      description: t("smartContracts.cards.2.description"),
      bgImg: getImageUrl("/images/community/find/find3.png")
    }
  ];

  const animations = ["fade-up-right", "fade-up", "fade-up-left"];

  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/evm/familiar-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center"
      }}
      className="text-white font-orbitron bg-black"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px] md:pb-[120px] sm:pb-[90px]">
        {/* Section Heading */}
        <h2
          data-aos="fade-right"
          className="font-48 mb-10 md:mb-20 text-center md:text-left"
        >
          {t("smartContracts.heading")}
        </h2>

        {/* Cards */}
        <div className="relative w-full">
          <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-14 items-center">
            {cards.map((card, index) => (
              <div
                key={index}
                data-aos={animations[index % animations.length]}
                // style={{
                //   backgroundImage: `url(${card.bgImg})`,
                //   backgroundSize: "cover",
                //   backgroundRepeat: "no-repeat",
                //   backgroundPosition: "center",
                // }}
                className={`relative group border border-white rounded-[14px] 
                 transition-all ease-in-out 
                shadow-[0_0_15px_rgba(255,0,0,0.3)] hover:shadow-[0_0_25px_rgba(255,0,0,0.5)] 
                flex ${
                  index === 1
                    ? "flex-col lg:scale-[1.15] hover:scale-105 lg:hover:scale-[1.20]"
                    : "flex-col lg:flex-col-reverse lg:scale-90 hover:scale-105 lg:hover:scale-100"
                } justify-end text-center h-[420px] overflow-hidden`}
              >
                <div className="flex-1 w-full h-full overflow-hidden">
                  <img
                    loading="lazy"
                    src={card.bgImg}
                    alt=""
                    className={`w-full h-full object-cover ${
                      index === 1 ? " rounded-t-xl" : " rounded-b-xl"
                    }`}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                  <p className="text-[#CCCCCC] font-touche font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartContractsSection;
