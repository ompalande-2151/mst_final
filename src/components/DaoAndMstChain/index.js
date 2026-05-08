import React from "react";
import HeroSection from "./HeroSection";
import AutonomousSection from "./AutonomousSection.js";
import GovernanceSection from "./GovernanceSection";
import DecentralizationSection from "./DecentralizationSection";
import DecidedSection from "./DecidedSection";
import VoteSection from "./VoteSection";
import DaoWorksSection from "./DaoWorksSection";
import { Helmet } from "react-helmet";

const DaoAndMstChain = () => {
  return (
    <>
      <Helmet>
        <title>DAO and MST Chain | MST Blockchain</title>
        <link
          rel="canonical"
          href="https://mstblockchain.com/dao-and-mst-chain"
        />
        <meta
          name="description"
          content="Learn how MST Blockchain leverages DAO community governance and fractional node ownership to build India's first Layer 1 decentralized authority chain."
        />
        <meta
          name="keywords"
          content="DAO governance, community blockchain, fractional node ownership, decentralized authority, MST Blockchain, Layer 1 blockchain, governance models"
        />
        <meta
          property="og:title"
          content="DAO and MST Chain | MST Blockchain"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Participate in MST Blockchain governance through DAO and fractional node systems for true decentralization."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/dao-and-mst-chain"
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
        <meta name="twitter:title" content="DAO Governance | MST Blockchain" />
        <meta
          name="twitter:description"
          content="Decentralized community leadership and node ownership on MST."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>
      <section>
        <HeroSection />
        <AutonomousSection />
        <GovernanceSection />
        <DaoWorksSection />
        <DecentralizationSection />
        <DecidedSection />
        <VoteSection />
      </section>
    </>
  );
};

export default DaoAndMstChain;
