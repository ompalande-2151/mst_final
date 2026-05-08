import React, { useMemo } from "react";
import usePartners from "../../../hooks/usePartners";
import { reactIcons } from "../../../utils/icons";
import { useTranslation } from "react-i18next";

const PartnersPage = () => {
  const { t } = useTranslation("partners");
  const { data } = usePartners();
  const groupedByCategory = useMemo(() => {
    if (!data) return {};

    return data
      .filter((item) => Number(item.publish) === 1)
      .reduce((acc, item) => {
        let categories = [];

        if (Array.isArray(item.catagory)) {
          categories = item.catagory;
        } else if (typeof item.catagory === "string") {
          categories = item.catagory.split(",");
        } else {
          categories = ["Other"];
        }

        categories.forEach((cat) => {
          const category = cat.trim().toLowerCase();

          if (!acc[category]) {
            acc[category] = [];
          }

          acc[category].push(item);
        });

        return acc;
      }, {});
  }, [data]);
  return (
    <div className="relative overflow-hidden">
      <img
        src="/images/partnerBg.png"
        alt=""
        className="fixed top-0 left-0 w-full h-full object-cover -z-"
      />

      <div className="min-h-screen relative z-20 max-w-[1600px] mx-auto px-5 lg:px-10 pxxl:px-0  text-white  py-20">
        <h1 className="font-orbitron font-normal font-new-68 text-white mb-10 text-center">
          {t("title")}
        </h1>

        {!data || Object.keys(groupedByCategory).length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl font-orbitron text-white">{t("empty")}</p>
          </div>
        ) : (
          Object.entries(groupedByCategory).map(([categoryName, partners]) => (
            <div key={categoryName} className="mb-10">
              <h2 className="font-orbitron font-normal text-4xl text-white mb-6 capitalize">
                {categoryName}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8 font-touche items-start ">
                {partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="group relative p-4 min-h-[220px] overflow-hidden border border-[#9A9A9A] rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    <img
                      src="/images/pCard2.png"
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="relative z-10 flex flex-col min-h-[180px] justify-between">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="h-[50px] w-[50px] flex items-center justify-center bg-white rounded-full border border-[#9A9A9A]  shrink-0">
                          <img
                            src={partner.companyLogo}
                            alt={partner.companyName}
                            className="max-h-full max-w-full object-contain rounded-full"
                          />
                        </div>

                        <a
                          href={partner.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-new-20 font-medium font-touche text-white break-words hover:scale-105 cursor-pointer inline-block"
                        >
                          {partner.companyName}
                        </a>
                      </div>

                      <p className="font-new-16 text-white mb-4 overflow-hidden transition-[max-height] duration-500 ease-in-out max-h-[72px] group-hover:max-h-[400px]">
                        {partner.companyDescription}
                      </p>
                      <div className="flex justify-between items-center">
                        <a
                          href={partner.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-300 flex items-center gap-2 text-sm break-all mt-auto"
                        >
                          <span className="text-2xl">{reactIcons.link}</span>
                          {partner.companyUrl}
                        </a>
                        {partner.twitterUrl && (
                          <a
                            href={partner.twitterUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white text-lg hover:underline"
                          >
                            {reactIcons.xIcon}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PartnersPage;
