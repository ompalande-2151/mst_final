import React from "react";
import { Helmet } from "react-helmet";
import TopSection from "./TopSection";
import FaqSection from "./FaqSection";

// import ContactDetailsSection from "./ContactDetailsSection";
// import MapSection from "./MapSection";

const ContactUs = () => {
  return (
    <>
      <Helmet>
        {/* HTML Meta Tags */}
        <title>Contact Us | MST Blockchain</title>
        <meta name="title" content="Contact Us | MST Blockchain" />
        <meta
          name="description"
          content="Get in touch with MST Blockchain for partnership inquiries, technical support, or general questions."
        />

        {/* Facebook Meta Tags */}
        <meta property="og:url" content="https://mstblockchain.com/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact Us | MST Blockchain" />
        <meta
          property="og:description"
          content="Get in touch with MST Blockchain for partnership inquiries, technical support, or general questions."
        />
        <meta
          property="og:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
        <meta
          property="og:logo"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="mstblockchain.com" />
        <meta
          property="twitter:url"
          content="https://mstblockchain.com/contact"
        />
        <meta name="twitter:title" content="Contact Us | MST Blockchain" />
        <meta
          name="twitter:description"
          content="Get in touch with MST Blockchain for partnership inquiries, technical support, or general questions."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      </Helmet>

      <section className="">
        <TopSection />
        {/* <ContactDetailsSection /> */}
        <FaqSection />
        {/* <MapSection /> */}
      </section>
    </>
  );
};

export default ContactUs;
