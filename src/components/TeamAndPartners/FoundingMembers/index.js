// import React from "react";
// import { getImageUrl } from "../../../utils/apiHandlers";
// import { useTranslation } from "react-i18next";

// // const founders = [
// //   {
// //     name: "Mahendra Dhomase",
// //     role: "Founder & CEO",
// //     img: getImageUrl(
// //       "/images/teamAndPartners/founding-members/mahendra-dhomase.png"
// //     ), // replace with actual image path
// //     description:
// //       "As an experienced entrepreneur with over 20 years in construction, technology, and blockchain, I am dedicated to driving growth and innovation across industries. From founding Shiv Chidambar Construction to co-founding MST Blockchain (Next Generation Gaming), my focus is on delivering solutions that address realworld challenges through innovation.",
// //   },
// //   {
// //     name: "Pramod Borate",
// //     role: "Co-Founder and Director",
// //     img: getImageUrl(
// //       "/images/teamAndPartners/founding-members/pramod-borate.png"
// //     ), // replace with actual image path
// //     description:
// //       "With 24 years of experience in market development, strategic marketing, and leadership, I've driven growth across sectors like construction, technology, cooperative banking, and blockchain gaming. From advising on marketing strategies to leading a cooperative and co-founding a blockchain-based gaming company, I am focused on transforming industries through innovative leadership and solutions.",
// //   },
// // ];


// const FoundingMembers = () => {
//   const { t } = useTranslation("teampartner");
//   const founders = t("founders", { returnObjects: true });

//   return (
//     <section
//       className="py-12 bg-black text-white px-5 lg:px-10 2xl:px-0"
//       style={{
//         background: `url(${getImageUrl(
//           "/images/teamAndPartners/founding-members/bg.png"
//         )})`,
//         backgroundSize: "cover",
//         backgroundRepeat: "no-repeat",
//         backgroundPosition: "center",
//       }}
//     >
//       <h2 className="text-center font-new-40 font-semibold mb-12 font-orbitron">
//         {t("founder.name")}
//       </h2>
//       <div className="flex flex-col gap-10 max-w-5xl mx-auto">
//         {founders.map((member, index) => (
//           <div
//             key={index}
//             data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
//             className={`flex flex-col gap-4 bg-gradient-to-r from-[#400000] to-[#200000] px-6 py-8 rounded-xl shadow-lg`}
//           >
//             {/* Image + Name */}
//             <div
//               className={`flex gap-x-5 font-touche ${
//                 index === 1 && "md:flex-row-reverse md:self-end"
//               }`}
//             >
//               <div className="flex-shrink-0">
//                 <img
//                   loading="lazy"
//                   src={member.img}
//                   alt={member.name}
//                   className="w-32 h-32 rounded-full object-cover"
//                 />
//               </div>
//               <div className="self-center">
//                 <h3 className="font-new-34 font-semibold">{member.name}</h3>
//                 <p
//                   className={`text-sm text-gray-300 mt-1 ${
//                     index === 1 && "md:text-right"
//                   }`}
//                 >
//                   {member.role}
//                 </p>
//               </div>
//             </div>
//             {/* Content */}

//             <p className="mt-3 text-gray-200 text-sm md:text-base leading-relaxed">
//               {member.description}
//             </p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default FoundingMembers;


import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// Images remain in code (SAFE)
const foundersImages = [
  getImageUrl("/images/teamAndPartners/founding-members/mahendra-dhomase.png"),
  getImageUrl("/images/teamAndPartners/founding-members/pramod-borate.png"),
];

const FoundingMembers = () => {
  const { t } = useTranslation("teampartner");

  // Text only from JSON
  const founders = t("founders", { returnObjects: true });

  return (
    <section
      className="py-12 bg-black text-white px-5 lg:px-10 2xl:px-0"
      style={{
        background: `url(${getImageUrl(
          "/images/teamAndPartners/founding-members/bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <h2 className="text-center font-new-40 font-semibold mb-12 font-orbitron">
        {t("founder.name")}
      </h2>

      <div className="flex flex-col gap-10 max-w-5xl mx-auto">
        {founders.map((member, index) => (
          <div
            key={index}
            data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
            className="flex flex-col gap-4 bg-gradient-to-r from-[#400000] to-[#200000] px-6 py-8 rounded-xl shadow-lg"
          >
            
            <div
              className={`flex gap-x-5 font-touche ${
                index === 1 && "md:flex-row-reverse md:self-end"
              }`}
            >
              <div className="flex-shrink-0">
                <img
                  loading="lazy"
                  src={foundersImages[index]}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover"
                />
              </div>

              <div className="self-center">
                <h3 className="font-new-34 font-semibold">
                  {member.name}
                </h3>
                <p
                  className={`text-sm text-gray-300 mt-1 ${
                    index === 1 && "md:text-right"
                  }`}
                >
                  {member.role}
                </p>
              </div>
            </div>

            <p className="mt-3 text-gray-200 text-sm md:text-base leading-relaxed">
              {member.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FoundingMembers;
