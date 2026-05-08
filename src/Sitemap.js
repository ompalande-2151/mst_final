import React from "react";
import { Helmet } from "react-helmet";

// Define your routes
const routes = [
  { url: "/", changefreq: "weekly", priority: 1.0 },
  { url: "/vision", changefreq: "weekly", priority: 0.8 },
  { url: "/about-us", changefreq: "weekly", priority: 0.8 },
  { url: "/partnership", changefreq: "weekly", priority: 0.7 },
  { url: "/ecosystem", changefreq: "weekly", priority: 0.8 },
  { url: "/block-validation-process", changefreq: "weekly", priority: 0.8 },
  { url: "/dao-and-mst-chain", changefreq: "weekly", priority: 0.8 },
  { url: "/fractional-node", changefreq: "weekly", priority: 0.8 },
  { url: "/evm-blockchain", changefreq: "weekly", priority: 0.8 },
  { url: "/ambassador-programme", changefreq: "weekly", priority: 0.7 },
  { url: "/transperancy", changefreq: "weekly", priority: 0.75 },
  { url: "/block-validation", changefreq: "weekly", priority: 0.8 },
  { url: "/dao", changefreq: "weekly", priority: 0.8 },
  { url: "/fractional-validator", changefreq: "weekly", priority: 0.8 },
  { url: "/grant", changefreq: "weekly", priority: 0.8 },
  { url: "/solidity", changefreq: "weekly", priority: 0.8 },
  { url: "/Supply-Chain-Transparency", changefreq: "weekly", priority: 0.7 },
  { url: "/on-chain-certificate", changefreq: "weekly", priority: 0.7 },
  { url: "/tokenized-real-estate", changefreq: "weekly", priority: 0.7 },
  { url: "/NFT-Ticketing", changefreq: "weekly", priority: 0.7 },
  { url: "/Insurance-Automation", changefreq: "weekly", priority: 0.7 },
  { url: "/Carbon-Credit-Tracking", changefreq: "weekly", priority: 0.7 },
  { url: "/Charity-Donations", changefreq: "weekly", priority: 0.7 },
  { url: "/Decentralized-Social-Platforms", changefreq: "weekly", priority: 0.7 },
  { url: "/Decentralized-Voting", changefreq: "weekly", priority: 0.7 },
  { url: "/Digital-Asset-Exchange", changefreq: "weekly", priority: 0.7 },
  { url: "/Digital-Identity-KYC", changefreq: "weekly", priority: 0.7 },
  { url: "/Education-Credentials", changefreq: "weekly", priority: 0.7 },
  { url: "/Enterprise-Workflow-Automation", changefreq: "weekly", priority: 0.7 },
  { url: "/Freelance-Marketplace", changefreq: "weekly", priority: 0.7 },
  { url: "/Gaming-Asset-Ownership", changefreq: "weekly", priority: 0.7 },
  { url: "/Gold-Commodity-Tokenization", changefreq: "weekly", priority: 0.7 },
  { url: "/Healthcare-Records", changefreq: "weekly", priority: 0.7 },
  { url: "/Land-Records", changefreq: "weekly", priority: 0.7 },
  { url: "/Loyalty-Rewards", changefreq: "weekly", priority: 0.7 },
  { url: "/contact", changefreq: "weekly", priority: 0.6 },
  { url: "/Career", changefreq: "weekly", priority: 0.6 },
  { url: "/Protocol", changefreq: "weekly", priority: 0.8 },
  { url: "/upcoming-events", changefreq: "weekly", priority: 0.6 },
  { url: "/past-event", changefreq: "weekly", priority: 0.5 },
  { url: "/validator", changefreq: "weekly", priority: 0.8 },
  { url: "/teams", changefreq: "weekly", priority: 0.6 },
  { url: "/blogs", changefreq: "weekly", priority: 0.9 },
  { url: "/news", changefreq: "weekly", priority: 0.9 },
  { url: "/build-with-mst", changefreq: "weekly", priority: 0.8 },
  { url: "/privacy", changefreq: "weekly", priority: 0.4 },
  { url: "/terms", changefreq: "weekly", priority: 0.4 },
  { url: "/kyc-policies", changefreq: "weekly", priority: 0.4 },
  { url: "/aml-policies", changefreq: "weekly", priority: 0.4 },
  { url: "/community", changefreq: "weekly", priority: 0.7 },
  { url: "/mst-research-program", changefreq: "weekly", priority: 0.7 },
  { url: "/Mst-Academy", changefreq: "weekly", priority: 0.7 },
  { url: "/roadmap", changefreq: "weekly", priority: 0.8 },
  { url: "/solutions/retail-commerce-and-supply-chain", changefreq: "weekly", priority: 0.75 },
  { url: "/solutions/nfts-art-and-culture", changefreq: "weekly", priority: 0.7 },
  { url: "/solutions/decentralized-finance", changefreq: "weekly", priority: 0.75 },
  { url: "/solutions/enterprise-consumer-apps", changefreq: "weekly", priority: 0.7 },
  { url: "/solutions/institution-and-capital-markets", changefreq: "weekly", priority: 0.75 }
];

const Sitemap = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map(
      (route) => `
    <url>
      <loc>${window?.location.origin}${route.url}</loc>
      <changefreq>${route.changefreq}</changefreq>
      <priority>${route.priority}</priority>
    </url>`
    )
    .join("")}
</urlset>`;

  return (
    <Helmet>
      <meta name="sitemap" content={xml} />
    </Helmet>
  );
};

export default Sitemap;
