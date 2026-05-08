// // import useBreakpoint from "@/utils/useBreakpoint";
// import React from "react";
// import useBreakpoint from "../../../utils/useBreakpoint";
// import { Link } from "react-router-dom";
// import { getImageUrl } from "../../../utils/apiHandlers";
// import { useTranslation } from "react-i18next";

// const TrustAndMutualBenefitsSection = () => {
//   const { t } = useTranslation("ecosystem");
//   const trustBoxes = [
//     {
//       title: t("pathSection.title1"),
//       description: t("pathSection.steps.0.description"),
//       top: "top-[38%]",
//       left: "left-[32.5%]",
//       link: "https://docs.soliditylang.org/en/v0.8.30/",
//     },
//     {
//       title: t("pathSection.steps.1.title"),
//       description: t("pathSection.steps.1.description"),
//       top: "top-[82%]",
//       left: "left-[37.5%]",
//       link: "https://faucet.mstblockchain.com/",
//     },
//     {
//       title: t("pathSection.steps.2.title"),
//       description: t("pathSection.steps.2.description"),
//       top: "top-[58%]",
//       left: "-right-[11%]",
//     },
//     {
//       title: t("pathSection.steps.3.title"),
//       description: t("pathSection.steps.3.description"),
//       top: "top-[10%]",
//       left: "right-0",
//       link: "https://mstblockchain.com/blog-details/deploying-smart-contract-on-mst-blockchain",
//     },
//   ];

//   // eslint-disable-next-line
//   const breakpoint = useBreakpoint();
//   // eslint-disable-next-line
//   const { t } = useTranslation("homepage");

//   const backgroundImages = {
//     sm: `url(${getImageUrl("/images/mobile-img.png")})`,
//     lg: `url(${getImageUrl(
//       "/images/ecosystem/trust-and-mutual-benefits-section-bg-img.png"
//     )})`,
//     xl: `url(${getImageUrl(
//       "/images/ecosystem/trust-and-mutual-benefits-section-bg-img.png"
//     )})`,
//   };

//   const trustBoxes = [
//     {
//       title: t("TrustBox_Learn_Title"),
//       description: <>{t("TrustBox_Learn_Desc")}</>,
//       top: "top-[38%]",
//       left: "left-[32.5%]",
//       link: "https://docs.soliditylang.org/en/v0.8.30/",
//     },
//     {
//       title: t("TrustBox_GetTestnet_Title"),
//       description: t("TrustBox_GetTestnet_Desc"),
//       top: "top-[82%]",
//       left: "left-[37.5%]",
//       link: "https://faucet.mstblockchain.com/",
//       link: "https://mstblockchain.com/blog-details/deploying-smart-contract-on-mst-blockchain",
//     },
//     {
//       title: t("TrustBox_Deploy_Title"),
//       description: t("TrustBox_Deploy_Desc"),
//       top: "top-[58%]",
//       left: "-right-[11%] lg1:-right-[7%] xl:-right-[11%] plg:-right-[5%] pxl:-right-[7%] pxxl:right-[0%]",
//     },
//     {
//       title: t("TrustBox_Ship_Title"),
//       description: t("TrustBox_Ship_Desc"),
//       top: "top-[10%]",
//       left: "right-0",
//       link: "https://mstblockchain.com/blog-details/deploying-smart-contract-on-mst-blockchain",
//     },
//   ];

//   return (
//     <section
//       className="trust-mutual-benefits-section bg-center bg-no-repeat sm:bg-cover bg-contain relative min-h-screen lg:min-h-[950px] w-full px-5 py-20 sm:py-28 sm:pt-32 md:px-8 2xl:px-0"
//       // style={{
//       //   backgroundImage:
//       //     "url(/images/ecosystem/trust-and-mutual-benefits-section-bg-img.png)",
//       // }}
//     >
//       <h2 className="font-orbitron font-new-44 capitalize leading-normal text-white mb-10 lg:mb-0 px-4 md:pl-[6%]">
//         {t("pathSection.title1")}
//         <br className="hidden sm:block" /> {t("pathSection.title2")}
//       </h2>

//       <div className="w-[195px] h-[145px] xl:w-[315px] xl:h-[245px] select-none pointer-events-none hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 bg-[#FF0000]" />

//       <img
//         alt="Animation Img"
//         src={getImageUrl(
//           "/images/ecosystem/trust-and-mutual-section-bg-gif.gif"
//         )}
//         className="absolute select-none pointer-events-none left-1/2 top-1/2 hidden lg:block -translate-x-1/2 -translate-y-1/2 w-[200px] h-[150px] xl:w-[320px] xl:h-[250px] mix-blend-luminosity z-20"
//       />

//       <div className="grid grid-cols-1 gap-8 lg:block">
//         {trustBoxes.map((box, index) => (
//           <div
//             key={index}
//             className={`w-full lg:w-[90%] lg:max-w-[250px] xl:max-w-[380px] flex flex-col gap-2 lg:absolute z-30 ${box.top} ${box.left} transform lg:-translate-x-1/2`}
//           >
//             <Link to={box.link} target="_blank">
//               {" "}
//               <h3 className="border-l-[3px] rounded-[5px] cursor-pointer border-[#FF0000] pl-2 font-orbitron text-white text-[20px] lg:text-[16px] xl:text-[20px]">
//                 {box.title}
//               </h3>
//             </Link>
//             <p className="font-light font-18 font-grotesk xl:text-[18px] text-primary-400">
//               {box.description}
//             </p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default TrustAndMutualBenefitsSection;
// import useBreakpoint from "@/utils/useBreakpoint";
import React from "react";
import useBreakpoint from "../../../utils/useBreakpoint";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const TrustAndMutualBenefitsSection = () => {
  const { t } = useTranslation("ecosystem");
  const trustBoxes = [
    {
      title: t("pathSection.title1"),
      description: t("pathSection.steps.0.description"),
      top: "top-[38%]",
      left: "left-[32.5%]",
      link: "https://docs.soliditylang.org/en/v0.8.30/",
    },
    {
      title: t("pathSection.steps.1.title"),
      description: t("pathSection.steps.1.description"),
      top: "top-[82%]",
      left: "left-[37.5%]",
      link: "https://faucet.mstblockchain.com/",
    },
    {
      title: t("pathSection.steps.2.title"),
      description: t("pathSection.steps.2.description"),
      top: "top-[58%]",
      left: "-right-[8.5%] lg:-right-[11%] xl:-right-[11%] plg:-right-[5%] pxl:-right-[7%] pxxl:right-[0%]",
    },
    {
      title: t("pathSection.steps.3.title"),
      description: t("pathSection.steps.3.description"),
      top: "top-[10%]",
      left: "right-0",
      link: "https://mstblockchain.com/blog-details/deploying-smart-contract-on-mst-blockchain",
    },
  ];

  // eslint-disable-next-line
  const breakpoint = useBreakpoint();
  // eslint-disable-next-line

  const backgroundImages = {
    sm: `url(${getImageUrl("/images/mobile-img.png")})`,
    lg: `url(${getImageUrl(
      "/images/ecosystem/trust-and-mutual-benefits-section-bg-img.png",
    )})`,
    xl: `url(${getImageUrl(
      "/images/ecosystem/trust-and-mutual-benefits-section-bg-img.png",
    )})`,
  };
  return (
    <section
      className="trust-mutual-benefits-section bg-center bg-no-repeat sm:bg-cover bg-contain relative min-h-screen lg:min-h-[950px] w-full px-5 py-20 sm:py-28 sm:pt-32 md:px-8 2xl:px-0"
      // style={{
      //   backgroundImage:
      //     "url(/images/ecosystem/trust-and-mutual-benefits-section-bg-img.png)",
      // }}
    >
      <h2 className="font-orbitron font-new-44 capitalize leading-normal text-white mb-10 lg:mb-0 px-4 md:pl-[6%]">
        {t("pathSection.title1")}
        <br className="hidden sm:block" /> {t("pathSection.title2")}
      </h2>

      <div className="w-[195px] h-[145px] xl:w-[315px] xl:h-[245px] select-none pointer-events-none hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 bg-[#FF0000]" />

      <img
        alt="Animation Img"
        src={getImageUrl(
          "/images/ecosystem/trust-and-mutual-section-bg-gif.gif",
        )}
        className="absolute select-none pointer-events-none left-1/2 top-1/2 hidden lg:block -translate-x-1/2 -translate-y-1/2 w-[200px] h-[150px] xl:w-[320px] xl:h-[250px] mix-blend-luminosity z-20"
      />

      <div className="grid grid-cols-1 gap-8 lg:block">
        {trustBoxes.map((box, index) => (
          <div
            key={index}
            className={`w-full lg:w-[90%] lg:max-w-[250px] xl:max-w-[380px] flex flex-col gap-2 lg:absolute z-30 ${box.top} ${box.left} transform lg:-translate-x-1/2`}
          >
            <Link to={box.link} target="_blank">
              {" "}
              <h3 className="border-l-[3px] rounded-[5px] cursor-pointer border-[#FF0000] pl-2 font-orbitron text-white text-[20px] lg:text-[16px] xl:text-[20px]">
                {box.title}
              </h3>
            </Link>
            <p className="font-light font-18 font-grotesk xl:text-[18px] text-primary-400">
              {box.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustAndMutualBenefitsSection;
