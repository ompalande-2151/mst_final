"use client";
import React, { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function FAQSection() {
  const { t } = useTranslation("homepage");
  const [visibleCount, setVisibleCount] = useState(4);
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: t("FAQ_Q_01", "What is MST Blockchain?"),
      a: t("FAQ_A_01", "MST Blockchain (MST) is a public, EVM-compatible Layer 1 blockchain developed by Masterstroke Technosoft. It is designed for high-speed (4000+ TPS), low-cost transactions and supports enterprise, fintech, and supply chain use cases.")
    },
    {
      q: t("FAQ_Q_02", "How do I become a validator on MST?"),
      a: t("FAQ_A_02", "To become a full validator, you need to stake MST tokens and run the necessary node infrastructure. Alternatively, you can participate as a fractional validator through our portal, which requires zero technical setup.")
    },
    {
      q: t("FAQ_Q_03", "Is MST EVM-compatible?"),
      a: t("FAQ_A_03", "Yes, MST is fully compatible with the Ethereum Virtual Machine (EVM). This means developers can easily deploy Solidity-based smart contracts and use familiar tools like Metamask, Remix, and Hardhat.")
    },
    {
      q: t("FAQ_Q_04", "What consensus mechanism does MST use?"),
      a: t("FAQ_A_04", "MST uses Proof of Stake Authority (PoSA), a hybrid mechanism that combines Proof of Stake (PoS) and Proof of Authority (PoA) to deliver both high security and extreme efficiency.")
    },
    {
      q: t("FAQ_Q_05", "What are the transaction fees on MST?"),
      a: t("FAQ_A_05", "Transaction fees on MST are extremely low, often costing only a fraction of a cent. This makes it ideal for frequent transactions, micro-payments, and large-scale decentralized applications.")
    },
    {
      q: t("FAQ_Q_06", "What is the MST mainnet chain ID?"),
      a: t("FAQ_A_06", "The MST Mainnet chain ID is 440. You can add it to your wallet using the network details available on our documentation or portal.")
    },
    {
      q: t("FAQ_Q_07", "What makes MST unique from other blockchains?"),
      a: t("FAQ_A_07", "MST stands out with its combination of high scalability, ultra-low transaction costs, and full EVM compatibility, enabling developers to build efficiently without compromising performance.")
    },
    {
      q: t("FAQ_Q_08", "How can I build on MST?"),
      a: t("FAQ_A_08", "Developers can start building by connecting to our testnet or mainnet RPC endpoints. Our documentation provides comprehensive guides, API references, and sample code to help you get started.")
    },
    {
      q: t("FAQ_Q_09", "Does MST have a grant program?"),
      a: t("FAQ_A_09", "Yes, MST offers a grant program to support developers and startups building high-impact decentralized applications on our network. You can apply through our Ecosystem section.")
    },
    {
      q: t("FAQ_Q_10", "What is the token used on the MST network?"),
      a: t("FAQ_A_10", "The native utility token of the network is MST. it is used for transaction fees, staking, and governance within the ecosystem.")
    },
    {
      q: t("FAQ_Q_11", "Can I bridge assets to MST?"),
      a: t("FAQ_A_11", "Yes, we support bridging assets between MST and other major EVM networks. Our official bridge ensures secure and efficient cross-chain transfers.")
    },
    {
      q: t("FAQ_Q_12", "Where can I see network transactions?"),
      a: t("FAQ_A_12", "You can track all on-chain activity, including blocks, transactions, and addresses, using the MST Explorer (MST Scan).")
    },
    {
      q: t("FAQ_Q_13", "Is MST Blockchain secure?"),
      a: t("FAQ_A_13", "Security is a core priority. MST employs PoSA consensus, regular audits, and advanced cryptographic protocols (including Post-Quantum research) to ensure network integrity.")
    },
    {
      q: t("FAQ_Q_14", "How do I participate in community governance?"),
      a: t("FAQ_A_14", "MST token holders can participate in governance by voting on protocol upgrades and ecosystem proposals through our decentralized governance portal.")
    },
    {
      q: t("FAQ_Q_15", "Who is behind MST Blockchain?"),
      a: t("FAQ_A_15", "MST is developed and maintained by Masterstroke Technosoft, a leading technology firm with deep expertise in blockchain, fintech, and enterprise software solutions.")
    }
  ];

  const showMore = () => setVisibleCount((prev) => prev + 2);
  const showLess = () => setVisibleCount(4);

  return (
    <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 overflow-hidden">
      {/* Soft Red Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-500/10 blur-[120px] rounded-full" />

      <div className="max-w-4xl mx-auto relative z-0">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14 md:mb-20">
          <h2 className="bungee-regular text-3xl sm:text-4xl md:text-6xl leading-tight text-black font-extrabold uppercase">
            {t("FAQ_Title", "Frequently Asked")}{" "}
            <span className="text-red-600">
              {t("FAQ_Subtitle", "Questions")}
            </span>
          </h2>

          <p className="mt-4 sm:mt-6 text-gray-800 text-base sm:text-lg max-w-xl mx-auto">
            {t("FAQ_Desc", "Everything you need to know about the MST ecosystem. Can’t find it? Ask our community.")}
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="flex flex-col md:grid md:grid-cols-2 gap-3 sm:gap-4 items-start">
          {faqs.slice(0, visibleCount).map((item, i) => (
            <div
              key={i}
              className={`group transition-all duration-300 border rounded-xl sm:rounded-2xl p-4 sm:p-6 ${
                openIndex === i
                  ? "bg-red-50 border-red-500 shadow-md"
                  : "bg-white border-gray-200 hover:border-red-300"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between text-left outline-none"
              >
                <span
                  className={`font-semibold text-base sm:text-lg transition-colors ${
                    openIndex === i ? "text-red-500" : "text-black"
                  }`}
                >
                  {item.q}
                </span>

                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openIndex === i
                      ? "rotate-180 text-red-500"
                      : "text-gray-400"
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i
                    ? "max-h-40 mt-4 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-600 leading-relaxed text-sm">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-16 flex flex-col items-center">
          {visibleCount < faqs.length ? (
            <button
              onClick={showMore}
              className="px-8 py-4 bg-red-500 text-white text-sm font-semibold tracking-wide  rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg hover:bg-red-600"
            >
              {t("FAQ_Load_More", "Load More Questions")}
            </button>
          ) : (
            <button
              onClick={showLess}
              className="px-8 py-4 border border-red-500 text-red-500 font-bold rounded-full hover:bg-red-500 hover:text-white transition-all"
            >
              {t("FAQ_Show_Less", "Show Less")}
            </button>
          )}

          <div className="mt-12 flex items-center gap-2 text-gray-500 text-sm">
            <MessageCircle className="w-4 h-4 text-red-500" />
            <span>
              {t("FAQ_Still_Stuck", "Still stuck?")}{" "}
              <a
                href="https://buddy.mstblockchain.com/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                <button className="text-black font-medium hover:underline">
                  {t("FAQ_Chat_With_Us", "Chat with us")}
                </button>
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
