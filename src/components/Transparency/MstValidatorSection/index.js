import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";
import { FiTarget, FiTrendingUp, FiSlash, FiLayers } from "react-icons/fi";

const MstValidatorPriceSection = () => {
  const { t } = useTranslation("transparency");
  const rawPoints = t("validatorPricingSection.features", {
    returnObjects: true,
    defaultValue: [],
  });

  const points = Array.isArray(rawPoints) ? rawPoints : [];
  const icons = [FiTarget, FiTrendingUp, FiSlash, FiLayers];

  // const points = [
  //   {
  //     text: "Fixed and predictable node pricing structure",
  //     icon: <FiTarget />,
  //   },
  //   {
  //     text: "Price increases automatically based on fraction consumption",
  //     icon: <FiTrendingUp />,
  //   },
  //   {
  //     text: "No manual price manipulation",
  //     icon: <FiSlash />,
  //   },
  //   {
  //     text: "Fully auditable and transparent mechanism",
  //     icon: <FiLayers />,
  //   },
  // ];

  const tableData = [
    {
      node: "Validator Node 1 to 7",
      startPrice: "1,000.00",
      endPrice: "2,000.00",
    },
    {
      node: "Validator Node 8",
      startPrice: "2,000.00",
      endPrice: "3,286.00",
    },
    {
      node: "Validator Node 9",
      startPrice: "3,286.00",
      endPrice: "4,572.00",
    },
    {
      node: "Validator Node 10",
      startPrice: "4,572.00",
      endPrice: "5,857.71",
    },
    {
      node: "Validator Node 11",
      startPrice: "5,857.71",
      endPrice: "7,143.42",
    },
    {
      node: "Validator Node 12",
      startPrice: "7,143.42",
      endPrice: "8,429.13",
    },
    {
      node: "Validator Node 13",
      startPrice: "8,429.13",
      endPrice: "9,714.84",
    },
    {
      node: "Validator Node 14",
      startPrice: "9,714.84",
      endPrice: "11,000.55",
    },
    {
      node: "Validator Node 15",
      startPrice: "11,000.55",
      endPrice: "12,286.26",
    },
    {
      node: "Validator Node 16",
      startPrice: "12,286.26",
      endPrice: "13,571.97",
    },
    {
      node: "Validator Node 17",
      startPrice: "13,571.97",
      endPrice: "14,857.68",
    },
    {
      node: "Validator Node 18",
      startPrice: "14,857.68",
      endPrice: "16,143.39",
    },
    {
      node: "Validator Node 19",
      startPrice: "16,143.39",
      endPrice: "17,429.10",
    },
    {
      node: "Validator Node 20",
      startPrice: "17,429.10",
      endPrice: "18,714.81",
    },
    {
      node: "Validator Node 21",
      startPrice: "18,714.81",
      endPrice: "20,000.52",
    },
  ];

  return (
    <section
      className="relative w-full py-16"
      style={{
        background: `url(${getImageUrl(
          "/images/transparency/transparency-bg.png",
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 border-box px-5 lg:px-10 pxxl:px-0 ">
        <div>
          <div data-aos="fade-right">
            <p className="font-new-24 font-touche font-medium text-white border-l-4 border-[#FF0000] pl-3 rounded-[4px] mb-5">
              {t("validatorPricingSection.tag")}
            </p>
            <h2 className="font-new-48 font-orbitron font-normal text-white leading-snug mb-6">
              {t("validatorPricingSection.titleLine1")} <br />
              {t("validatorPricingSection.titleLine2")}
            </h2>
          </div>

          <div
            data-aos="fade-left"
            className="text-[#CCCCCC] font-new-17 font-touche font-normal leading-relaxed"
          >
            <p>{t("validatorPricingSection.descriptionLine1")}</p>
            <p className="mt-3">
              {t("validatorPricingSection.descriptionLine2")}
            </p>
          </div>

          <ul className="mt-10 space-y-6">
            {points.map((text, i) => (
              <li key={i} className="relative">
                <div className="flex items-center gap-4 text-gray-200">
                  <span className="text-white text-lg opacity-90">
                    {icons[i] && React.createElement(icons[i])}
                  </span>
                  <span className="text-base leading-relaxed">{text}</span>
                </div>
                <div className="mt-4 h-px w-full bg-gradient-to-r from-white/30 via-white/10 to-transparent" />
              </li>
            ))}
          </ul>

          {/* <ul data-aos="fade-right" className="mt-10 space-y-6">
            {points.map((item, i) => (
              <li key={i} className="relative">
                <div className="flex items-center gap-4 text-gray-200">
                  <span className="text-white text-lg opacity-90">
                    {item.icon}
                  </span>
                  <span className="text-base leading-relaxed">{item.text}</span>
                </div>
                <div className="mt-4 h-px w-full bg-gradient-to-r from-white/30 via-white/10 to-transparent" />{" "}
              </li>
            ))}
          </ul> */}
        </div>

        <div data-aos="fade-up" className="overflow-x-auto relative">
          <table className="min-w-full text-left z-20 border-collapse bg-black border border-red-700 rounded-lg shadow-[0_0_15px_rgba(255,0,0,0.5)]">
            <thead>
              <tr className="bg-gradient-to-r from-red-900/40 to-transparent font-new-18">
                <th className="px-6 py-3 text-white">
                  {t("validatorPricingSection.pricingTable.headers.node")}
                </th>
                <th className="px-6 py-3 text-white">
                  {t("validatorPricingSection.pricingTable.headers.startPrice")}
                </th>
                <th className="px-6 py-3 text-white">
                  {t("validatorPricingSection.pricingTable.headers.endPrice")}
                </th>
              </tr>
            </thead>

            <tbody>
              {tableData.map((row, index) => (
                <tr
                  key={index}
                  className="border-t border-red-900 bg-black hover:bg-red-900/20 transition font-new-16"
                >
                  <td className="px-4 sm:px-6 py-2 text-gray-300">
                    {row.node}
                  </td>
                  <td className="px-4 sm:px-6 py-2 text-gray-300 whitespace-nowrap">
                    ₹ {row.startPrice}
                  </td>
                  <td className="px-4 sm:px-6 py-2 text-gray-300 whitespace-nowrap">
                    ₹ {row.endPrice}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default MstValidatorPriceSection;
