import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const beliefs = [
//   {
//     title: "Empowering a Fair Future",
//     text: "We believe everyone deserves access to a fair, decentralized digital ecosystem. With blockchain, individuals opportunities for value creation and ownership worldwide.",
//     img: getImageUrl("/images/aboutUs/our-belief-card-bg-1.png"),
//     posi: "left",
//   },
//   {
//     title: "Community as Our Core",
//     text: "Our commitment lies in fostering a growing ecosystem by supporting developers, partners, and users, as they collectively drive blockchain innovation.",
//     img: getImageUrl("/images/aboutUs/our-belief-card-bg-2.png"),
//     posi: "right",
//   },
//   {
//     title: "Transforming the World Through Blockchain",
//     text: "We are dedicated to accelerating the adoption of blockchain technology, bringing tangible benefits and networked solutions through decentralized frameworks.",
//     img: getImageUrl("/images/aboutUs/our-belief-card-bg-3.png"),
//     posi: "left",
//   },
//   {
//     title: "Advancing Security and Decentralization",
//     text: "We believe in building protocols that enhance security and decentralization, ensuring that our ecosystem is efficiently operated while empowering a global community of participants.",
//     img: getImageUrl("/images/aboutUs/our-belief-card-bg-4.png"),
//     posi: "right",
//   },
// ];

export default function OurBeliefs() {
  const { t } = useTranslation("about");
  const beliefs = t("aboutMst.beliefsSection.cards", { returnObjects: true });
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/aboutUs/our-beliefs-bg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top",
      }}
      className="w-full px-5 lg:px-10 2xl:px-0 py-6 md:py-16 text-white min-h-screen"
    >
      {/* Heading */}
      <h2
        data-aos="fade-right"
        className="font-new-48 mb-4 font-orbitron md:mb-20 text-center"
      >
        {t("aboutMst.beliefsSection.title")}
      </h2>

      {/* Grid */}
      <div className="max-w-[1600px] pt-11 lg1:border-t lg1:border-l lg1:border-r lg1:border-[#660000] rounded-t-[14px] mx-auto">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
          {beliefs.map((belief, index) => (
            <div
              data-aos={belief.posi === "left" ? "fade-right" : "fade-left"}
              style={{
                backgroundImage: `url(${belief.img})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              key={index}
              className="border-[#590000] border px-6 py-11 rounded-[14px] shadow-lg hover:scale-[1.02] transition-transform duration-300"
            >
              <h3 className="text-lg md:text-xl font-semibold font-orbitron mb-3">
                {belief.title}
              </h3>
              <p className="text-sm md:text-base text-gray-300 font-touche leading-relaxed">
                {belief.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
