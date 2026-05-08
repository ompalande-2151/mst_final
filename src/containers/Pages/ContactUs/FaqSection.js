import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { reactIcons } from "../../../utils/icons";
import { getImageUrl } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

// const faqData = [
//   {
//     question: "What is MST Blockchain?",
//     answer:
//       "MST Blockchain is India’s 1st Layer-1 blockchain, a secure and decentralized platform designed to facilitate fast, transparent, and reliable digital transactions, making blockchain technology accessible for individuals and businesses."
//   },
//   {
//     question: "Is MST Blockchain secure?",
//     answer:
//       "Yes. MST Blockchain is built with advanced cryptographic algorithms and decentralized validation, ensuring that all transactions are secure, tamper-proof, and resistant to hacks."
//   },
//   {
//     question: "How do I create a wallet?",
//     answer:
//       "To use MST, you need a compatible crypto wallet. You can connect an existing wallet such as MetaMask or Trust Wallet."
//   },
//   {
//     question: "Can I transfer MST tokens to another wallet?",
//     answer:
//       "Yes, MST tokens can be transferred to any supported wallet address. Make sure you copy the correct address to avoid transaction loss."
//   },
//   {
//     question: "How does MST Blockchain ensure compliance?",
//     answer:
//       "MST integrates KYC/AML guidelines and transparent transaction monitoring to meet regulatory standards while maintaining user privacy."
//   },
//   {
//     question: "What makes MST different from other blockchains?",
//     answer:
//       "MST focuses on speed, low transaction fees, scalability, and eco-friendly consensus mechanisms, making it more efficient and practical for real-world use cases."
//   },
//   {
//     question: "Where can I get support if I face issues?",
//     answer:
//       "You can reach out to our support team via the Contact Us page, Customer Support, or by emailing at support@mstblockchain.com"
//   }
// ];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  const { t } = useTranslation("contact");

  const rawFaqData = t("contactPage.faqPage.items", {
    returnObjects: true,
    defaultValue: [],
  });
  const faqData = Array.isArray(rawFaqData) ? rawFaqData : [];
  // const faqData = t("contactPage.faqPage.items", { returnObjects: true }) || [];

  return (
    <section
      id="contact-details"
      className="relative bg-cover bg-no-repeat bg-bottom z-30 overflow-hidden"
      style={{
        backgroundImage: `url(${getImageUrl("/images/contact/faq-bg.png")})`,
      }}
    >
      <div className="relative px-5 lg:px-10 2xl:px-0 py-10 md:py-20 min-h-screen max-w-[1600px] mx-auto flex flex-col items-start justify-center">
        <h2
          data-aos="fade-right"
          className="font-orbitron font-normal text-[#878C91] font-new-38"
        >
          {t("contactPage.faqPage.headingBadge")}
        </h2>
        <p
          data-aos="fade-right"
          className="font-orbitron font-bold text-white font-new-48 mb-4 md:mb-20"
        >
          {t("contactPage.faqPage.headingTitle")}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center">
          <div data-aos="fade-right">
            {faqData?.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`border text-white border-white/60 p-5 rounded-[18px] mb-6 ${
                    isActive && ""
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className={`flex items-center justify-between w-full text-left font-semibold text-lg ${
                      isActive && "mb-4"
                    } `}
                  >
                    <h4 className="font-new-20 font-touche font-semibold">
                      {" "}
                      {item?.question}
                    </h4>
                    <span className="font-new-20 font-touche font-semibold">
                      {isActive ? reactIcons.minus : reactIcons.plus}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="content"
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                          open: { height: "auto", opacity: 1 },
                          collapsed: { height: 0, opacity: 0 },
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className=" text-12 md:text-14 lg:text-[16px] font-touche font-medium text-white">
                          {item?.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <div data-aos="fade-left" className="flex items-center">
            {/* <div className="w-[820px] h-[400px] sm:h-[450px] md:h-[500px] lg:h-[614px]">
              <iframe
                title="Masterstroke Technosoft Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4663.143609242132!2d73.79431879573488!3d18.635322539441106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b92d986822d9%3A0x13b0437cbf911d4a!2sKohinoor%20World%20Towers!5e0!3m2!1sen!2sin!4v1754548558186!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="border-0 w-full h-full"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div> */}
            <img
              loading="lazy"
              src="/images/contact/faq.png"
              alt="faq"
              className="mb-6"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
