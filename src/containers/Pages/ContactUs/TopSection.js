import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { TfiHeadphoneAlt } from "react-icons/tfi";

const TopSection = () => {
  const { t } = useTranslation("contact");
  return (
    <>
      <section
        className="relative bg-cover bg-no-repeat z-30 overflow-hidden text-white"
        style={{
          backgroundImage: `url(${getImageUrl(
            "/images/contact/contact-hero-bg.png",
          )})`,
        }}
      >
        <div className="relative px-5 lg:px-10 2xl:px-0 max-w-[1600px] mx-auto">
          <div className="relative z-10 flex min-h-screen flex-col justify-center items-center pt-[80px] gap-11">
            <h1 className="text-center z-20 font-orbitron font-normal font-new-68 text-white">
              {t("contactPage.headerTitle")}
            </h1>
            <div className="flex flex-col justify-between items-center gap-11">
              <p className="font-touche font-new-20 font-normal leading-normal text-center text-white">
                {t("contactPage.descriptionLine1")}
                <br className="hidden sm:block" />
                {t("contactPage.descriptionLine2")}{" "}
                <br className="hidden sm:block" />
                {t("contactPage.descriptionLine3")}
              </p>
              <div className="flex flex-col items-center gap-4">
                <Link
                  to="https://support.mstvalidator.com/portal/en/signin"
                  target="_blank"
                  className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-[18px] bg-gradient-to-b from-[#6E0000] to-[#101010] border border-white/20 text-white transition-all"
                >
                  <TfiHeadphoneAlt className="relative z-10 text-lg transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" />
                  Contact Us
                </Link>

                <p className="font-touche font-new-16 font-normal leading-normal text-center text-white">
                  Click the button above to reach our customer support team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 pmd:grid-cols-2 gap-8 text-white max-w-[1600px] mx-auto pb-[80px] px-5 lg:px-10">
        <div
          data-aos="fade-right"
          className="flex gap-4 items-center justify-center"
        >
          <div className="flex items-center justify-center rounded-[18px] pr-7 gap-4 border border-white/60">
            <a
              href="mailto:support@mstblockchain.com"
              className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit h-fit shrink-0"
            >
              <img
                loading="lazy"
                src={getImageUrl("/images/contact/contact-hero-mail-icon.png")}
                alt="Icon"
                className="w-[35px] h-[28px]"
              />
            </a>
            <p className="font-touche font-medium text-[12px] sm:text-[16px]">
              support@mstblockchain.com
            </p>
          </div>
        </div>
        <div
          data-aos="fade-up"
          className="flex flex-col gap-4 items-center justify-center rounded-[18px] p-7 border border-white/60"
        >
          <h3 className="font-new-20 font-normal font-orbitron text-center">
            Find Us
          </h3>
          <p className="font-new-20 font-normal font-touche text-[#CCCCCC] text-center">
            M/s. Masterstroke Technosoft Private Limited.
          </p>
          <p className="text-[#CCCCCC] text-[14px] font-touche font-normal text-center">
            Kohinoor world Tower, unit no. 403, Tower 3, 4th floor old pune
            -mumbai highway, opposite ranka jewellers, pimpri, pune, India pin:
            411018
          </p>
        </div>
        <div
          data-aos="fade-left"
          className="flex gap-4 items-center justify-center"
        >
          <div className="flex items-center justify-center rounded-[18px] pr-7 gap-4 border border-white/60">
            <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit h-fit">
              <img
                loading="lazy"
                src={getImageUrl("/images/contact/contact-hero-call-icon.png")}
                alt="Icon"
                className="w-[28px] h-[28px]"
              />
            </div>
            <p className="font-touche font-medium text-[12px] sm:text-[16px]">
              91 89832 74544
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TopSection;
