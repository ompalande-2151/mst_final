import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import { PropTypes } from "prop-types";
import SidebarLinks from "../SidebarLinks";
import LanguageDropdown from "../LanguageDropdown";
import { useTranslation } from "react-i18next";
// import { t } from "i18next";

// const mobileMenu = [
//   {
//     title: t("menu.learn"),
//     path: "#",
//     links: [
//       {
//         subheading: "Blockchain",
//         items: [
//           {
//             head: "Block Validation Process",
//             link: "/block-validation-process",
//           },
//           { head: "DAO & MST Chain", link: "/dao-and-mst-chain" },
//           { head: "No Code Fractional Validator", link: "/fractional-node" },
//           {
//             head: "Solidity : EVM Programming Language",
//             link: "/evm-blockchain",
//           },
//           { head: "Transparency", link: "/transparency" },
//         ],
//       },
//       {
//         subheading: "Solutions",
//         items: [
//           {
//             head: "Retail, Commerce & Supply Chain",
//             link: "/solutions/retail-commerce-and-supply-chain",
//           },
//           {
//             head: "NFTs, Arts & Culture",
//             link: "/solutions/nfts-art-and-culture",
//           },
//           {
//             head: "Decentralized Finance (DeFi)",
//             link: "/solutions/decentralized-finance",
//           },
//           {
//             head: "Enterprise Consumer Apps",
//             link: "/solutions/enterprise-consumer-apps",
//           },
//           // { head: "Gaming", link: "/solutions/gaming" },
//           {
//             head: "Institution & Capital Markets",
//             link: "/solutions/institution-and-capital-markets",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: t("menu.build"),
//     path: "#",
//     links: [
//       {
//         subheading: "Developer Resources",
//         items: [
//           // { head: "Developers Portal", link: "#" },
//           {
//             head: "Testnet & Faucet",
//             link: "https://faucet.mstblockchain.com/",
//           },
//           { head: "Documentation", link: "https://docs.mstblockchain.com/" },
//           { head: "MST Explorer", link: "https://mstscan.com/" },
//         ],
//       },
//       {
//         subheading: "Support & Programs",
//         items: [
//           { head: "Grant Program", link: "/build-with-mst" },
//           // { head: "MST Incubation", link: "#" },
//           {
//             head: "Developer Support Forum",
//             link: "https://future.forem.com/mst-chain",
//           },
//           {
//             head: "Personalized Dev Support",
//             link: "https://docs.google.com/forms/d/110LC2GOehrGDeeCPFgOn6486kZLekhhZIJd8X7nINO8/edit",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: t("menu.community"),
//     path: "#",
//     links: [
//       {
//         subheading: "Community & Engagement",
//         items: [
//           { head: "Community Hub", link: "/community" },
//           // { head: "Events", link: "#" },
//           { head: "Ambassador Programme", link: "/ambassador-programme" },
//           // { head: "Team & Partners", link: "/team-and-partners" }
//         ],
//       },
//       {
//         subheading: "News & Opportunities",
//         items: [
//           // { head: "About", link: "/about-mst" },
//           // { head: "Newsletter", link: "#" },
//           // { head: "Job Board", link: "#" },
//           { head: "Research Program", link: "/mst-research-program" },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Portal",
//     path: "/portal",
//   },
// ];

export default function RightSidebarDrawer({ open, setOpen, toggleDrawer }) {
  const { t } = useTranslation("header");

  const mobileMenu = [
    {
      title: t("menu.learn"),
      path: "#",
      links: [
        {
          subheading: t("learnMenu.title1"),
          items: [
            {
              head: t("learnMenu.links1.blockValidation"),
              link: "/block-validation-process",
            },
            {
              head: t("learnMenu.links1.dao"),
              link: "/dao-and-mst-chain",
            },
            {
              head: t("learnMenu.links1.fractionalNode"),
              link: "/fractional-node",
            },
            {
              head: t("learnMenu.links1.solidity"),
              link: "/evm-blockchain",
            },
            {
              head: t("learnMenu.links1.transparency"),
              link: "/transparency",
            },
          ],
        },
        {
          subheading: t("learnMenu.title2"),
          items: [
            {
              head: t("learnMenu.links2.retail"),
              link: "/solutions/retail-commerce-and-supply-chain",
            },
            {
              head: t("learnMenu.links2.nft"),
              link: "/solutions/nfts-art-and-culture",
            },
            {
              head: t("learnMenu.links2.defi"),
              link: "/solutions/decentralized-finance",
            },
            {
              head: t("learnMenu.links2.enterprise"),
              link: "/solutions/enterprise-consumer-apps",
            },
            {
              head: t("learnMenu.links2.institution"),
              link: "/solutions/institution-and-capital-markets",
            },
          ],
        },
      ],
    },
    {
      title: t("menu.build"),
      path: "#",
      links: [
        {
          subheading: t("buildMenu.title1"),
          items: [
            {
              head: t("buildMenu.links1.faucet"),
              link: "https://faucet.mstblockchain.com/",
            },
            {
              head: t("buildMenu.links1.docs"),
              link: "https://docs.mstblockchain.com/",
            },
            {
              head: t("buildMenu.links1.explorer"),
              link: "https://mstscan.com/",
            },
          ],
        },
        {
          subheading: t("buildMenu.title2"),
          items: [
            { head: t("buildMenu.links2.grant"), link: "/build-with-mst" },
            {
              head: t("buildMenu.links2.forum"),
              link: "https://future.forem.com/mst-chain",
            },
            {
              head: t("buildMenu.links2.personalSupport"),
              link: "https://docs.google.com/forms/d/110LC2GOehrGDeeCPFgOn6486kZLekhhZIJd8X7nINO8/edit",
            },
          ],
        },
      ],
    },
    {
      title: t("menu.community"),
      path: "#",
      links: [
        {
          subheading: t("communityMenu.title1"),
          items: [
            { head: t("communityMenu.links1.hub"), link: "/community" },
            {
              head: t("communityMenu.links1.ambassador"),
              link: "/ambassador-programme",
            },
          ],
        },
        {
          subheading: t("communityMenu.title2"),
          items: [
            {
              head: t("communityMenu.links2.research"),
              link: "/mst-research-program",
            },
          ],
        },
      ],
    },
    {
      title: t("menu.portal", "Portal"), // safe fallback
      path: "/portal",
    },
  ];
  const renderDrawerContent = () => {
    return (
      <div className="p-5 bg-black text-white min-h-screen">
        <div className="mt-5 flex flex-col justify-center">
          {mobileMenu.map((item, index) => (
            <SidebarLinks key={index} item={item} setOpen={setOpen} />
          ))}

          <div className="flex items-center justify-between font-orbitron text-[18px] font-normal cursor-pointer">
            <LanguageDropdown />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <Drawer anchor={"right"} open={open} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 260 }} role="presentation">
          {renderDrawerContent()}
        </Box>
      </Drawer>
    </div>
  );
}

RightSidebarDrawer.propTypes = {
  toggleDrawer: PropTypes.func,
  setOpen: PropTypes.func,
  open: PropTypes.bool,
};
