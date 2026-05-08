import React from "react";
import {
  TeamAndPartnersHeroSection,
  FoundingMembers,
  TeamExpertise,
  LegalAdvisors,
  PartnersSection,
} from "../../components";

import { Helmet, HelmetProvider } from "react-helmet-async";
import { useTranslation } from "react-i18next";

function TeamAndPartners() {
  const { t } = useTranslation("teamAndPartners");

  const BankingProviders = [
    {
      name: "Kotak Mahindra Bank",
      logo:
        "/images/teamAndPartners/banking-solution-providers/kotak.png",
    },
    {
      name: "AU Small Finance Bank",
      logo:
        "/images/teamAndPartners/banking-solution-providers/au.png",
    },
  ];

  const TechPartners = [
    {
      name: "Securr",
      logo:
        "/images/teamAndPartners/technology-partners/securr.png",
    },
    {
      name: "GitHub",
      logo:
        "/images/teamAndPartners/technology-partners/github.png",
    },
  ];

  return (
    <HelmetProvider>
      <div id="teamAndPartners">
        <Helmet>
          <title>
            {t("meta.title", "Team and Partners | MST Blockchain")}
          </title>

          <link
            rel="canonical"
            href="https://mstblockchain.com/team-and-partners"
          />

          <meta
            name="description"
            content={t(
              "meta.description",
              "Meet the MST Blockchain team and strategic partners building India’s First Layer 1 platform for decentralized enterprise and Web3 innovation."
            )}
          />

          <meta
            name="keywords"
            content={t(
              "meta.keywords",
              "MST Blockchain team, strategic partners, Layer 1 blockchain India, blockchain developers, enterprise blockchain"
            )}
          />

          <meta
            property="og:title"
            content={t(
              "meta.ogTitle",
              "Team & Partners | MST Blockchain"
            )}
          />

          <meta property="og:type" content="website" />

          <meta
            property="og:description"
            content={t(
              "meta.ogDescription",
              "Get to know the experts and partnerships driving MST Blockchain’s development, innovation, and global reach."
            )}
          />

          <meta
            property="og:url"
            content="https://mstblockchain.com/team-and-partners"
          />

          <meta property="og:site_name" content="MST Blockchain" />

          <meta
            property="og:image"
            content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
          />

          <meta
            name="twitter:title"
            content={t(
              "meta.twitterTitle",
              "Team & Partners | MST Blockchain"
            )}
          />

          <meta
            name="twitter:description"
            content={t(
              "meta.twitterDescription",
              "Meet the MST Blockchain team and strategic collaborators."
            )}
          />
        </Helmet>

        <TeamAndPartnersHeroSection />

        <FoundingMembers />

        <TeamExpertise />

        <LegalAdvisors />

        <PartnersSection
          title={t(
            "partnerSection.bankingSolutionProvidersTitle",
            "Banking Solution Providers"
          )}
          items={BankingProviders}
          bgImage="/images/teamAndPartners/banking-solution-providers/bg.png"
        />

        <PartnersSection
          title={t(
            "partnerSection.technologyPartnersTitle",
            "Technology Partners"
          )}
          items={TechPartners}
          bgGradient="linear-gradient(to right, #450a0a, #000000, #000000)"
        />
      </div>
    </HelmetProvider>
  );
}

export default TeamAndPartners;