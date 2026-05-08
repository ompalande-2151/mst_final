import React from "react";
import {
  HeroSectionCommunity,
  WhyPartOf,
  WaysYouCan,
  BuildsTogether,
  WhatYouFind,
  OpportunitiesSection
} from "../../components";
import { Helmet } from "react-helmet";

function Community() {
  return (
    <>
      <Helmet>
        <title>Community | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/community" />
        <meta
          name="description"
          content="Join MST Blockchain’s vibrant global community—developers, node holders, innovators, and advocates for decentralized futures."
        />
        <meta
          name="keywords"
          content="MST Blockchain community, decentralized governance, Web3 advocates, blockchain ecosystem, India Layer 1"
        />
        <meta property="og:title" content="Community | MST Blockchain" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Connect, share, and collaborate with blockchain enthusiasts and professionals in MST’s global community."
        />
        <meta property="og:url" content="https://mstblockchain.com/community" />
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
        <meta name="twitter:title" content="Blockchain Community | MST" />
        <meta
          name="twitter:description"
          content="Engage with India's first Layer 1 blockchain community for learning, events, and development."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <div>
        <HeroSectionCommunity />
        <WhyPartOf />
        <WaysYouCan />
        <OpportunitiesSection />
        <BuildsTogether />
        <WhatYouFind />
      </div>
    </>
  );
}

export default Community;
