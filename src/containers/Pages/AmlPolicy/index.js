import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

// `'` can be escaped with `&apos;`, `&lsquo;`, `&#39;`, `&rsquo;`.eslintreact/no-unescaped-entities

const AmlPolicy = () => {
  const { t } = useTranslation("amlpolicy");
  return (
    <>
      <Helmet>
        <title>AML Policies | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/aml-policies" />
        <meta
          name="description"
          content="Read MST Blockchain’s AML policies for secure transaction monitoring, risk management, and global compliance on India's first Layer 1 platform."
        />
        <meta
          name="keywords"
          content="AML policy, anti-money laundering, risk management, MST Blockchain, secure blockchain, regulatory compliance"
        />
        <meta property="og:title" content="AML Policies | MST Blockchain" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="MST Blockchain’s advanced AML monitoring ensures secure and compliant transactions on Layer 1."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/aml-policies"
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
        <meta name="twitter:title" content="AML Policy | MST Blockchain" />
        <meta
          name="twitter:description"
          content="Keep transactions safe and compliant with MST's AML guidelines."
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
        <p className="mb-4 mt-2 text-sm leading-relaxed text-gray-600">
          {t("intro1")}
        </p>
        <p className="mb-8 text-sm leading-relaxed text-gray-600">
          {t("intro2")}
        </p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section1.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section1.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section2.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section2.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section3.title")}</h2>
        <ul className="list-disc ml-7">
          {(t("section3.points", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section4.title")} </h2>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section4.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section5.title")}</h2>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.para1")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.para2")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.para3")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">
          {t("section5.additionalTitle")}
        </h2>
        <ul className="ml-5 list-disc wmd:ml-8 wlg:ml-10">
          {(t("section5.norms", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <ul className="list-disc ml-5">
          {(t("section5.cscList", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section5.conclusion")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section6.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section6.intro")}</p>
        <ul className="list-disc ml-7">
          {(t("section6.list", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section6.note")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section7.title")} </h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section7.content")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section8.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section8.intro")}</p>
        <ul className="ml-5 list-disc wmd:ml-8 wlg:ml-10">
          {(t("section8.list", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section9.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section9.content")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section10.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section10.intro")}</p>

        <ul className="list-disc ml-7">
          {(t("section10.list", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section10.note")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section11.title")}</h2>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section11.description")}</p>
        <ul className="ml-5 list-disc wmd:ml-8 wlg:ml-10">
          {(t("section11.list", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section12.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section12.intro")}</p>
        <ul className="ml-5 list-disc wmd:ml-8 wlg:ml-10">
          {(t("section12.list", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section12.note")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section13.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section13.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide"> {t("section14.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section14.intro")}</p>
        <ul className="ml-5 list-disc wmd:ml-8 wlg:ml-10">
          {(t("section14.records", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section14.recordDetailsIntro")}</p>
        <ul className="ml-5 list-disc wmd:ml-8 wlg:ml-10">
          {(t("section14.recordDetails", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section14.additionalInfo")}</p>
        <ul className="ml-5 list-disc wmd:ml-8 wlg:ml-10">
          {(t("section14.documents", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>

        <ul className="mb-3 list-disc ml-8">
          {(t("section14.fundDetails", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section14.finalNote")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section15.title")} </h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section15.description")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section16.title")}</h2>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section16.intro")}</p>
        <ul className="ml-5 list-disc wmd:ml-8 wlg:ml-10">
          {(t("section16.list", { returnObjects: true }) || []).map(
            (point, index) => (
              <li key={index} className="mb-4 text-sm leading-relaxed text-gray-600">
                {point}
              </li>
            )
          )}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section16.note1")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section16.note2")}</p>

        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide"> {t("section17.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section17.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section18.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section18.para1")}</p>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section18.para2")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section19.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section19.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section20.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section20.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide"> {t("section21.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section21.description")}</p>
        <h2 className="text-red-600 font-bold uppercase text-lg mb-3 mt-10 font-orbitron tracking-wide">{t("section22.title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{t("section22.description")}</p>
        </div>
      </section>
    </>
  );
};

export default AmlPolicy;
