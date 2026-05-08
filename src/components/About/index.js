import React from "react";
import HeroSection from "./HeroSection";
import Founders from "./Founders";
import OurBeliefs from "./OurBeliefs";
// import Legal from "./Legal";
import KnowledgeHub from "./KnowledgeHub";
import CommunityEngagement from "./CommunityEngagement";
import { Helmet } from "react-helmet";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/about-mst" />
        <meta
          name="description"
          content="MST Blockchain’s mission is accelerating blockchain adoption through decentralized solutions, innovative technology, and sustainable growth in India and beyond."
        />
        <meta
          name="keywords"
          content="About MST Blockchain, Layer 1 platform India, decentralized technology, blockchain adoption, enterprise blockchain"
        />
        <meta property="og:title" content="About Us | MST Blockchain" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Visionaries, developers, and innovators committed to making blockchain accessible for all."
        />
        <meta property="og:url" content="https://mstblockchain.com/about-mst" />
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
        <meta name="twitter:title" content="About MST Blockchain" />
        <meta
          name="twitter:description"
          content="Learn why MST Blockchain leads Layer 1 infrastructure in India."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>
      <section>
        <HeroSection />
        <Founders />
        <OurBeliefs />
        {/* <Legal /> */}
        <KnowledgeHub />
        <CommunityEngagement />
      </section>
    </>
  );
};

export default About;
