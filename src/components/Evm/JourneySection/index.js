import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const resources = [
//   {
//     heading: "Start Your Smart Contract Journey",
//     para: "Whether you're a beginner or an experienced developer, these resources will help you master Solidity",
//   },
//   {
//     title: "Official Solidity Docs",
//     image: getImageUrl("/images/evm/journey-section-card-bg-1.png"),
//     icon: getImageUrl("/images/evm/journey-section-card-icon-1.png"),
//     link: "https://docs.soliditylang.org/en/v0.8.30/",
//   },
//   {
//     title: "CryptoZombies",
//     image: getImageUrl("/images/evm/journey-section-card-bg-2.png"),
//     icon: getImageUrl("/images/evm/journey-section-card-icon-2.png"),
//     link: "https://cryptozombies.io/",
//   },
//   {
//     title: "Solidity by Example",
//     image: getImageUrl("/images/evm/journey-section-card-bg-3.png"),
//     icon: getImageUrl("/images/evm/journey-section-card-icon-3.png"),
//     link: "https://solidity-by-example.org/",
//   },
//   {
//     title: "Ethereum Dev Docs",
//     image: getImageUrl("/images/evm/journey-section-card-bg-4.png"),
//     icon: getImageUrl("/images/evm/journey-section-card-icon-4.png"),
//     link: "https://ethereum.org/en/developers/docs/",
//   },
//   {
//     title: "Smart Contract Best Practices",
//     image: getImageUrl("/images/evm/journey-section-card-bg-5.png"),
//     icon: getImageUrl("/images/evm/journey-section-card-icon-5.png"),
//     link: "https://consensys.github.io/smart-contract-best-practices/",
//   },
// ];

const JourneySection = () => {
  const { t } = useTranslation("evmblockchain");
  const data = t("journeySection", { returnObjects: true });

  const animations = [
    "fade-up",
    "fade-down",
    "fade-left",
    "fade-up",
    "fade-up",
  ];

  const cardsArray = Object.values(data.cards || {});
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/evm/journey-section-bg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top",
      }}
      className="relative w-full lg:py-16 px-5 lg:px-10 pxxl:px-0"
    >
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardsArray.map((item, i) => {
          if (i === 0) {
            // First item: heading + paragraph style
            return (
              <div
                key={i}
                data-aos="fade-right"
                className="flex flex-col justify-center bg-black/60 rounded-xl p-6"
              >
                <h2 className="text-white font-orbitron text-5xl font-new-48 leading-tight mb-6">
                  {data.heading}
                </h2>
                <p className="text-[#CCCCCC] font-18 font-normal font-touche max-w-sm">
                  {data.para}
                </p>
              </div>
            );
          }

          // Other items: resource cards
          return (
            <a
              data-aos={animations[i % animations.length]}
              target="_blank"
              rel="noreferrer"
              href={item.link}
              key={i}
              className="group relative min-h-[400px] flex flex-col justify-end overflow-hidden rounded-xl border border-[#FF0000] hover:shadow-[0_0_15px_rgba(255,0,0,0.7)] transition-all duration-300"
            >
              {/* Background */}
              <img
                loading="lazy"
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />

              {/* Overlay */}
              <div className="relative p-4 flex flex-col">
                {/* Icon */}
                <div className="w-16 h-16 mb-2">
                  <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                    <img
                      loading="lazy"
                      src={item.icon}
                      alt="Icon"
                      className="w-10 h-10"
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-white font-orbitron text-[25px] underline">
                  {item.title}
                </h3>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default JourneySection;
