import React from "react";
import HeroSection from "./HeroSection";
import AmbassadorList from "./AmbassadorList";
import WhyJoin from "./WhyJoin";
import HowItWorks from "./HowItWorks";
import { Helmet } from "react-helmet";

const Ambassdor = () => {
  return (
    <>
      <Helmet>
        <title>Ambassador Programme | MST Blockchain</title>
        <link
          rel="canonical"
          href="https://mstblockchain.com/ambassador-programme"
        />
        <meta
          name="description"
          content="Become a MST Blockchain Ambassador: Grow the ecosystem, earn rewards, and lead Web3 adoption in India’s Layer 1 blockchain."
        />
        <meta
          name="keywords"
          content="ambassador program, MST advocacy, Layer 1 blockchain India, Web3 leaders, community rewards"
        />
        <meta
          property="og:title"
          content="Ambassador Programme | MST Blockchain"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Lead MST Blockchain advocacy, outreach, and education as a rewarded ambassador."
        />
        <meta
          property="og:url"
          content="https://mstblockchain.com/ambassador-programme"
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
          content="Ambassador Programme | MST Blockchain"
        />
        <meta
          name="twitter:description"
          content="Apply to join MST Blockchain’s global ambassador ecosystem today."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>
      <section>
        <HeroSection />
        <AmbassadorList />
        <WhyJoin />
        <HowItWorks />
      </section>
    </>
  );
};

export default Ambassdor;
