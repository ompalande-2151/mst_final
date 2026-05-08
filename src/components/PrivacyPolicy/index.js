import React from "react";
import { useTranslation } from "react-i18next";

const PrivacyPolicy = () => {
  const { t } = useTranslation("privacy");
  return (
    <section className="bg-white -mx-3 lg:-mx-12 -mt-8 min-h-screen text-gray-700">
      <div className="max-w-[1000px] mx-auto px-5 pt-[120px] pb-20">
        {/* Title */}
        <h1 className="bungee-regular text-3xl md:text-5xl font-extrabold uppercase text-black mb-4 text-center">
          {t("title")}
        </h1>
        <div className="w-20 h-1 bg-red-500 mx-auto mb-6 rounded-full" />
        <p className="text-gray-500 mb-10 text-center text-sm" style={{ fontFamily: "Poppins" }}>{t("effectiveDate")}</p>

        {/* Content */}
        <div className="text-gray-700 leading-relaxed text-sm md:text-base" style={{ fontFamily: "Poppins" }}>
          <p className="mb-8">
            {t("intro", {
              company: "Masterstroke Technosoft Private Limited",
              website: "",
            })}
            (
            <a
              href="https://mstblockchain.com/"
              className="text-red-400 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://mstblockchain.com/
            </a>
            )
          </p>

          {/* Section 1 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section1.title")}
          </h2>
          <h3 className="text-gray-800 font-semibold mb-3 font-orbitron text-base">
            {t("section1.sub1.title")}
          </h3>
          <p className="mb-8">{t("section1.sub1.content")}</p>
          <h3 className="text-gray-800 font-semibold mb-3 font-orbitron text-base">
            {t("section1.sub2.title")}
          </h3>
          <p className="mb-4">{t("section1.sub2.intro")}</p>
          <p className="mb-4">
            <span className="font-semibold">
              {t("section1.sub2.device").split(" — ")[0]}
            </span>{" "}
            — {t("section1.sub2.device").split(" — ")[1]}
          </p>
          <p className="mb-8">
            <span className="font-semibold">
              {t("section1.sub2.cookies").split(" — ")[0]}
            </span>{" "}
            — {t("section1.sub2.cookies").split(" — ")[1]}
          </p>
          <h3 className="text-gray-800 font-semibold mb-3 font-orbitron text-base">
            {t("section1.sub3.title")}
          </h3>
          <p className="mb-8">{t("section1.sub3.content")}</p>

          {/* Section 2 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section2.title")}
          </h2>
          <p className="mb-4">{t("section2.intro")}</p>
          <ul className="list-disc list-inside mb-8 space-y-2">
            {t("section2.points", { returnObjects: true }).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* Section 3 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section3.title")}
          </h2>
          <p className="mb-4"> {t("section3.intro")}</p>
          <ul className="list-disc list-inside mb-8 space-y-2">
            {t("section3.points", { returnObjects: true }).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* Section 4 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section4.title")}
          </h2>
          <p className="mb-4">{t("section4.intro")}</p>
          <ul className="list-disc list-inside mb-8 space-y-2">
            {t("section4.points", { returnObjects: true }).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* Section 5 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section5.title")}
          </h2>
          <p className="mb-8">{t("section5.content")}</p>

          {/* Section 6 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section6.title")}
          </h2>
          <p className="mb-8">{t("section6.content")}</p>

          {/* Section 7 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section7.title")}
          </h2>
          <p className="mb-8">{t("section7.content")}</p>

          {/* Section 8 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section8.title")}
          </h2>
          <p className="mb-4">{t("section8.intro")}</p>
          <ul className="list-disc list-inside space-y-2 mb-4">
            {t("section8.points", { returnObjects: true }).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className="mb-8">
            {t("section8.contactBefore")}
            <a
              href="mailto:support@mstblockchain.com"
              className="text-red-400 underline ml-1"
            >
              support@mstblockchain.com
            </a>
            {t("section8.contactAfter")}
          </p>

          {/* Section 9 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section9.title")}
          </h2>
          <p className="mb-4">{t("section9.para1")}</p>
          <p className="mb-4">{t("section9.para2")}</p>
          <p className="mb-8">{t("section9.para3")}</p>
          {/* Section 12 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section10.title")}
          </h2>
          <p className="mb-4">{t("section10.para1")}</p>
          <p className="mb-8">{t("section10.para2")}</p>

          {/* Section 13 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section11.title")}
          </h2>
          <p className="mb-8">{t("section11.para")}</p>

          {/* Section 14 */}
          <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
            {t("section12.title")}
          </h2>
          <p className="mb-4">{t("section12.intro")}</p>
          <p className="font-semibold mb-4">{t("section12.company")}</p>
          <p className="mb-4 whitespace-pre-line">{t("section12.address")}</p>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
