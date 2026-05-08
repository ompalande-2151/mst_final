import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const teamMembers = [
//   {
//     name: "Raj Kapoor",
//     role: "Founder, India Blockchain Alliance\nChairman, Global Alliance for Artificial Intelligence",
//     img: getImageUrl("/images/teamAndPartners/team/raj-kapoor.png"), // replace with actual path
//     description:
//       "Raj is undoubtedly one of most respected blockchain advisors in the world. Raj is 4 times TEDx Speaker. He is also Chief Board advisor for Nappbooks Ltd where he heads implementation of E - Notary services, Govt of India. Raj is regular contributor to Economic Times, Moneycontrol, Mint, NDTV Business standard and many leading names."
//   },
//   {
//     name: "Kamlesh Nagaware",
//     role: "Famous Blockchain Celebrity in India,\nTEDx Speaker, Mentor in Apiary.",
//     img: getImageUrl("/images/teamAndPartners/team/kamlesh-nagaware.png"),
//     description:
//       "Kamlesh is well known blockchain celebrity and mentor in India. He is part of various Government of India blockchain initiatives. Kamlesh is Hyperledger Co-Chair of India. Also his TEDx speaks on blockchain topics are quite popular in blockchain industry."
//   },
//   {
//     name: "Anil Mundhe",
//     role: "PhD Scholar at SP Jain, Mumbai & CEO Brickschain",
//     img: getImageUrl("/images/teamAndPartners/team/anil-mundhe.png"),
//     description:
//       "Anil hold excellent blend of technical knowledge and business acumen. Anil knows architecture of blockchain very well, and has expertise in implementing blockchain in different sectors. Anil also hold patent filed applications for blockchain based real estate transactions in India."
//   }
// ];

const TeamExpertise = () => {
  const { t } = useTranslation("teampartner");

  const teamMembers = [
    {
      name: t("teamExpertise.members.0.name"),
      role: t("teamExpertise.members.0.role"),
      img: getImageUrl("/images/teamAndPartners/team/raj-kapoor.png"),
      description: t("teamExpertise.members.0.description"),
    },
    {
      name: t("teamExpertise.members.1.name"),
      role: t("teamExpertise.members.1.role"),
      img: getImageUrl("/images/teamAndPartners/team/kamlesh-nagaware.png"),
      description: t("teamExpertise.members.1.description"),
    },
    {
      name: t("teamExpertise.members.2.name"),
      role: t("teamExpertise.members.2.role"),
      img: getImageUrl("/images/teamAndPartners/team/anil-mundhe.png"),
      description: t("teamExpertise.members.2.description"),
    },
  ];
  return (
    <section
      className="py-16 bg-black text-white px-5 lg:px-10 2xl:px-0"
      style={{
        background: `url(${getImageUrl(
          "/images/teamAndPartners/team/bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Heading */}
      <h2 className="text-center font-new-40 font-semibold mb-14 font-orbitron">
        {t("teamExpertise.title")}
      </h2>

      {/* Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-8">
        {teamMembers.map((member, idx) => (
          <div
            data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
            key={idx}
            className={`${
              idx === 2 && "md:col-span-2 md:max-w-[48%] md:mx-auto"
            } font-touche flex flex-col items-center md:items-start gap-3 bg-gradient-to-r from-[#400000] to-[#200000] px-4 py-4 sm:p-6 rounded-xl shadow-lg`}
          >
            {/* Image */}
            <div className="flex gap-5">
              <img
                loading="lazy"
                src={member.img}
                alt={member.name}
                className="flex-shrink-0 w-24 h-24 rounded-full object-cover"
              />
              <div className="max-w-[280px]">
                <h3 className="font-new-20 font-bold">{member.name}</h3>
                <p className="text-[13px] sm:text-sm  text-gray-300 whitespace-pre-line mt-1">
                  {member.role}
                </p>
              </div>
            </div>
            {/* Content */}
            <div>
              <p className="mt-3 text-gray-200 text-sm leading-relaxed">
                {member.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamExpertise;
