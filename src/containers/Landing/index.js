import React from "react";
// import { Footer, Navbar } from "@/components";
// import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { Outlet } from "react-router-dom";
import Header from "../../components/layout/Header";
import { BuddyPanel } from "../pageListAsync";
// import { Helmet } from "react-helmet";

function Landing() {
  return (
    <>
      {/* <Helmet>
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
      </Helmet> */}
      <Header />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <BuddyPanel />
    </>
  );
}

export default Landing;
