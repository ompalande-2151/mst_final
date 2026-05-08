import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const steps = [
//   "Hold MST tokens.",
//   "Connect your wallet to the DAO portal.",
//   "View active proposals.",
//   "Cast your vote.",
// ];

const VoteSection = () => {
  const { t } = useTranslation("daoandmstchain");
  const steps = t("voteSection.steps", { returnObjects: true });
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/daoAndMstChain/vote-section-bg.png",
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron bg-black"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[50px] pb-[60px] lg:pl-12">
        <h2
          data-aos="fade-right"
          className="font-48 mb-8 md:mb-12 text-center md:text-left"
        >
          {t("voteSection.titleTop")} <br className="hidden sm:block" />
          {t("voteSection.titleBottom")}
        </h2>

        <div className="font-orbitron text-white">
          <div className="max-w-[1600px] mx-auto">
            <div className="flex flex-col-reverse lg:flex-row">
              {/* Left content */}
              <div className="flex-1 flex gap-x-24 justify-between">
                <div className="flex-1 self-center flex flex-col w-full md:w-1/2">
                  {steps.map((step, idx) => (
                    <div key={idx} className="w-full">
                      <div
                        data-aos="fade-right"
                        className="flex items-center gap-4 py-5"
                      >
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF0000] flex-shrink-0" />

                        <p className="font-new-24 font-normal text-white font-orbitron">
                          {step}
                        </p>
                      </div>

                      {idx < steps.length - 1 && (
                        <div className="h-[1px] w-full bg-gradient-to-r from-black via-white to-black" />
                      )}
                    </div>
                  ))}

                  <div className="w-fit mt-5 hidden">
                    <Link to="/portal/dao">
                      {" "}
                      <ArrowBtn title={t("voteSection.buttonText")} />
                    </Link>
                  </div>
                </div>
                {/* <div className="hidden 2lg:block w-[1px] self-stretch bg-gradient-to-b from-black via-white to-black" /> */}
              </div>

              {/* Right image */}
              <div
                data-aos="fade-left"
                className="w-full lg:w-1/2 flex justify-center select-none pointer-events-none"
              >
                <div className="relative h-[420px] w-[420px] sm:h-[500px] sm:w-[500px] lg:h-[600px] lg:w-[600px] flex-shrink-0">
                  <img
                    loading="lazy"
                    src={getImageUrl("/images/daoAndMstChain/your-vote.png")}
                    className="relative h-full w-full  top-0 left-0 object-contain z-10  "
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoteSection;
