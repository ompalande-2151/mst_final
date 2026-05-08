import React from "react";
import HeroSection from "./HeroSection";
import RedefineSection from "./RedefineSection";
import JourneySection from "./JourneySection";
import DeploySection from "./DeploySection";
import SmartContractsSection from "./SmartContractsSection";
import FamiliarSection from "./FamiliarSection";
import { Helmet } from "react-helmet";

const Evm = () => {
  return (
    <>
      <Helmet>
        <title>EVM Compatibility | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/evm-blockchain" />
        <meta
          name="description"
          content="MST Blockchain offers full EVM compatibility, empowering Web3 developers to build, migrate, and innovate securely on India's first Layer 1 chain."
        />
        <meta
          name="keywords"
          content="EVM compatibility, Web3 development, MST Blockchain, Solidity, blockchain migration, Layer 1 India"
        />
        <meta
          property="og:title"
          content="EVM Compatibility | MST Blockchain"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Build decentralized apps on MST Blockchain’s EVM compatible Layer 1 platform with full developer support."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/evm-blockchain"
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
        <meta name="twitter:title" content="EVM Blockchain | MST" />
        <meta
          name="twitter:description"
          content="EVM support for smart contracts, tools, and ecosystem flexibility."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section>
        <HeroSection />
        <SmartContractsSection />
        <FamiliarSection />
        <RedefineSection />
        <JourneySection />
        <DeploySection />
      </section>
    </>
  );
};

export default Evm;
