import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const data = [
//   {
//     text: "Be a recognized leader in your community.",
//     img: getImageUrl("/images/ambassador/card-img-1.png"),
//   },
//   {
//     text: "Gain access to grants, resources, and mentorship.",
//     img: getImageUrl("/images/ambassador/card-img-2.png"),
//   },
//   {
//     text: "Connect with a global network of builders and innovators.",
//     img: getImageUrl("/images/ambassador/card-img-3.png"),
//   },
//   {
//     text: "Shape the future of real-world blockchain adoption.",
//     img: getImageUrl("/images/ambassador/card-img-4.png"),
//   },
// ];

const WhyJoin = () => {
  const { t } = useTranslation("ambassador");
  const data = t("whyJoinSection", { returnObjects: true });

  const cards = data.cards;
  return (
    <section className="max-w-[1600px] mx-auto border-box lg:px-10 pxxl:px-0 px-5 py-12 md:py-20 lg:py-32 text-white">
      <h1 className="font-new-64 mb-20 font-orbitron"> {data.title}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 pmd:grid-cols-3 lg:grid-cols-4 gap-8">
        {Object.values(cards).map((item, index) => (

          <div
            key={index}
            data-aos="fade-up"
            style={{
              background: `url(${getImageUrl(
                "/images/ambassador/cardBgA.png"
              )})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="flex flex-col justify-between px-6 py-10 border border-[#CCCCCCCC] rounded-[14px] md:min-h-[360px] lg:min-h-[460px] gap-6"
          >
            <h2 className="text-center font-touche font-new-17">{item.text}</h2>
            <img loading="lazy" src={item.img} alt={item.text} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyJoin;
