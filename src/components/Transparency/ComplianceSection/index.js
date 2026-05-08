import React from "react";
import ArrowBtn from "../../Common/ArrowBtn";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const ComplianceSection = () => {
  const { t } = useTranslation("transparency");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/transparency/compliance-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "bottom",
      }}
      className="min-h-fit text-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center min-h-fit px-5 md:px-0 py-4 md:py-16">
        <div className="w-full flex justify-start mt-10 md:mt-0 order-2 md:order-1">
          <img
            loading="lazy"
            src={getImageUrl(
              "/images/transparency/compliance-section-bg-img.png"
            )}
            alt="Compliance Illustration"
            className="w-full object-cover"
          />
        </div>

        <div
          data-aos="fade-left"
          className="text-left md:text-right md:pr-[6%] order-1 md:order-2"
        >
          <p className="font-24 font-touche font-medium text-white border-l-4 md:border-l-0 border-r-0 md:border-r-4 border-[#FF0000] pl-3 md:pr-3 rounded-[4px] mb-5">
            {t("complianceSection.tag")}
          </p>

          <h2 className="font-new-48 font-normal font-orbitron leading-tight mb-2">
            {t("complianceSection.titleLine1")} <br />{" "}
          </h2>
          <div className="flex justify-end mb-5">
            {" "}
            <img
              loading="lazy"
              src={getImageUrl("/images/securr.png")}
              alt=""
              className="w-[150px] bg-white p-2 rounded-md text-end md:w-[180px] lg:w-[280px]"
            />
          </div>

          <p className="text-white font-touche font-20 mb-4">
            {t("complianceSection.desc1")}
          </p>

          <p className="text-white font-touche font-20 mb-8">
            {t("complianceSection.desc2")}
          </p>

          <div className="flex flex-col sm:flex-row justify-end gap-4">
            <div className="w-fit">
              <a href="/audit-report.pdf" download="audit-report.pdf">
                {" "}
                <ArrowBtn title={t("complianceSection.buttonDownload")} />
              </a>
            </div>
            <div className="w-fit">
              <Link to="/kyc-policies">
                {" "}
                <ArrowBtn title={t("complianceSection.buttonKyc")} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceSection;
