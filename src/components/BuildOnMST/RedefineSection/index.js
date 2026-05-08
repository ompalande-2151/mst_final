import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const RedefineFuture = () => {
  const { t } = useTranslation("buildonmst");
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/home/squaredBg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron"
    >
      <div className="max-w-[1600px] px-4 lg:px-10  mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[80px] md:pb-[120px] sm:pb-[90px] box-border">
        <h2
          data-aos="fade-right"
          className="font-48 mb-20 text-center md:text-left"
        >
          {t("redefineFuture.headingLine1")} <br className="hidden sm:block" />{" "}
          {t("redefineFuture.headingLine2")}
        </h2>

        {/* Top Row */}
        <div className="w-full mx-auto flex flex-col lg:flex-row gap-9">
          {/* Left Card */}
          <div
            data-aos="fade-right"
            style={{
              background: `url(${getImageUrl("/images/buildOnMst/b1.png")})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right",
            }}
            className="w-full lg:w-[55%] min-h-[300px] lg:min-h-[400px] px-5 sm:px-8 pt-7 border border-primary-300 rounded-[14px]"
          >
            <div className="mx-2 sm:mx-4 w-full sm:w-[80%]">
              <h3 className="font-20 border-l-2 pl-3 mb-[11px] border-primary-200 rounded">
                {t("redefineFuture.card1.title")}{" "}
              </h3>

              <p className="font-14 font-touche max-w-[380px]">
                {t("redefineFuture.card1.description")}
              </p>
            </div>
          </div>

          {/* Right Card */}
          <div
            data-aos="fade-left"
            style={{
              background: `url(${getImageUrl("/images/buildOnMst/b2.png")})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="w-full lg:w-[45%]  min-h-[300px] lg:min-h-[400px] px-5 sm:px-8 pt-7 border border-primary-300 rounded-[14px]"
          >
            <div className="mx-2 sm:mx-4 w-full sm:w-[90%]">
              <h3 className="font-20 border-l-2 pl-3 mb-[11px] border-primary-200 rounded">
                {t("redefineFuture.card2.title")}
              </h3>

              <p className="font-14 font-touche max-w-[380px]">
                {t("redefineFuture.card2.description")}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="w-full flex flex-col lg:flex-row gap-9 mt-10">
          {/* Left Card */}
          <div
            data-aos="fade-right"
            style={{
              background: `url(${getImageUrl("/images/buildOnMst/b3.png")})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="w-full lg:w-[65%]  min-h-[300px] lg:min-h-[400px] px-5 sm:px-8 pt-7 border border-primary-300 rounded-[14px]"
          >
            <div className="mx-2 sm:mx-4 w-full sm:w-[80%]">
              <h3 className="font-20 border-l-2 pl-3 mb-[11px] border-primary-200 rounded">
                {t("redefineFuture.card3.title")}
              </h3>

              <p className="font-14 font-touche max-w-[380px]">
                {t("redefineFuture.card3.description")}
              </p>
            </div>
          </div>

          {/* Right Card */}
          <div
            data-aos="fade-left"
            style={{
              background: `url(${getImageUrl("/images/buildOnMst/b4.png")})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="w-full lg:w-[35%]  min-h-[300px] lg:min-h-[400px] px-5 sm:px-8 pt-7 border border-primary-300 rounded-[14px]"
          >
            <div className="mx-2 sm:mx-4 w-full sm:w-[80%]">
              <h3 className="font-20 border-l-2 pl-3 mb-[11px] border-primary-200 rounded">
                {t("redefineFuture.card4.title")}
              </h3>

              <p className="font-14 font-touche">
                {t("redefineFuture.card4.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RedefineFuture;
