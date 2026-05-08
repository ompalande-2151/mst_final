import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const LegalAdvisors = () => {
  const { t } = useTranslation("teampartner");
  return (
    <section className="py-12 bg-black text-white bg-gradient-to-r from-red-950 via-black to-black">
      <div className="max-w-[1600px] mx-auto flex flex-col px-5 lg:px-10 pxxl:px-0">
        <h2 className="font-new-34 font-orbitron font-semibold mb-6 border-l-4 border-red-600 pl-3 self-center md:self-start">
          {t("legalAdvisors.title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8 items-center">
          {/* Logo */}
          <div data-aos="fade-right" className="flex justify-center">
            <img
              loading="lazy"
              src={getImageUrl(
                "/images/teamAndPartners/legal-advisors/fathom-legal.png"
              )} // replace with actual path
              alt="Fathom Legal"
              className="w-52 object-contain"
            />
          </div>

          {/* Advisor Card */}
          <div
            data-aos="fade-left"
            className="bg-gradient-to-r from-[#400000] to-[#200000] p-6 rounded-xl shadow-lg flex flex-col gap-4 items-start"
          >
            <div className="flex gap-x-5">
              <img
                loading="lazy"
                src={getImageUrl(
                  "/images/teamAndPartners/legal-advisors/ishita-sharma.png"
                )} // replace with actual path
                alt="Adv. Ishita Sharma"
                className="flex-shrink-0 w-[80px] h-[80px] rounded-full object-cover border-2 border-white"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-bold">
                  {" "}
                  {t("legalAdvisors.advisor.name")}{" "}
                </h3>
                <p className="text-sm text-gray-300 max-w-[280px]">
                  {t("legalAdvisors.advisor.designation")}
                </p>
              </div>
            </div>

            <p className="mt-3 text-gray-200 text-sm leading-relaxed">
              {t("legalAdvisors.advisor.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalAdvisors;
