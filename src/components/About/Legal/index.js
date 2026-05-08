import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/apiHandlers";

const certificate = [
  {
    text: "Incorporation Certificate",
    link: "/pdf/Certificate-of-Incorporation.pdf#toolbar=0"
  },
  {
    text: "PAN Card",
    link: "/pdf/Pan-Card-MST.jpg#toolbar=0"
  },
  {
    text: "GST Certificate",
    link: "/pdf/GST-CERTIFICATE-MASTER-STROKE.pdf#toolbar=0"
  },
  {
    text: "MSME Certificate",
    link: "/pdf/MSME-CERTIFICATE.pdf#toolbar=0"
  },
  {
    text: "SIC Certificate",
    link: "/pdf/SIC-CERTIFICATE.pdf#toolbar=0"
  }
];

const Legal = () => {
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/aboutUs/legal-bg-img.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top"
      }}
      className="w-full px-5 lg:px-10 2xl:px-0 py-20 text-white"
    >
      {/* Heading */}
      <h2
        data-aos="fade-right"
        className="font-new-48 mb-4 text-center font-orbitron"
      >
        Legal Establishments
      </h2>
      <p
        data-aos="fade-left"
        className="font-new-24 text-white mb-4 font-touche font-normal text-center"
      >
        Strengthening Trust Through Compliance
      </p>
      <p
        data-aos="fade-right"
        className="mb-4 md:mb-20 text-[17px] font-touche font-normal text-white text-center"
      >
        MST Blockchain ensures complete transparency and compliance with
        regulatory standards. Below, you will find essential legal documents
        that validate our corporate <br className="hidden sm:block" />
        registrations, tax compliance, and recognitions. These are shared to
        demonstrate our commitment to fostering trust and professionalism.
      </p>

      <div className="flex flex-col w-full md:flex-row gap-4 flex-wrap justify-center items-center">
        {certificate.map((item, index) => {
          return (
            <Link
              data-aos="zoom-in"
              className="w-full md:w-auto"
              to={item.link}
              target="_blank"
            >
              <div
                key={index}
                style={{
                  background: `url(${getImageUrl(
                    "/images/aboutUs/legal-card-bg.png"
                  )})`,
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
                className="flex items-center justify-between md:justify-normal gap-4 w-full md:w-auto px-6 py-5 border-[#590000] border rounded-[14px] bg-cover bg-no-repeat"
              >
                <div className="font-touche font-new-24 font-medium text-white">
                  {item.text}
                </div>
                <div>
                  <img
                    loading="lazy"
                    src={getImageUrl("/images/aboutUs/legal-pdf-icon.png")}
                    alt="Icon"
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Legal;
