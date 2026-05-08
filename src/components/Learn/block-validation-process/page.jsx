

import React from "react";
import { motion } from "framer-motion";
import { FaGem, FaBolt, FaTrophy, FaShieldAlt, FaUserSlash, FaNetworkWired } from "react-icons/fa";
import { ShieldCheck, UserX, Network } from "lucide-react";

import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet-async';

export default function BlockValidationPage() {
  const { t } = useTranslation(['learn_details', 'common']);
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-black font-poppins selection:bg-[#FF2D2D] selection:text-white overflow-x-hidden">
      <Helmet>
        <title>{t('BV.seo_title')}</title>
        <meta name="description" content={t('BV.seo_desc')} />
        <meta name="keywords" content={t('BV.seo_keywords')} />
      </Helmet>
      {/* Theme Background Orbits */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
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
            <span className="whitespace-nowrap text-[9px] font-black tracking-[0.2em] text-red-500/50 uppercase">{t('common:mst_blockchain', 'MST BLOCKCHAIN')}</span>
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

      <div className="relative z-10">
        <main className="max-w-[1400px] mx-auto px-6 md:px-12">

          {/* 🔴 HERO SECTION */}
          <section className="min-h-[85vh] flex flex-col justify-center pt-32 pb-16">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                className="text-left"
                initial="hidden"
                animate="visible"
                variants={fadeUp}
              >
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-black/10 bg-white/60 backdrop-blur-sm text-black text-[10px] font-bold uppercase tracking-[0.3em] mb-8 shadow-sm">
                  {t('BV.hero_badge', 'Validation Protocol')}
                </div>

                <h1 className="bungee-regular text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-black font-extrabold uppercase mb-6">
                  {t('BV.hero_title_1', 'How Blocks Are')} <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2D2D] via-red-600 to-rose-500">{t('BV.hero_title_2', 'Validated')}</span>
                </h1>

                <p className="text-zinc-500 text-lg md:text-xl font-medium max-w-xl leading-relaxed mb-10">
                  {t('BV.hero_desc', "MST Chain's validation protocol ensures that every transaction is processed with maximum integrity. From the moment a transaction is broadcast to its inclusion in the final, immutable block, our network remains secure, fast, and transparent—powering the next generation of decentralized trust.")}
                </p>
              </motion.div>

              <motion.div
                className="flex justify-center lg:justify-end"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative w-full max-w-[520px] h-[460px] rounded-[2rem] border border-black shadow-xl overflow-hidden bg-white group">
                  <img
                    src="/block-validation/How-Blocks-Validate.jpg"
                    alt="Block validation visual"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 🔴 BACKBONE SECTION */}
          <section className="py-24">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                variants={slideInLeft}
                viewport={{ once: true, margin: "-50px" }}
              >
                <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">{t('BV.backbone_tag', 'Core Process')}</span>
                <h2 className="bungee-regular text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight text-black font-extrabold uppercase mb-8">
                  {t('BV.backbone_title_1', 'The')} <span className="text-[#FF2D2D]">{t('BV.backbone_title_2', 'Backbone')}</span> {t('BV.backbone_title_3', 'of MST')}
                </h2>

                <motion.div
                  className="space-y-4"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {[
                    t('BV.backbone_step_1', "Every transaction must be checked before joining the blockchain."),
                    t('BV.backbone_step_2', "Validators are trusted nodes that do this verification."),
                    t('BV.backbone_step_3', "Once approved, transactions are grouped into a block and sealed forever.")
                  ].map((text, i) => (
                    <motion.div
                      key={i}
                      variants={itemVariants}
                      className="group flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20 shadow-sm transition-all duration-300 hover:border-[#FF2D2D] hover:shadow-md hover:from-red-500/20 hover:-translate-y-1"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#FAFAFA] border border-black flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#FF2D2D] group-hover:border-[#FF2D2D] group-hover:text-white transition-colors">
                        <span className="text-xs font-bold">{i + 1}</span>
                      </div>
                      <p className="text-zinc-900 text-sm leading-relaxed font-medium group-hover:text-black transition-colors mt-2">
                        {text}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                className="relative h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden border border-black shadow-xl group"
                initial="hidden"
                whileInView="visible"
                variants={slideInRight}
                viewport={{ once: true, margin: "-50px" }}
              >
                <img
                  src="/block-validation/Backbone-of-MST-Square.jpg"
                  alt="Backbone of MST Blockchain"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </div>
          </section>

          {/* 🔴 PROOF SECTION */}
          <section className="py-24 border-t border-slate-100">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              viewport={{ once: true, margin: "-50px" }}
            >
              <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">{t('BV.posa_tag', 'Consensus')}</span>
              <h2 className="bungee-regular text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight text-black font-extrabold uppercase mb-4">
                {t('BV.posa_title_1', 'Proof of')} <span className="text-[#FF2D2D]">{t('BV.posa_title_2', 'Staked Authority')}</span>
              </h2>
              <p className="text-zinc-500 text-sm md:text-base font-medium max-w-2xl mx-auto uppercase tracking-widest">
                {t('BV.posa_subtitle', 'The mechanism powering MST Blockchain')}
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {[
                { num: "01", text: t('BV.posa_point_1', "Combines staking + identity verification") },
                { num: "02", text: t('BV.posa_point_2', "Only selected validators create blocks") },
                { num: "03", text: t('BV.posa_point_3', "Selection based on stake & reputation") },
                { num: "04", text: t('BV.posa_point_4', "Ensures fast blocks & low fees") }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group relative flex flex-col p-6 sm:p-8 rounded-3xl bg-white border border-black shadow-sm transition-all duration-500 hover:border-[#FF2D2D] hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="text-[#FF2D2D] text-3xl font-black mb-6 opacity-30 group-hover:opacity-100 transition-opacity text-center">
                    {item.num}
                  </div>
                  <p className="text-black font-mono text-md text-center leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* 🔴 STEP FLOW */}
          <section className="py-24 border-t border-slate-100">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              viewport={{ once: true, margin: "-50px" }}
            >
              <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">{t('BV.workflow_tag', 'Workflow')}</span>
              <h2 className="bungee-regular text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight text-black font-extrabold uppercase mb-4">
                {t('BV.workflow_title_1', 'How a')} <span className="text-[#FF2D2D]">{t('BV.workflow_title_2', 'Block is Born')}</span>
              </h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {[
                {
                  step: t('BV.workflow_step_1_title', "Transaction Submission"),
                  desc: t('BV.workflow_step_1_desc', "User sends transaction → goes into pending list (mempool)."),
                },
                {
                  step: t('BV.workflow_step_2_title', "Validator Selection"),
                  desc: t('BV.workflow_step_2_desc', "System picks the validator for this block."),
                },
                {
                  step: t('BV.workflow_step_3_title', "Transaction Verification"),
                  desc: t('BV.workflow_step_3_desc', "Validator checks balances, signatures, and smart contract results."),
                },
                {
                  step: t('BV.workflow_step_4_title', "Block Creation"),
                  desc: t('BV.workflow_step_4_desc', "Valid transactions are bundled into a new block."),
                },
                {
                  step: t('BV.workflow_step_5_title', "Block Broadcasting"),
                  desc: t('BV.workflow_step_5_desc', "Block is shared with all validators for confirmation."),
                },
                {
                  step: t('BV.workflow_step_6_title', "Finalization"),
                  desc: t('BV.workflow_step_6_desc', "Block is added to the blockchain and can’t be changed."),
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group relative flex flex-col p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm transition-all duration-500 hover:border-[#FF2D2D] hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FAFAFA] border border-black flex items-center justify-center mb-6 text-black font-bold transition-all duration-500 group-hover:bg-[#FF2D2D] group-hover:text-white group-hover:border-[#FF2D2D]">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-lg uppercase tracking-wider text-black mb-3 transition-colors group-hover:text-[#FF2D2D]">
                    {item.step}
                  </h3>
                  <p className="text-zinc-700 text-[16px] leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* 🔴 WHY VALIDATORS */}
          <section className="py-24 border-t border-slate-100">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              viewport={{ once: true, margin: "-50px" }}
            >
              <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">{t('BV.incentives_tag', 'Incentives')}</span>
              <h2 className="bungee-regular text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight text-black font-extrabold uppercase mb-4">
                {t('BV.incentives_title_1', 'Why')} <span className="text-[#FF2D2D]">{t('BV.incentives_title_2', 'Validators')}</span> {t('BV.incentives_title_3', 'Participate')}
              </h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {[
                {
                  title: t('BV.incentive_1_title', "Block Reward"),
                  desc: t('BV.incentive_1_desc', "Earn native coins for validating blocks."),
                  icon: FaGem
                },
                {
                  title: t('BV.incentive_2_title', "Transaction Fees"),
                  desc: t('BV.incentive_2_desc', "Receive fees from processed transactions."),
                  icon: FaBolt
                },
                {
                  title: t('BV.incentive_3_title', "Reputation"),
                  desc: t('BV.incentive_3_desc', "Build trust and authority in the network."),
                  icon: FaTrophy
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group relative flex flex-col p-8 md:p-10 rounded-3xl bg-white border border-black shadow-sm transition-all duration-500 hover:border-[#FF2D2D] hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#FAFAFA] border border-black flex items-center justify-center mb-6 text-black transition-all duration-500 group-hover:scale-110 group-hover:bg-[#FF2D2D] group-hover:text-white group-hover:border-[#FF2D2D]">
                    <item.icon size={24} />
                  </div>
                  <h3 className="font-bold text-xl uppercase tracking-wider text-black mb-3 transition-colors group-hover:text-[#FF2D2D]">
                    {item.title}
                  </h3>
                  <p className="text-zinc-700 text-[16px] leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* 🔴 TRUST SECTION */}
          <section className="py-24 border-t border-slate-100 mb-16">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h2 className="bungee-regular text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-black font-extrabold uppercase mb-6">
                {t('BV.trust_title_1', 'Trust is Built Into')} <br />
                <span className="text-[#FF2D2D]">{t('BV.trust_title_2', 'Every Block')}</span>
              </h2>
              <p className="text-zinc-500 text-sm md:text-base font-medium max-w-xl mx-auto uppercase tracking-widest">
                {t('BV.trust_subtitle', 'Security, transparency, and decentralization working in harmony')}
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {[
                {
                  title: t('BV.trust_point_1', "Double-spending is prevented"),
                  icon: ShieldCheck
                },
                {
                  title: t('BV.trust_point_2', "Bad validators are penalized"),
                  icon: UserX
                },
                {
                  title: t('BV.trust_point_3', "Decentralized & secure network"),
                  icon: Network
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group relative flex flex-col items-center text-center p-10 rounded-[2rem] bg-black border border-black transition-all duration-500 hover:border-[#FF2D2D] hover:shadow-2xl hover:shadow-red-500/20 hover:-translate-y-2"
                >
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 text-white transition-all duration-500 group-hover:scale-110 group-hover:bg-[#FF2D2D] group-hover:border-[#FF2D2D]">
                    <item.icon size={28} />
                  </div>
                  <h3 className="font-bold text-lg text-white transition-colors group-hover:text-[#FF2D2D]">
                    {item.title}
                  </h3>
                </motion.div>
              ))}
            </motion.div>
          </section>

        </main>
      </div>
    </div>
  );
}