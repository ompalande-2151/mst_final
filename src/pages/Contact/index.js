import React from "react";
import { socialLinks2 } from "../../utils/constants";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation("contact");

  return (
    <div id="contact">
      <div className=" flex justify-center md:items-end">
        <div className="flex-center mx-auto max-w-[760px] flex-col">
          <h1 className="text-center text-[40px] font-semibold leading-[60px] text-primary-200 md:mb-10 md:text-[56px]">
            {t("contactPage.headerTitle")}
          </h1>
          <p className="mb-10 px-2 text-center text-20 text-[#f2f2f2]">
            {t("contactPage.headerDesc")}
          </p>
          <button className="rounded-lg bg-primary-200 px-10 py-4 text-16 text-white">
            {t("contactPage.detailsBtn")}
          </button>
        </div>
      </div>

      <div className="xl:gap-15 my-20 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="col-span-2 mx-5 md:mx-10 lg:mx-0">
          <iframe
            className="shadow-2xl"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.485514152731!2d73.808775!3d18.629781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b91b6c6f6f3d%3A0x4e8b8b8b8b8b8b8b!2sKohinoor%20World%20Towers%2C%20Old%20Pune-Mumbai%20Road%2C%20Opposite%20Ranka%20Jewellers%2C%20Pimpri%2C%20Pune%2C%20India!5e0!3m2!1sen!2sin!4v1615555555555!5m2!1sen!2sin"
            style={{
              border: 0,
              outline: "none",
              height: "100%",
              width: "100%",
              minHeight: "600px",
              borderRadius: "20px"
            }}
            title="map"
            allowfullscreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="flex items-center px-5 lg:px-10">
          <div>
            <h1 className="mt-6 text-26 font-semibold leading-10 text-primary-200 lg:mb-10 lg:mt-0 lg:text-[35px]">
              {t("contactPage.detailsTitle")}{" "}
            </h1>
            <p className="mb-5 text-18 text-[#f2f2f2] lg:mb-10">
              {t("contactPage.detailsDesc")}
            </p>
            <h2 className="mb-2 text-24 font-semibold lg:mb-5 lg:text-[28px] text-white">
              {t("contactPage.findUsTitle")}
            </h2>
            <p className="mb-5 text-18 lg:mb-10 !text-[#f2f2f2]">
              <span className="font-medium text-[#f2f2f2]">
                {" "}
                {t("contactPage.companyName")}
              </span>{" "}
              <br />
              {t("contactPage.addressLine1")} <br /> {t("contactPage.addressLine2")} <br />
              {t("contactPage.addressLine3")}
              <br /> {t("contactPage.pin")}
            </p>
            <h1 className="mb-2 text-24 font-semibold lg:mb-5 lg:text-[28px] text-white">
              {t("contactPage.contactUsTitle")}{" "}
            </h1>
            <p className="font-medium text-[#f2f2f2]">
              {t("contactPage.emailLabel")}{" "}
              <span className="font-semibold">support@mstblockchain.com</span>
            </p>
            <div className="mt-6 flex items-center gap-10 lg:mt-12">
              {socialLinks2.map((item, index) => (
                <a
                  href={item.url}
                  target="_blank"
                  key={index}
                  rel="noreferrer"
                  className="text-xl text-white"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
