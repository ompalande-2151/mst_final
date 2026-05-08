import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { metaList } from "../../utils/constants";

const MetaTags = () => {
  const location = useLocation();
  const currentMeta = metaList.find((item) => item.path === location.pathname);

  return (
    <Helmet>
      <title>{currentMeta?.title || "MST Blockchain"}</title>
      <meta name="title" content={currentMeta?.title || "MST Blockchain"} />
      <meta name="description" content={currentMeta?.description || ""} />
      {currentMeta?.keywords && (
        <meta
          name="keywords"
          content={currentMeta?.keywords || "default, keywords"}
        />
      )}
      <link rel="canonical" href={currentMeta?.url} />

      {/* {currentMeta?.ogTags && (
        <meta property="og:url" content="https://mstblockchain.com/" />
      )}
      {currentMeta?.ogTags && <meta property="og:type" content="website" />}
      {currentMeta?.ogTags && (
        <meta
          property="og:title"
          content="MST Blockchain | Next-Gen Layer 1 Blockchain Platform"
        />
      )}
      {currentMeta?.ogTags && (
        <meta
          property="og:description"
          content="MST Blockchain is a sustainable Layer 1 platform offering low-cost solutions, Web3 infrastructure, and decentralized tools for enterprises, retail, and gaming."
        />
      )}
      {currentMeta?.ogTags && (
        <meta
          property="og:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      )}
      {currentMeta?.ogTags && (
        <meta name="twitter:card" content="summary_large_image" />
      )}
      {currentMeta?.ogTags && (
        <meta property="twitter:domain" content="mstblockchain.com" />
      )}
      {currentMeta?.ogTags && (
        <meta property="twitter:url" content="https://mstblockchain.com/" />
      )}
      {currentMeta?.ogTags && (
        <meta
          name="twitter:title"
          content="MST Blockchain | Next-Gen Layer 1 Blockchain Platform"
        />
      )}
      {currentMeta?.ogTags && (
        <meta
          name="twitter:description"
          content="MST Blockchain is a sustainable Layer 1 platform offering low-cost solutions, Web3 infrastructure, and decentralized tools for enterprises, retail, and gaming."
        />
      )}
      {currentMeta?.ogTags && (
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066"
        />
      )} */}
    </Helmet>
  );
};

export default MetaTags;
