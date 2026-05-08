import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const ValidatorSection = () => {
  const { t } = useTranslation("transparency");
  const tableData = [
    {
      node: "Validator Node 1",
      address: "0x1525bdb784a08fa6937def482f7bc749f87390a9",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
    {
      node: "Validator Node 2",
      address: "0x51615468bde1591f9e2f5f3a88904845a272bcf4",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
    {
      node: "Validator Node 3",
      address: "0xa86714aff5810415911ad13001f6f10c0532ae34",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
    {
      node: "Validator Node 4",
      address: "0xe9cce27e1a7505c0575415dc6bf9633e77eb1da5",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
    {
      node: "Validator Node 5",
      address: "0x3a167ac1ca60e61d6c8845674a1b5aae84cbb3a8",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
    {
      node: "Validator Node 6",
      address: "0xad8f3b1a6129f2d907c118e0ca9c8e7ab2d37ac3",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
    {
      node: "Validator Node 7",
      address: "0x063CF7FD74Ba39451F1C22812680320a007EBA6A",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
    {
      node: "Validator Node 8",
      address: "0x729D751FDA112579E51695AA505DBaF678466F77",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
    {
      node: "Validator Node 9",
      address: "0xbE6664ad9D313AA6E8100DB04baE1D7824E46347",
      status: "Active",
      maintainedBy: "MST Blockchain",
      explorer: "View",
    },
  ];
  return (
    <section
      className="relative w-full py-16 "
      style={{
        background: `url(${getImageUrl(
          "/images/transparency/validator-section-bg.png",
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1600px] border-box px-5 lg:px-10 pxxl:px-0 mx-auto">
        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
          <div data-aos="fade-right">
            <p className="font-new-24 font-touche font-medium text-white border-l-4 border-[#FF0000] pl-3 rounded-[4px] mb-5">
              {t("validatorSection.tag")}
            </p>
            <h2 className="font-new-48 font-orbitron font-normal text-white leading-snug mb-6">
              {t("validatorSection.titleLine1")}
              <br /> {t("validatorSection.titleLine2")}
            </h2>
          </div>

          {/* Right side description */}
          <div
            data-aos="fade-left"
            className="text-[#CCCCCC] font-new-17 font-touche font-normal leading-relaxed"
          >
            <p>{t("validatorSection.descLine1")}</p>
            <p className="mt-3">{t("validatorSection.descLine2")}</p>
          </div>
        </div>

        {/* Live Node Table Title */}
        <h3 className="font-new-48 font-orbitron text-center font-normal text-white mb-11">
          {t("validatorSection.liveNodeTableTitle")}
        </h3>

        {/* Table Container */}
        <div data-aos="fade-up" className="overflow-x-auto relative">
          <table className="min-w-full text-left z-20 border-collapse bg-black/50 border border-red-700 rounded-lg shadow-[0_0_15px_rgba(255,0,0,0.5)]">
            <thead>
              <tr className="bg-gradient-to-r from-red-900/40 to-transparent font-new-18">
                <th className="px-6 py-3 text-white">
                  {t("validatorSection.tableHeaders.node")}
                </th>
                <th className="px-6 py-3 text-white">
                  {t("validatorSection.tableHeaders.address")}
                </th>
                <th className="px-6 py-3 text-white">
                  {t("validatorSection.tableHeaders.status")}
                </th>
                <th className="px-6 py-3 text-white">
                  {t("validatorSection.tableHeaders.maintainedBy")}
                </th>
                <th className="px-6 py-3 text-white">
                  {t("validatorSection.tableHeaders.explorer")}
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr
                  key={index}
                  className="border-t border-red-900 hover:bg-red-900/20 transition font-new-17"
                >
                  <td className="px-6 py-4 text-gray-300">{row.node}</td>{" "}
                  <td className="px-6 py-4 text-gray-300">
                    {row.address?.slice(0, 5) + "...." + row.address?.slice(-5)}
                  </td>
                  <td className="px-6 py-4 text-gray-300">{row.status}</td>
                  <td className="px-6 py-4 text-gray-300">
                    {row.maintainedBy}
                  </td>{" "}
                  <td className="px-6 py-4 text-red-400 cursor-pointer  hover:text-red-300">
                    <Link
                      target="_blank"
                      to={`https://mstscan.com/address/${row.address}`}
                    >
                      <span className="cursor-pointer text-center ">
                        {row.explorer}
                      </span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Border animation layer */}
          {/* <span className="absolute inset-0 border-[4px] z-10 border-transparent animate-borderMove"></span> */}
        </div>

        {/* Red glowing effect box */}
        <div className="absolute left-0 right-0 bottom-[4rem] mx-auto w-[90%] h-[1px] bg-red-500 blur-lg opacity-50" />
      </div>
    </section>
  );
};

export default ValidatorSection;
