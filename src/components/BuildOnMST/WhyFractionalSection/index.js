import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const features = [
//   {
//     text: "No expensive hardware or 24/7 uptime requirements.",
//     position: "top-left",
//     img: `url(${getImageUrl(
//       "/images/fractionalNode/why-fractional-card-number-3.png"
//     )})`,
//   },
//   {
//     text: "Start small — purchase as little as 1 fraction.",
//     position: "top-right",
//     img: `url(${getImageUrl(
//       "/images/fractionalNode/why-fractional-card-number-4.png"
//     )})`,
//   },
//   {
//     text: "Fully on-chain ownership with transparent reward distribution.",
//     position: "bottom-left",
//     img: `url(${getImageUrl(
//       "/images/fractionalNode/why-fractional-card-number-1.png"
//     )})`,
//   },
//   {
//     text: "Receive a share of 200 MST block rewards per validated block.",
//     position: "bottom-right",
//     img: `url(${getImageUrl(
//       "/images/fractionalNode/why-fractional-card-number-2.png"
//     )})`,
//   },
// ];

// const mobileFeatures = [
//   {
//     text: "Fully on-chain ownership with transparent reward distribution.",
//     img: `url(${getImageUrl(
//       "/images/fractionalNode/why-fractional-card-number-1.png"
//     )})`,
//   },
//   {
//     text: "Start small — purchase as little as 1 fraction.",
//     img: `url(${getImageUrl(
//       "/images/fractionalNode/why-fractional-card-number-2.png"
//     )})`,
//   },
//   {
//     text: "Fully on-chain ownership with transparent reward distribution.",
//     img: `url(${getImageUrl(
//       "/images/fractionalNode/why-fractional-card-number-3.png"
//     )})`,
//   },
//   {
//     text: "Receive a share of 200 MST block rewards per validated block.",
//     img: `url(${getImageUrl(
//       "/images/fractionalNode/why-fractional-card-number-4.png"
//     )})`,
//   },
// ];

const WhyFractionalSection = () => {
  const { t } = useTranslation("buildonmst");

  const features = [
    {
      text: t(
        "whyFractional.feature1",
        "No expensive hardware or 24/7 uptime requirements."
      ),
      position: "top-left",
      img: `url(${getImageUrl(
        "/images/fractionalNode/why-fractional-card-number-3.png"
      )})`,
    },

    {
      text: t(
        "whyFractional.feature2",
        "Start small — purchase as little as 1 fraction."
      ),
      position: "top-right",
      img: `url(${getImageUrl(
        "/images/fractionalNode/why-fractional-card-number-4.png"
      )})`,
    },

    {
      text: t(
        "whyFractional.feature3",
        "Fully on-chain ownership with transparent reward distribution."
      ),
      position: "bottom-left",
      img: `url(${getImageUrl(
        "/images/fractionalNode/why-fractional-card-number-1.png"
      )})`,
    },

    {
      text: t(
        "whyFractional.feature4",
        "Receive a share of 200 MST block rewards per validated block."
      ),
      position: "bottom-right",
      img: `url(${getImageUrl(
        "/images/fractionalNode/why-fractional-card-number-2.png"
      )})`,
    },
  ];

  const mobileFeatures = [
    {
      text: t(
        "whyFractional.mobileFeature1",
        "Fully on-chain ownership with transparent reward distribution."
      ),
      img: `url(${getImageUrl(
        "/images/fractionalNode/why-fractional-card-number-1.png"
      )})`,
    },
    {
      text: t(
        "whyFractional.mobileFeature2",
        "Start small — purchase as little as 1 fraction."
      ),
      img: `url(${getImageUrl(
        "/images/fractionalNode/why-fractional-card-number-2.png"
      )})`,
    },
    {
      text: t(
        "whyFractional.mobileFeature3",
        "Fully on-chain ownership with transparent reward distribution."
      ),
      img: `url(${getImageUrl(
        "/images/fractionalNode/why-fractional-card-number-3.png"
      )})`,
    },
    {
      text: t(
        "whyFractional.mobileFeature4",
        "Receive a share of 200 MST block rewards per validated block."
      ),
      img: `url(${getImageUrl(
        "/images/fractionalNode/why-fractional-card-number-4.png"
      )})`,
    },
  ];
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/fractionalNode/why-fractional-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top",
      }}
      className="text-white font-orbitron"
    >
      <div className="max-w-[1600px] lg:px-9 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[30px] md:pb-[40px] sm:pb-[40px]">
        <h2 data-aos="fade-right" className="font-new-48 mb-20 text-center">
          {t("whyFractional.titleLine1", "Why Fractional")}{" "}
          <br className="hidden sm:block" />
          {t("whyFractional.titleLine2", "Validators?")}
        </h2>

        <div className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
          {/* Background grid */}
          <div className="absolute inset-0 bg-cover opacity-40"></div>

          {/* Faint center logo */}
          <div className="absolute inset-0 flex items-center mx-5 justify-center">
            <div className="absolute h-[460px] w-[460px]">
              <div className="pointer-events-none absolute inset-0 z-0 bg-[#780707]" />
              <img
                loading="lazy"
                src={getImageUrl(
                  "/images/fractionalNode/why-fractional-gif.gif"
                )}
                className="relative h-full w-full  top-0 left-0 object-cover z-10 mix-blend-luminosity "
                alt=""
              />
            </div>
          </div>

          {/* Feature boxes */}
          <div className="relative w-full max-w-5xl  h-full flex items-center justify-center">
            <div className="hidden lg:flex flex-col gap-6 items-center md:block w-full">
              {features.map((feature, index) => {
                const posClasses =
                  feature.position === "top-left"
                    ? "md:absolute md:top-[30px] md:left-0"
                    : feature.position === "top-right"
                    ? "md:absolute md:top-[30px] md:right-0"
                    : feature.position === "bottom-left"
                    ? "md:absolute md:bottom-[30px] md:left-0"
                    : "md:absolute md:bottom-[30px] md:right-0";

                return (
                  <div
                    style={{
                      background: feature.img,
                      backgroundSize: "contain",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right",
                    }}
                    key={index}
                    className={`${posClasses} z-10 min-w-[320px] p-4 min-h-[200px] rounded-lg bg-gradient-to-b from-[#1a0000] to-[#0d0000] border border-red-700 shadow-[0_0_15px_#ff0000]`}
                  >
                    <p
                      className="text-[#CCCCCC] max-w-[180px] leading-tight font-normal text-[14px] sm:text-[16px] md:text-[17px] lg:text-[14px] xl:text-[16px] 2xl:text-[18px] font-orbitron"
                      style={{ textShadow: "4px 4px 6px rgba(0,0,0,0.7)" }}
                    >
                      {feature.text}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="block lg:hidden">
              <div className="grid grid-cols-1 gap-5">
                {mobileFeatures.map((feature, index) => (
                  <div
                    style={{
                      background: feature.img,
                      backgroundSize: "contain",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right",
                    }}
                    key={index}
                    className="z-10 min-w-[350px] p-4 min-h-[200px] rounded-lg bg-gradient-to-b from-[#1a0000] to-[#0d0000] border border-red-700 shadow-[0_0_15px_#ff0000]"
                  >
                    <p className="text-[#CCCCCC] max-w-[180px] leading-tight font-normal text-[16px] sm:text-[18px] md:text-[19px] lg:text-[16px] xl:text-[18px] 2xl:text-[20px] font-touche">
                      {feature.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyFractionalSection;
