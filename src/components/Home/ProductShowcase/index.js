import { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SCROLL_THRESHOLD = 60;

const LogoFlipSection = () => {
  const { t } = useTranslation("homepage");

  const logos = [
    {
      src: "/assets/bridgekey.png",
      title: t("Product_BridgeKey_Title", "Bridge Key"),
      description: t("Product_BridgeKey_Desc", "BridgeKey is a secure and powerful multi-chain wallet designed to simplify digital asset management. It enables seamless transactions, cross-chain transfers, and advanced security features, making it the perfect gateway for users entering the Web3 ecosystem."),
      stats: { 
        [t("Product_Stat_Users", "Users")]: "15K+", 
        [t("Product_Stat_Downloads", "Downloads")]: "20K", 
        [t("Product_Stat_Reliability", "Reliability")]: "99.9%" 
      },
      link: "https://bridgekey.io/",
    },
    {
      src: "/assets/buddy.png",
      title: t("Product_MSTBuddy_Title", "MST Buddy"),
      description: t("Product_MSTBuddy_Desc", "MST Buddy is an AI-powered blockchain assistant that helps users explore, learn, and interact with the MST ecosystem effortlessly. It provides real-time insights, smart recommendations, and 24/7 guidance for developers and users."),
      stats: { 
        [t("Product_Stat_Queries", "Queries")]: "1.2M", 
        [t("Product_Stat_Accuracy", "Accuracy")]: "98%", 
        [t("Product_Stat_ActiveNodes", "Active Nodes")]: "9+" 
      },
      link: "https://buddy.mstblockchain.com/",
    },
    {
      src: "/assets/acadmey.png",
      title: t("Product_Academy_Title", "MasterStroke Academy"),
      description: t("Product_Academy_Desc", "MasterStroke Academy is a next-generation learning platform focused on blockchain and Web3 development. It offers hands-on training, real-world projects, and industry-focused learning paths to help individuals build decentralized applications and grow in the Web3 space."),
      stats: {
        [t("Product_Stat_OnChainCertificates", "On-Chain Certificates")]: " ",
        [t("Product_Stat_DAppsBuilt", "DApps Built")]: " ",
        [t("Product_Stat_Web3Builders", "Web3 Builders")]: " ",
      },
      link: "/MST-Academy",
    },
  ];
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const accRef = useRef(0);
  const busyRef = useRef(false);
  const activeIndexRef = useRef(0);

  // keep ref in sync — wheel handler needs latest index without re-attaching listener
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // --- MOUSE TRACKING FOR 3D INTERACTION ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 100 };
  const tiltX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [15, -15]),
    springConfig,
  );
  const tiltY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-15, 15]),
    springConfig,
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // go to a specific card index
  const goTo = useCallback((idx) => {
    if (busyRef.current) return;
    const clamped = Math.max(0, Math.min(logos.length - 1, idx));
    if (clamped === activeIndexRef.current) return;
    busyRef.current = true;
    setActiveIndex(clamped);
    setTimeout(() => {
      busyRef.current = false;
    }, 350);
  }, []);

  // Attach wheel on the section element with passive:false → allows preventDefault
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onWheel = (e) => {
      const idx = activeIndexRef.current;
      const goingDown = e.deltaY > 0;

      // at first card scrolling up → let page scroll naturally
      if (idx === 0 && !goingDown) return;
      // at last card scrolling down → let page scroll naturally
      if (idx === logos.length - 1 && goingDown) return;

      // between cards → block page scroll, switch card instead
      e.preventDefault();
      e.stopPropagation();

      if (busyRef.current) return;

      accRef.current += e.deltaY;
      if (Math.abs(accRef.current) < SCROLL_THRESHOLD) return;

      const direction = accRef.current > 0 ? 1 : -1;
      accRef.current = 0;
      goTo(idx + direction);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goTo]);

  // Touch support
  const touchStartY = useRef(null);

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartY.current === null) return;
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(diff) < 40) return;
    const direction = diff > 0 ? 1 : -1;
    const idx = activeIndexRef.current;
    if (direction === -1 && idx === 0) return;
    if (direction === 1 && idx === logos.length - 1) return;
    goTo(idx + direction);
    touchStartY.current = null;
  };

  const current = logos[activeIndex];
  const words = current.title.split(" ");
  const firstWord = words[0] || "";
  const secondWord = words.slice(1).join(" ") || "";
  const rotateY = activeIndex * 180;

  return (
    <div
      id="ProductShowcase"
      ref={sectionRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{
        minHeight: "100vh",
        background: `radial-gradient(circle at center, #ffffff 0%, #fef2f2 100%)`,
        overflow: "visible",
      }}
      className="relative text-black"
    >
      <div className="min-h-[100vh] flex flex-col justify-center overflow-visible">
        <div className="container mx-auto px-4 sm:px-6 lg:px-16 relative z-10">
          <h2 className="bungee-regular text-3xl sm:text-4xl md:text-6xl leading-tight tracking-tight text-black mt-2 sm:mt-14 md:mt-20 font-extrabold uppercase">
            {t("Products_Title", "Our")}{" "}
            <span className="text-transparent bg-clip-text bg-red-600">
              {t("Products_Subtitle", "Products")}
            </span>
          </h2>

          <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-10 lg:gap-20">
            {/* LEFT → ATTRACTIVE & INTERACTIVE 3D LOGO AREA */}
            <div className="w-full lg:w-1/2 flex justify-center perspective-[1200px]">
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: "preserve-3d",
                }}
                className="relative w-52 h-52 sm:w-72 sm:h-72 lg:w-[500px] lg:h-[500px] flex items-center justify-center"
              >
                {/* Visual Depth Elements */}
                <div className="absolute inset-0 bg-red-500/10 rounded-full blur-3xl scale-75 animate-pulse" />

                {/* 3D Glass Orbit Rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-4 border-[1px] border-dashed border-red-500 rounded-full opacity-40"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-10 border-[1.5px] border-red-500 rounded-full opacity-60"
                />

                {/* Main Logo with Scroll Flip */}
                <motion.div
                  className="relative z-10 w-full h-full flex items-center justify-center"
                  animate={{
                    rotateY,
                    y: [0, -20, 0],
                  }}
                  transition={{
                    rotateY: { type: "spring", damping: 20, stiffness: 100 },
                    y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <img
                    src={current.src}
                    alt={current.title}
                    className="max-w-[75%] max-h-[75%] object-contain drop-shadow-[0_30px_60px_rgba(220,38,38,0.15)]"
                    style={{
                      transform:
                        Math.floor(rotateY / 180) % 2 === 0
                          ? "translateZ(50px)"
                          : "scaleX(-1) translateZ(50px)",
                    }}
                  />

                  {/* Under-glow that moves with the logo */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-red-600/10 blur-[80px] rounded-full" />
                </motion.div>

                {/* Dynamic Shadow on the floor */}
                <motion.div
                  className="absolute bottom-4 w-1/2 h-6 bg-black/5 blur-xl rounded-[100%]"
                  style={{ scale: useTransform(tiltX, [-15, 15], [0.8, 1.2]) }}
                />
              </motion.div>
            </div>

            {/* RIGHT → CONTENT */}
            <div className="w-full lg:w-1/2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  onAnimationComplete={() => {
                    busyRef.current = false;
                  }}
                >
                  {/* TITLE */}
                  <h1 className="bungee-regular text-2xl sm:text-3xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-black font-extrabold uppercase">
                    <span className="bg-black rounded-xl text-white px-2 mr-2">
                      {firstWord}
                    </span>
                    <span className="text-red-600">{secondWord}</span>
                  </h1>

                  {/* DESCRIPTION */}
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl mt-3 sm:mt-5 font-semibold text-gray-900 mb-3 sm:mb-8 max-w-md">
                    {current.description}
                  </p>

                  {/* STATS */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-10">
                    {Object.entries(current.stats).map(([key, value]) => (
                      <div key={key} className="border-l-5 border-red-600 pl-4">
                        <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-600 font-bold">
                          {key}
                        </p>
                        <p className="text-lg sm:text-xl md:text-2xl bungee-regular font-mono text-black">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* NAV DOTS — now clickable */}
              <div className="flex gap-3 justify-center lg:justify-start">
                {logos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-3 rounded-full transition-all border-0 cursor-pointer ${
                      i === activeIndex ? "bg-red-600 w-8" : "bg-gray-300 w-3"
                    }`}
                  />
                ))}
              </div>

              {/* BUTTON */}
              <div className="mt-4 sm:mt-10 flex justify-center lg:justify-start">
                {current.link && current.link.startsWith("http") ? (
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-red-600 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-black transition-all duration-300 inline-block shadow-lg shadow-red-600/20 hover:shadow-black/30"
                  >
                    {t("Learn_more", "Learn More")}
                  </a>
                ) : (
                  <Link
                    to={current.link || "#"}
                    className="px-6 py-3 bg-red-600 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-black transition-all duration-300 inline-block shadow-lg shadow-red-600/20 hover:shadow-black/30"
                  >
                    {t("Learn_more", "Learn More")}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoFlipSection;
