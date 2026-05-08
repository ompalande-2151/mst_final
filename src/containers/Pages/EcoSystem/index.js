import React from "react";
import TopSection from "./TopSection";
import EcosystemPartnerSection from "./EcosystemPartnerSection";
import PowerYourPlatformSection from "./PowerYourPlatformSection";
import FutureBuiltSection from "./FutureBuiltSection";
import TrustAndMutualBenefitsSection from "./TrustAndMurtualBenefitsSection";
import { Helmet } from "react-helmet";

const EcoSystem = () => {
  return (
    <>
      <Helmet>
        {/* HTML Meta Tags */}
        <title>Ecosystem | MST Blockchain</title>
        <meta name="title" content="Ecosystem | MST Blockchain" />
        <meta
          name="description"
          content="Explore the MST Blockchain ecosystem, where validators, developers, dApps, enterprises, and token holders work together to build a secure, decentralized future."
        />

        {/* Facebook Meta Tags */}
        <meta property="og:url" content="https://mstblockchain.com/ecosystem" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Ecosystem | MST Blockchain" />
        <meta
          property="og:description"
          content="Explore the MST Blockchain ecosystem, where validators, developers, dApps, enterprises, and token holders work together to build a secure, decentralized future."
        />
        <meta
          property="og:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
        <meta
          property="og:logo"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="mstblockchain.com" />
        <meta
          property="twitter:url"
          content="https://mstblockchain.com/ecosystem"
        />
        <meta name="twitter:title" content="Ecosystem | MST Blockchain" />
        <meta
          name="twitter:description"
          content="Explore the MST Blockchain ecosystem, where validators, developers, dApps, enterprises, and token holders work together to build a secure, decentralized future."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section className="">
        <TopSection />
        <EcosystemPartnerSection />
        <FutureBuiltSection />
        <PowerYourPlatformSection />
        <TrustAndMutualBenefitsSection />
      </section>
    </>
  );
};

export default EcoSystem;
