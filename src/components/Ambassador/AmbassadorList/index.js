import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const AmbassadorCard = ({ data, reverse }) => {
  return (
    <section className="flex  flex-col gap-10 max-w-[1600px] border-box lg:px-10 pxxl:px-0 px-4 mx-auto  lg:flex-row items-center justify-between  py-12 lg:py-20 border-b border-gray-700 last:border-none ">
      {/* Content */}
      <div
        data-aos={reverse ? "fade-left" : "fade-right"}
        className={`flex-1 w-full ${
          reverse ? "lg:max-w-[790px]" : "lg:max-w-[690px]"
        }  ${reverse ? "lg:order-2" : ""}`}
      >
        <h2 className="font-new-34 font-orbitron mb-10">{data.title}</h2>

        <p className="font-new-24 font-semibold mb-6 font-touche border-l-4 rounded-l-md px-3 border-[#FF0000]">
          {data.subtitle}
        </p>

        <p className="text-gray-300 mb-6  font-new-17  font-touche">
          {data.description}
        </p>

        <p className="mb-6">
          <span className="text-[#FF0000] font-semibold">
            {data.highlightTitle}
          </span>
          {data.highlightText}
        </p>

        {/* <button className="bg-[#590000] hover:bg-red-700 transition-all text-white font-medium px-6 py-3 rounded-[18px] font-orbitron flex items-center gap-2">
          {data.buttonText} <span>➡</span>
        </button> */}
        <div className="w-fit">
          <Link to={data?.link} target="_blank">
            {" "}
            <ArrowBtn title={data.buttonText} />
          </Link>
        </div>
      </div>

      {/* Image */}
      <div
        data-aos={reverse ? "fade-right" : "fade-left"}
        className={`flex-1 max-w-[600px] ${reverse ? "lg:order-1" : ""}`}
      >
        <img
          loading="lazy"
          src={data.image}
          alt={data.title}
          className="rounded-lg w-full object-cover"
        />
      </div>
    </section>
  );
};

// const sections = [
//   {
//     title: "City Ambassadors",
//     subtitle: "Lead your city into the future of blockchain.",
//     description:
//       "Host meetups, workshops, and events that introduce MST to local developers, businesses, and enthusiasts.",
//     highlightTitle: "You'll Get: ",
//     highlightText:
//       "Recognition as a City Ambassador, event support, networking with global leaders, and early access to MST updates.",
//     buttonText: "Apply as a City Ambassador",
//     image: "/images/ambassador/ca1.png",
//     link: "https://docs.google.com/forms/d/1OnMvGNK1MQXwiQ6n9AAKnXHhheMq0H2-m8PY7QIBseM/edit",
//   },
//   {
//     title: "Campus Ambassadors",
//     subtitle: "Bring MST to your university.",
//     description:
//       "Start a student club, host hackathons, and teach your peers how to build on MST Testnet.",
//     highlightTitle: "You'll Get: ",
//     highlightText:
//       "Official certificate, mentorship opportunities, access to grants, and exclusive learning sessions.",
//     buttonText: "Apply as a Campus Ambassador",
//     image: "images/ambassador/ca2.png",
//     link: "https://docs.google.com/forms/d/1lMPDx9aOaDHz-zjLDtYklhniW39rQOC_-yUctleFSK8/edit",
//   },
//   {
//     title: "Industry Ambassadors",
//     subtitle: "Bring MST to your industry.",
//     description:
//       "Start a student club, host hackathons, and teach your peers how to build on MST Testnet.",
//     highlightTitle: "You'll Get: ",
//     highlightText:
//       "Official certificate, mentorship opportunities, access to grants, and exclusive learning sessions.",
//     buttonText: "Apply as an Industry Ambassador",
//     image: "images/ambassador/ca3.png",
//     link: "https://docs.google.com/forms/d/1Pk4DKeQyNnFCSNiVD5FM6h8j-HIog9NnPiAzTfVEV50/edit",
//   },
// ];

const AmbassadorList = () => {
  const { t } = useTranslation("ambassador");
  const cards = t("ambassadorSection.cards", { returnObjects: true }) || {};
  const sections = [cards.card1, cards.card2, cards.card3].filter(Boolean);
  return (
    <div className="bg-[#1a0000] text-white md:py-8 lg:py-16">
      <div className="">
        {sections.map((item, index) => (
          <>
            <AmbassadorCard
              key={index}
              data={item}
              reverse={index % 2 !== 0} // alternate layout
            />
            {index !== sections?.length - 1 && (
              <div className="border-b-[0.8px] border-[#969090]"></div>
            )}
          </>
        ))}
      </div>
    </div>
  );
};

export default AmbassadorList;
