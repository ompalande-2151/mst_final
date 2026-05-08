import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
// `'` can be escaped with `&apos;`, `&lsquo;`, `&#39;`, `&rsquo;`.eslintreact/no-unescaped-entities

const Cancellation = () => {
  const { t } = useTranslation("cancellation");
  return (
    <>
      <Helmet>
        <title>Cancellation Policy | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/cancellation" />
        <meta
          name="description"
          content="MST Blockchain Cancellation Policy explains processes for refund requests, service withdrawals, and dispute resolution on our Layer 1 platform."
        />
        <meta
          name="keywords"
          content="cancellation policy, MST Blockchain, refunds, dispute resolution, Layer 1 blockchain, service withdrawal"
        />
        <meta
          property="og:title"
          content="Cancellation Policy | MST Blockchain"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Learn about MST Blockchain’s cancellation, refund, and dispute policies for services, nodes, and apps."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/cancellation"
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
        <meta
          name="twitter:title"
          content="Cancellation Policy | MST Blockchain"
        />
        <meta
          name="twitter:description"
          content="Our commitments for cancellations, refunds, and fair business practices."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <div className="bg-black text-white font-touche min-h-screen">
        <div className="max-w-[1600px] mx-auto px-5 lg:px-10 2xl:px-0 pt-[120px] py-20">
          <h1 className="font-normal font-new-68 text-center mb-6 font-orbitron">
            {t("cancellation.pageTitle")}
          </h1>
          <p className="mb-8 text-center"> {t("cancellation.lastUpdated")}</p>

          <p className="mb-6">{t("cancellation.intro")}</p>

          <h2 className="text-2xl font-semibold font-orbitron mb-4">
            {t("cancellation.section1.title")}
          </h2>
          <p className="mb-4">{t("cancellation.section1.description")}</p>
          <h3 className="text-xl font-semibold font-orbitron mb-2">
            {t("cancellation.section1.subTitle")}
          </h3>
          <p className="mb-6">{t("cancellation.section1.subDescription")}</p>

          <h2 className="text-2xl font-semibold font-orbitron mb-4">
            {t("cancellation.section2.title")}
          </h2>
          <p className="mb-6">{t("cancellation.section2.description")}</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            {(
              t("cancellation.section2.points", { returnObjects: true }) || []
            ).map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>

          <h2 className="text-2xl font-semibold font-orbitron mb-4">
            {t("cancellation.section3.title")}
          </h2>
          <h3 className="text-xl font-semibold font-orbitron mb-2">
            {t("cancellation.section3.digitalTitle")}
          </h3>
          <p className="mb-4">
            {t("cancellation.section3.digitalDescription")}
          </p>
          <h3 className="text-xl font-semibold font-orbitron mb-2">
            {t("cancellation.section3.physicalTitle")}
          </h3>
          <p className="mb-6">
            {t("cancellation.section3.physicalDescription")}
          </p>

          <h2 className="text-2xl font-semibold font-orbitron mb-4">
            {t("cancellation.section4.title")}
          </h2>
          <p className="mb-6">{t("cancellation.section4.description")}</p>

          <h2 className="text-2xl font-semibold font-orbitron mb-4">
            {t("cancellation.section5.title")}
          </h2>
          <p className="mb-6">{t("cancellation.section5.description")}</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            {(
              t("cancellation.section5.points", { returnObjects: true }) || []
            ).map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Cancellation;
