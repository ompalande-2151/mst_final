import React from "react";
import { Link } from "react-router-dom";
import ArrowBtn from "../../../components/Common/ArrowBtn";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const aosAnimations = ["fade-up-right", "fade-up", "fade-up-left"];

const VoteWithMstSection = () => {
  const { t } = useTranslation("homepage");
  const daoSteps = [
    {
      title: t("Grant_Init_Title"),
      amount: t("Grant_Init_Amount"),
      description: t("Grant_Init_Description"),
      link: "https://docs.google.com/forms/d/1DOX2kzNRxYmNuA8URD3LeVJl5QTRspvOcuqmNvfkpKQ/edit"
    },
    {
      title: t("Grant_Build_Title"),
      amount: t("Grant_Build_Amount"),
      description: t("Grant_Build_Description"),
      link: "https://docs.google.com/forms/d/18P04X_WSBgqOxjr5Era3hH8Q2ejDMs6disV6u5u06yk/edit"
    },
    {
      title: t("Grant_Scale_Title"),
      amount: t("Grant_Scale_Amount"),
      description: t("Grant_Scale_Description"),
      link: "https://docs.google.com/forms/d/1DC1vwBGkdb5dr3UUTC9sxm0AQeD8lUE-i0cRMehEWFA/edit"
    }
  ];

  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-top bg-no-repeat px-5 py-20 sm:py-28 sm:pt-40 lg:px-10 pxxl:px-0"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/home/vote-with-mst-section-bg-img.png"
        )})`
      }}
    >
      {/* Header */}
      <div className="relative z-10 mx-auto flex max-w-[1600px] border-box  flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col items-start justify-center max-w-[500px]">
          <h2
            data-aos="fade-right"
            className="font-orbitron font-new-48  text-white mb-3"
          >
            {t("ChainBuilders_Title")}
          </h2>
          <p className=" font-new-24 font-touche text-white">
            {t("ChainBuilders_SubTitle")}
          </p>
        </div>
        <div
          data-aos="fade-left"
          className="max-w-[630px] flex flex-col justify-start items-start"
        >
          <p className="font-new-18  w-full font-touche text-primary-400 mb-6">
            {t("ChainBuilders_Description")}
          </p>
          <div>
            {" "}
            <Link to="/build-with-mst">
              <ArrowBtn title={t("Explore_Now")} />
            </Link>
          </div>
        </div>
      </div>

      {/* Card Section */}
      <div className="relative z-10 mx-auto max-w-[1600px] border-box px-2 w-full pt-10 2xl:pt-14">
        <div className="relative font-inter antialiased">
          <div className="animate-borderRotate relative border-[4px] border-transparent [background:linear-gradient(45deg,#000,theme(colors.black)_50%,#000)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.red.900/.4)_75%,#ff0000_85%,theme(colors.red.800)_92%,#ff0000_97%,theme(colors.red.900/.4))_border-box]">
            <div className="rounded-md bg-black p-6 px-14 py-12">
              <div className="flex flex-col gap-8 2lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col">
                  <h2
                    data-aos="fade-up"
                    className="font-glancyr font-new-40 font-light text-white md:text-4xl pb-10 "
                  >
                    {t("Grant_Tracks")}
                  </h2>
                  <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {daoSteps.map((step, index) => (
                      <div
                        key={index}
                        data-aos={aosAnimations[index % aosAnimations.length]}
                      >
                        <div className="mb-2  w-fit rounded-full bg-gradient-to-b from-[rgba(81,81,97,1)] to-[rgba(33,49,49,0)] p-[1px]">
                          <div className="flex h-12 w-12 items-center text-[32px] leading-none justify-center rounded-full bg-gradient-to-b from-black via-black to-[#FF0000] font-glancyr font-medium text-[#FF0000]">
                            <span className="mt-2"> {index + 1}</span>
                          </div>
                        </div>
                        <h3 className=" font-orbitron font-new-28 text-white">
                          {t(step.title)}
                        </h3>
                        <h2 className="font-orbitron font-new-16  text-white mb-6">
                          {step.amount}
                        </h2>
                        <p className="font-touche font-new-18 text-primary-400">
                          {step.description}
                        </p>
                        <Link
                          to={step.link}
                          target="_blank"
                          className="text-white font-new-16 flex font-orbitron items-center gap-[10px] mt-[10px]"
                        >
                          {t("Learn_more")} {" "}
                          <span>
                            <img
                              loading="lazy"
                              src={getImageUrl("/images/rightArrow.svg")}
                              className="w-5"
                              alt=""
                            />
                          </span>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cube GIF */}
                <div className="relative mx-auto mt-10 shrink-0 lg:mt-0 select-none pointer-events-none">
                  <div className="pointer-events-none absolute inset-0 left-[5px] right-[5px] top-[5px] bottom-[5px] z-0 bg-[#FF0000]" />
                  <img
                    loading="lazy"
                    src={getImageUrl(
                      "/images/home/vote-with-mst-section-cube-new.gif"
                    )}
                    alt="Red Cube"
                    className="relative z-10 h-[200px] w-[200px] mix-blend-luminosity sm:h-[300px] sm:w-[300px] lg:h-[350px] lg:w-[350px] 2xl:w-[400px] 2xl:h-[400px]"
                  />
                </div>
              </div>
              <p className="font-new-14 font-touche text-white mt-10 2lg:mt-0">
                {t("ChainBuilders_Para")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoteWithMstSection;
