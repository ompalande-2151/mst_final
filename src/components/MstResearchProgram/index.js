import React from "react";
import HeroSection from "./HeroSection";
import WhatWeFocus from "./WhatWeFocus";
import WhoCanJoin from "./WhoCanJoin";
import ProgramBenefits from "./ProgramBenefits";
import HowItWorks from "./HowItWorks";
import WhyJoin from "./WhyJoin";
import { Helmet } from "react-helmet";

const MstResearchProgram = () => {
  return (
    <>
      <Helmet>
        <title>MST Research Program | MST Blockchain</title>
        <link
          rel="canonical"
          href="https://mstblockchain.com/mst-research-program"
        />
        <meta
          name="description"
          content="MST Blockchain Research Program drives innovation, academic engagement, and technical excellence within India’s leading Layer 1 blockchain network."
        />
        <meta
          name="keywords"
          content="MST Blockchain research, Layer 1 technology India, technical development, academic innovation"
        />
        <meta
          property="og:title"
          content="MST Research Program | MST Blockchain"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Join MST Blockchain research for grants, projects, and community knowledge growth."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/mst-research-program"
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
        <meta name="twitter:title" content="MST Research Program" />
        <meta
          name="twitter:description"
          content="Academic and technical research opportunities on MST Blockchain."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section>
        <HeroSection />
        <WhatWeFocus />
        <WhoCanJoin />
        <ProgramBenefits />
        <HowItWorks />
        <WhyJoin />
      </section>
    </>
  );
};

export default MstResearchProgram;
