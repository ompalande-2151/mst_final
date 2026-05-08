import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const TopSection = () => {
  const { t } = useTranslation("ecosystem");
  return (
    <section
      className="relative bg-cover bg-no-repeat z-30 overflow-hidden bg-black"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/ecosystem/bg-top-img.png"
        )})`,
      }}
    >
      <div className="relative px-4 pb-20 xl:container">
        <div className="relative z-10 flex min-h-screen flex-col items-center pt-[100px] gap-4">
          <h1 className="text-center z-20 font-glancyr text-[42px] font-medium leading-[48px] bg-[linear-gradient(to_right,#C00000,white,#FF0000)] bg-clip-text text-transparent xl:text-[58px] xl:leading-[64px] 2xl:text-[68px] 2xl:leading-[79px]">
            {t("topSection.title1")}
          </h1>
          <h1 className="text-center z-20 font-satoshi text-[42px] font-medium leading-[48px] text-white xl:text-[58px] xl:leading-[64px] 2xl:text-[68px] 2xl:leading-[79px]">
            {t("topSection.title2")} <br className="hidden sm:block" />
            {t("topSection.title3")}
          </h1>
          <div className="mt-0 sm:mt-[-200px] relative">
            <img
              loading="lazy"
              alt="Animation Img"
              src={getImageUrl("/images/ecosystem/top-animation-img.png")}
              className="w-[288px] h-[425px] sm:w-auto sm:h-auto"
            />
            <img
              loading="lazy"
              alt="Animation Img"
              src={getImageUrl("/images/ecosystem/top-bg-circle-img.png")}
              className="absolute w-[120px] top-[224px] left-[84px] sm:w-auto sm:top-[341px] sm:left-[137px] z-30"
            />
            <div className="">
              <div className="absolute top-[270px] sm:top-[417px] z-0 bg-[#FF0404] w-[288px] sm:w-[433px] h-[22px] sm:h-[33px]"></div>
              <img
                loading="lazy"
                alt="Animation Img"
                src={getImageUrl(
                  "/images/ecosystem/bg-top-animation-small-crop.gif"
                )}
                className="absolute top-[270px] sm:top-[417px] z-20 mix-blend-luminosity w-[288px] sm:w-auto h-[22px] sm:h-auto"
              />
            </div>
            <img
              loading="lazy"
              alt="Inner Logo"
              src={getImageUrl("/images/ecosystem/top-dollar-img.png")}
              className="absolute bottom-[121px] sm:bottom-[171px] z-20 left-[-18px] sm:left-[-50px] h-[40px] w-[40px] sm:h-[65px] sm:w-[65px]"
            />
            <img
              loading="lazy"
              alt="Inner Logo"
              src={getImageUrl("/images/ecosystem/top-dollar-img.png")}
              className="absolute bottom-[118px] sm:bottom-[163px] z-20 left-[27px] h-[48px] w-[48px] sm:h-[90px] sm:w-[90px]"
            />
            <img
              loading="lazy"
              alt="Inner Logo"
              src={getImageUrl("/images/ecosystem/top-dollar-img.png")}
              className="absolute bottom-[118px] sm:bottom-[163px] z-20 left-[212px] sm:left-[317px] w-[48px] h-[48px] sm:h-[90px] sm:w-[90px]"
            />
            <img
              loading="lazy"
              alt="Inner Logo"
              src={getImageUrl("/images/ecosystem/top-dollar-img.png")}
              className="absolute bottom-[121px] sm:bottom-[171px] z-20 left-[266px] sm:left-[420px] w-[40px] h-[40px] sm:h-[65px] sm:w-[65px]"
            />
            <div className="absolute bottom-[91px] sm:bottom-[148px] left-[94px] z-30 w-fit sm:left-1/2 sm:-translate-x-1/2">
              <div className="relative">
                {/* Outer Circle */}
                <img
                  loading="lazy"
                  alt="Circle Outer"
                  src={getImageUrl(
                    "/images/home/empowering-section-circle-img.png"
                  )}
                  className="w-[100px] h-[100px] sm:h-[140px] sm:w-[140px]"
                />

                {/* Red Background Circle */}
                <div className="absolute bottom-[24px] sm:bottom-[32px] left-[24.3%] z-0 h-[50px] w-[50px] sm:h-[75px] sm:w-[75px] rounded-full bg-[#FF0404]"></div>

                {/* Animated GIF with Blend */}
                <img
                  loading="lazy"
                  alt="GIF Blend"
                  src={getImageUrl(
                    "/images/home/empowering-section-bg-gif.gif"
                  )}
                  className="absolute bottom-[24px] sm:bottom-[32px] left-[24.3%] z-10 h-[50px] w-[50px] sm:h-[75px] sm:w-[75px] rounded-full mix-blend-luminosity"
                />

                {/* Inner Logo */}
                <img
                  loading="lazy"
                  alt="Inner Logo"
                  src={getImageUrl(
                    "/images/home/empowering-section-circle-inner-img.png"
                  )}
                  className="absolute bottom-[39px] sm:bottom-[54px] left-[39.2%] z-10 h-[22px] w-[22px] sm:h-[35px] sm:w-[35px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-[200%] h-[300px] animate-wave-scroll blur-3xl opacity-60 flex">
        {/* Duplicate Wave 1 */}
        <svg
          className="w-1/2 h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF0000" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#000000" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#FF0000" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waveGradient)"
            d="M0,160L80,186.7C160,213,320,267,480,266.7C640,267,800,213,960,181.3C1120,149,1280,139,1360,133.3L1440,128V320H1360C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320H0Z"
          />
        </svg>

        {/* Duplicate Wave 2 */}
        <svg
          className="w-1/2 h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <use href="#waveGradient" />
          <path
            fill="url(#waveGradient)"
            d="M0,160L80,186.7C160,213,320,267,480,266.7C640,267,800,213,960,181.3C1120,149,1280,139,1360,133.3L1440,128V320H1360C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320H0Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default TopSection;
