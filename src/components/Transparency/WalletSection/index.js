import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const WalletSection = () => {
  const { t } = useTranslation("transparency");
  return (
    <section
      className="relative w-full py-16"
      style={{
        background: `url(${getImageUrl(
          "/images/transparency/wallet-section-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1600px] border-box lg:px-10 pxxl:px-0 px-5 mx-auto">
        <p
          data-aos="fade-right"
          className="font-24 font-touche font-medium text-white border-l-4 border-[#FF0000] pl-3 rounded-[4px] mb-5"
        >
          {t("walletSection.tag")}
        </p>
        <h2
          data-aos="fade-right"
          className="font-new-48 font-orbitron font-normal text-white leading-snug mb-12"
        >
          {t("walletSection.titleLine1")} <br /> {t("walletSection.titleLine2")}
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          <div>
            <h3 className="font-24 font-orbitron font-normal text-white mb-4">
              {t("walletSection.masterWalletTitle")}
            </h3>

            <div
              data-aos="fade-right"
              style={{
                background: `url(${getImageUrl(
                  "/images/transparency/wallet-section-card-bg.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="rounded-[14px] p-[30px_20px] gap-4 flex flex-col items-start justify-center mb-4 relative z-10"
            >
              <p className="font-touche font-24 font-medium text-white">
                {t("walletSection.masterAddressLabel")}
              </p>
              <Link to="https://mstscan.com/address/0xA93c8f6922159954E26C6C6011d3ED7dd166E25D">
                {" "}
                <p className="break-all font-touche text-[16px] font-medium text-white">
                  0xA93c8f6922159954E26C6C6011d3ED7dd166E25D
                </p>
              </Link>
            </div>

            {/* <div
              data-aos="fade-right"
              style={{
                background:
                  "url(/images/transparency/wallet-section-card-bg.png)",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="rounded-[14px] p-[30px_20px] gap-4 flex flex-col items-start justify-center mb-4"
            >
              <p className="font-touche font-24 font-medium text-white">
                Address
              </p>
              <p className="break-all font-touche text-[16px] font-medium text-white">
                0xA93c86f922159954E26c6C601d3ED7d4166f25D
              </p>
            </div> */}
          </div>
          <div>
            {/* <div className="w-[400px] h-[400px] absolute">
              <div className="pointer-events-none absolute inset-0 z-0 bg-[#FF0000]"></div>
              <img
                className="relative h-full w-full  top-0 left-0 object-cover z-10 mix-blend-luminosity"
                src="/images/transparency/wallet-section-bg.gif"
                alt=""
              />
            </div> */}
          </div>

          <div></div>
          <div>
            <h3 className="font-24 font-orbitron font-normal text-white mb-4">
              {t("walletSection.otherWalletsTitle")}
            </h3>

            <div
              data-aos="fade-left"
              style={{
                background: `url(${getImageUrl(
                  "/images/transparency/wallet-section-card-bg.png"
                )})`,

                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="rounded-[14px] relative z-10 p-[30px_20px] gap-4 flex flex-col items-start justify-center mb-4"
            >
              <p className="font-touche font-24 font-medium text-white">
                  {t("walletSection.rewardWalletLabel")}
              </p>
              <Link to="https://mstscan.com/address/0xe7a4d434E68E018e3679F64DeA4F0f02E20C6809">
                {" "}
                <p className="break-all font-touche text-[16px] font-medium text-white">
                  0xe7a4d434E68E018e3679F64DeA4F0f02E20C6809
                </p>
              </Link>
            </div>

            <div
              data-aos="fade-left"
              style={{
                background: `url(${getImageUrl(
                  "/images/transparency/wallet-section-card-bg.png"
                )})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
              className="rounded-[14px] relative z-10 p-[30px_20px] gap-4 flex flex-col items-start justify-center mb-4"
            >
              <p className="font-touche font-24 font-medium text-white">
                  {t("walletSection.operationalAdminLabel")}
              </p>
              <Link to="https://mstscan.com/address/0x0E50fF0EDfD8e5871DcDe861B0a2a17d0f8fE6">
                {" "}
                <p className="break-all font-touche text-[16px] font-medium text-white">
                  0x0E50fF0EDfD8e5871DcDe861B0a2a17d0f8fE6
                </p>{" "}
              </Link>
            </div>

            {/* <div
              style={{
                background:
                  "url(/images/transparency/wallet-section-card-bg.png)",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center"
              }}
              className="rounded-[14px] p-[30px_20px] gap-4 flex flex-col items-start justify-center mb-4"
            >
              <p className="font-touche font-24 font-medium text-white">
                Validator Node 1-5
              </p>
              <p className="font-touche text-[16px] font-medium text-white">
                clickable addresses linking to live balances
              </p>
            </div> */}
          </div>
        </div>

        {/* <div className="absolute left-[10%] top-[35%] w-[200px] h-[200px] border border-red-800 opacity-50 select-none pointer-events-none" />
        <div className="absolute right-[15%] top-[20%] w-[180px] h-[180px] border border-red-800 opacity-50 rotate-6 select-none pointer-events-none" /> */}
      </div>
    </section>
  );
};

export default WalletSection;
