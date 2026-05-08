import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const CommunityEngagement = () => {
  const { t } = useTranslation("about");
  return (
    <section
      style={{
        background: `url(${getImageUrl(
          "/images/aboutUs/community-engagement-bg.png"
        )})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top",
      }}
      className="w-full px-5 lg:px-10 2xl:px-0 py-20 text-white"
    >
      <div className="max-w-[1600px] mx-auto">
        <h2
          data-aos="fade-right"
          className="font-new-48 mb-4 text-center font-orbitron"
        >
          {t("aboutMst.communityEngagementSection.title")}
        </h2>
        <p
          data-aos="fade-left"
          className="mb-4 md:mb-20 text-[17px] font-touche font-normal text-white text-center"
        >
          {t("aboutMst.communityEngagementSection.subtitle")}
        </p>

        <div className="flex items-center justify-center gap-11">
          <Link
            data-aos="zoom-in"
            to="https://t.me/mstblockchain"
            target="_blank"
          >
            <img
              loading="lazy"
              src={"/images/aboutUs/community-engagement-icon-3.png"}
              alt="Image"
            />
          </Link>
          <Link
            data-aos="zoom-in"
            // to="https://chat.whatsapp.com/GPvsrYDhkQeB34Xz3QAm2E"
            to="https://chat.whatsapp.com/KupkEOs12hNJ0SXwT5Ljo4?mode=ems_copy_t"
            target="_blank"
          >
            <img
              loading="lazy"
              src={getImageUrl(
                "/images/aboutUs/community-engagement-icon-1.png"
              )}
              alt="Image"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CommunityEngagement;
