import React from "react";
import HeroSection from "./HeroSection";
import ChainBuilders from "./ChainBuilders";
import OurGrantProgram from "./OurGrantProgram";
import RedefineSection from "./RedefineSection";
import { Helmet } from "react-helmet";

const BuildOnMST = () => {
  return (
    <>
      <Helmet>
        <title>Build With MST | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/build-with-mst" />
        <meta
          name="description"
          content="Develop next-gen Web3 projects on MST Blockchain using EVM compatibility, API support, and developer grants. Join India's most innovative blockchain ecosystem."
        />
        <meta
          name="keywords"
          content="build on MST, developer grants, API support, EVM tools, Web3 innovation, MST Blockchain, Layer 1 platform"
        />
        <meta property="og:title" content="Build With MST | MST Blockchain" />
        <meta
          property="og:description"
          content="ChainBuilder program, APIs, and grants: MST Blockchain empowers developers and innovators for Web3."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/build-with-mst"
        />
        <meta property="og:type" content="website" />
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
          content="Web3 Builder Grants | MST Blockchain"
        />
        <meta
          name="twitter:description"
          content="Start building advanced decentralized applications with MST Blockchain support."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section>
        <HeroSection />
        <ChainBuilders />
        <OurGrantProgram />
        <RedefineSection />
      </section>
    </>
  );
};

export default BuildOnMST;
