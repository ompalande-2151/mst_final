import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
// `'` can be escaped with `&apos;`, `&lsquo;`, `&#39;`, `&rsquo;`.eslintreact/no-unescaped-entities

const KycPolicy = () => {
  const { t } = useTranslation("kycpolicy");
  return (
    <>
      <Helmet>
        <title>KYC Policies | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/kyc-policies" />
        <meta
          name="description"
          content="Review MST Blockchain's comprehensive KYC policies promoting secure and compliant digital identity management for everyone in the Layer 1 ecosystem."
        />
        <meta
          name="keywords"
          content="KYC policies, digital identity, MST Blockchain, compliance, secure onboarding, Layer 1 blockchain"
        />
        <meta property="og:title" content="KYC Policies | MST Blockchain" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="MST Blockchain KYC ensures secure onboarding and regulatory compliance for blockchain participants."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/kyc-policies"
        />
        <meta property="og:site_name" content="MST Blockchain" />
        <meta
          property="og:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
        <meta
          property="og:logo"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="KYC Policy | MST Blockchain" />
        <meta
          name="twitter:description"
          content="Digital identity verification and user security guidelines for MST Blockchain."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section className="bg-white -mx-3 lg:-mx-12 -mt-8 min-h-screen" style={{ fontFamily: "Poppins" }}>
        <div className="max-w-[1000px] mx-auto px-5 pt-[120px] pb-20">
        <div className="text-center">
          <h1 className="bungee-regular text-3xl md:text-5xl font-extrabold uppercase text-black mb-4">
            {t("pageTitle")}
          </h1>
          <div className="w-20 h-1 bg-red-500 mx-auto mb-6 rounded-full" />
        </div>
        <p className="mb-8 mt-2 text-sm leading-relaxed text-gray-600">
          {t("subtitle")}
        </p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section1.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section1.text")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section2.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section2.cdd")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section2.edd")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section2.monitoring")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section3.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section3.p1")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section3.p2")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section3.p3")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section3.p4")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section4.title")}</h2>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section4.point1")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section4.point2")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section5.title")}</h2>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.intro")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.point1")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.point2")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.point3")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.point4")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section6.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section6.point1")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section6.point2")} </p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section7.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section7.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section8.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section8.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section9.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section9.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section10.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section10.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section11.title")}</h2>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section11.para1")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
         {t("section11.para2")}{" "}
        </p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          {t("section11.para3")}.{" "}
        </p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          {t("section11.para4")}{" "}
        </p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">
         {t("section12.title")}
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
              {t("section12.description")}
        </p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">
              {t("section13.title")}
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
            {t("section13.description")}
        </p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">
          {t("section14.title")}
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          {t("section14.description")}
        </p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">
          {t("section15.title")}
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
            {t("section15.description")}
        </p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">
             {t("section16.title")}
        </h2>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">
         {t("section16.para1")}
        </p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          {t("section16.para2")}
        </p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section17.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
              {t("section17.description")}
        </p>
        </div>
      </section>
    </>
  );
};

export default KycPolicy;
