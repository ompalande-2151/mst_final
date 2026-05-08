import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
// `'` can be escaped with `&apos;`, `&lsquo;`, `&#39;`, `&rsquo;`.eslintreact/no-unescaped-entities

const Privacy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | MST Blockchain</title>
        <link rel="canonical" href="https://mstblockchain.com/privacy" />
        <meta
          name="description"
          content="Read MST Blockchain’s privacy policy to understand how your data is handled, protected, and kept confidential in our Layer 1 decentralized ecosystem."
        />
        <meta
          name="keywords"
          content="privacy policy, data protection, MST Blockchain, user privacy, secure blockchain, Layer 1 platform"
        />
        <meta property="og:title" content="Privacy Policy | MST Blockchain" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="How MST Blockchain guarantees user data privacy, encryption, and control in decentralized infrastructure."
        />
        <meta property="og:url" content="https://mstblockchain.com/privacy" />
        <meta property="og:site_name" content="MST Blockchain" />
        <meta
          property="og:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066g"
        />
        <meta
          property="og:logo"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Privacy Policy | MST Blockchain" />
        <meta
          name="twitter:description"
          content="Your privacy, security, and control are MST Blockchain priorities."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section className="container py-24 page-light-theme">
        <h2 className="mt-5 text-20 leading-9 wlg:mt-10 wlg:text-[30px] wlg:leading-[48px]">
          MST Blockchain
        </h2>
        <h1 className="text-[28px] font-bold wlg:text-[36px] wlg:leading-[68px]">
          Privacy Policy
        </h1>
        <p className="mb-3 text-14 leading-[32px] text-[#00000073] wlg:mb-7 wlg:text-20">
          Effective Date: 1st Oct 2024
        </p>
        <p className="p-para-1">
          At Masterstroke Technosoft Private Limited. (&quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;), your privacy and the security of
          your personal information are of utmost importance. This Privacy
          Policy outlines the ways we collect, use, protect, and disclose your
          information, as well as your rights under applicable data protection
          laws, including the General Data Protection Regulation (GDPR). By
          using our website (
          <Link to={"/"} className="p-para-1-span">
            {" "}
            https://mstblockchain.com/{" "}
          </Link>
          ) and engaging with our services, you consent to the practices
          outlined in this Privacy Policy.
        </p>
        <h4 className="mb-2 text-16 font-semibold text-[#021733]">
          1. Information We Collect
        </h4>
        <h4 className="mb-2 text-16 font-semibold text-[#021733]">
          1.1 Information You Provide Directly
        </h4>
        <p className="p-para-1 mb-2">We collect information when you:</p>
        <ul className="ml-3 list-disc text-[#555555]">
          <li>
            Visit our website or engage with our services, this includes contact
            details like your name, email address, and any other information you
            provide to receive updates or inquire about our Project.
          </li>
          <li>
            We collect payment information, wallet addresses, and transaction
            details necessary to facilitate and record your purchase.
          </li>
        </ul>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          1.2 Automatically Collected Information
        </h4>
        <p className="p-para-1 mb-2">
          When you interact with our website, we automatically gather technical
          information:
        </p>
        <ul className="ml-3 list-disc text-[#555555]">
          <li className="font-medium text-black">Device and Usage Data</li>
          <li className="mb-3 list-none">
            We collect information about your device, browser type, IP address,
            and usage patterns on our website. This data helps us analyze
            traffic and enhance your browsing experience.
          </li>
          <li className="font-medium text-black">
            Cookies and Tracking Technologies
          </li>
          <li className="list-none">
            Our website uses cookies to remember your preferences, optimize
            functionality, and analyze website performance. You can manage
            cookies in your browser settings. For more on our cookie usage,
            Please see our cookie policy
          </li>
        </ul>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          1.3 Information from Third Parties
        </h4>
        <p className="p-para-1">
          To comply with regulatory requirements, we may obtain additional data
          through third-party providers for KYC (Know Your Customer) and AML
          (Anti-Money Laundering) purposes, where applicable.
        </p>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          2. Purpose and Legal Basis for Data Processing
        </h4>
        <p className="p-para-1 mb-2">
          We process personal data under several legal bases outlined by GDPR:
        </p>
        <ul className="ml-3 list-disc text-[#555555]">
          <li>
            Processing is necessary to fulfill our obligations when you purchase
            Nodes or access our services.
          </li>
          <li>
            We may process your data to comply with legal and regulatory
            requirements, including AML and KYC regulations.
          </li>
          <li>
            We may use your data to improve website functionality, analyze user
            trends, and enhance security. Our legitimate interests include
            protecting the security of our services and improving our offerings.
          </li>
          <li>
            For optional marketing communications, we rely on your explicit
            consent. You can withdraw consent at any time by contacting us or
            using the unsubscribe option in our communications.
          </li>
        </ul>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          3. How We Use Your Information
        </h4>
        <p className="p-para-1 mb-2">We use the information we collect to:</p>
        <ul className="ml-3 list-disc text-[#555555]">
          <li>
            Facilitate the purchase and management of Nodes and access to the
            MST Blockchain network.
          </li>
          <li>
            Enhance our website, optimize user experience, and analyze site
            performance.
          </li>
          <li>
            Ensure compliance with legal and regulatory obligations (e.g.,
            AML/KYC compliance).
          </li>
          <li>
            Respond to inquiries, provide customer support, and inform you about
            project updates.
          </li>
          <li>
            Send marketing communications if you have consented to receive them.
            You may opt out at any time.
          </li>
        </ul>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          4. Sharing and Disclosure of Your Information
        </h4>
        <p className="p-para-1 mb-2">
          We are committed to safeguarding your privacy and do not sell or trade
          your personal information. However, we may share data in the following
          cases:
        </p>
        <ul className="ml-3 list-disc text-[#555555]">
          <li>
            Third-party partners who assist us with operations such as payment
            processing and regulatory compliance may access necessary data.
            These providers are contractually obligated to protect your
            information and use it solely for the services they provide.
          </li>
          <li>
            We may disclose your data to regulatory authorities or legal
            entities as required to comply with laws, regulations, or legal
            proceedings.
          </li>
          <li>
            In the event of a merger, acquisition, or asset sale, your personal
            data may be transferred to the new entity under similar privacy
            safeguards.
          </li>
        </ul>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          5. Data Security Measures
        </h4>
        <p className="p-para-1">
          We implement industry-standard measures to protect your data,
          including encryption, secure servers, and access controls. While we
          take these precautions, it is important to note that blockchain
          technology is inherently public. As such, transactions on the
          blockchain are immutable and visible to all network participants. We
          strongly advise Node purchasers to protect their private keys, as loss
          or compromise of keys can result in a loss of Node access, for which
          we are not liable.
        </p>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          6. International Data Transfers
        </h4>
        <p className="p-para-1">
          Your information may be stored or processed outside of your country of
          residence, including in jurisdictions outside the European Economic
          Area (EEA). We ensure that international transfers meet GDPR standards
          by using mechanisms such as Standard Contractual Clauses or equivalent
          safeguards to protect your data.
        </p>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          7. Data Retention
        </h4>
        <p className="p-para-1">
          We retain personal data only for as long as necessary to fulfill the
          purposes for which it was collected, or as required by applicable laws
          and regulations. Once your information is no longer necessary, we will
          securely delete or anonymize it.
        </p>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          8. Your Rights Under GDPR
        </h4>
        <p className="p-para-1 mb-2">
          Under the GDPR, users in the EEA have specific rights regarding their
          data. These rights include:
        </p>
        <ul className="ml-3 list-disc text-[#555555]">
          <li>Request access to your personal data and obtain a copy of it</li>
          <li>Correct inaccurate or incomplete information.</li>
          <li>Request deletion of your data, subject to legal obligations.</li>
          <li>
            Request that we limit the processing of your data under certain
            conditions.
          </li>
          <li>
            Receive your data in a structured format for transfer to another
            data controller.
          </li>
          <li>
            Object to the processing of your data, where we rely on legitimate
            interests.
          </li>
          <li>
            For processing based on consent (e.g., marketing), you may withdraw
            consent at any time.
          </li>
        </ul>
        <p className="p-para-1">
          To exercise these rights, please contact us at{" "}
          <button
            type="button"
            className="p-para-1-span"
            onClick={(e) => {
              window.location.href = "mailto:support@mstblockchain.com.";
              e.preventDefault();
            }}
          >
            support@mstblockchain.com.
          </button>
          We respond to all requests in compliance with GDPR timelines.
        </p>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          9. Global Standards Adherence
        </h4>
        <p className="p-para-1">
          This Privacy Policy has been formulated in accordance with the
          prevailing regulations and laws of the India. We are committed to
          upholding the highest standards of data protection and privacy for our
          users. In addition to complying with Indian laws, we recognize the
          importance of adhering to global privacy standards.
        </p>
        <p className="p-para-1">
          For residents of the European Union (EU), our practices align with the
          General Data Protection Regulation (GDPR), which establishes stringent
          guidelines for the processing and protection of personal data. For
          residents of the United States of America (USA), we adhere to the
          standards set forth by the California Consumer Privacy Act (CCPA) and
          other relevant regulations applicable to data privacy in the United
          States.For residents of UAE, we adhere to Constitution of the UAE
          (Federal Law 1 of 1971) Crimes and Penalties Law (Federal Law 31 of
          2021, abrogating Federal Law 3 of 1987) Federal Decree Law No. 34 of
          2021 on Combatting Rumors and Cybercrimes and other relevant
          regulations applicable to data privacy applicable in the region.
        </p>
        <p className="p-para-1">
          By utilizing our services, users from different regions implicitly
          consent to the terms outlined in this Privacy Policy, acknowledging
          the specific provisions tailored to their respective jurisdictions. We
          are committed to continually monitoring and updating our practices to
          ensure ongoing compliance with evolving global privacy standards.
        </p>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          12. Cookies and Tracking Technologies
        </h4>
        <p className="p-para-1">
          Our website uses cookies and similar technologies to enhance user
          experience, personalize content, and analyze site performance. You may
          disable cookies in your browser settings, but this may impact your
          ability to access certain features of our website.
        </p>
        <p className="p-para-1">
          For detailed information on how we use cookies, please see our Cookie
          Policy.
        </p>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          13. Updates to This Privacy Policy
        </h4>
        <p className="p-para-1">
          We may periodically update this Privacy Policy to reflect changes in
          our practices or legal requirements. Any updates will be posted on our
          website with a revised effective date. We recommend reviewing the
          policy regularly to stay informed about how we protect your
          information.
        </p>
        <h4 className="mb-2 mt-3 text-16 font-semibold text-[#021733]">
          14. Contact Us
        </h4>
        <p className="p-para-1">
          If you have questions, concerns, or wish to exercise your rights,
          please contact us:
        </p>
        <p className="p-para-1 mb-1 mt-4 text-16 font-bold text-[#021733]">
          Masterstroke Technosoft Private Limited.
        </p>

        <p className="p-para-1 mb-0">
          Kohinoor World Towers, Unit no. 403, Tower 3,
          <br />
          4th floor Old Pune - Mumbai highway,
          <br />
          Opposite Ranka Jewellers, <br />
          Pimpri, Pune, India
          <br />
          PIN: 411018
        </p>
      </section>
    </>
  );
};

export default Privacy;
