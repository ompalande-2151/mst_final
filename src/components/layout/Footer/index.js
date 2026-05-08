// import { socialLinks } from "@/utils/constants";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getImageUrl, imageUrl } from "../../../utils/apiHandlers";
import {
  FaDiscord,
  FaEnvelope,
  FaFacebook,
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaTelegram,
  FaTelegramPlane,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";
import { FaXTwitter } from "react-icons/fa6";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
const Footer = () => {
  const { t } = useTranslation("footer");

  const menuItems = [
    {
      title: t("menu.community.title"),
      items: [
        { text: t("menu.community.items.0"), url: "/community" },
        { text: t("menu.community.items.1"), url: "/transparency" },
        { text: t("menu.community.items.4"), url: "/kyc-policies" },
        { text: t("menu.community.items.5"), url: "/aml-policies" },
        {
          text: t("menu.community.items.6"),
          url: "/mst-research-program",
        },
        { text: t("menu.community.items.7"), url: "/blogs" },
        {
          text: t("menu.community.items.8"),
          url: "https://github.com/mst-chain/whitepaper/blob/main/WHITEPAPER.md",
        },
      ],
    },

    {
      title: t("menu.solutions.title"),

      items: [
        {
          text: t("menu.solutions.items.0"),
          url: "/solutions/retail-commerce-and-supply-chain",
        },
        {
          text: t("menu.solutions.items.1"),
          url: "/solutions/nfts-art-and-culture",
        },
        {
          text: t("menu.solutions.items.2"),
          url: "/solutions/decentralized-finance",
        },
        {
          text: t("menu.solutions.items.3"),
          url: "/solutions/enterprise-consumer-apps",
        },
        {
          text: t("menu.solutions.items.4"),
          url: "/solutions/institution-and-capital-markets",
        },
      ],
    },
    {
      title: t("menu.build.title"),
      items: [
        { text: t("menu.build.items.0"), url: "/contact" },
        {
          text: t("menu.build.items.1"),
          url: "https://faucet.mstblockchain.com/",
        },
        {
          text: t("menu.build.items.2"),
          url: "https://docs.mstblockchain.com/",
        },
        { text: t("menu.build.items.3"), url: "https://mstscan.com/" },
        { text: t("menu.build.items.4"), url: "/build-with-mst" },
        {
          text: t("menu.build.items.5"),
          url: "https://future.forem.com/mst-chain",
        },
        {
          text: t("menu.build.items.6"),
          url: "https://docs.google.com/forms/d/110LC2GOehrGDeeCPFgOn6486kZLekhhZIJd8X7nINO8/edit",
        },
        {
          text: t("menu.build.items.7"),
          url: "/partnership",
        },
      ],
    },
  ];
  // const [email, setEmail] = useState("");

  const handleLinkClick = (item) => {
    if (item.text === "Whitepaper") {
      window?.open(`${item.url}#toolbar=0`, "_blank");
    } else {
      window?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    // Simulate API call
    toast.success("Thank you for subscribing to our newsletter! 🚀");
    setEmail("");
  };

  const handleSendEmail = () => {
    if (email) {
      const recipient = "support@mstblockchain.com";
      window.location.href = `mailto:${recipient}?subject=Subscribe&body=I would like to subscribe using this email: ${email}`;
    } else {
      return;
    }
  };

  return (
    // <section className="relative bg-black md:mt-10">
    //   <div className="mx-auto flex flex-col  justify-center  md:justify-between lg:gap-8 xl:gap-14 py-10 max-w-[1600px] border-box px-4 lg:px-10 lg:flex-row">
    //     <div className="flex w-full flex-col items-center justify-center lg:justify-start mb-10 lg:mb-0 xl:max-w-[250px] lg:max-w-[160px]  ">
    //       <div className="flex flex-col justify-center items-center">
    //         <img
    //           loading="lazy"
    //           className="w-[180px] mb-4"
    //           src="/images/mst-dark-logo.svg"
    //           alt=""
    //         />

    //         <div className="flex text-[#DBDBDB] flex-wrap items-center justify-center gap-[10px]">
    //           <Link to="https://x.com/MSTBlockchain" target="_blank">
    //             <FaXTwitter className="w-[20px] h-[20px]" />
    //             {/* <img
    //               src={getImageUrl("/images/home/twitter-logo-img.png")}
    //               alt="Twitter"
    //             /> */}
    //           </Link>
    //           <Link to="https://www.facebook.com/MSTBlockchain" target="_blank">
    //             <img
    //               loading="lazy"
    //               src={getImageUrl("/images/home/facebook-logo-img.png")}
    //               alt="Facebook"
    //             />
    //           </Link>
    //           <Link
    //             to="https://www.instagram.com/mstblockchain/"
    //             target="_blank"
    //           >
    //             <img
    //               loading="lazy"
    //               src={getImageUrl("/images/home/instagram-logo-img.png")}
    //               alt="Instagram"
    //             />
    //           </Link>
    //           <Link to="https://github.com/mst-chain" target="_blank">
    //             <img
    //               loading="lazy"
    //               src={getImageUrl("/images/home/github-logo-img.png")}
    //               alt="Github"
    //             />
    //           </Link>
    //           <Link
    //             to="https://www.linkedin.com/company/mstblockchain/"
    //             target="_blank"
    //           >
    //             <LiaLinkedin className="w-[25px] h-[25px]" />
    //           </Link>
    //           <Link to="https://t.me/mstblockchainchat" target="_blank">
    //             <FaTelegramPlane className="w-[25px] h-[25px]" />
    //           </Link>

    //           <Link
    //             to="https://www.youtube.com/@MST_Blockchain"
    //             target="_blank"
    //           >
    //             <FaYoutube className="w-[25px] h-[25px]" />
    //           </Link>
    //           <Link to="https://t.me/mstblockchainchat" target="_blank">
    //             <FaTelegram className="w-[25px] h-[25px]" />
    //           </Link>
    //           <Link to="https://discord.gg/j9tpGjn2Zv" target="_blank">
    //             <FaDiscord className="w-[20px] h-[20px]" />
    //             {/* <img
    //               src={getImageUrl("/images/home/twitter-logo-img.png")}
    //               alt="Twitter"
    //             /> */}
    //           </Link>
    //         </div>
    //       </div>
    //     </div>
    //     <div className="grid md:grid-cols-3 grid-cols-2 gap-4   flex-1 w-full mb-10 lg:mb-0">
    //       {menuItems.map((menu, index) => {
    //         return (
    //           <ul key={index} className="flex flex-col">
    //             <h4 className="mb-7 text-16 font-orbitron font-normal leading-[24px] text-white">
    //               {menu.title}
    //             </h4>
    //             {menu.items.map((item, idx) => {
    //               return (
    //                 <li
    //                   key={idx}
    //                   className="mb-4 text-[14px] font-normal text-white"
    //                 >
    //                   {item.url.startsWith("http") ? (
    //                     <a
    //                       href={item.url}
    //                       target="_blank"
    //                       rel="noopener noreferrer"
    //                       className="font-abeezee text-white"
    //                     >
    //                       {item.text}
    //                     </a>
    //                   ) : (
    //                     <Link
    //                       className="font-abeezee text-white"
    //                       onClick={() => handleLinkClick(item)}
    //                       to={item.url && item.url !== "/abc" && item.url}
    //                       target={item.text === "Whitepaper" && "_blank"}
    //                     >
    //                       {item.text}
    //                     </Link>
    //                   )}
    //                 </li>
    //               );
    //             })}

    //             {/* {menu.items.map((item, idx) => (
    //               <li key={idx} className="mb-4 text-14 font-normal text-black">
    //                 {item.url == '/amlpolicy' ? (
    //                   <a
    //                     href="/AMLPolicy.pdf"
    //                     download="AMLPolicy.pdf"
    //                     className="cursor-pointer text-black"
    //                   >
    //                     {item.text}
    //                   </a>
    //                 ) : (
    //                   <Link
    //                     className="text-black"
    //                     onClick={() => handleLinkClick(item)}
    //                     to={item.url && item.url !== '/abc' && item.url}
    //                     target={item.text === 'Whitepaper' && '_blank'}
    //                   >
    //                     {item.text}
    //                   </Link>
    //                 )}
    //               </li>
    //             ))} */}
    //           </ul>
    //         );
    //       })}
    //     </div>
    //     <div className="w-full  text-white mx-auto xl:max-w-[350px] 2lg:max-w-[300px] lg:max-w-[250px]">
    //       <p className="font-orbitron font-normal font-16">
    //         {t("subscribe.text")}
    //       </p>
    //       <div className="flex gap-2 pt-7">
    //         <input
    //           type="email"
    //           value={email}
    //           onChange={(e) => setEmail(e.target.value)}
    //           placeholder={t("subscribe.placeholder")}
    //           className="bg-[#979797] border border-[#5B0000] focus:outline-none placeholder:font-medium font-orbitron placeholder:text-[#252525] placeholder:opacity-80 p-2 rounded-[18px]"
    //         />
    //         <span
    //           onClick={handleSendEmail}
    //           className="p-3 flex justify-center items-center cursor-pointer rounded-full bg-[#590000] shrink-0 h-[50px] w-[50px]"
    //         >
    //           <img
    //             loading="lazy"
    //             src={getImageUrl("/images/rightArrosw.svg")}
    //             className="w-5"
    //             alt=""
    //           />
    //         </span>
    //       </div>
    //       <label className="flex pt-3 items-center space-x-2">
    //         <input
    //           type="checkbox"
    //           className="h-5 w-5 cursor-pointer rounded-sm border-2 border-white accent-red-600"
    //         />
    //         <span className="text-white font-touche font-normal text-[9px]">
    //           {t("subscribe.checkbox")}
    //         </span>
    //       </label>
    //     </div>
    //   </div>
    //   <hr className="border-0 h-[2px] bg-gradient-to-r from-[#1C0000] via-[#D00000] to-[#1C0000] mb-8" />
    //   <div className="flex flex-col md:flex-row gap-4 items-center justify-evenly text-white font-abeezee font-normal text-[14px] pb-8">
    //     <Link to="/privacy">{t("footerLinks.privacy")} </Link>
    //     <Link to="/terms">{t("footerLinks.terms")}</Link>
    //     {/* <Link to="/cancellation">Cancellation & Refund</Link> */}
    //   </div>
    // </section>
    <div className="bg-white pt-24">
      <footer className="relative bg-white pt-20 pb-10 rounded-t-[60px] md:rounded-t-[100px] border-t border-red-500 font-sans overflow-hidden">
        {/* 🔴 Background Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[400px] h-[400px] bg-red-500/20 blur-[120px] top-[-100px] left-[-100px]" />
          <div className="absolute w-[400px] h-[400px] bg-red-500/10 blur-[120px] bottom-[-100px] right-[-100px]" />
        </div>

        {/* 🛰️ ORBITAL ANIMATIONS (Background Layer) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {/* Orbit 1: Inner Solid Ring */}
          <motion.div
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[10%] -left-[20%] w-[100%] h-[120%] border-[0.5px] border-red-500/20 rounded-full hidden lg:flex items-center justify-center z-0"
          >
            <div className="absolute w-[6px] h-[6px] bg-red-600 rounded-full bottom-[18%] right-[8%] shadow-[0_0_10px_#ff2d2d]" />
            <motion.div
              animate={{ rotate: [-360, 0] }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute top-[15%] left-[15%] flex items-center gap-2"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
              </span>
              <span className="text-[9px] font-black tracking-[0.2em] text-red-400/60 uppercase whitespace-nowrap">
                {t("orbits.use_cases", "Use Cases")}
              </span>
            </motion.div>
          </motion.div>

          {/* Orbit 2: Middle Dashed Ring */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -left-[30%] w-[120%] h-[140%] border-[0.5px] border-black/10 rounded-full border-dashed hidden lg:flex items-center justify-center absolute inset-0 z-0 "
          >
            <div className="absolute w-2 h-2 bg-red-500 rounded-full top-[12%] shadow-[0_0_15px_#ff2d2d]" />
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              className="absolute -left-[5px] top-[50%] -translate-y-1/2 flex items-center gap-2 pr-4 bg-white/60 backdrop-blur-[2px] rounded-full p-1 border border-black/10"
            >
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-red-500" />
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-[10px] font-black tracking-[0.2em] text-black whitespace-nowrap z-0">
                {t("orbits.active_nodes", "9+ Active Nodes")}
              </span>
            </motion.div>
          </motion.div>

          {/* Orbit 3: Outer Faint Ring */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[30%] -left-[40%] w-[150%] h-[160%] border-[0.5px] border-black/10 rounded-full hidden lg:flex items-center justify-center absolute inset-0 z-0 "
          >
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-[25%] left-[15%] flex items-center gap-2 opacity-40"
            >
              <span className="relative inline-flex rounded-full h-1 w-1 bg-red-400"></span>
              <span className="text-[8px] font-bold tracking-[0.25em] text-red-400 whitespace-nowrap uppercase">
                {t("orbits.posa", "POSA Consensus")}
              </span>
            </motion.div>
          </motion.div>

          {/* Small floating local elements */}
          <motion.div
            animate={{
              y: [-15, 15, -15],
              x: [-10, 10, -10],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute top-10 right-20 w-24 h-24 border border-red-500/20 rounded-full flex items-center justify-center opacity-40 absolute inset-0 z-0 "
          >
            <div className="w-16 h-16 border border-red-500/10 rounded-full" />
            <div className="absolute w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_#ff2d2d] top-0" />
          </motion.div>
        </div>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
            {/* BRAND */}
            <div className="col-span-2 lg:col-span-3 mb-6 sm:mb-0">
              <div className="flex items-center gap-3 mb-6">
                <img
                  src="1.png"
                  alt="MST logo"
                  className="w-20 h-20 object-contain"
                />
              </div>

              <h3 className="bungee-regular text-lg md:text-lg leading-tight tracking-tight text-black font-extrabold uppercase mb-6">
                MST <span className="text-red-600">Blockchain</span>
              </h3>

              <p
                className="text-gray-600 text-sm leading-relaxed max-w-[260px]"
                style={{ fontFamily: "Poppins", fontWeight: 400 }}
              >
                {t("brand.desc", "STRUCTURAL PURITY IN DECENTRALIZED ARCHITECTURE. BUILT FOR THE HIGH-PERFORMANCE INTERNET.")}
              </p>
            </div>

            {/* ECOSYSTEM */}
            <div className="col-span-1 lg:col-span-3 mb-6 sm:mb-0 text-start">
              <h4 className="bungee-regular text-lg md:text-lg leading-tight tracking-tight text-red-600 font-extrabold uppercase mb-6">
                {t("menu.community.title", "Community")}
              </h4>
              <ul className="space-y-4  text-gray-600 text-sm">
                <li>
                  <Link
                    to={"/fractional-validator"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.validators", "Validators")}
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/grant"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.grants", "Grants")}
                  </Link>
                </li>
                <li>
                  <a
                    href="https://future.forem.com/mst-chain"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.dev_support", "Dev Support Forum")}
                  </a>
                </li>
                <li>
                  <Link
                    to={"/#Events"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.events", "Events")}
                  </Link>
                </li>
                <li>
                  <a
                    href="https://support.mstvalidator.com/portal/en/signin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.support", "Support")}
                  </a>
                </li>
              </ul>
            </div>

            {/* USE CASES */}
            <div className="col-span-1 lg:col-span-3 mb-6 sm:mb-0 text-start">
              <h4
                className="bungee-regular text-lg md:text-lg leading-tight tracking-tight text-red-600 font-extrabold uppercase mb-6"
                style={{ fontFamily: "Montserrat", fontWeight: 800 }}
              >
                {t("menu.solutions.title", "Use Cases")}
              </h4>
              <ul className="space-y-4 text-gray-600 text-sm">
                <li>
                  <Link
                    to={"/On-Chain-Certificate"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("UseCase_Title_01", "On Chain Certificate")}
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/Supply-Chain-Transparency"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("UseCase_Title_10", "Supply Chain Transparency")}
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/Tokenized-Real-Estate"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("UseCase_Title_03", "Tokenized Real Estate")}
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/Insurance-Automation"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("UseCase_Title_14", "Insurance Automation")}
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/NFT-Ticketing"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("UseCase_Title_02", "NFT Ticketing")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* RESOURCES */}
            <div className="col-span-1 lg:col-span-3 mb-6 sm:mb-0 text-start">
              <h4 className="bungee-regular text-lg md:text-lg leading-tight tracking-tight text-red-600 font-extrabold uppercase mb-6">
                {t("menu.build.title", "Resources")}
              </h4>
              <ul className="space-y-4 text-gray-600 text-sm">
                <li>
                  <Link
                    to={"/about-us"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.about", "About Us")}
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/contact"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.contact", "Contact Us")}
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/mst-chain/whitepaper/blob/main/WHITEPAPER.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("menu.community.items.8", "Whitepaper")}
                  </a>
                </li>
                <li>
                  <a
                    href="https://docs.mstblockchain.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.docs", "Docs")}
                  </a>
                </li>
                <li>
                  <Link
                    to={"/Career"}
                    className="hover:text-red-500 cursor-pointer transition font-aeonik font-normal"
                  >
                    {t("links.careers", "Careers")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* NEWSLETTER + CONTACT */}
            <div className="col-span-2 lg:col-span-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 w-full">
                {/* LEFT SIDE (INPUT GROUP) */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-md">
                  <input
                    type="email"
                    placeholder={t("subscribe.placeholder", "YOUR EMAIL")}
                    className="rounded-full px-5 py-2 border border-red-300 bg-white flex-1 text-black outline-none placeholder:text-gray-400 focus:border-red-500 transition"
                    style={{ fontFamily: "aeonik", fontWeight: 400 }}
                  />

                  <button
                    type="button"
                    onClick={handleNewsletterSubmit}
                    className="bg-red-500 text-white px-6 py-2 rounded-full hover:bg-red-600 transition flex-shrink-0"
                  >
                    {t("links.submit", "SUBMIT")}
                  </button>
                </div>

                {/* RIGHT SIDE (CONTACT + ICONS) */}
                <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0 ml-0 md:ml-auto md:pr-8 lg:pr-16 mt-4 md:mt-0 w-full md:w-auto">
                  <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
                    <a
                      href="mailto:support@mstblockchain.com"
                      aria-label="Email Support"
                      className="w-10 h-10 rounded-full border border-red-300 flex items-center justify-center text-gray-700 hover:bg-red-500 hover:text-white transition"
                    >
                      <FaEnvelope size={16} className="text-current" />
                    </a>
                    <a
                      href="https://x.com/MSTBlockchain"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                      className="w-10 h-10 rounded-full border border-red-300 flex items-center justify-center text-gray-700 hover:bg-red-500 hover:text-white transition"
                    >
                      <FaTwitter size={16} className="text-current" />
                    </a>
                    <a
                      href="https://www.facebook.com/mstblockchain"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="w-10 h-10 rounded-full border border-red-300 flex items-center justify-center text-gray-700 hover:bg-red-500 hover:text-white transition"
                    >
                      <FaFacebook size={16} className="text-current" />
                    </a>
                    <a
                      href="https://www.instagram.com/mstblockchain/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-10 h-10 rounded-full border border-red-300 flex items-center justify-center text-gray-700 hover:bg-red-500 hover:text-white transition"
                    >
                      <FaInstagram size={16} className="text-current" />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/mstblockchain/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="w-10 h-10 rounded-full border border-red-300 flex items-center justify-center text-gray-700 hover:bg-red-500 hover:text-white transition"
                    >
                      <FaLinkedin size={16} className="text-current" />
                    </a>
                    <a
                      href="https://www.youtube.com/@MST_Blockchain"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="w-10 h-10 rounded-full border border-red-300 flex items-center justify-center text-gray-700 hover:bg-red-500 hover:text-white transition"
                    >
                      <FaYoutube size={16} className="text-current" />
                    </a>
                    <a
                      href="https://t.me/mstblockchainchat"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Telegram"
                      className="w-10 h-10 rounded-full border border-red-300 flex items-center justify-center text-gray-700 hover:bg-red-500 hover:text-white transition"
                    >
                      <FaTelegram size={16} className="text-current" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="mt-12 pt-8 border-t border-red-200 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p
              className="text-gray-500 text-xs text-center md:text-left"
              style={{ fontFamily: "Poppins", fontWeight: 400 }}
            >
              {t("copyright", "© 2024 MST PROTOCOL. ALL RIGHTS RESERVED. STRUCTURAL PURITY IS THE STANDARD.")}
            </p>

            <div
              className="flex gap-8 text-xs text-gray-500"
              style={{ fontFamily: "Poppins", fontWeight: 400 }}
            >
              <Link
                      to="/privacy"
                      className="hover:text-red-500 cursor-pointer transition"
                    >
                      {t("footerLinks.privacy", "Privacy Policy")}
                    </Link>
<Link
  to="/terms"
  className="hover:text-red-500 cursor-pointer transition"
>
  {t("footerLinks.terms", "Terms of Service")}
</Link>
<Link
  to="/kyc-policies"
  className="hover:text-red-500 cursor-pointer transition"
>
  {t("footerLinks.kyc", "KYC Policies")}
</Link>
<Link
  to="/aml-policies"
  className="hover:text-red-500 cursor-pointer transition"
>
  {t("footerLinks.aml", "AML Policies")}
</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
