import React from "react";
import {
  Explorersection,
  HeroSection,
  ProductShowcase,
  RedefineFuture,
  Transactions,
  UseCases,
} from "../../../components";
import KeyFeaturesSection from "./KeyFeaturesSection";
import BlogsSection from "./BlogsSection";
// import EmpoweringSection from "./EmpoweringSection";
import VoteWithMstSection from "./VoteWithMstSection";
import TrustAndMutualBenefitsSection from "../EcoSystem/TrustAndMurtualBenefitsSection";
import PublicBlockchain from "../../../components/Home/PublicBlockchain";
import { Helmet } from "react-helmet";
// import FloatingRedirectButton from "./FloatingRedirectButton";
import usePartners from "../../../hooks/usePartners";
import MstBuddy3D from "./MstBuddy3D";
import WhatIsMst from "../../../components/Home/WhatIsMst";
import EcosystemSection from "../../../components/Home/EcosystemSection";
import MSTEventSection from "../../../components/Home/MSTEventSection";
import MSTInstitutional from "../../../components/Home/MSTInstitutional";
import FAQSection from "../../../components/Home/FAQSection";
import BlogSection from "../../../components/Home/BlogCard";


const Home = () => {
  const { data } = usePartners();

  const hasPriorityZero = data?.some(
    (partner) => partner.priority === 1 && partner.publish === 1,
  );
  return (
    <>
      <Helmet>
        <title>MST Blockchain | Next-Gen Layer 1 Blockchain Platform</title>
        <meta
          name="title"
          content="MST Blockchain | Next-Gen Layer 1 Blockchain Platform"
        />
        <meta
          name="description"
          content="MST Blockchain is a sustainable Layer 1 platform offering low-cost solutions, Web3 infrastructure, and decentralized tools for enterprises, retail, and gaming."
        />

        <meta property="og:url" content="https://mstblockchain.com/" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="MST Blockchain | Next-Gen Layer 1 Blockchain Platform"
        />
        <meta
          property="og:description"
          content="MST Blockchain is a sustainable Layer 1 platform offering low-cost solutions, Web3 infrastructure, and decentralized tools for enterprises, retail, and gaming."
        />
        <meta
          property="og:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
        <meta
          property="og:logo"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="mstblockchain.com" />
        <meta property="twitter:url" content="https://mstblockchain.com/" />
        <meta
          name="twitter:title"
          content="MST Blockchain | Next-Gen Layer 1 Blockchain Platform"
        />
        <meta
          name="twitter:description"
          content="MST Blockchain is a sustainable Layer 1 platform offering low-cost solutions, Web3 infrastructure, and decentralized tools for enterprises, retail, and gaming."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>
      <section className="min-h-screen bg-white text-black relative">
        <HeroSection />
        <WhatIsMst />
        <ProductShowcase />

        <UseCases />
        <Explorersection />
        <EcosystemSection />
        <BlogSection />
        <MSTEventSection />
        <MSTInstitutional />
        <FAQSection />

      </section>
    </>
  );
};

export default Home;
