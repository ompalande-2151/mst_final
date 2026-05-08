import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { reactIcons } from "../../utils/icons";
import { getImageUrl } from "../../utils/apiHandlers";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

// data for 6 pages
const pagesData = [
  {
    slug: "retail-commerce-and-supply-chain",
    hero: {
      image: getImageUrl("/images/dynamic/retail-img.png"),
    },
    developerAdvantages: [
      { icon: getImageUrl("/images/dynamic/page-1-icon-1.png") },
      { icon: getImageUrl("/images/dynamic/page-1-icon-2.png") },
      { icon: getImageUrl("/images/dynamic/page-1-icon-3.png") },
    ],
    features: [
      { image: getImageUrl("/images/dynamic/application-card-img-1.png") },
      { image: getImageUrl("/images/dynamic/application-card-img-2.png") },
      { image: getImageUrl("/images/dynamic/application-card-img-3.png") },
      { image: getImageUrl("/images/dynamic/application-card-img-4.png") },
    ],
  },

  {
    slug: "nfts-art-and-culture",
    hero: {
      image: getImageUrl("/images/dynamic/nft-img.png"),
    },
    developerAdvantages: [
      { icon: getImageUrl("/images/dynamic/page-2-icon-1.png") },
      { icon: getImageUrl("/images/dynamic/page-2-icon-2.png") },
      { icon: getImageUrl("/images/dynamic/page-2-icon-3.png") },
    ],
    features: [
      { image: getImageUrl("/images/dynamic/nft-card-img-1.png") },
      { image: getImageUrl("/images/dynamic/nft-card-img-2.png") },
      { image: getImageUrl("/images/dynamic/nft-card-img-3.png") },
      { image: getImageUrl("/images/dynamic/nft-card-img-4.png") },
    ],
  },

  {
    slug: "decentralized-finance",
    hero: {
      image: getImageUrl("/images/dynamic/defi-img.png"),
    },
    developerAdvantages: [
      { icon: getImageUrl("/images/dynamic/page-3-icon-1.png") },
      { icon: getImageUrl("/images/dynamic/page-3-icon-2.png") },
      { icon: getImageUrl("/images/dynamic/page-3-icon-3.png") },
      { icon: getImageUrl("/images/dynamic/page-3-icon-4.png") },
    ],
    features: [
      { image: getImageUrl("/images/dynamic/defi-card-img-1.png") },
      { image: getImageUrl("/images/dynamic/defi-card-img-2.png") },
      { image: getImageUrl("/images/dynamic/defi-card-img-3.png") },
      { image: getImageUrl("/images/dynamic/defi-card-img-4.png") },
    ],
  },

  {
    slug: "enterprise-consumer-apps",
    hero: {
      image: getImageUrl("/images/dynamic/enterprise-img.png"),
    },
    developerAdvantages: [
      { icon: getImageUrl("/images/dynamic/page-4-icon-1.png") },
      { icon: getImageUrl("/images/dynamic/page-4-icon-2.png") },
      { icon: getImageUrl("/images/dynamic/page-4-icon-3.png") },
    ],
    features: [
      { image: getImageUrl("/images/dynamic/enterprise-card-img-1.png") },
      { image: getImageUrl("/images/dynamic/enterprise-card-img-2.png") },
      { image: getImageUrl("/images/dynamic/enterprise-card-img-3.png") },
      { image: getImageUrl("/images/dynamic/enterprise-card-img-4.png") },
    ],
  },

  {
    slug: "institution-and-capital-markets",
    hero: {
      image: getImageUrl("/images/dynamic/institution-img.png"),
    },
    developerAdvantages: [
      { icon: getImageUrl("/images/dynamic/page-5-icon-1.png") },
      { icon: getImageUrl("/images/dynamic/page-5-icon-2.png") },
      { icon: getImageUrl("/images/dynamic/page-5-icon-3.png") },
    ],
    features: [
      { image: getImageUrl("/images/dynamic/institution-card-img-1.png") },
      { image: getImageUrl("/images/dynamic/institution-card-img-2.png") },
      { image: getImageUrl("/images/dynamic/institution-card-img-3.png") },
      { image: getImageUrl("/images/dynamic/institution-card-img-4.png") },
    ],
  },
];

const metaConfig = {
  "retail-commerce-and-supply-chain": {
    title:
      "Blockchain for Retail Commerce & Supply Chain | MST Blockchain Solutions",
    description:
      "Transform retail and supply chain operations with MST Blockchain—ensuring transparent tracking, genuine product verification, and logistics automation on Layer 1.",
    keywords:
      "retail blockchain, supply chain management, MST Blockchain, product authenticity, logistics automation, Layer 1 platform",
    url: "https://mstblockchain.com/solutions/retail-commerce-and-supply-chain",
    image:
      "https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066",
    ogTitle: "Retail & Supply Chain Blockchain | MST",
    ogDescription:
      "Unmatched transparency, efficiency, and product verification through MST Blockchain’s Layer 1 solutions for retail commerce.",
    twitterTitle: "Retail & Supply Chain | MST Blockchain",
    twitterDescription:
      "Advanced supply chain tracking and automation powered by MST Blockchain.",
  },

  "nfts-art-and-culture": {
    title: "NFTs, Art & Culture | MST Blockchain Solutions",
    description:
      "Empower artists and collectors with secure NFT minting, provenance, and cultural preservation using MST Blockchain’s Layer 1 infrastructure.",
    keywords:
      "NFTs, blockchain art, culture, MST Blockchain, NFT minting, provenance, digital assets, Layer 1 platform",
    url: "https://mstblockchain.com/solutions/nfts-art-and-culture",
    image:
      "https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066",
    ogTitle: "NFTs, Art & Culture Blockchain | MST",
    ogDescription:
      "MST Blockchain enables NFT innovation and cultural asset preservation on secure, transparent infrastructure.",
    twitterTitle: "NFT Blockchain | MST Blockchain",
    twitterDescription:
      "Build, mint, and protect NFTs and digital art with MST Blockchain infrastructure.",
  },

  "decentralized-finance": {
    title: "Decentralized Finance (DeFi) | MST Blockchain Solutions",
    description:
      "Harness DeFi innovation with MST Blockchain: fast, secure, and transparent Layer 1 ecosystem for finance, lending, and asset management.",
    keywords:
      "DeFi, MST Blockchain, decentralized finance, Layer 1 platform, lending, asset management, secure blockchain",
    url: "https://mstblockchain.com/solutions/decentralized-finance",
    image:
      "https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066",
    ogTitle: "Decentralized Finance | MST Blockchain Solutions",
    ogDescription:
      "Unlock secure, transparent, and fast DeFi apps with MST Blockchain’s robust Layer 1 infrastructure.",
    twitterTitle: "DeFi Blockchain | MST",
    twitterDescription:
      "Launch open finance, lending, and trading systems powered by MST.",
  },

  "enterprise-consumer-apps": {
    title: "Enterprise and Consumer Apps | MST Blockchain Solutions",
    description:
      "Enable secure, scalable enterprise consumer apps and marketplaces with MST Blockchain on Layer 1 technology.",
    keywords:
      "enterprise blockchain, consumer apps, MST Blockchain, Layer 1 India, secure marketplaces, business apps",
    url: "https://mstblockchain.com/solutions/enterprise-consumer-apps",
    image:
      "https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066",
    ogTitle: "Enterprise Consumer Apps | MST Blockchain Solutions",
    ogDescription:
      "Build robust, consumer-ready business applications with MST Blockchain’s enterprise-grade ecosystem.",
    twitterTitle: "Enterprise Blockchain | MST",
    twitterDescription:
      "Next-gen enterprise apps and secure consumer platforms with MST Blockchain.",
  },

  // gaming: {
  //   title: "Blockchain Gaming Solutions | MST Blockchain",
  //   description:
  //     "Power digital gaming innovation with MST Blockchain—Layer 1 speed, asset ownership, and secure, decentralized gaming infrastructure.",
  //   keywords:
  //     "blockchain gaming, MST Blockchain, Layer 1, digital assets, secure game development, decentralized gaming",
  //   url: "https://mstblockchain.com/solutions/gaming",
  //   image:
  //     "https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066",
  //   ogTitle: "Gaming Blockchain | MST",
  //   ogDescription:
  //     "Level up decentralized gaming with MST Blockchain’s secure, scalable Layer 1 for game studios and players.",
  //   twitterTitle: "Blockchain Gaming | MST",
  //   twitterDescription:
  //     "Create and scale game economies, NFTs, and asset platforms with MST Blockchain."
  // },

  "institution-and-capital-markets": {
    title: "Institution & Capital Markets | MST Blockchain Solutions",
    description:
      "Modernize capital markets and institution-grade asset flows using MST Blockchain’s secure, transparent Layer 1 platform for rapid settlement and compliance.",
    keywords:
      "capital markets blockchain, institutional blockchain, MST Blockchain, asset flows, compliance, rapid settlement, Layer 1",
    url: "https://mstblockchain.com/solutions/institution-and-capital-markets",
    image:
      "https://opengraph.b-cdn.net/production/images/1ef80874-b041-4ff5-9d15-163cdeff83e7.png?token=bIxS4DV7UepnCj05maLG3hVZmnG5pabhIbhRXgETTo8&height=630&width=1200&expires=33293930066",
    ogTitle: "Institution & Capital Markets | MST Blockchain",
    ogDescription:
      "Transform institutional asset settlement, tracking, and compliance with MST Blockchain’s high-performance Layer 1 infrastructure.",
    twitterTitle: "Institution & Capital Markets | MST",
    twitterDescription:
      "Institutional-grade blockchain solutions for capital markets and asset transfers.",
  },
};

const DynamicComp = ({
  initialData,
  slug: serverSlug,
  fullUrl: serverFullUrl,
}) => {
  const { t } = useTranslation("solutions");
  // const { slug } = useParams();
  //   const { slug: clientSlug } = useParams?.() || {};
  const { slug: clientSlug } = useParams?.() || {};
  const slug = clientSlug || serverSlug;
  const navigate = useNavigate();
  console.log(serverFullUrl);
  console.log(initialData);
  console.log(slug);
  const currentIndex = pagesData.findIndex((p) => p.slug === slug);

  useEffect(() => {
    if (currentIndex === -1) {
      navigate(`/solutions/${pagesData[0].slug}`, { replace: true });
    }
  }, [slug, currentIndex, navigate]);

  if (currentIndex === -1) return null;

  const page = pagesData[currentIndex];

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % pagesData.length;
    navigate(`/solutions/${pagesData[nextIndex].slug}`);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + pagesData.length) % pagesData.length;
    navigate(`/solutions/${pagesData[prevIndex].slug}`);
  };

  const metaData = metaConfig[slug];
  if (!metaData) return null;

  return (
    <>
      <Helmet>
        {/* Basic Meta */}
        <title>{metaData.title}</title>
        <meta name="title" content={metaData.title} />
        <meta name="description" content={metaData.description} />
        {metaData.keywords && (
          <meta name="keywords" content={metaData.keywords} />
        )}

        {/* Facebook / Open Graph */}
        <meta property="og:url" content={metaData.url} />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content={metaData.ogTitle || metaData.title}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content={metaData.ogDescription || metaData.description}
        />
        <meta property="og:image" content={metaData.image} />
        <meta property="og:logo" content={metaData.image} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="mstblockchain.com" />
        <meta property="twitter:url" content={metaData.url} />
        <meta
          name="twitter:title"
          content={metaData.twitterTitle || metaData.title}
        />
        <meta
          name="twitter:description"
          content={metaData.twitterDescription || metaData.description}
        />
        <meta name="twitter:image" content={metaData.image} />
      </Helmet>

      <section>
        <section className="min-h-screen relative">
          <div className="max-w-[1340px] lg:px-10 px-5 border-box mx-auto pt-[150px] md:min-h-screen relative grid grid-cols-1 md:grid-cols-2 2lg:gap-0 md:gap-10 gap-0 items-center ">
            <div className="hidden ay-center right-10  xl:right-0 md:flex flex-col gap-4">
              <button
                onClick={handlePrev}
                style={{
                  background:
                    " linear-gradient(180deg, #7B0505 0%, #000000 100%)",
                }}
                className="bg-red-600 text-white flex-center p-2 rounded-full h-8 w-8 border-2 border-[#CCCCCCCC]"
              >
                {reactIcons.arrowUp}
              </button>
              <button
                style={{
                  background:
                    " linear-gradient(180deg, #7B0505 0%, #000000 100%)",
                }}
                onClick={handleNext}
                className=" text-white flex-center p-2  rounded-full h-8 w-8 border-2 border-[#CCCCCCCC]"
              >
                {reactIcons.arrowDown}
              </button>
            </div>
            <div className="mb-20 md:mb-0 shadow-[0_4px_44px_rgba(255,0,0,0.9)] bg-black p-[18px] rounded-[11px] border-2 border-[#CCCCCC] 2lg:w-[500px] 2lg:h-[500px] w-[350px] h-[350px] mx-auto md:mx-0">
              <img
                loading="lazy"
                src={page.hero.image}
                alt={page.hero.title}
                className="w-full h-full object-fill"
              />
            </div>
            <div className="flex flex-col justify-center items-start gap-4 pr-8 md:pr-[60px] relative">
              <h1 className="font-new-48 font-orbitron font-normal text-white ">
                {t(`pages.${slug}.hero.title`)}
              </h1>
              <p className="font-touche font-new-24 font-normal text-white leading-7">
                {t(`pages.${slug}.hero.description`)}
              </p>

              <div className=" md:hidden  ay-center right-0   flex flex-col gap-4">
                <button
                  onClick={handlePrev}
                  style={{
                    background:
                      " linear-gradient(180deg, #7B0505 0%, #000000 100%)",
                  }}
                  className="bg-red-600 text-white flex-center p-2  rounded-full h-8 w-8 border-2 border-[#CCCCCCCC]"
                >
                  {reactIcons.arrowUp}
                </button>
                <button
                  style={{
                    background:
                      " linear-gradient(180deg, #7B0505 0%, #000000 100%)",
                  }}
                  onClick={handleNext}
                  className=" text-white flex-center p-2  rounded-full h-8 w-8 border-2 border-[#CCCCCCCC]"
                >
                  {reactIcons.arrowDown}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          style={{
            background: `url(${getImageUrl(
              "/images/dynamic/developer-advantage-bg-img.png"
            )})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "top",
          }}
          className="min-h-screen"
        >
          <div className="max-w-[1600px] mx-auto w-full pt-[170px] pb-[80px] md:pb-[120px]">
            <h2
              data-aos="fade-right"
              className="font-new-48 font-orbitron mb-10 md:mb-20 text-center font-normal text-white"
            >
              {t("common.mstDeveloperAdvantages1")}{" "}
              <br className="hidden sm:block" />
              {t("common.mstDeveloperAdvantages2")}
            </h2>
            <div className="flex justify-center pt-10 md:pt-[170px] items-center lg:px-10 pxxl:px-0 px-5">
              <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">
                {page.developerAdvantages.map((adv, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: `url(${getImageUrl(
                        "/images/dynamic/developer-advantage-card-bg.png"
                      )})`,
                      backgroundSize: "cover",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "center",
                    }}
                    className={`flex flex-col justify-center items-center gap-4 py-7 px-6 lg:px-11 border border-[#CCCCCC] rounded-[14px] 
                    ${idx === 1 ? "md:translate-y-[-120px]" : ""} 
                    ${
                      idx === 3 ? "md:col-start-2 md:translate-y-[-120px]" : ""
                    }  // 👈 center 4th item
                  `}
                  >
                    <div className="bg-gradient-to-b from-[#6E0000] to-[#101010] p-3 border border-white rounded-[18px] w-fit">
                      <img
                        loading="lazy"
                        src={adv.icon}
                        alt="Icon"
                        className="w-10 h-10"
                      />
                    </div>
                    <p className="font-18 font-orbitron font-normal text-white">
                      {t(`pages.${slug}.developerAdvantages.${idx}.text`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="text-white font-orbitron bg-black">
          <div className="max-w-[1600px] px-5 lg:px-0 mx-auto pt-[88px] md:pb-[120px]">
            <h2
              data-aos="fade-right"
              className="font-new-48 text-center font-normal mb-10 md:mb-20"
            >
              {t("common.keyApplicationsPlugAndPlay")}
            </h2>
            <div className=" hidden md:grid grid-cols-1 md:grid-cols-2 gap-y-20 gap-x-[120px] lg:gap-x-[250px] relative px-4 lg:px-10 ">
              {/* Vertical divider */}
              <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-red-600 via-red-800 to-black opacity-50"></div>

              {page.features.map((item, idx) => (
                <React.Fragment key={idx}>
                  {idx % 2 === 0 ? (
                    <>
                      <div
                        data-aos="fade-right"
                        className="flex justify-center md:justify-end "
                      >
                        <img
                          loading="lazy"
                          src={item.image}
                          alt={t(`pages.${slug}.features.${idx}.text`)}
                          className="rounded-2xl"
                        />
                      </div>
                      <div data-aos="fade-left" className="flex items-center ">
                        <p className="text-white font-touche font-24 font-normal max-w-[550px]">
                          {t(`pages.${slug}.features.${idx}.text`)}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        data-aos="fade-right"
                        className="flex items-center justify-end text-right"
                      >
                        <p className="text-white text-left font-touche font-24 font-normal max-w-[550px]">
                          {t(`pages.${slug}.features.${idx}.text`)}
                        </p>
                      </div>
                      <div
                        data-aos="fade-left"
                        className="flex justify-center md:justify-start "
                      >
                        <img
                          loading="lazy"
                          src={item.image}
                          alt={t(`pages.${slug}.features.${idx}.text`)}
                          className="rounded-2xl"
                        />
                      </div>
                    </>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Mobile Layout (Text → Image stacked) */}
            <div className="block md:hidden space-y-10 px-4">
              {page.features.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center text-center mb-9"
                >
                  <p
                    data-aos="fade-right"
                    className="text-white font-orbitron font-24 font-norma mb-4"
                  >
                    {t(`pages.${slug}.features.${idx}.text`)}
                  </p>
                  <img
                    loading="lazy"
                    data-aos="fade-left"
                    src={item.image}
                    alt={t(`pages.${slug}.features.${idx}.text`)}
                    className="rounded-2xl mb-4"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>
    </>
  );
};

export default DynamicComp;
