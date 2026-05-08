import React from "react";
import HeroSection from "./HeroSection";
import BackboneSection from "./BackboneSection";
import StakedAuthoritySection from "./StakedAuthoritySection";
import StepsSection from "./StepsSection";
import ParticipateSection from "./ParticipateSection.js";
import TrustSection from "./TrustSection";
import { Helmet } from "react-helmet";

const BlockValidationProcess = () => {
  return (
    <>
      <Helmet>
        <title>Block Validation Process | MST Blockchain</title>
        <link
          rel="canonical"
          href="https://mstblockchain.com/block-validation-process"
        />
        <meta
          name="description"
          content="Explore how MST Blockchain ensures rapid, secure, and decentralized block validation using Proof of Staked Authority on India's first Layer 1 blockchain platform."
        />
        <meta
          name="keywords"
          content="block validation, Proof of Staked Authority, Layer 1 blockchain, MST Blockchain, decentralized validation, secure transactions, validator rewards, network integrity"
        />
        <meta
          property="og:title"
          content="Block Validation Process | MST Blockchain"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Discover MST Blockchain's robust block validation protocol, guaranteeing secure and efficient transactions powered by decentralized validators."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/block-validation-process"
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
          content="Block Validation | MST Blockchain"
        />
        <meta
          name="twitter:description"
          content="Validating blocks through decentralized POSA for speed, security, and enterprise trust."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section>
        <HeroSection />
        <BackboneSection />
        <StakedAuthoritySection />
        <StepsSection />
        <ParticipateSection />
        <TrustSection />
      </section>
    </>
  );
};

export default BlockValidationProcess;
