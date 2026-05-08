import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const Founders = () => {
  const { t } = useTranslation("about");
  const founders = t("aboutMst.foundersSection.founders", {
    returnObjects: true,
  });

  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/aboutUs/founders-bg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "bottom",
      }}
      className="text-white font-orbitron"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[25px] md:pt-[35px] sm:pt-[50px] pb-[40px] md:pb-[60px] sm:pb-[45px]">
        <h2 data-aos="fade-right" className="font-new-48 text-center">
          {t("aboutMst.foundersSection.title")}
        </h2>
        <p
          data-aos="fade-right"
          className="text-[17px] font-touche font-normal text-[#CCCCCC] md:mb-20 text-center"
        >
          {t("aboutMst.foundersSection.subtitle")}
        </p>

        <div className="relative w-full text-white py-8">
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div
              data-aos="fade-right"
              style={{
                background: `url(${getImageUrl(
                  "/images/aboutUs/founders-card-bg.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="col-span-1 bg-cover bg-no-repeat bg-center relative rounded-[14px] px-5 py-11"
            >
              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-4">
                  <p className="font-new-24 font-medium font-touche text-white">
                    {founders[0].name}
                  </p>
                  <p className="text-[16px] font-medium font-touche text-white">
                    {founders[0].role}
                  </p>
                </div>
                <div className="flex gap-6">
                  <Link to="https://x.com/MahendraDhomase" target="_blank">
                    <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                      <img
                        loading="lazy"
                        src={getImageUrl("/images/aboutUs/founders-x.png")}
                        alt="Icon"
                        className="w-10 h-10"
                      />
                    </div>
                  </Link>

                  <Link
                    to="https://www.linkedin.com/in/mahendra-dhomase/"
                    target="_blank"
                  >
                    <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                      <img
                        loading="lazy"
                        src={getImageUrl(
                          "/images/aboutUs/founders-linkedin.png"
                        )}
                        alt="Icon"
                        className="w-10 h-10"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div
              data-aos="fade-left"
              style={{
                background: `url(${getImageUrl(
                  "/images/aboutUs/founders-card-bg.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="col-span-1 bg-cover bg-no-repeat bg-center relative rounded-[14px] px-5 py-11"
            >
              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-4">
                  <p className="font-new-24 font-medium font-touche text-white">
                    {founders[1].name}
                  </p>
                  <p className="text-[16px] font-medium font-touche text-white">
                    {founders[1].role}
                  </p>
                </div>
                <div className="flex gap-6">
                  <Link to="https://x.com/pramodbofficial" target="_blank">
                    <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                      <img
                        loading="lazy"
                        src={getImageUrl("/images/aboutUs/founders-x.png")}
                        alt="Icon"
                        className="w-10 h-10"
                      />
                    </div>
                  </Link>

                  <Link
                    to="https://www.linkedin.com/in/pramod-borate/"
                    target="_blank"
                  >
                    <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                      <img
                        loading="lazy"
                        src={getImageUrl(
                          "/images/aboutUs/founders-linkedin.png"
                        )}
                        alt="Icon"
                        className="w-10 h-10"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founders;
