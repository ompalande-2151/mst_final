import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const videos = [
//   {
//     id: 1,
//     title: "MST Blockchain: Important Announcement",
//     yt: "https://www.youtube.com/embed/JrWHiRf90Zc?si=B1aE2_OKNYjQj-2M",
//   },
//   {
//     id: 2,
//     title: "MST Blockchain: Add MSTC Network & Connect Wallet",
//     yt: "https://www.youtube.com/embed/igJcRHLTZXc?si=QSUOfdR4_iSO0mrA",
//   },
//   {
//     id: 3,
//     title: "MST Blockchain Registration & KYC Process",
//     yt: "https://www.youtube.com/embed/aRnbBRBDl78?si=XXKsqMI2Y23NQl-H",
//   },
//   {
//     id: 4,
//     title: "2025 Business Blueprint: Strategies for Growth and Innovation",
//     yt: "https://www.youtube.com/embed/1umfsXmFtBU?si=Vvtf3fcrfQ_bbN4J",
//   },
//   {
//     id: 5,
//     title: "MST BLOCKCHAIN - Process to Connect your wallet",
//     yt: "https://www.youtube.com/embed/G63gm5OtxoA?si=JLjNM9Zx3yYBzYAa",
//   },
//   {
//     id: 6,
//     title: "MST BLOCKCHAIN - Process to Buy MST Fraction",
//     yt: "https://www.youtube.com/embed/rg4vYMuipjI?si=NMXQbcbM4P0-2P-c",
//   },
//   {
//     id: 7,
//     title: "MST Blockchain - KYC Verification Process",
//     yt: "https://www.youtube.com/embed/xVVJ1w39zBc?si=TePdx3_-wJEcQqKO",
//   },
//   {
//     id: 8,
//     title: "Curtain Raiser Event for MASTERSTROKE TECHNOSOFT",
//     yt: "https://www.youtube.com/embed/EQf2njqQoOw?si=t8qk6tEY-MsKVSJ3",
//   },
// ];

const KnowledgeHub = () => {
  const { t } = useTranslation("about");
  const videos = t("aboutMst.knowledgeHubSection.videos", {
    returnObjects: true,
  });
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/aboutUs/knowledge-hub-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top",
      }}
      className="w-full px-5 lg:px-10 pxxl:px-0 py-6 md:py-20 text-white"
    >
      <div className="max-w-[1600px] mx-auto">
        <h2
          data-aos="fade-right"
          className="font-new-48 mb-4 text-center font-orbitron"
        >
          {t("aboutMst.knowledgeHubSection.title")}
        </h2>
        <p
          data-aos="fade-left"
          className="mb-4 md:mb-20 text-[17px] font-touche font-normal text-white text-center"
        >
          {t("aboutMst.knowledgeHubSection.subtitle")}{" "}
          <br className="hidden sm:block" />
          {t("aboutMst.knowledgeHubSection.description")}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {videos.map((video, index) => (
            <div
              data-aos={video.id % 2 === 0 ? "fade-left" : "fade-right"}
              key={video.id}
              className="flex flex-col cursor-pointer group"
            >
              <p className="mb-2 text-sm md:text-base font-medium text-white">
                {video.id}. {video.title}
              </p>

              <div className="relative w-full h-[250px] md:h-[300px] lg:h-[400px] overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src={video.yt}
                  title={`Video ${video.id} - ${video.title}`}
                  frameBorder="0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KnowledgeHub;
