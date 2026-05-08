import React from "react";
import HeroSection from "./HeroSection";
import CoinSupplySection from "./CoinSupplySection";
import WalletSection from "./WalletSection";
import ValidatorSection from "./ValidatorSection";
import BurnEventsSection from "./BurnEventsSection";
import ComplianceSection from "./ComplianceSection";
import VerifySection from "./VerifySection";
import MstValidatorPriceSection from "./MstValidatorSection";
import { Helmet } from "react-helmet";

const Transparency = () => {
  return (
    <>
      <Helmet>
        <title>Transparency & Trust | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/transparency" />
        <meta
          name="description"
          content="MST Blockchain enables real-time, tamper-proof transparency for all transactions and fractional ownership using public, verifiable ledgers."
        />
        <meta
          name="keywords"
          content="MST Blockchain, transparency, public blockchain, secure data, verifiable transactions, asset protection"
        />
        <meta property="og:title" content="Transparency | MST Blockchain" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Track transparent and secure blockchain records live on MST Chain."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/transparency"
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
        <meta name="twitter:title" content="Transparency | MST Blockchain" />
        <meta
          name="twitter:description"
          content="Full live transparency for enterprise, retail, and users. Verify ownership and transactions publicly."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section>
        <HeroSection />
        <CoinSupplySection />
        <WalletSection />
        <ValidatorSection />
        <MstValidatorPriceSection />
        <BurnEventsSection />
        <ComplianceSection />
        <VerifySection />
      </section>
    </>
  );
};

export default Transparency;
