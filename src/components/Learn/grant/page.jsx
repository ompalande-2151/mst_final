
import React, { useEffect } from "react";
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet-async';
import "./GrantTracks.css";

gsap.registerPlugin(ScrollTrigger);

export default function Grant() {
  const { t } = useTranslation("learn_details");
  const title = t('GR.hero_title');

  const titleContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.15
      }
    }
  };

  const titleChar = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
    }
  };

  useEffect(() => {
    const intervals = [];
    const containers = document.querySelectorAll(".hero-image-container");

    containers.forEach((container) => {
      let images = container.querySelectorAll(".hero-img");
      let index = 0;

      const id = setInterval(() => {
        images[index].classList.remove("active");
        index = (index + 1) % images.length;
        images[index].classList.add("active");
      }, 4500);

      intervals.push(id);
    });

    const ctx = gsap.context(() => {
      const grids = gsap.utils.toArray('.grid');
      const imageFrom = {
        x: -120,
        y: 40,
        opacity: 0,
        scale: 0.9,
        rotate: -3,
        filter: 'blur(8px)'
      };
      const imageTo = {
        x: 0,
        y: 0,
        opacity: 1,
        scale: 1,
        rotate: 0,
        filter: 'blur(0px)',
        duration: 1.1,
        ease: 'power3.out'
      };

      const getGridParts = (grid) => {
        const imageCard = grid.querySelector('.hero-card');
        const textBlock = Array.from(grid.children).find(
          (child) => child.tagName === 'DIV' && !child.classList.contains('hero-wrapper')
        );
        return { imageCard, textBlock };
      };

      grids.forEach((grid, i) => {
        const { imageCard, textBlock } = getGridParts(grid);
        if (!imageCard || !textBlock) return;

        if (i === 0) {
          gsap.timeline()
            .fromTo(imageCard, imageFrom, imageTo)
            .fromTo(textBlock, { x: 100, opacity: 0, y: 30 }, { x: 0, opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 0.2);
        } else {
          gsap.set(imageCard, imageFrom);
          gsap.set(textBlock, { x: 100, opacity: 0, y: 30 });

          ScrollTrigger.create({
            trigger: grid,
            start: 'top 80%',
            once: true,
            onEnter: () => {
              gsap.timeline()
                .to(imageCard, imageTo)
                .to(textBlock, { x: 0, opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 0.2);
            }
          });
        }

        gsap.to(imageCard, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: grid,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        });
      });
    });

    return () => {
      intervals.forEach((id) => clearInterval(id));
      ctx.revert();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-black font-poppins selection:bg-[#FF2D2D] selection:text-white overflow-x-hidden">
      <Helmet>
        <title>{t('GR.seo_title')}</title>
        <meta name="description" content={t('GR.seo_desc')} />
        <meta name="keywords" content={t('GR.seo_keywords')} />
      </Helmet>


      <section className="grant-section relative z-10">
        <div className="container">
          {/* HEADER */}
          <div className="header">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-black/10 bg-white/60 backdrop-blur-sm text-black text-[10px] font-bold uppercase tracking-[0.3em] mb-8 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF2D2D] animate-ping" />
              {t('GR.hero_badge')}
            </div>
            <motion.h1
              className="bungee-regular text-6xl md:text-7xl leading-[0.95] tracking-tight text-black font-extrabold uppercase"
              variants={titleContainer}
              initial="hidden"
              animate="visible"
            >
              {title.split('').map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  variants={titleChar}
                  className={`inline-block ${char !== ' ' && index >= 6 ? 'red-text' : ''}`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.h1>
            <p className="subtitle">
              {t('GR.hero_desc')}
            </p>
          </div>

          {/* TRACK 1: initGrant */}
          <div className="grid relative overflow-hidden">
            {/* Track Background Orbits */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute top-[5%] left-[5%] h-[320px] w-[320px] rounded-full border-[2px] border-red-300/30 pointer-events-none"
              >
                <div className="absolute bottom-[18%] right-[8%] h-[6px] w-[6px] rounded-full bg-[#FF2D2D] shadow-[0_0_10px_#ff2d2d]" />
                <motion.div
                  animate={{ rotate: [-360, 0] }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-[15%] top-[15%] flex items-center gap-2"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2D2D] opacity-75"></span>
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"></span>
                  </span>
                  <span className="whitespace-nowrap text-[9px] font-black tracking-[0.2em] text-red-500/50 uppercase">MST BLOCKCHAIN</span>
                </motion.div>
              </motion.div>

              <motion.div
                animate={{ y: [-15, 15, -15], x: [-10, 10, -10], rotate: [0, 90, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute left-[30%] top-[25%] flex h-32 w-32 items-center justify-center rounded-full border-2 border-red-500/20 pointer-events-none"
              >
                <div className="h-20 w-20 rounded-full border-2 border-red-500/10" />
                <div className="absolute top-0 h-1.5 w-1.5 rounded-full bg-[#FF2D2D] shadow-[0_0_10px_#ff2d2d]" />
              </motion.div>

              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
                className="absolute bottom-[5%] right-[5%] h-[400px] w-[400px] rounded-full border-[2px] border-red-300/30 pointer-events-none"
              >
                <div className="absolute top-[18%] left-[8%] h-[8px] w-[8px] rounded-full bg-[#FF2D2D] shadow-[0_0_15px_#ff2d2d]" />
              </motion.div>
            </div>
            <div className="hero-wrapper">
              <div className="hero-card">
                <div className="hero-image-container">
                  <img src="/grant/init grant - Banner.jpg" className="hero-img active" alt="initGrant" />
                  <img src="/grant/init grant - Banner.jpg" className="hero-img" alt="initGrant" />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <h2 className="bungee-regular uppercase m-0 p-0">{t('GR.track_1_title').slice(0, 4)}<span className="text-red-600">{t('GR.track_1_title').slice(4)}</span>()</h2>
              </div>
              <span className="track-amount">{t('GR.track_1_amount')}</span>

              <p className="font-medium text-zinc-600 mb-8">
                {t('GR.track_1_desc')}
              </p>

              <div className="space-y-8">
                <div>
                  <span className="list-title">{t('GR.list_activities')}</span>
                  <ul className="activities-list">
                    <li>{t('GR.init_activity_1')}</li>
                    <li>{t('GR.init_activity_2')}</li>
                    <li>{t('GR.init_activity_3')}</li>
                    <li>{t('GR.init_activity_4')}</li>
                    <li>{t('GR.init_activity_5')}</li>
                    <li>{t('GR.init_activity_6')}</li>
                  </ul>
                </div>

                <div>
                  <span className="list-title">{t('GR.list_deliverables')}</span>
                  <ul className="deliverables-list">
                    <li>{t('GR.init_deliverable_1')}</li>
                    <li>{t('GR.init_deliverable_2')}</li>
                    <li>{t('GR.init_deliverable_3')}</li>
                    <li>{t('GR.init_deliverable_4')}</li>
                  </ul>
                </div>
              </div>

              <a href="https://forms.gle/4iZst79GuCS8zs6YA" target="_blank" rel="noopener noreferrer" className="apply-btn">
                {t('GR.init_cta')}
              </a>
            </div>
          </div>

          {/* TRACK 2: buildGrant */}
          <div className="grid relative overflow-hidden">
            {/* Track Background Orbits */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute top-[5%] left-[5%] h-[320px] w-[320px] rounded-full border-[2px] border-red-300/30 pointer-events-none"
              >
                <div className="absolute bottom-[18%] right-[8%] h-[6px] w-[6px] rounded-full bg-[#FF2D2D] shadow-[0_0_10px_#ff2d2d]" />
                <motion.div
                  animate={{ rotate: [-360, 0] }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-[15%] top-[15%] flex items-center gap-2"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2D2D] opacity-75"></span>
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"></span>
                  </span>
                  <span className="whitespace-nowrap text-[9px] font-black tracking-[0.2em] text-red-500/50 uppercase">MST BLOCKCHAIN</span>
                </motion.div>
              </motion.div>

              <motion.div
                animate={{ y: [-15, 15, -15], x: [-10, 10, -10], rotate: [0, 90, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute left-[30%] top-[25%] flex h-32 w-32 items-center justify-center rounded-full border-2 border-red-500/20 pointer-events-none"
              >
                <div className="h-20 w-20 rounded-full border-2 border-red-500/10" />
                <div className="absolute top-0 h-1.5 w-1.5 rounded-full bg-[#FF2D2D] shadow-[0_0_10px_#ff2d2d]" />
              </motion.div>

              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
                className="absolute bottom-[5%] right-[5%] h-[400px] w-[400px] rounded-full border-[2px] border-red-300/30 pointer-events-none"
              >
                <div className="absolute top-[18%] left-[8%] h-[8px] w-[8px] rounded-full bg-[#FF2D2D] shadow-[0_0_15px_#ff2d2d]" />
              </motion.div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <h2 className="bungee-regular uppercase m-0 p-0">{t('GR.track_2_title').slice(0, 5)}<span className="text-red-600">{t('GR.track_2_title').slice(5)}</span>()</h2>
              </div>
              <span className="track-amount">{t('GR.track_2_amount')}</span>

              <p className="font-medium text-zinc-600 mb-8">
                {t('GR.track_2_desc')}
              </p>

              <div className="space-y-8">
                <div>
                  <span className="list-title">{t('GR.list_activities')}</span>
                  <ul className="activities-list">
                    <li>{t('GR.build_activity_1')}</li>
                    <li>{t('GR.build_activity_2')}</li>
                    <li>{t('GR.build_activity_3')}</li>
                    <li>{t('GR.build_activity_4')}</li>
                    <li>{t('GR.build_activity_5')}</li>
                    <li>{t('GR.build_activity_6')}</li>
                  </ul>
                </div>

                <div>
                  <span className="list-title">{t('GR.list_deliverables')}</span>
                  <ul className="deliverables-list">
                    <li>{t('GR.build_deliverable_1')}</li>
                    <li>{t('GR.build_deliverable_2')}</li>
                    <li>{t('GR.build_deliverable_3')}</li>
                    <li>{t('GR.build_deliverable_4')}</li>
                    <li>{t('GR.build_deliverable_5')}</li>
                  </ul>
                </div>
              </div>

              <a href="https://forms.gle/4iZst79GuCS8zs6YA" target="_blank" rel="noopener noreferrer" className="apply-btn">
                {t('GR.build_cta')}
              </a>
            </div>

            <div className="hero-wrapper">
              <div className="hero-card">
                <div className="hero-image-container">
                  <img src="/grant/Copy of Scale grant - Banner.jpg" className="hero-img active" alt="buildGrant" />
                  <img src="/grant/Copy of Scale grant - Banner.jpg" className="hero-img" alt="buildGrant" />
                </div>
              </div>
            </div>
          </div>

          {/* TRACK 3: scaleGrant */}
          <div className="grid relative overflow-hidden">
            {/* Track Background Orbits */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute top-[5%] left-[5%] h-[320px] w-[320px] rounded-full border-[2px] border-red-300/30 pointer-events-none"
              >
                <div className="absolute bottom-[18%] right-[8%] h-[6px] w-[6px] rounded-full bg-[#FF2D2D] shadow-[0_0_10px_#ff2d2d]" />
                <motion.div
                  animate={{ rotate: [-360, 0] }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-[15%] top-[15%] flex items-center gap-2"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2D2D] opacity-75"></span>
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"></span>
                  </span>
                  <span className="whitespace-nowrap text-[9px] font-black tracking-[0.2em] text-red-500/50 uppercase">MST BLOCKCHAIN</span>
                </motion.div>
              </motion.div>

              <motion.div
                animate={{ y: [-15, 15, -15], x: [-10, 10, -10], rotate: [0, 90, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute left-[30%] top-[25%] flex h-32 w-32 items-center justify-center rounded-full border-2 border-red-500/20 pointer-events-none"
              >
                <div className="h-20 w-20 rounded-full border-2 border-red-500/10" />
                <div className="absolute top-0 h-1.5 w-1.5 rounded-full bg-[#FF2D2D] shadow-[0_0_10px_#ff2d2d]" />
              </motion.div>

              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
                className="absolute bottom-[5%] right-[5%] h-[400px] w-[400px] rounded-full border-[2px] border-red-300/30 pointer-events-none"
              >
                <div className="absolute top-[18%] left-[8%] h-[8px] w-[8px] rounded-full bg-[#FF2D2D] shadow-[0_0_15px_#ff2d2d]" />
              </motion.div>
            </div>
            <div className="hero-wrapper">
              <div className="hero-card">
                <div className="hero-image-container">
                  <img src="/grant/Build grant-Banner (4).jpg" className="hero-img active" alt="scaleGrant" />
                  <img src="/grant/Build grant-Banner (4).jpg" className="hero-img" alt="scaleGrant" />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <h2 className="bungee-regular uppercase m-0 p-0">{t('GR.track_3_title').slice(0, 5)}<span className="text-red-600">{t('GR.track_3_title').slice(5)}</span>()</h2>
              </div>
              <span className="track-amount">{t('GR.track_3_amount')}</span>

              <p className="font-medium text-zinc-600 mb-8">
                {t('GR.track_3_desc')}
              </p>

              <div className="space-y-8">
                <div>
                  <span className="list-title">{t('GR.list_activities')}</span>
                  <ul className="activities-list">
                    <li>{t('GR.scale_activity_1')}</li>
                    <li>{t('GR.scale_activity_2')}</li>
                    <li>{t('GR.scale_activity_3')}</li>
                    <li>{t('GR.scale_activity_4')}</li>
                    <li>{t('GR.scale_activity_5')}</li>
                    <li>{t('GR.scale_activity_6')}</li>
                  </ul>
                </div>

                <div>
                  <span className="list-title">{t('GR.list_deliverables')}</span>
                  <ul className="deliverables-list">
                    <li>{t('GR.scale_deliverable_1')}</li>
                    <li>{t('GR.scale_deliverable_2')}</li>
                    <li>{t('GR.scale_deliverable_3')}</li>
                    <li>{t('GR.scale_deliverable_4')}</li>
                    <li>{t('GR.scale_deliverable_5')}</li>
                  </ul>
                </div>
              </div>

              <a href="https://forms.gle/4iZst79GuCS8zs6YA" target="_blank" rel="noopener noreferrer" className="apply-btn">
                {t('GR.scale_cta')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .grant-section footer {
          display: none !important;
        }
      `}</style>
    </div>
  );
}