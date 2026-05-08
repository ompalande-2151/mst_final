import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const CentralizedExchange = () => {
  const { t } = useTranslation("homepage");
  return (
    <section
      style={{
        background: 'url("/images/home/CentralizedBg.png")',
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="text-white font-orbitron"
    >
      <div className="max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto pt-[88px] md:pt-[70px] sm:pt-[50px] pb-[40px] md:pb-[120px] sm:pb-[90px] box-border">
        <h2
          data-aos="fade-right"
          className="font-48 mb-20 text-center md:text-left lg:pt-6"
        >
          {t("Title")}
          <br className="hidden sm:block" />
          {t("Subtitle")}
        </h2>

        <div className="w-full grid grid-cols-1 lg:grid-cols-3">
          <div data-aos="fade-right" className="w-full col-span-1 ">
            <div className="mx-2 sm:mx-4 w-full font-orbitron sm:w-[90%] space-y-10 pt-6">
              <div className="flex items-start gap-3">
                <div className="w-[4.21px] rounded-t-full rounded-b-full h-14 bg-primary-1200 mt-1" />

                <p className="font-20 text-gray-200">{t("Point_1")}</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-[4.21px] rounded-t-full rounded-b-full h-14 bg-primary-1200 mt-1" />

                <p className="font-20 text-gray-200">{t("Point_2")}</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-[4.21px] rounded-t-full rounded-b-full h-14 bg-primary-1200 mt-1" />
                <p className="font-20 text-gray-200">{t("Point_3")}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-[4.21px] rounded-t-full rounded-b-full h-14 bg-primary-1200 mt-1" />
                <p className="font-20 text-gray-200  ">{t("Point_4")}</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div
            data-aos="fade-left"
            className="w-full col-span-2 pl-6 flex justify-center pt-4 lg:pt-0"
          >
            <img
              src="/images/home/Centralized.png"
              alt="BharatcoinX Exchange Dashboard"
              className=" rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CentralizedExchange;
