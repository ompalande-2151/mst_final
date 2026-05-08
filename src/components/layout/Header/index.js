import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
// Custom hook to detect client-side mount

import {
  FiBookOpen,
  FiCode,
  FiCpu,
  FiDroplet,
  FiEye,
  FiGlobe,
  FiGrid,
  FiLink,
  FiLock,
  FiSearch,
  FiTool,
  FiUsers,
  FiZap
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import LanguageDropdown from '../../LanguageDropdown';

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

const navItems = [
  { label: 'Build', href: '#', active: true },
  { label: 'Learn', href: '#', active: false },
  { label: 'Products', href: '#', active: false },
  { label: 'Usecases', href: '/supply-chain', active: false }
];

const usecases = [
  { id: '01', tKey: 'usecasesMenu.OCC', link: 'on-chain-certificate' },
  { id: '02', tKey: 'usecasesMenu.SCT', link: 'Supply-Chain-Transparency' },
  { id: '03', tKey: 'usecasesMenu.TRE', link: 'tokenized-real-estate' },
  { id: '04', tKey: 'usecasesMenu.IA', link: 'Insurance-Automation' },
  { id: '05', tKey: 'usecasesMenu.NFTT', link: 'NFT-Ticketing' },
  { id: '06', tKey: 'usecasesMenu.CCT', link: 'Carbon-Credit-Tracking' },
  { id: '07', tKey: 'usecasesMenu.CD', link: 'Charity-Donations' },
  { id: '08', tKey: 'usecasesMenu.DSP', link: 'Decentralized-Social-Platforms' },
  { id: '09', tKey: 'usecasesMenu.DV', link: 'Decentralized-Voting' },
  { id: '10', tKey: 'usecasesMenu.DAE', link: 'Digital-Asset-Exchange' },
  { id: '11', tKey: 'usecasesMenu.DIK', link: 'Digital-Identity-KYC' },
  { id: '12', tKey: 'usecasesMenu.EC', link: 'Education-Credentials' },
  { id: '13', tKey: 'usecasesMenu.EWA', link: 'Enterprise-Workflow-Automation' },
  { id: '14', tKey: 'usecasesMenu.FM', link: 'Freelance-Marketplace' },
  { id: '15', tKey: 'usecasesMenu.GAO', link: 'Gaming-Asset-Ownership' },
  { id: '16', tKey: 'usecasesMenu.GCT', link: 'Gold-Commodity-Tokenization' },
  { id: '17', tKey: 'usecasesMenu.HR', link: 'Healthcare-Records' },
  { id: '18', tKey: 'usecasesMenu.LR', link: 'Land-Records' },
  { id: '19', tKey: 'usecasesMenu.LRW', link: 'Loyalty-Rewards' },
];

const buildResources = [
  {
    titleKey: 'buildMenu.dev_resources_title',
    items: [
      { labelKey: 'buildMenu.links1.testnet', label: 'Testnet', href: 'https://testnet.mstscan.com/' },
      { labelKey: 'buildMenu.links1.faucet', label: 'Faucet', href: 'https://faucet.mstblockchain.com/' },
      { labelKey: 'buildMenu.links1.docs', label: 'Developer Docs', href: 'https://docs.mstblockchain.com/developer-docs' },
      { labelKey: 'buildMenu.links1.explorer', label: 'MST Explorer', href: 'https://mstscan.com/' }
    ]
  },
  {
    titleKey: 'buildMenu.support_programs_title',
    items: [
      { labelKey: 'buildMenu.links2.grant', label: 'Grant Program', href: '/grant' },
      { labelKey: 'buildMenu.links2.forum', label: 'Developer Support Forum', href: 'https://future.forem.com/mst-chain' },
      { labelKey: 'buildMenu.links2.personalSupport', label: 'Personalized Dev Support', href: 'https://docs.google.com/forms/d/110LC2GOehrGDeeCPFgOn6486kZLekhhZIJd8X7nINO8/viewform?edit_requested=true' }
    ]
  }
];

const learnResources = [
  {
    titleKey: 'learnMenu.blockchain_title',
    items: [
      { labelKey: 'learnMenu.links1.blockValidation', label: 'Block Validation Process', href: '/block-validation-process' },
      { labelKey: 'learnMenu.links1.dao', label: 'DAO & MST Chain', href: '/dao-and-mst-chain' },
      { labelKey: 'learnMenu.links1.fractionalNode', label: 'No Code Fractional Validator', href: '/fractional-node' },
      { labelKey: 'learnMenu.links1.solidity', label: 'Solidity : EVM Programming Language', href: '/evm-blockchain' },
      { labelKey: 'learnMenu.links1.transparency', label: 'Transparency', href: '/transperancy' }
    ]
  }
];


// Latest Tweet State
// function useLatestTweet() {
//   const [tweet, setTweet] = useState(null);
//   useEffect(() => {
//     async function fetchTweet() {
//       try {
//         const res = await fetch("https://widget-data.service.elfsight.com/api/twitter/profile?username=MasterStrokeTec", {
//           headers: {
//             "x-widget-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjExLCJ0eXBlIjoiYWRtaW4iLCJpYXQiOjE3NzYyMjk0MTYsImV4cCI6MTc3NjMxNTgxNn0.aLsTEd892z9RdbyWHuEeis3Zd40gdHnm9EVbnhQOeoo"
//           }
//         });
//         const data = await res.json();
//         const latestTweet = data.items?.[0]?.text || null;
//         setTweet(latestTweet);
//       } catch (e) {
//         setTweet(null);
//       }
//     }
//     fetchTweet();
//   }, []);
//   return tweet;
// }

const productsResources = [
  {
    tKey: 'productsMenu.bridgekey',
    descriptionKey: 'productsMenu.bridgekey_desc',
    name: 'BridgeKey',
    description: 'Cross-chain asset bridging',
    href: 'https://bridgekey.io/'
  },
  {
    tKey: 'productsMenu.buddy',
    descriptionKey: 'productsMenu.buddy_desc',
    name: 'MST Buddy',
    description: 'Developer assistant toolkit',
    href: 'https://buddy.mstblockchain.com/'
  },
  {
    tKey: 'productsMenu.academy',
    descriptionKey: 'productsMenu.academy_desc',
    name: 'MasterStroke Academy',
    description: 'Educational Web3 learning',
    href: '/Mst-Academy'
  }
];

const panelMotion = {
  initial: { opacity: 0, y: 20, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 20, scale: 0.95 }
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.06
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0 }
};

function MegaMenuItem({ href = '#', label, description, icon: Icon, prefix, onClick }) {
  const isExternal = href?.startsWith('http');

  const commonProps = {
    className:
      "group flex items-start justify-between gap-4 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-white transition-all duration-300 hover:bg-red-500/10 hover:text-red-400",
    onClick,
    ...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})
  };

  return (
    <motion.li variants={itemVariants}>
      {isExternal ? (
        <a href={href} {...commonProps}>
          <span className="flex min-w-0 items-center gap-3">
            {Icon ? (
              <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-lg border border-white/10 bg-white/5 text-red-500/90 transition-colors duration-300 group-hover:text-red-400">
                <Icon className="h-4 w-4" />
              </span>
            ) : null}

            <span className="min-w-0">
              <span className="flex items-center gap-2">
                {prefix && (
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-red-500/90">
                    {prefix}
                  </span>
                )}
                <span className="block truncate transition-transform duration-300 group-hover:translate-x-1">
                  {label}
                </span>
              </span>

              {description && (
                <span className="mt-1 block text-xs font-normal text-white/55 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white/70">
                  {description}
                </span>
              )}
            </span>
          </span>

          <ChevronRight
            size={16}
            className="mt-0.5 flex-none text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-red-400"
          />
        </a>
      ) : (
        <Link to={href} {...commonProps}>
          <span className="flex min-w-0 items-center gap-3">
            {Icon ? (
              <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-lg border border-white/10 bg-white/5 text-red-500/90 transition-colors duration-300 group-hover:text-red-400">
                <Icon className="h-4 w-4" />
              </span>
            ) : null}

            <span className="min-w-0">
              <span className="flex items-center gap-2">
                {prefix && (
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-red-500/90">
                    {prefix}
                  </span>
                )}
                <span className="block truncate transition-transform duration-300 group-hover:translate-x-1">
                  {label}
                </span>
              </span>

              {description && (
                <span className="mt-1 block text-xs font-normal text-white/55 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white/70">
                  {description}
                </span>
              )}
            </span>
          </span>

          <ChevronRight
            size={16}
            className="mt-0.5 flex-none text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-red-400"
          />
        </Link>
      )}
    </motion.li>
  );
}
function HighlightCard({ highlight }) {
  if (!highlight) return null;

  const isExternal = highlight.href?.startsWith('http');
  const CardWrapper = highlight.href ? (isExternal ? 'a' : Link) : 'div';
  const HighlightIcon = highlight.icon;

  return (
    <CardWrapper
      {...(highlight.href ? (isExternal ? { href: highlight.href, target: "_blank", rel: "noopener noreferrer" } : { to: highlight.href }) : {})}
      className="group block rounded-2xl border border-red-500/20 bg-gradient-to-b from-red-900/25 to-black/95 p-5 shadow-[0_0_40px_rgba(255,0,0,0.12)] transition-all duration-300 hover:border-red-500/35 hover:bg-gradient-to-b hover:from-red-900/35 hover:to-black"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-red-500">
            {highlight.eyebrow}
          </p>
          <p className="mt-2 text-sm font-extrabold text-white">{highlight.title}</p>
          {highlight.description ? (
            <p className="mt-2 text-xs leading-relaxed text-white/65">{highlight.description}</p>
          ) : null}
        </div>

        {HighlightIcon ? (
          <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-xl border border-white/10 bg-white/5 text-red-400/90 transition-all duration-300 group-hover:bg-red-500/10">
            <HighlightIcon className="h-5 w-5" />
          </span>
        ) : null}
      </div>

      {highlight.cta ? (
        <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/80 transition-colors duration-300 group-hover:text-white">
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">{highlight.cta}</span>
          <span className="text-white/40 transition-transform duration-300 group-hover:translate-x-1">→</span>
        </div>
      ) : null}
    </CardWrapper>
  );
}

function MegaMenu({
  menuId,
  widthClass = 'w-[800px] max-w-[calc(100vw-2rem)]',
  sections,
  highlight,
  leftScrollable = false,
  leftMaxHeightClass = 'max-h-[420px]',
  align = 'center',
  anchorRef,
  positionStrategy = 'absolute',
  offsetY = 16,
  viewportMargin = 16,
  onMouseEnter,
  onMouseLeave,
  onItemClick
}) {
  const panelRef = useRef(null);
  const [anchoredStyle, setAnchoredStyle] = useState(null);

  const alignmentClass =
    align === 'left'
      ? 'left-0 translate-x-0'
      : align === 'right'
        ? 'right-0 left-auto translate-x-0'
        : 'left-1/2 -translate-x-1/2';

  useLayoutEffect(() => {
    if (positionStrategy !== 'fixed') return;
    if (!anchorRef?.current) return;

    let rafId = null;

    const updatePosition = () => {
      const anchorRect = anchorRef.current?.getBoundingClientRect();
      const panelEl = panelRef.current;
      if (!anchorRect || !panelEl) return;

      const panelWidth = panelEl.offsetWidth || panelEl.getBoundingClientRect().width;
      const panelHeight = panelEl.offsetHeight || panelEl.getBoundingClientRect().height;

      // Always open centered in the viewport (consistent for all menus)
      const desiredLeft = window.innerWidth / 2 - panelWidth / 2;
      const minLeft = viewportMargin;
      const maxLeft = Math.max(viewportMargin, window.innerWidth - viewportMargin - panelWidth);
      const left = Math.min(maxLeft, Math.max(minLeft, desiredLeft));

      let top = anchorRect.bottom + offsetY;
      const maxTop = Math.max(viewportMargin, window.innerHeight - viewportMargin - panelHeight);
      top = Math.min(maxTop, Math.max(viewportMargin, top));

      setAnchoredStyle({ left, top });
    };

    rafId = window.requestAnimationFrame(updatePosition);
    window.addEventListener('resize', updatePosition);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updatePosition);
    };
  }, [anchorRef, offsetY, positionStrategy, viewportMargin]);

  return (
    <div
      data-menu={menuId}
      className={
        positionStrategy === 'fixed'
          ? 'fixed z-[60]'
          : `absolute top-full pt-4 ${alignmentClass}`
      }
      style={positionStrategy === 'fixed' ? anchoredStyle ?? { opacity: 0 } : undefined}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <motion.div
        ref={panelRef}
        {...panelMotion}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`${widthClass} h-[350px] rounded-3xl border border-red-500/20 bg-black p-8 text-white shadow-[0_0_40px_rgba(255,0,0,0.2)] backdrop-blur-xl`}
      >
        <div className="grid h-full min-h-0 grid-cols-1 gap-8 lg:grid-cols-3">
          <div
            className={`grid min-h-0 gap-8 ${sections?.length > 1 ? 'sm:grid-cols-2' : 'sm:grid-cols-1'
              } lg:col-span-3 ${leftScrollable ? leftMaxHeightClass : 'max-h-full'} overflow-y-auto pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
          >
            {sections?.map((section) => (
              <div key={section.title} className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-red-500">
                  {section.title}
                </p>

                <motion.ul
                  initial="hidden"
                  animate="show"
                  variants={containerVariants}
                  className="mt-5 space-y-1"
                >
                  {section.items.map((item) => (
                    <MegaMenuItem key={item.label} {...item} onClick={onItemClick} />
                  ))}
                </motion.ul>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Header() {
  const { t } = useTranslation('header');
  const { t: th } = useTranslation('homepage');

  const navItems = [
    { label: t('menu.build'), id: 'build', href: '#', active: true },
    { label: t('menu.learn'), id: 'learn', href: '#', active: false },
    { label: t('menu.products'), id: 'products', href: '#', active: false },
    {
      label: t('menu.usecases'),
      id: 'usecases',
      href: '/usecases/supply-chain',
      active: false,
    },
  ];

  // const latestTweet = useLatestTweet();
  const navbarRef = useRef(null);
  const buildButtonRef = useRef(null);
  const learnButtonRef = useRef(null);
  const productsButtonRef = useRef(null);
  const usecasesButtonRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeDesktopMenu, setActiveDesktopMenu] = useState(null);
  const [mobileBuildOpen, setMobileBuildOpen] = useState(false);
  const [mobileLearnOpen, setMobileLearnOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileUseCasesOpen, setMobileUseCasesOpen] = useState(false);
  const desktopOpenTimerRef = useRef(null);
  const desktopCloseTimerRef = useRef(null);

  const DESKTOP_HOVER_OPEN_DELAY = 90;
  const DESKTOP_HOVER_CLOSE_DELAY = 200;

  const closeAllMenus = () => {
    setActiveDesktopMenu(null);
    setIsOpen(false);
  };

  const clearDesktopTimers = () => {
    if (desktopOpenTimerRef.current) clearTimeout(desktopOpenTimerRef.current);
    if (desktopCloseTimerRef.current) clearTimeout(desktopCloseTimerRef.current);
  };

  const requestOpenDesktopMenu = (menuId) => {
    if (desktopCloseTimerRef.current) clearTimeout(desktopCloseTimerRef.current);
    if (desktopOpenTimerRef.current) clearTimeout(desktopOpenTimerRef.current);

    desktopOpenTimerRef.current = setTimeout(() => {
      setActiveDesktopMenu(menuId);
    }, DESKTOP_HOVER_OPEN_DELAY);
  };

  const requestCloseDesktopMenu = () => {
    if (desktopOpenTimerRef.current) clearTimeout(desktopOpenTimerRef.current);
    if (desktopCloseTimerRef.current) clearTimeout(desktopCloseTimerRef.current);

    desktopCloseTimerRef.current = setTimeout(() => {
      setActiveDesktopMenu(null);
    }, DESKTOP_HOVER_CLOSE_DELAY);
  };

  const toggleDesktopMenu = (menuId) => {
    clearDesktopTimers();
    setActiveDesktopMenu((previous) => (previous === menuId ? null : menuId));
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsOpen(false);
        closeAllMenus();
        setMobileBuildOpen(false);
        setMobileLearnOpen(false);
        setMobileProductsOpen(false);
        setMobileUseCasesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      clearDesktopTimers();
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const buildIconByLabel = {
    Testnet: FiGlobe,
    Faucet: FiDroplet,
    'Developer Docs': FiBookOpen,
    'MST Explorer': FiSearch,
    'Grant Program': FiZap,
    'Developer Support Forum': FiUsers,
    'Personalized Dev Support': FiTool
  };

  const learnIconByLabel = {
    'Block Validation Process': FiCpu,
    'DAO & MST Chain': FiUsers,
    'No Code Fractional Validator': FiTool,
    'Solidity : EVM Programming Language': FiCode,
    Transparency: FiEye
  };

  const productIconByName = {
    BridgeKey: FiLink,           // Link for bridging
    'MST Buddy': FiUsers,        // Users for buddy/assistant
    'MasterStroke Academy': FiBookOpen    // BookOpen for academy/education
  };

  const navLinkClass = (active) =>
    `group relative text-sm font-medium  tracking-tight transition-colors ${active ? 'text-white' : 'text-white/50 hover:text-white'}`;

  const renderBuildDropdown = () => (
    <MegaMenu
      menuId="build"
      widthClass="w-[700px] max-w-[calc(100vw-2rem)]"
      anchorRef={buildButtonRef}
      positionStrategy="fixed"
      viewportMargin={16}
      offsetY={14}
      onMouseEnter={() => requestOpenDesktopMenu('build')}
      onMouseLeave={requestCloseDesktopMenu}
      sections={buildResources.map((group) => ({
        title: t(group.titleKey),
        items: group.items.map((item) => ({
          ...item,
          label: t(item.labelKey),
          icon: buildIconByLabel[item.label]
        }))
      }))}
      onItemClick={closeAllMenus}
    />
  );

  const renderLearnDropdown = () => (
    <MegaMenu
      menuId="learn"
      widthClass="w-[700px] max-w-[calc(100vw-2rem)]"
      anchorRef={learnButtonRef}
      positionStrategy="fixed"
      viewportMargin={16}
      offsetY={14}
      onMouseEnter={() => requestOpenDesktopMenu('learn')}
      onMouseLeave={requestCloseDesktopMenu}
      onItemClick={closeAllMenus}
      sections={learnResources.map((group) => ({
        title: t(group.titleKey),
        items: group.items.map((item) => ({
          ...item,
          label: t(item.labelKey),
          icon: learnIconByLabel[item.label]
        }))
      }))}
    />
  );

  const renderProductsDropdown = () => (
    <MegaMenu
      menuId="products"
      widthClass="w-[700px] max-w-[calc(100vw-2rem)]"
      anchorRef={productsButtonRef}
      positionStrategy="fixed"
      viewportMargin={16}
      offsetY={14}
      onMouseEnter={() => requestOpenDesktopMenu('products')}
      onMouseLeave={requestCloseDesktopMenu}
      onItemClick={closeAllMenus}
      sections={[
        {
          title: t('productsMenu.title'),
          items: productsResources.map((product) => ({
            label: t(product.tKey),
            description: t(product.descriptionKey),
            href: product.href,
            icon: productIconByName[product.name]
          }))
        }
      ]}
      highlight={{
        sectionTitle: t('productsMenu.featured_title'),
        eyebrow: t('productsMenu.eyebrow'),
        title: t(productsResources[0]?.tKey) ?? 'BridgeKey',
        description: t(productsResources[0]?.descriptionKey) ?? 'Cross-chain asset bridging',
        href: productsResources[0]?.href ?? '#',
        cta: t('productsMenu.cta'),
        icon: productIconByName[productsResources[0]?.name] ?? FiLink,
        asLink: true
      }}
    />
  );

  const renderUseCasesDropdown = () => (
    <MegaMenu
      menuId="usecases"
      widthClass="w-[700px] max-w-[calc(100vw-2rem)]"
      leftScrollable
      anchorRef={usecasesButtonRef}
      positionStrategy="fixed"
      viewportMargin={16}
      offsetY={14}
      onMouseEnter={() => requestOpenDesktopMenu('usecases')}
      onMouseLeave={requestCloseDesktopMenu}
      onItemClick={closeAllMenus}
      sections={[
        {
          title: t('usecasesMenu.title'),
          items: usecases.map((usecase) => ({
            label: t(usecase.tKey),
            href: `/${usecase.link}`,
            prefix: usecase.id,
            icon: FiGrid
          }))
        }
      ]}
      highlight={{
        sectionTitle: 'COMING SOON',
        eyebrow: 'INDUSTRY PACKS',
        title: 'Blueprints for real-world sectors',
        description:
          'Curated templates and reference architectures for teams shipping in supply chain, real estate, identity, and more.',
        cta: 'Explore usecases',
        icon: FiZap
      }}
    />
  );

  const mounted = useMounted();
  if (!mounted) return null;
  return (
    <motion.header
      ref={navbarRef}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 mx-auto w-full max-w-[90rem] px-4 sm:px-5 lg:px-6"
    >
      <div
        className="relative rounded-2xl border border-white/10 shadow-[0_8px_26px_rgba(0,0,0,0.28)] transition-all duration-300"
      >
        <div className="relative  rounded-2xl bg-black/90 backdrop-blur-xl group/nav">
          {/* 1. Drifting red aurora */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <div className="absolute -top-1/2 -left-[10%] h-[200%] w-[55%] animate-[navAuroraDrift_9s_ease-in-out_infinite_alternate] rounded-[50%] blur-sm"
              style={{ background: 'radial-gradient(ellipse at center, rgba(220,30,30,0.18) 0%, rgba(180,20,20,0.07) 40%, transparent 70%)', willChange: 'transform' }} />
            <div className="absolute -top-1/2 right-[5%] h-[200%] w-[40%] animate-[navAuroraDrift2_12s_ease-in-out_infinite_alternate] rounded-[50%] blur-[3px]"
              style={{ background: 'radial-gradient(ellipse at center, rgba(255,60,60,0.10) 0%, rgba(180,20,20,0.04) 45%, transparent 70%)', willChange: 'transform' }} />
          </div>

          {/* 2. Grid overlay */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{
              backgroundimg: 'linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              WebkitMaskimg: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 20%, rgba(0,0,0,0.6) 80%, transparent 100%)',
              maskimg: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 20%, rgba(0,0,0,0.6) 80%, transparent 100%)',
            }} />

          {/* 3. Shimmer sweep */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <div className="absolute inset-y-0 -left-full w-[60%] animate-[navShimmer_7s_ease-in-out_infinite]"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.022) 40%, rgba(255,80,80,0.03) 50%, rgba(255,255,255,0.022) 60%, transparent 100%)',
                willChange: 'transform',
              }} />
          </div>

          {/* 4. Left edge pulse */}
          <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-[3px] animate-[navEdgePulse_3.5s_ease-in-out_infinite] rounded-l-[18px]"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(220,40,40,0.6), rgba(255,80,80,0.8), rgba(220,40,40,0.6), transparent)' }} />

          {/* 5. Floating red micro-dots */}
          {[
            { left: '12%', top: '30%', dur: '3.2s', delay: '0s' },
            { left: '25%', top: '60%', dur: '4.1s', delay: '-1.4s' },
            { left: '38%', top: '25%', dur: '3.7s', delay: '-0.7s' },
            { left: '51%', top: '70%', dur: '4.8s', delay: '-2.1s' },
            { left: '63%', top: '40%', dur: '3.3s', delay: '-0.3s' },
            { left: '74%', top: '55%', dur: '5.2s', delay: '-1.8s' },
            { left: '84%', top: '20%', dur: '3.9s', delay: '-0.9s' },
            { left: '91%', top: '65%', dur: '4.4s', delay: '-2.5s' },
          ].map((d, i) => (
            <div key={i} aria-hidden="true"
              className="pointer-events-none absolute h-[2px] w-[2px] rounded-full"
              style={{
                left: d.left, top: d.top,
                background: 'rgba(255,80,80,0.55)',
                animation: `navDot ${d.dur} ease-in-out infinite ${d.delay} alternate`,
                willChange: 'transform, opacity',
              }} />
          ))}

          {/* ↑↑↑ END ANIMATION LAYERS ↑↑↑ */}
          <nav className="relative z-20 flex h-16 w-full items-center justify-between px-4 lg:px-8">

            <Link to={"/"} className="lg:-ml-5 ml-0 flex items-center h-full group overflow-visible">
              <img
                src="/mstlogoo.png"
                alt="MST logo"
                width={250}
                height={80}
                className="hidden lg:block h-[100px] w-auto object-contain transition-all duration-500 translate-y-1 group-hover:drop-shadow-[0_0_20px_rgba(255,45,45,0.4)] t-10"
                priority
              />
              <img
                src="/mstlogoo.png"
                alt="MST logo mobile"
                width={150}
                height={50}
                className="block lg:hidden h-[60px] w-auto object-contain ml-2"
                priority
              />
            </Link>

            <ul className="hidden items-center gap-10 lg:flex">
              {navItems.map((item) => (
                <li key={item.id}>
                  {item.id === 'build' ? (
                    <div className="relative" onMouseEnter={() => requestOpenDesktopMenu('build')} onMouseLeave={requestCloseDesktopMenu}>
                      <button
                        type="button"
                        ref={buildButtonRef}
                        onClick={() => toggleDesktopMenu('build')}
                        className={navLinkClass(false)}
                        aria-expanded={activeDesktopMenu === 'build'}

                      >
                        <span>{item.label}</span>
                        <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#ff2d2d] transition-all duration-300 group-hover:w-full" />
                      </button>

                      <AnimatePresence>{activeDesktopMenu === 'build' ? renderBuildDropdown() : null}</AnimatePresence>
                    </div>
                  ) : item.id === 'learn' ? (
                    <div className="relative" onMouseEnter={() => requestOpenDesktopMenu('learn')} onMouseLeave={requestCloseDesktopMenu}>
                      <button
                        type="button"
                        ref={learnButtonRef}
                        onClick={() => toggleDesktopMenu('learn')}
                        className={navLinkClass(false)}
                        aria-expanded={activeDesktopMenu === 'learn'}
                      >
                        <span>{item.label}</span>
                        <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#ff2d2d] transition-all duration-300 group-hover:w-full" />
                      </button>

                      <AnimatePresence>{activeDesktopMenu === 'learn' ? renderLearnDropdown() : null}</AnimatePresence>
                    </div>
                  ) : item.id === 'products' ? (
                    <div className="relative" onMouseEnter={() => requestOpenDesktopMenu('products')} onMouseLeave={requestCloseDesktopMenu}>
                      <button
                        type="button"
                        ref={productsButtonRef}
                        onClick={() => toggleDesktopMenu('products')}
                        className={navLinkClass(false)}
                        aria-expanded={activeDesktopMenu === 'products'}
                      >
                        <span>{item.label}</span>
                        <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#ff2d2d] transition-all duration-300 group-hover:w-full" />
                      </button>

                      <AnimatePresence>{activeDesktopMenu === 'products' ? renderProductsDropdown() : null}</AnimatePresence>
                    </div>
                  ) : item.id === 'usecases' ? (
                    <div className="relative" onMouseEnter={() => requestOpenDesktopMenu('usecases')} onMouseLeave={requestCloseDesktopMenu}>
                      <button
                        type="button"
                        ref={usecasesButtonRef}
                        onClick={() => toggleDesktopMenu('usecases')}
                        className={navLinkClass(false)}
                        aria-expanded={activeDesktopMenu === 'usecases'}
                      >
                        <span>{item.label}</span>
                        <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#ff2d2d] transition-all duration-300 group-hover:w-full" />
                      </button>

                      <AnimatePresence>{activeDesktopMenu === 'usecases' ? renderUseCasesDropdown() : null}</AnimatePresence>
                    </div>
                  ) : (
                    (item.href && item.href.startsWith('http') ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={navLinkClass(item.active)}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#ff2d2d] transition-all duration-300 ${item.active ? 'w-full' : 'w-0 group-hover:w-full'
                            }`}
                        />
                      </a>
                    ) : (
                      <Link to={item.href} className={navLinkClass(item.active)}>
                        <span>{item.label}</span>
                        <span
                          className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#ff2d2d] transition-all duration-300 ${item.active ? 'w-full' : 'w-0 group-hover:w-full'
                            }`}
                        />
                      </Link>
                    ))
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">

              {/* Explore Button */}
              <div className="hidden lg:block relative group">
                <div className="absolute inset-0 rounded-full bg-[#ff2d2d] opacity-20 blur-md transition-opacity duration-300 group-hover:opacity-50" />

                <Link
                  to="/#ecosystemSection"
                  className="relative inline-flex items-center space-x-2 rounded-full
      bg-gradient-to-r from-[#ff2d2d] to-[#ff4d4d]
      px-6 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-white
      transition-all duration-300 ease-out
      hover:shadow-[0_6px_20px_rgba(255,45,45,0.4)]
      hover:scale-[1.05] active:scale-95"
                >
                  <span>{th('Join_Ecosystem')}</span>
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>

              {/* Get Started Button */}
              <div className="hidden lg:block relative group">
                <div className="absolute inset-0 rounded-full bg-white opacity-10 blur-md transition-opacity duration-300 group-hover:opacity-30" />

                <Link
                  to="/about-us"
                  className="relative inline-flex items-center space-x-2 rounded-full
      bg-white px-6 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-black
      transition-all duration-300 ease-out
      hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)]
      hover:scale-[1.05] active:scale-95"
                >
                  <span>{th('Button_Get_Started')}</span>
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>

              <div className="hidden lg:block relative group">
                <LanguageDropdown />
              </div>

            </div>


            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              onClick={() => {
                setIsOpen((previous) => !previous);
                setMobileBuildOpen(false);
                setMobileLearnOpen(false);
                setMobileProductsOpen(false);
                setMobileUseCasesOpen(false);
                setActiveDesktopMenu(null);
              }}
              className="group relative inline-flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            >
              <span className={`h-0.5 w-4 origin-center bg-white transition-all duration-300 ${isOpen ? 'translate-y-[8px] rotate-45' : ''}`} />
              <span className={`h-0.5 w-4 bg-white transition-all duration-300 ${isOpen ? 'scale-x-0 opacity-0' : 'opacity-100'}`} />
              <span className={`h-0.5 w-4 origin-center bg-white transition-all duration-300 ${isOpen ? '-translate-y-[8px] -rotate-45' : ''}`} />
            </button>
          </nav>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 top-full mt-2 rounded-2xl border border-white/10 bg-black p-4 text-white shadow-2xl backdrop-blur-[40px] lg:hidden"
          >
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setMobileBuildOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-sm font-bold lowercase text-white transition-all hover:bg-red-500/10"
              >
                <span className="flex items-center gap-3">
                  {t('menu.build')}
                </span>
                <ChevronRight size={16} className={`transition-transform duration-300 ${mobileBuildOpen ? 'rotate-90' : ''}`} />
              </button>

              <AnimatePresence>
                {mobileBuildOpen ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -6 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden rounded-xl border border-white/10 bg-white/5 px-3 py-3"
                  >
                    <div className="space-y-4">
                      {buildResources.map((group) => (
                        <div key={group.title} className="space-y-2">
                          <p className="px-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-red-500">{t(group.titleKey)}</p>
                          <div className="space-y-1">
                            {group.items.map((item) => (
                              item.href && item.href.startsWith('http') ? (
                                <a
                                  key={item.label}
                                  href={item.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setIsOpen(false)}
                                  className="group flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-white/70 transition-all hover:bg-red-500/10 hover:text-white"
                                >
                                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">{t(item.labelKey)}</span>
                                  <ChevronRight size={12} className="text-white/25 transition-transform duration-300 group-hover:translate-x-0.5" />
                                </a>
                              ) : (
                                <Link
                                  key={item.label}
                                  to={item.href}
                                  onClick={() => setIsOpen(false)}
                                  className="group flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-white/70 transition-all hover:bg-red-500/10 hover:text-white"
                                >
                                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">{t(item.labelKey)}</span>
                                  <ChevronRight size={12} className="text-white/25 transition-transform duration-300 group-hover:translate-x-0.5" />
                                </Link>
                              )
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setMobileLearnOpen((prev) => !prev)}
                className="mt-1 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold lowercase text-white/60 transition-all hover:bg-white/5 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  {t('menu.learn')}
                </span>
                <ChevronRight size={16} className={`transition-transform duration-300 ${mobileLearnOpen ? 'rotate-90' : ''}`} />
              </button>

              <AnimatePresence>
                {mobileLearnOpen ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -6 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden rounded-xl border border-white/10 bg-white/5 px-3 py-3"
                  >
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <p className="px-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-red-500">{t('learnMenu.blockchain_title')}</p>
                        <div className="space-y-1">
                          {learnResources[0].items.map((item) => (
                            <Link
                              key={item.label}
                              to={item.href}
                              onClick={() => setIsOpen(false)}
                              className="group flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-white/70 transition-all hover:bg-red-500/10 hover:text-white"
                            >
                              <span className="transition-transform duration-300 group-hover:translate-x-0.5">{item.label}</span>
                              <ChevronRight size={12} className="text-white/25 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                className="mt-1 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold lowercase text-white/60 transition-all hover:bg-white/5 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  {t('menu.products')}
                </span>
                <ChevronRight size={16} className={`transition-transform duration-300 ${mobileProductsOpen ? 'rotate-90' : ''}`} />
              </button>

              <AnimatePresence>
                {mobileProductsOpen ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -6 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden rounded-xl border border-white/10 bg-white/5 px-3 py-3"
                  >
                    <div className="space-y-2">
                      <p className="px-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-red-500">{t('productsMenu.title')}</p>
                      {productsResources.map((product, index) => (
                        product.href && product.href.startsWith('http') ? (
                          <a
                            key={product.name}
                            href={product.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className={`block rounded-lg px-3 py-2 transition-all hover:bg-white/5 ${index !== productsResources.length - 1 ? 'border-b border-white/10' : ''}`}
                          >
                            <div className="text-xs font-bold text-white transition-all hover:text-red-400">
                              {t(product.tKey)}
                            </div>
                            <div className="mt-1 text-[11px] text-white/55">
                              {t(product.descriptionKey)}
                            </div>
                          </a>
                        ) : (
                          <Link
                            key={product.name}
                            to={product.href}
                            onClick={() => setIsOpen(false)}
                            className={`block rounded-lg px-3 py-2 transition-all hover:bg-white/5 ${index !== productsResources.length - 1 ? 'border-b border-white/10' : ''}`}
                          >
                            <div className="text-xs font-bold text-white transition-all hover:text-red-400">
                              {t(product.tKey)}
                            </div>
                            <div className="mt-1 text-[11px] text-white/55">
                              {t(product.descriptionKey)}
                            </div>
                          </Link>
                        )
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setMobileUseCasesOpen((prev) => !prev)}
                className="mt-1 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold lowercase text-white/60 transition-all hover:bg-white/5 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  {t('menu.usecases')}
                </span>
                <ChevronRight size={16} className={`transition-transform duration-300 ${mobileUseCasesOpen ? 'rotate-90' : ''}`} />
              </button>

              <AnimatePresence>
                {mobileUseCasesOpen ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -6 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden rounded-xl border border-white/10 bg-white/5 px-3 py-3"
                  >
                    <div className="grid max-h-[450px] grid-cols-1 gap-2 overflow-y-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid-cols-2">
                      {usecases.map((item) => (
                        <Link
                          key={item.id}
                          to={`/${item.link}`}
                          onClick={() => setIsOpen(false)}
                          className="rounded-xl border border-white/10 bg-black/20 px-3 py-3 transition-all hover:border-[#EA2828]/70 hover:bg-white/5"
                        >
                          <div className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-red-500">{item.id}</div>
                          <div className="mt-1 text-xs font-semibold text-white/85">{t(item.tKey)}</div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {navItems
                .filter((item) => item.label !== 'Build' && item.label !== 'Learn' && item.label !== 'Products' && item.label !== 'Usecases')
                .map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold lowercase transition-all ${item.active ? 'bg-teal-500/10 text-[#2DD4BF]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`h-1.5 w-1.5 rounded-full shadow-sm ${item.active ? 'bg-[#2DD4BF]' : 'bg-white/20'}`} />
                      {item.label}
                    </span>
                    <svg className="h-4 w-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
            </div>

            <div className="mt-4 px-2">
              <Link
                to="/#ecosystemSection"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-red-400 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-[0_6px_20px_rgba(255,45,45,0.35)] transition-all hover:brightness-110 active:scale-95"
              >
                <span>explore ecosystem</span>
              </Link>
            </div>
            <div className="mt-4 px-2">
              <Link
                to="/about-us"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-black shadow-[0_6px_20px_rgba(255,255,255,0.16)] transition-all hover:bg-white/90 active:scale-95"
              >
                <span>get started</span>
              </Link>
            </div>
            <div className="mt-4 px-2 pb-6">
              <LanguageDropdown />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}