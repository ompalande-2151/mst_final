import React, { useMemo } from "react";
// import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const fallbackTracks = [
  {
    title: "initGrant( )",
    amount: "Up to $50,000.00",
    description:
      "For developers initiating new ideas, side projects, or experimental protocols.",
    link: "https://docs.google.com/forms/d/1DOX2kzNRxYmNuA8URD3LeVJl5QTRspvOcuqmNvfkpKQ/edit",
    linkText: "Learn more",
  },
  {
    title: "buildGrant( )",
    amount: "Up to $100,000.00",
    description:
      "For projects that have moved beyond proof-of-concept. Ideal for testnet-ready applications.",
    link: "https://docs.google.com/forms/d/18P04X_WSBgqOxjr5Era3hH8Q2ejDMs6disV6u5u06yk/edit",
    linkText: "Learn more",
  },
  {
    title: "scaleGrant( )",
    amount: "Up to $500,000.00",
    description:
      "Reserved for production-ready systems and mature teams. Prioritizes high-throughput dApps.",
    link: "https://docs.google.com/forms/d/1DC1vwBGkdb5dr3UUTC9sxm0AQeD8lUE-i0cRMehEWFA/edit",
    linkText: "Learn more",
  },
];

const aosAnimations = ["fade-up-right", "fade-up", "fade-up-left"];
const OurGrantProgram = () => {
  const { t } = useTranslation("buildonmst");
  // const tracksFromI18n = t("grantProgram.tracks", { returnObjects: true });
  // const tracks =
  //   Array.isArray(tracksFromI18n) && tracksFromI18n.length
  //     ? tracksFromI18n
  //     : fallbackTracks;

  const tracksFromI18n = t("grantProgram.tracks", {
    returnObjects: true,
    defaultValue: [],
  });

  // const tracks =
  //   Array.isArray(tracksFromI18n) && tracksFromI18n.length > 0
  //     ? tracksFromI18n
  //     : fallbackTracks;

  const tracks = useMemo(() => {
    if (Array.isArray(tracksFromI18n) && tracksFromI18n.length > 0) {
      return tracksFromI18n;
    }
    return fallbackTracks;
  }, [tracksFromI18n]);

  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-top bg-no-repeat px-4  py-20 lg:py-40  lg:px-10 "
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/home/vote-with-mst-section-bg-img.png",
        )})`,
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1600px] border-box px-2 w-full pt-10 2xl:pt-14">
        <h1 className="font-48 font-orbitron mb-14 text-white">
          {t("grantProgram.heading")}
        </h1>
        <div className="relative font-inter antialiased">
          <div className="animate-borderRotate relative border-[4px] border-transparent [background:linear-gradient(45deg,#000,theme(colors.black)_50%,#000)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.red.900/.4)_75%,#ff0000_85%,theme(colors.red.800)_92%,#ff0000_97%,theme(colors.red.900/.4))_border-box]">
            <div className="rounded-md bg-black p-6 px-14 py-12">
              <div className="flex flex-col gap-8 2lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col">
                  <h2
                    data-aos="fade-up"
                    className="font-glancyr font-new-40 font-light text-white md:text-4xl pb-10 "
                  >
                    {t("grantProgram.grantTracksTitle")}
                  </h2>
                  <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {Array.isArray(tracks) &&
                      tracks.map((step, index) => (
                        <div
                          key={`${step.title}-${index}`}
                          data-aos={aosAnimations[index % aosAnimations.length]}
                        >
                          <div className="mb-2  w-fit rounded-full bg-gradient-to-b from-[rgba(81,81,97,1)] to-[rgba(33,49,49,0)] p-[1px]">
                            <div className="flex h-12 w-12 items-center text-[32px] leading-none justify-center rounded-full bg-gradient-to-b from-black via-black to-[#FF0000] font-glancyr font-medium text-[#FF0000]">
                              <span className="mt-2"> {index + 1}</span>
                            </div>
                          </div>
                          <h3 className=" font-orbitron font-new-28 text-white">
                            {step.title}
                          </h3>
                          <h2 className="font-orbitron font-new-16  text-white mb-6">
                            {step.amount}
                          </h2>
                          <p className="font-touche font-new-18 text-primary-400">
                            {step.description}
                          </p>
                          {/* <Link
                          to={step.link}
                          target="_blank"
                          className="text-white font-new-16 flex font-orbitron items-center gap-[10px] mt-[10px]"
                        >
                          Learn more{" "}
                          <span>
                            <img
                              loading="lazy"
                              src={getImageUrl("/images/rightArrow.svg")}
                              className="w-5"
                              alt=""
                            />
                          </span>
                        </Link> */}

                          <a
                            href={step.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white font-new-16 flex font-orbitron items-center gap-[10px] mt-[10px]"
                          >
                            {step.linkText || "Learn more"}
                            <span>
                              <img
                                loading="lazy"
                                src={getImageUrl("/images/rightArrow.svg")}
                                className="w-5"
                                alt=""
                              />
                            </span>
                          </a>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Cube GIF */}
                <div className="relative mx-auto mt-10 shrink-0 lg:mt-0">
                  <div className="pointer-events-none absolute inset-0 left-[5px] right-[5px] top-[5px] bottom-[5px] z-0 bg-[#FF0000]" />
                  <img
                    loading="lazy"
                    src={getImageUrl(
                      "/images/home/vote-with-mst-section-cube-new.gif",
                    )}
                    alt="Red Cube"
                    className="relative z-10 h-[200px] w-[200px] mix-blend-luminosity sm:h-[300px] sm:w-[300px] lg:h-[350px] lg:w-[350px] 2xl:w-[400px] 2xl:h-[400px]"
                  />
                </div>
              </div>
              <p className="font-new-14 font-touche text-white mt-10 2lg:mt-0">
                {t("grantProgram.note")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurGrantProgram;
