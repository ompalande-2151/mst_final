import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const KeyFeaturesSection = () => {
  const { t } = useTranslation("homepage");

  const features = [
    {
      title: t("Feature_1_Title"),
      description: (
        <>
          {t("Feature_1_Description")}
        </>
      ),
    },
    {
      title: t("Feature_2_Title"),
      description: (
        <>
         {t("Feature_2_Description")}
        </>
      ),
    },
    {
      title: t("Feature_3_Title"),
      description: (
        <>
          {t("Feature_3_Description")}
        </>
      ),
    },
    {
      title: t("Feature_4_Title"),
      description: (
        <>
          {t("Feature_4_Description")}
        </>
      ),
    },
    {
      title: t("Feature_5_Title"),
      description: (
        <>
          {t("Feature_5_Description")}
        </>
      ),
    },
    {
      title: t("Feature_6_Title"),
      description: (
        <>
          {t("Feature_6_Description")}
        </>
      ),
    },
  ];

  const featurePairs = [];
  for (let i = 0; i < features.length; i += 2) {
    featurePairs.push(features.slice(i, i + 2));
  }

  return (
    <section className="relative w-full overflow-hidden bg-black  pb-10 pt-20 ">
      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-full w-full bg-[radial-gradient(circle_at_-30%_150%,_rgba(255,0,0,0.4),_transparent_60%)]"></div>
      <div className="relative z-10 mx-auto max-w-[1600px] border-box px-5 lg:px-10 pxxl:px-0">
        <h2
          data-aos="fade-right"
          className="font-new-48 mb-8 text-center md:text-left text-white font-orbitron leading-tight md:leading-[75px]"
        >
          {t("Key_Features_of_MST")} <br />
          {t("Blockchain")}
        </h2>

        <div className="relative z-10 grid md:pt-10 md:grid-cols-6">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-white/0 via-white/40 to-white/0" />

          {featurePairs.map((pair, idx) => {
            const isLast = idx === featurePairs.length - 1;
            let dataAos = idx % 2 == 0 ? "fade-left" : "fade-right";
            return (
              <div key={idx} className="contents">
                <div
                  data-aos={dataAos}
                  className="relative col-span-6 px-8 py-8 lg:col-span-4"
                >
                  {!isLast && (
                    <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-white/0 via-white/40 to-white/0" />
                  )}

                  <div className="flex flex-col gap-8 md:flex-row">
                    {pair.map((feature, innerIdx) => (
                      <div
                        key={innerIdx}
                        className="flex flex-col items-start justify-start gap-3 text-white md:w-1/2"
                      >
                        <h3 className="border-l-[4px] rounded-[5px] border-[#FF0000] pl-2 font-orbitron font-new-20 ">
                          {feature.title}
                        </h3>
                        <p className="font-touche font-new-17  text-primary-400">
                          {feature.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-span-2 hidden lg:block"></div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute select-none pointer-events-none right-0 top-0 hidden w-full md:-right-8 md:top-[120px] lg:top-[275px] plg:top-[220px] 2lg:top-[170px] 2xl:top-[60px] md:w-auto lg:block">
        <div className="relative mx-auto mt-12 flex lg:max-w-[650px] plg:max-w-[750px] xl:max-w-[800px]  2xl:max-w-[900px] pxxl:max-w-[1000px] justify-end md:mt-0 md:scale-x-[-1] md:justify-start">
          <div className="absolute right-[10px] top-0 z-0 h-full w-full bg-[#FF0000]" />
          <img
            src={getImageUrl("/images/home/key-features-section-gif.gif")}
            alt="Key Features of MST"
            className="relative z-10 h-[890px] w-[925px] 2xl:w-[1180px] 2xl:h-[1030px] mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
};

export default KeyFeaturesSection;
