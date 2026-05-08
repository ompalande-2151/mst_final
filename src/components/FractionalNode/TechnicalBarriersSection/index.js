import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const TechnicalBarriersSection = () => {
  const { t } = useTranslation("fractionalnode");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/fractionalNode/technical-barrier-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top",
      }}
      className="text-white font-orbitron"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[25px] md:pt-[35px] sm:pt-[50px] pb-[80px] md:pb-[60px] sm:pb-[45px]">
        <h2 data-aos="fade-right" className="font-new-48  md:mb-20 text-center">
         {t("fractionalNode.technicalBarriersSection.titleLine1")} <br className="hidden sm:block" />
         {t("fractionalNode.technicalBarriersSection.titleLine2")}
        </h2>

        <div className="relative w-full text-white py-8">
          {/* Background red curves */}
          {/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -left-40 top-10 w-[500px] h-[500px] rounded-full bg-red-500/20 blur-[150px]" />
            <div className="absolute -left-20 top-40 w-[400px] h-[400px] rounded-full bg-red-800/20 blur-[200px]" />
          </div> */}

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div data-aos="fade-right" className="col-span-1 relative">
              <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent"></div>

              <div className="relative">
                <div className="relative px-6 py-6">
                  <p className="font-20 font-orbitron font-normal border-l-4 border-[#FF0000] pl-3 rounded-[4px]">
                    {t("fractionalNode.technicalBarriersSection.point1.text")}
                  </p>
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
                </div>

                <div className="relative mt-4 px-6 py-6">
                  <p className="font-20 font-orbitron font-normal border-l-4 border-[#FF0000] pl-3 rounded-[4px]">
                      {t("fractionalNode.technicalBarriersSection.point2.text")}{" "}
                    <Link to="/portal">
                      {" "}
                      <span className="text-[#FB0000] cursor-pointer hover:underline font-semibold">
                          {t("fractionalNode.technicalBarriersSection.point2.highlight")}
                      </span>
                    </Link>
                  </p>
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
                </div>

                <div className="relative mt-4 px-6 py-6">
                  <p className="font-20 font-orbitron font-normal border-l-4 border-[#FF0000] pl-3 rounded-[4px]">
                     {t("fractionalNode.technicalBarriersSection.point3.text")}
                  </p>
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div
              data-aos="fade-left"
              className="flex justify-center select-none pointer-events-none"
            >
              <div className="relative border border-[#FF0000] p-2.5 overflow-hidden shadow-[0_0_40px_rgba(255,0,0,0.2)]">
                <img
                  loading="lazy"
                  src={"/images/fractionalNode/technical-barrier-img.png"}
                  alt="Dashboard"
                  className="w-full h-auto border border-[#FF0000] p-2.5"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalBarriersSection;
