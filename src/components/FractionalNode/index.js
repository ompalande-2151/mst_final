import React from "react";
import HeroSection from "./HeroSection";
import RewardsSection from "./RewardsSection";
import WhyFractionalSection from "./WhyFractionalSection";
import TechnicalBarriersSection from "./TechnicalBarriersSection";
import SecureFractionSection from "./SecureFractionSection";
import { Helmet } from "react-helmet";

const FractionalNode = () => {
  return (
    <>
      <Helmet>
        <title>Fractional Node Ownership | MST Blockchain</title>
        <link
          rel="canonical"
          href="https://mstblockchain.com/fractional-node"
        />
        <meta
          name="description"
          content="Own a piece of MST Blockchain by acquiring fractional node ownership—no hardware required, earn validator rewards, and support secure decentralization."
        />
        <meta
          name="keywords"
          content="fractional node ownership, validator rewards, decentralized network, MST Blockchain, Layer 1 blockchain, sustainable participation"
        />
        <meta
          property="og:title"
          content="Fractional Node Ownership | MST Blockchain"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Enable access to validator rewards and decentralization via fractional node participation."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/fractional-node"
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
          content="Fractional Node Ownership | MST Blockchain"
        />
        <meta
          name="twitter:description"
          content="Join MST Blockchain as a fractional validator—easy, secure, and rewarding."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>
      <section>
        <HeroSection />
        <RewardsSection />
        <WhyFractionalSection />
        <TechnicalBarriersSection />
        <SecureFractionSection />
      </section>
    </>
  );
};

export default FractionalNode;
