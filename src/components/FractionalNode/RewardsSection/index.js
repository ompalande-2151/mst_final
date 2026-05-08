import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const steps = [
//   {
//     title: "Create Account",
//     description: "Sign Up On Our Portal And Complete KYC Verification.",
//     number: "1",
//     image: getImageUrl("/images/fractionalNode/rewards-section-card-bg-1.png"),
//     icon: getImageUrl("/images/fractionalNode/rewards-section-card-icon-1.png"),
//   },
//   {
//     title: "Make Payment",
//     description: "Pay Securely in Your Preferred Currency.",
//     number: "2",
//     image: getImageUrl("/images/fractionalNode/rewards-section-card-bg-2.png"),
//     icon: getImageUrl("/images/fractionalNode/rewards-section-card-icon-2.png"),
//   },
//   {
//     title: "Own Your Fraction",
//     description: "After confirmation, On-chain ownership & validator rewards.",
//     number: "3",
//     image: getImageUrl("/images/fractionalNode/rewards-section-card-bg-3.png"),
//     icon: getImageUrl("/images/fractionalNode/rewards-section-card-icon-3.png"),
//   },
// ];

const RewardsSection = () => {
  const { t } = useTranslation("fractionalnode");
  const steps = t("fractionalNode.rewardsSection.steps", {
    returnObjects: true,
  });
  return (
    <section className="text-white font-orbitron bg-black">
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[160px] md:pb-[120px] sm:pb-[90px]">
        <h2
          data-aos="fade-right"
          className="font-new-48 mb-20 px-5 text-center md:text-left"
        >
          {t("fractionalNode.rewardsSection.titleLines1")}{" "}
          <br className="hidden sm:block" />
          {t("fractionalNode.rewardsSection.titleLines2")}
        </h2>

        <div className="bg-black font-orbitron  text-white">
          <div className="max-w-[1600px]  mx-auto px-5 space-y-20">
            <div className="max-w-7xl mx-auto space-y-20">
              {steps.map((step, idx) => {
                const isEven = parseInt(step.number) % 2 === 0;

                return (
                  <div
                    key={idx}
                    className={`flex flex-col md:flex-row items-center justify-center gap-[80px] ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Text Block */}
                    <div
                      data-aos={isEven ? "fade-left" : "fade-right"}
                      className="flex gap-9"
                    >
                      <div className="flex flex-col items-start space-y-4 max-w-[250px]">
                        <div className="flex items-center gap-4">
                          <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                            <img
                              loading="lazy"
                              src={getImageUrl(step.icon)}
                              alt="Icon"
                              className="w-10 h-10"
                            />
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="font-new-24 font-medium font-orbitron">
                          {step.title}
                        </h3>

                        {/* Description */}
                        <p className="font-new-18 font-touche text-white font-normal ">
                          {step.description}
                        </p>
                      </div>
                      <span className="text-5xl font-orbitron font-medium">
                        {step.number}
                      </span>
                    </div>

                    {/* Image Block */}
                    <div
                      data-aos={isEven ? "fade-right" : "fade-left"}
                      className="relative"
                    >
                      <div className="rounded-[14px]">
                        <img
                          loading="lazy"
                          src={step.image}
                          alt={step.title}
                          className="rounded-[14px] shadow-[0_0_20px_#ff0000]"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RewardsSection;
