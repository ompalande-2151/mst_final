import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/hero/download.jpg",
    alt: "Institutional Web3 data visualization",
    width: 1200,
    height: 900,
  },
  {
    src: "/hero/Ecosystem.jpg",
    alt: "Web3 data visualization",
    width: 1200,
    height: 900,
  },
  {
    src: "/hero/Futurescale.jpg",
    alt: "Decentralized infrastructure abstract network",
    width: 1200,
    height: 900,
  },
];

export default function HeroImage() {
  const [slideCount, setSlideCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const activeIndex = slideCount % slides.length;

  useEffect(() => {
    setMounted(true);
    const intervalId = setInterval(() => {
      setSlideCount((prev) => prev + 1);
    }, 6000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="w-full lg:w-auto relative flex items-center justify-center lg:items-center lg:justify-end self-center">
      {/* Orbit 1: Inner Solid Ring */}
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[0%] -left-[35%] w-[110%] h-[110%] border-[0.5px] border-red-300 rounded-full hidden lg:flex items-center justify-center pointer-events-none z-0"
      >
        <div className="absolute w-[6px] h-[6px] bg-red-600 rounded-full bottom-[18%] right-[8%] shadow-[0_0_10px_#ff2d2d]" />

        {/* Orbital Text Node */}
        <motion.div
          animate={{ rotate: [-360, 0] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[10%] flex items-center gap-2"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
          </span>
          <span className="text-[9px] font-black tracking-[0.2em] text-red-300 whitespace-nowrap">
            Use Cases
          </span>
        </motion.div>
      </motion.div>

      {/* Orbit 2: Middle Dashed Ring */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -left-[60%] w-[140%] h-[140%] border-[0.5px] border-black/10 rounded-full border-dashed hidden lg:flex items-center justify-center pointer-events-none z-0"
      >
        <div className="absolute w-2 h-2 bg-accent rounded-full top-[12%] shadow-[0_0_15px_#ff2d2d]" />

        {/* Orbital Text Node */}
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute -left-[5px] top-[50%] -translate-y-1/2 flex items-center gap-2 pr-4 bg-white/40 backdrop-blur-[2px] rounded-full p-1 border border-white/50"
        >
          <div className="h-px w-8 bg-gradient-to-r from-transparent via-accent to-red-200" />
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="text-[10px] font-black tracking-[0.2em] text-red-400 whitespace-nowrap">
            9+ Active Nodes
          </span>
        </motion.div>
      </motion.div>

      {/* Orbit 3: Outer Faint Ring */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[35%] -left-[85%] w-[170%] h-[170%] border-[0.5px] border-black/5 rounded-full hidden lg:flex items-center justify-center pointer-events-none z-0"
      >
        {/* Orbital Text Node */}
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[20%] left-[10%] flex items-center gap-2 opacity-50"
        >
          <span className="relative inline-flex rounded-full h-1 w-1 bg-black"></span>
          <span className="text-[8px] font-bold tracking-[0.25em] text-red-500 whitespace-nowrap">
            MasterStroke
          </span>
        </motion.div>
      </motion.div>

      {/* Small floating local elements */}
      <motion.div
        animate={{ y: [-15, 15, -15], x: [-10, 10, -10], rotate: [0, 90, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute -top-5 -left-10 w-24 h-24 border border-red-500 rounded-full flex items-center justify-center opacity-60 z-0"
      >
        <div className="w-16 h-16 border border-red-500 rounded-full" />
        <div className="absolute w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_10px_#ff2d2d] top-0" />
      </motion.div>

      <motion.div
        animate={{ y: [15, -15, 15], rotate: [0, -90, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-4 -right-8 w-32 h-32 border border-red-500 rounded-full border-dashed flex items-center justify-center opacity-50 z-0"
      >
        <div className="absolute w-2 h-2 bg-black rounded-full bottom-2 right-4" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 [perspective:1200px]"
      >
        <motion.div
          animate={{ rotateY: slideCount * -360 }}
          transition={{ duration: 5, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-full h-full origin-center"
        >
          <div
            className="relative overflow-hidden rounded-[2rem] border border-accent/10 bg-gradient-to-br from-white/90 via-white to-zinc-100/90 p-2 lg:mr-20 lg:mb-10 shadow-glow lg:[transform:rotateX(13deg)_rotateY(-16deg)] transition-transform duration-700 ease-in-out hover:[transform:rotateX(0deg)_rotateY(0deg)] hover:shadow-[0_0_120px_rgba(255,45,45,0.25)]"
            style={{
              boxShadow:
                "0 0 90px rgba(255, 45, 45, 0.15), 0 34px 76px rgba(0, 0, 0, 0.25)",
              transformOrigin: "50% 50%",
            }}
          >
            <div className="relative w-[195px] h-[360px] sm:w-[300px] sm:h-[480px] overflow-hidden rounded-[1.5rem] border border-black/10 bg-black/5 mx-auto flex items-center justify-center">
              {slides.map((slide, index) => (
                <motion.div
                  key={slide.src}
                  initial={{
                    opacity: index === 0 ? 1 : 0,
                    scale: index === 0 ? 1 : 1.01,
                  }}
                  animate={{
                    opacity: activeIndex === index ? 1 : 0,
                    scale: activeIndex === index ? 1 : 1.01,
                  }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="absolute inset-0"
                  style={{
                    zIndex: activeIndex === index ? 10 : 0,
                    pointerEvents: activeIndex === index ? "auto" : "none",
                  }}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    className="object-cover"
                    style={{
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                    }}
                    priority={true}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent pointer-events-none" />

              {/* Loop Progress Indicators */}
              <div className="absolute bottom-5 left-6 flex items-center gap-2 z-20">
                {slides.map((_, index) => (
                  <div
                    key={index}
                    className="relative h-1 w-8 overflow-hidden rounded-full bg-white/30 backdrop-blur-sm"
                  >
                    {activeIndex === index && (
                      <motion.div
                        key={`progress-${activeIndex}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 6, ease: "linear" }}
                        className="absolute left-0 top-0 h-full bg-white shadow-[0_0_8px_white]"
                      />
                    )}
                    {activeIndex > index && (
                      <div className="absolute left-0 top-0 h-full w-full bg-white/60" />
                    )}
                  </div>
                ))}
                <div className="ml-2 text-[9px] font-bold tracking-widest text-white/90">
                  0{activeIndex + 1} / 0{slides.length}
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -right-12 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-[60px]" />
            <div />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
