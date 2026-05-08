import React from "react";
import {
  FaRocket,
  FaCode,
  FaCoins,
  FaNetworkWired,
  FaGlobe,
} from "react-icons/fa";
import { reactIcons } from "../../../utils/icons";
import { Link } from "react-router-dom";

export default function DecentralizedPath() {
  const steps = [
    {
      title: "Learn to Build",
      icon: <FaRocket />,
      link: "https://docs.soliditylang.org/en/v0.8.30/",
      desc: "Access documentation, starter templates, and tutorials designed to get you coding fast.",
    },
    {
      title: "Get Testnet Coins",
      icon: <FaCoins />,
      link: "https://faucet.mstblockchain.com/",
      desc: "Use our Faucet to receive MST testnet coins—enough to deploy, iterate, and simulate real-world conditions.",
    },
    {
      title: "Deploy to Testnet",
      icon: <FaNetworkWired />,
      link: "https://mstblockchain.com/blog-details/deploying-smart-contract-on-mst-blockchain",
      desc: "Push your smart contracts and dApp logic onto MST Testnet. Validate logic, performance, and interactions with live nodes.",
    },
    {
      title: "Ship to Mainnet",
      icon: <FaGlobe />,
      link: "https://mstblockchain.com/blog-details/deploying-smart-contract-on-mst-blockchain",
      desc: "Once tested, you’re ready to go live. Deploy seamlessly to the MST Mainnet and make your work available to the world.",
    },
  ];

  const grants = [
    {
      title: "initGrant()",
      amount: "Up to $50,000.00",
      desc: "For developers initiating new ideas, side projects, or experimental protocols.",
      link: "https://docs.google.com/forms/d/1DOX2kzNRxYmNuA8URD3LeVJl5QTRspvOcuqmNvfkpKQ/edit",
    },
    {
      title: "buildGrant()",
      amount: "Up to $100,000.00",
      desc: "For projects that have moved beyond proof-of-concept. Ideal for testnet-ready applications.",
      link: "https://docs.google.com/forms/d/18P04X_WSBgqOxjr5Era3hH8Q2ejDMs6disV6u5u06yk/edit",
    },
    {
      title: "scaleGrant()",
      amount: "Up to $500,000.00",
      desc: "Reserved for production-ready systems and mature teams. Prioritizes high-throughput dApps.",
      link: "https://docs.google.com/forms/d/1DC1vwBGkdb5dr3UUTC9sxm0AQeD8lUE-i0cRMehEWFA/edit",
    },
  ];

  return (
    <>
      <section className="bg-[linear-gradient(78.79deg,#720000_-18.84%,#000000_30.39%)]">
        <div className="bg-[linear-gradient(78.79deg,#720000_-18.84%,#000000_30.39%)] md:py-12 px-4 md:px-0 shadow-xl py-6 w-full">
          <h1 className="font-adLam mt-16 mx-auto mb-5 font-normal text-white text-center text-[34px]  leading-[42px] md:text-[56px] md:leading-[74px]">
            Build On MST Chain
          </h1>
          <div className="max-w-5xl text-center mx-auto">
            <p className=" text-white text-lg md:text-xl leading-[30px] font-ABeeZee mb-6">
              Ship faster, smarter — MST Chain’s developer-first protocols cut
              complexity, not possibilities. From testnet to mainnet, your dApp
              is live in record time.
            </p>
          </div>
        </div>
        <div className=" text-gray-900 min-h-screen p-6 md:p-8">
          {/* Hero */}

          <div className="text-center max-w-3xl md:mt-6 mt-0  mx-auto mb-12">
            <h1 className="font-adLam mx-auto mb-5 font-normal text-primary-200 text-center text-[34px]  leading-[42px] md:text-[56px] md:leading-[74px]">
              Chain Builders
            </h1>
            <h3 className="font-generalSans text-white text-20  md:text-22 font-semibold   mb-6">
              The MST Blockchain Grant Program for Web3 Engineers
            </h3>
            <p className=" text-[#747373] text-lg md:text-xl font-ABeeZee mb-6">
              ChainBuilders is MST Blockchain’s flagship grant initiative,
              designed to back developers building decentralized applications,
              tools, and infrastructure on MST. Grants are awarded based on
              technical depth, architectural coherence, and relevance to the MST
              ecosystem.
            </p>

            <Link
              to="/build-with-mst"
              className="flex-center group mx-auto mb-20 rounded bg-primary-200 px-4 py-2 text-14 font-bold text-white"
            >
              Explore Now &nbsp;
              <span className="transition-all duration-500 group-hover:translate-x-3">
                {reactIcons.longRight}
              </span>
            </Link>
          </div>

          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-adLam text-center  font-normal text-primary-200 mb-10">
              Our Grant Program's
            </h2>

            <div className="grid md:grid-cols-3 md:mt-14  mt-4 gap-6">
              {grants.map((grant, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-xl transition duration-300"
                >
                  {/* Number Circle */}
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100 text-red-600 font-bold mb-4">
                    {index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-adLam font-normal text-gray-900 mb-1">
                    {grant.title}
                  </h3>

                  {/* Price */}
                  <p className="text-gray-700 font-ABeeZee font-medium mb-3">
                    {grant.amount}
                  </p>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 font-ABeeZee">
                    {grant.desc}
                  </p>

                  {/* Link */}
                  <a
                    href={grant.link}
                    target="_blank"
                    className="text-primary-200 font-medium hover:underline inline-flex items-center gap-1"
                  >
                    Learn more →
                  </a>
                </div>
              ))}
            </div>
            <div className="md:mt-8  mt-6">
              <p className="text-16 md:text-lg font-ABeeZee text-center text-[#747373] mb-6">
                All grants are milestone-driven and technically reviewed by
                MST’s governance and engineering panel.
              </p>
            </div>
          </div>

          {/* Steps */}

          {/* Grants */}
          <div className="max-w-6xl md:mt-20 mt-10 mx-auto">
            <h2 className="text-4xl md:text-5xl font-adLam text-center  font-normal text-primary-200 mb-8">
              Your Path to a Decentralized Future
            </h2>
            <p className=" text-white text-center text-lg mb-10 md:text-xl font-ABeeZee ">
              Follow the steps to build, deploy, and scale your decentralized
              application with ease.
            </p>

            <div className="max-w-4xl mx-auto mt-10 md:mt-14 mb-10">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-6 mb-8 bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition"
                >
                  <div className="text-primary-200 text-3xl flex items-center justify-center">
                    {step.icon}
                  </div>
                  <div>
                    <a
                      href={step.link}
                      target="_blank"
                      className="text-xl md:text-2xl font-adLam font-normal text-gray-900 hover:text-red-600"
                    >
                      {step.title}
                    </a>
                    <p className="text-[#4B4B4B] font-ABeeZee">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
