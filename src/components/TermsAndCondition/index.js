import React from "react";
import { useTranslation } from "react-i18next";

export default function TermsAndConditions() {
  const { t } = useTranslation("terms");
  return (
    <main className="bg-white -mx-3 lg:-mx-12 -mt-8 min-h-screen text-gray-700">
      <div className="max-w-[1000px] mx-auto px-5 pt-[120px] pb-20 leading-relaxed" style={{ fontFamily: "Poppins" }}>
        <h1 className="bungee-regular text-3xl md:text-5xl font-extrabold uppercase text-black mb-4 text-center">
          {t("title")}
        </h1>
        <div className="w-20 h-1 bg-red-500 mx-auto mb-6 rounded-full" />
        <p className="text-gray-500 !mt-0 mb-10 text-center text-sm">{t("effectiveDate")}</p>

        <p className="pt-8 mb-4">
          <span className="font-semibold">{t("title")}</span>
          {t("intro.para1")}
        </p>

        <p className="mb-4">{t("intro.para2")}</p>

        <p className="mb-4">{t("intro.para3")}</p>

        <p className="mb-4">{t("intro.para4")}</p>

        <p className="mb-4">{t("intro.para5")}</p>

        <p className="mb-4 font-semibold">{t("intro.important")}</p>

        <p className="mb-4">{t("intro.para6")}</p>

        <p className="mb-4">{t("intro.para7")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">
          {t("disclaimer.title")}
        </h2>
        <p>{t("disclaimer.text")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section1.title")}
        </h2>
        <p>{t("section1.text")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section2.title")}
        </h2>
        <p>{t("section2.text")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          <p>{t("section3.title")}</p>
        </h2>
        <p>{t("section3.text")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section4.title")}
        </h2>

        <h3 className="text-gray-800 font-semibold text-base mb-4 font-orbitron">
          {t("section4.accountTitle")}
        </h3>
        <p>{t("section4.accountText")}</p>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section4.yourContentTitle")}
        </h3>
        <p>{t("section4.yourContentText")}</p>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section4.acceptableUseTitle")}
        </h3>
        <p className="mb-4">{t("section4.acceptableUseIntro")}</p>

        <ol className="list-[lower-alpha] pl-6 space-y-1">
          {t("section4.acceptableUsePoints", { returnObjects: true }).map(
            (point, index) => (
              <li key={index}>{point}</li>
            )
          )}
        </ol>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section4.conductTitle")}
        </h3>
        <p className="mb-4">{t("section4.conductText")}</p>

        <ol className="list-[lower-roman] pl-6 space-y-1">
          {t("section4.conductPoints", { returnObjects: true }).map(
            (point, index) => (
              <li key={index}>{point}</li>
            )
          )}
        </ol>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section4.retentionTitle")}
        </h3>
        <p>{t("section4.retentionText")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section5.title")}
        </h2>

        <h3 className="text-gray-800 font-semibold text-base mb-4 font-orbitron">
          {t("section5.accessServicesTitle")}
        </h3>
        <p>{t("section5.accessServicesText")}</p>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section5.accessContentTitle")}
        </h3>
        <p className="mb-4">{t("section5.accessContentIntro")}</p>

        <ol className="list-[lower-alpha] pl-6 space-y-1">
          {t("section5.accessContentPoints", { returnObjects: true }).map(
            (point, index) => (
              <li key={index}>{point}</li>
            )
          )}
        </ol>

        <p>{t("section5.accessContentNote")}</p>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section5.thirdPartySitesTitle")}
        </h3>
        <p>{t("section5.thirdPartySitesText")}</p>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section5.thirdPartyWalletsTitle")}
        </h3>
        <p>{t("section5.thirdPartyWalletsText")}</p>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section5.nodePurchaseTitle")}
        </h3>
        <p>{t("section5.nodePurchaseText")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section6.title")}
        </h2>

        <h3 className="text-gray-800 font-semibold text-base mb-4 font-orbitron">
          {t("section6.transactionsTitle")}
        </h3>

        <p className="mb-4">{t("section6.transactionsIntro")}</p>

        <ol className="list-[lower-alpha] pl-6 space-y-1">
          {t("section6.transactionsPoints", { returnObjects: true }).map(
            (point, index) => (
              <li key={index}>{point}</li>
            )
          )}
        </ol>

        <p>{t("section6.transactionsNote")}</p>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section6.identityVerificationTitle")}
        </h3>

        <p>{t("section6.identityVerificationText")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section7.title")}
        </h2>
        <p>{t("section7.feesText")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section8.title")}
        </h2>
        <p className="mb-4">{t("section8.para1")}.</p>
        <p className="mb-4">{t("section8.para2")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section9.title")}
        </h2>
        <p>{t("section9.text")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section10.title")}
        </h2>
        <p className="mb-4">{t("section10.para1")}</p>
        <p className="mb-4">{t("section10.para2")}</p>
        <p>{t("section10.para3")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section11.title")}
        </h2>

        <p className="mb-4">{t("section11.description")}</p>

        <ol className="list-decimal pl-6 space-y-1">
          {(t("section11.points", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index}>{point}</li>
            )
          )}
        </ol>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section12.title")}
        </h2>
        <p>{t("section12.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section13.title")}
        </h2>
        <p className="mb-4">{t("section13.description")}</p>
        <ol className="list-decimal pl-6 space-y-1">
          {(t("section13.points", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index}>{point}</li>
            )
          )}
        </ol>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section14.title")}
        </h2>
        <h3 className="text-gray-800 font-semibold text-base mb-4 font-orbitron">
          {t("section14.warrantyTitle")}
        </h3>
        <ul className="list-disc pl-6 space-y-1">
          {(t("section14.warrantyPoints", { returnObjects: true }) || []).map(
            (warrantyPoints, index) => (
              <li key={index}>{warrantyPoints}</li>
            )
          )}
        </ul>

        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section14.liabilityTitle")}
        </h3>
        <p>{t("section14.liabilityDescription")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section15.title")}
        </h2>
        <p>{t("section15.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section16.title")}
        </h2>
        <p>{t("section16.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section17.title")}
        </h2>
        <h3 className="text-gray-800 font-semibold text-base mb-4 font-orbitron">
          {" "}
          {t("section17.generalTitle")}
        </h3>
        <ol className="list-[lower-alpha] pl-6 space-y-1">
          {(t("section17.generalPoints", { returnObjects: true }) || []).map(
            (generalPoints, index) => (
              <li key={index}>{generalPoints}</li>
            )
          )}
        </ol>
        <h3 className="text-gray-800 font-semibold text-base mt-8 mb-4 font-orbitron">
          {t("section17.complianceTitle")}
        </h3>
        <p>{t("section17.complianceDescription")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section18.title")}
        </h2>
        <p className="mb-4">{t("section18.intro")}</p>
        <ol className="list-decimal pl-6 space-y-1">
          {(t("section18.activities", { returnObjects: true }) || []).map(
            (activities, index) => (
              <li key={index}> {activities}</li>
            )
          )}
        </ol>
        <p>{t("section18.consequence")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section19.title")}
        </h2>
        <p className="mb-4">{t("section19.description")}</p>
        <ol className="list-[lower-alpha] pl-6 space-y-1">
          {(t("section19.points", { returnObjects: true }) || []).map(
            (points, index) => (
              <li key={index}>{points}</li>
            )
          )}
        </ol>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section20.title")}
        </h2>
        <p>{t("section20.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section21.title")}
        </h2>
        <p className="mb-4">{t("section21.description1")}</p>
        <p>{t("section21.description2")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section22.title")}
        </h2>
        <p>{t("section22.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section23.title")}
        </h2>
        <p>{t("section23.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-4 mt-10 font-orbitron tracking-wide">
          {t("section24.title")}
        </h2>
        <p>{t("section24.description")}</p>
      </div>
    </main>
  );
}
