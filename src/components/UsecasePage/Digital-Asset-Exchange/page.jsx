
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Database, ArrowRight } from 'lucide-react';
import { useState } from "react";
import FormModal from '../../form/FormModal';
import { useTranslation } from 'react-i18next';

function SectionFade({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FeatureCard({ title, description, icon: Icon }) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col items-start justify-start rounded-2xl border border-white/10 bg-black/90 p-6 text-white shadow-[0_16px_40px_rgba(0,0,0,0.18)] backdrop-blur-md transition-all duration-300 hover:border-[#ff2d2d]/50 hover:bg-red-600 hover:shadow-[0_20px_48px_rgba(255,45,45,0.12)] w-full min-h-[260px] sm:min-h-[280px] md:min-h-[320px] lg:min-h-[340px]"
    >
      <div className="group-hover:bg-black mb-4 inline-flex rounded-xl border border-[#ff2d2d]/20 bg-[#ff2d2d]/8 p-2.5">
        <Icon className="h-5 w-5 text-[#ff2d2d]" />
      </div>
      <h3 className="bungee-regular text-2xl md:text-2xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5 text-left w-full">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/68 text-left w-full">{description}</p>
    </motion.article>
  );
}

function ProofCard({ title, description, image, alt }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.22 }}
      className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_18px_42px_rgba(255,45,45,0.12)]"
    >
      <div className="relative aspect-video overflow-hidden bg-[linear-gradient(135deg,rgba(255,45,45,0.16),rgba(0,0,0,0.04))]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,45,45,0.25),transparent_65%)]" />
        <img
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-black/68">{description}</p>
      </div>
    </motion.article>
  );
}

export default function DigitalAssetExcange() {
  const { t } = useTranslation(['usecase_details', 'common']);
  const [openForm, setOpenForm] = useState(false);
  const [formType, setFormType] = useState("General Enquiry");

  const featureItems = [
    {
      title: t('DAE.feature_1_title', 'Non-Custodial , You Keep Your Assets'),
      description: t('DAE.feature_1_desc', 'Users maintain custody of all assets until the exact moment a trade executes , at which point an atomic on-chain swap occurs simultaneously. No exchange ever holds your funds.'),
      icon: CheckCircle2
    },
    {
      title: t('DAE.feature_2_title', 'Every Trade on MST Blockchain'),
      description: t('DAE.feature_2_desc', 'Every order, match, and settlement is permanently recorded on MST via FortunaX consensus. Market activity is fully transparent , any participant independently verifies any trade.'),
      icon: ShieldCheck
    },
    {
      title: t('DAE.feature_3_title', 'Fast Finality, Minimal Fees'),
      description: t('DAE.feature_3_desc', "MST's FortunaX consensus provides near-instant finality , trades settle in seconds. Low network fees make high-frequency and small-value trading economically viable for all participants."),
      icon: Database
    }
  ];

  const proofItems = [
    {
      title: t('DAE.proof_1_title', 'MST Ecosystem Token Exchange'),
      description: t('DAE.proof_1_desc', 'Native MST ecosystem tokens trade on-chain with fully transparent order books, smart contract matching, and instant FortunaX settlement.'),
      image: '/digital-asset/MST Ecosystem Token Exchange.png',
      alt: t('DAE.proof_1_alt', 'MST ecosystem token exchange')
    },
    {
      title: t('DAE.proof_2_title', 'Tokenized Real-World Asset Trading'),
      description: t('DAE.proof_2_desc', 'Property tokens, gold tokens, and commodity tokens trade on MST exchange with verified ownership transfer recorded on-chain at settlement.'),
      image: '/digital-asset/Tokenized Real-World Asset Trading.jpg',
      alt: t('DAE.proof_2_alt', 'Tokenized real-world asset trading')
    },
    {
      title: t('DAE.proof_3_title', 'Community Asset Marketplace'),
      description: t('DAE.proof_3_desc', 'Gaming assets, NFT tickets, and community tokens trade peer-to-peer with smart contract escrow and atomic settlement via MST.'),
      image: '/digital-asset/Community Asset Marketplace.jpg',
      alt: t('DAE.proof_3_alt', 'Community asset marketplace')
    }
  ];

  const issuerSteps = [
    {
      title: t('DAE.issuer_step_1_title', 'Issuer: Step 1'),
      desc: t('DAE.issuer_step_1_desc', "Assets listed in MST exchange smart contract , WASMify enables any tokenized asset type to be listed"),
    },
    {
      title: t('DAE.issuer_step_2_title', 'Issuer: Step 2'),
      desc: t('DAE.issuer_step_2_desc', "Users connect Bridge-Key Wallet , assets remain fully in user custody, not transferred to any exchange"),
    },
    {
      title: t('DAE.issuer_step_3_title', 'Issuer: Step 3'),
      desc: t('DAE.issuer_step_3_desc', "Order placed and submitted to smart contract order book , visible on-chain to all participants immediately"),
    },
    {
      title: t('DAE.issuer_step_4_title', 'Issuer: Step 4'),
      desc: t('DAE.issuer_step_4_desc', "Smart contract matches best available counter-order , both sides verified eligible before execution"),
    },
    {
      title: t('DAE.issuer_step_5_title', 'Issuer: Step 5'),
      desc: t('DAE.issuer_step_5_desc', "Atomic swap executes on MST via Fortunax , both parties receive assets simultaneously, no counterparty risk"),
    },
  ];

  const userSteps = [
    {
      title: t('DAE.user_step_1_title', 'User: Step 1'),
      desc: t('DAE.user_step_1_desc', "Trader connects Bridge-Key Wallet , assets visible in wallet, not deposited to any exchange account"),
    },
    {
      title: t('DAE.user_step_2_title', 'User: Step 2'),
      desc: t('DAE.user_step_2_desc', "Views MST on-chain order book , fully transparent, every order verifiable by any participant"),
    },
    {
      title: t('DAE.user_step_3_title', 'User: Step 3'),
      desc: t('DAE.user_step_3_desc', "Places buy or sell order , submitted to smart contract, visible on MST blockchain immediately"),
    },
    {
      title: t('DAE.user_step_4_title', 'User: Step 4'),
      desc: t('DAE.user_step_4_desc', "Smart contract matches order , atomic swap executes, Fortunax confirms settlement in seconds"),
    },
    {
      title: t('DAE.user_step_5_title', 'User: Step 5'),
      desc: t('DAE.user_step_5_desc', "Asset appears in Bridge-Key Wallet immediately , no settlement delay, no withdrawal waiting period"),
    },
  ];

  const statsData = [
    { label: t('DAE.stat_1_label', 'Non-Custodial'), value: t('DAE.stat_1_value', 'Zero Exchange Custody Risk') },
    { label: t('DAE.stat_2_label', 'Seconds'), value: t('DAE.stat_2_value', 'Trade Settlement') },
    { label: t('DAE.stat_3_label', '100%'), value: t('DAE.stat_3_value', 'Trade Transparency') },
    { label: t('DAE.stat_4_label', 'Atomic'), value: t('DAE.stat_4_value', 'Zero Counterparty Risk') }
  ];

  return (
    <main className="bg-white text-black">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-24 pb-16 md:px-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.10),transparent_35%),radial-gradient(circle_at_top_right,rgba(0,0,0,0.05),transparent_30%)]" />
        <SectionFade className="relative mx-auto max-w-[90rem] space-y-6">
          <div className="max-w-4xl space-y-5">
            <div className="relative inline-block">
              <h1 className="bungee-regular text-3xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
                <span className="block">
                  {t('DAE.hero_title_1', 'Digital Asset')} <span className="text-[#ff2d2d]"> {t('DAE.hero_title_2', 'Exchange')}</span>
                </span>
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-black/68 sm:text-lg">
              {t('DAE.hero_desc', 'Trade on MST with confidence , non-custodial, instant settlement, and every transaction permanently verifiable.')}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-start sm:items-center mt-6 mb-8 w-full">
            <button
              onClick={() => {
                setFormType("Book a Demo");
                setOpenForm(true);
              }}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#ff2d2d] text-white font-semibold transition-all duration-200 transform hover:scale-105  hover:bg-[#000000]"
            >
              {t('common:book_a_demo', 'Book a Demo')}
            </button>

            <button
              onClick={() => {
                setFormType("Talk to Expert");
                setOpenForm(true);
              }}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-black/80 border border-white/20 text-white font-semibold hover:bg-[#ff2d2d]"
            >
              {t('common:talk_to_expert', 'Talk to an Expert')}
            </button>
          </div>

          <div className="overflow-hidden rounded-3xl bg-black shadow-none">
            <div className="relative flex h-[250px] sm:h-[350px] md:h-[450px] w-full items-center justify-center overflow-hidden rounded-3xl bg-[linear-gradient(135deg,rgba(255,45,45,0.22),rgba(0,0,0,0.7))]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(255,45,45,0.22),transparent_24%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent_40%,rgba(0,0,0,0.22))]" />
              <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10">
                <img
                  src="/digital-asset/Digital Asset Exchange.png"
                  alt="Supply chain banner"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 90rem"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </SectionFade>
      </section>

      {/* STATS 1 */}
      <section className="mx-auto w-full max-w-[90rem] px-6 py-6 md:px-16">
        <SectionFade>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">$3B+</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DAE.stat_1_label_top', 'Lost to Centralized Exchange Failures')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DAE.stat_1_source_top', 'CoinGecko Exchange Report 2024')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">FTX: $8B</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DAE.stat_2_label_top', 'Customer Funds Lost in Single Exchange Collapse')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DAE.stat_2_source_top', 'US DOJ 2023')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">0.1-0.5%</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DAE.stat_3_label_top', 'Average DEX Trading Fee')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DAE.stat_3_source_top', 'Uniswap / DeFi Research')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{t('DAE.stat_4_value_top', 'Non-Custodial')}</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DAE.stat_4_label_top', 'MST Exchange Architecture')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DAE.stat_4_source_top', 'By Design')}</p>
              </div>
            </div>
          </div>
        </SectionFade>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-10 px-6 py-16 md:px-16 lg:grid-cols-2 lg:items-center">
        <SectionFade className="space-y-5">
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
            {t('DAE.intro_title', 'What is a Blockchain Digital Asset Exchange on MST?')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-black/70">
            {t('DAE.intro_desc', 'A digital asset exchange on MST is a trading platform where buying, selling, and settlement happen on-chain , with full transparency and without any need to trust a centralized operator with your funds. Think of it like a stock exchange where trades are matched by smart contract logic and settled permanently on MST , visible to anyone who wants to verify them. Users keep custody of their assets until the exact moment a trade executes.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.04))]">
            <img
              src="/digital-asset/What is a Blockchain Digital Asset Exchange on MST.png"
              alt="Supply chain intro"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </SectionFade>
      </section>

      {/* FEATURES */}
      <section className="mx-auto w-full max-w-[90rem] px-6 py-16 md:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {featureItems.map((feature) => (
            <motion.div key={feature.title} variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* MST vs Traditional Table */}
      <section className="mx-auto w-full max-w-[90rem] px-6 pt-10 pb-8 md:px-16">
        <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
          {t('DAE.table_title_1', 'Why Build This on MST ,')} <span className="text-red-600">{t('DAE.table_title_2', 'Not the Traditional Way?')}</span>
        </h2>
        <p className="text-base text-black/70 mb-7 max-w-2xl">
          {t('DAE.table_subtitle', 'Solutions like this exist in Web2 today. Here is exactly why MST blockchain changes the outcome , and why MST specifically is the right choice.')}
        </p>
        <div className="overflow-x-auto rounded-2xl shadow-sm border border-black/10 bg-white">
          <table className="min-w-full text-left text-base">
            <thead>
              <tr>
                <th className="bg-[#e9eef7] text-[#1a2745] font-bold px-6 py-4 rounded-tl-2xl">{t('DAE.table_header_traditional', 'TRADITIONAL / WEB2 APPROACH')}</th>
                <th className="bg-[#0b1a36] text-white font-bold px-6 py-4 rounded-tr-2xl">{t('DAE.table_header_mst', 'MST BLOCKCHAIN')} <span className="font-normal text-xs text-[#b3c2e0]">{t('DAE.table_header_advantage', 'SPECIFIC ADVANTAGE')}</span></th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DAE.table_row_1_traditional', 'FTX collapse cost customers $8B , centralized exchanges hold your funds with no accountability')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DAE.table_row_1_mst', 'MST non-custodial design , exchange never holds funds; atomic swap eliminates counterparty risk entirely')}</span></span>
                </td>
              </tr>
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DAE.table_row_2_traditional', 'Centralized exchange price manipulation documented globally , order book opacity enables unfair practices')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DAE.table_row_2_mst', 'Every order and match on MST is on-chain , market manipulation visible to any participant instantly')}</span></span>
                </td>
              </tr>
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DAE.table_row_3_traditional', 'High trading fees (0.5–2% on centralized exchanges) make small-value trading uneconomical')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DAE.table_row_3_mst', 'MST fees under 0.1% , micro-trades and frequent trading economically viable for retail participants')}</span></span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd] rounded-bl-2xl">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DAE.table_row_4_traditional', 'Settlement takes 1–3 business days on traditional platforms , capital locked unproductively')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745] rounded-br-2xl">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DAE.table_row_4_mst', 'FortunaX finality , MST trades settle in seconds, freeing capital for immediate redeployment')}</span></span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* PROBLEM + SOLUTION */}
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-10 px-6 py-16 md:px-16 lg:grid-cols-2 lg:items-center">
        <SectionFade className="space-y-5 border-l-2 border-[#ff2d2d] pl-5 md:pl-6">
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
            {t('DAE.problem_title', 'The Problem: Centralized Exchanges Are a Single Point of Trust , That Keeps Failing')}
          </h2>
          <p className="text-base leading-8 text-black/70">
            {t('DAE.problem_desc', "Traditional centralized exchanges require users to deposit funds into the exchange's control. FTX alone lost $8 billion in customer funds. Exchanges can manipulate prices, halt trading unfairly, or collapse without warning. Settlement is opaque. Users have no way to verify their funds actually exist until withdrawal , which may be blocked when they need it most.")}
          </p>

          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{t('DAE.solution_title', 'How MST Specifically Solves It')}</h2>
          <p className="text-base leading-8 text-black/70">
            {t('DAE.solution_desc', 'MST\'s non-custodial architecture eliminates the fundamental vulnerability , no exchange ever holds user funds. WASMify enables any tokenized asset type to trade on the same infrastructure , real estate, commodities, gaming assets, carbon credits. Satva Shuffle prevents validator manipulation. FortunaX settles trades in seconds. The result is an exchange where the FTX scenario is structurally impossible.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.05))]">
            <img
              src="/digital-asset/Centralized Exchanges.jpg"
              alt="Problem and solution visual"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </SectionFade>
      </section>

      {/* WHAT MAKES MST RIGHT */}
      <section className="mx-auto w-full max-w-[90rem] px-6 py-16 md:px-16">
        <SectionFade>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1a36] px-6 py-12 text-white shadow-[0_26px_70px_rgba(0,0,0,0.24)] md:px-12 md:py-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.10),transparent_40%),linear-gradient(to_bottom,rgba(0,0,0,0.0),rgba(0,0,0,0.22))]" />

            <div className="relative">
              <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5">
                {t('DAE.why_mst_title', 'What Makes MST the Right Blockchain for This')}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-white/70">
                {t('DAE.why_mst_desc', "MST was built specifically for real-world use cases , not adapted from DeFi tooling. Here is how MST's unique protocols give this application capabilities no generic blockchain solution can match.")}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DAE.protocol_fortunax_name', 'FortunaX Consensus')}</p>
                  <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5 mt-3">
                    {t('DAE.protocol_fortunax_title', 'Sub-Second Trade Settlement')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DAE.protocol_fortunax_desc', "FortunaX provides near-instant finality for trade settlement , far faster than most blockchain competitors. Assets are in the buyer's wallet in seconds after a match is found.")}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DAE.protocol_wasmify_name', 'WASMify Protocol')}</p>
                  <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5 mt-3">
                    {t('DAE.protocol_wasmify_title', 'Any Asset Type Can Be Listed')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DAE.protocol_wasmify_desc', "WASMify's multi-language support enables any tokenized asset , real estate tokens, commodity tokens, gaming assets, carbon credits , to be traded on MST exchange using consistent smart contract infrastructure.")}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DAE.protocol_satva_name', 'Satva Shuffle Protocol')}</p>
                  <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5 mt-3">
                    {t('DAE.protocol_satva_title', 'Fair and Random Validator Selection')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DAE.protocol_satva_desc', "Satva Shuffle ensures the validators confirming trades are randomly selected , no entity can stack the validation process to front-run or manipulate trade settlement in their favor.")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionFade>
      </section>

      {/* PROOFS */}
      <section className="mx-auto w-full max-w-[90rem] px-6 py-16 md:px-16">
        <SectionFade className="space-y-3">
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{t('DAE.proofs_title', 'Proofs of Concept')}</h2>
          <p className="max-w-2xl text-base leading-8 text-black/68">
            {t('DAE.proofs_desc', 'Real-world applications showing how MST blockchain delivers this use case across different industries and contexts.')}
          </p>
        </SectionFade>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {proofItems.map((item) => (
            <motion.div key={item.title} variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}>
              <ProofCard {...item} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* JOURNEY */}
      <section className="w-full bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 relative">
          <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gray-300" />
          <div className="space-y-10">
            {issuerSteps.map((step, index) => (
              <div key={index} className="flex items-start gap-6 relative">
                <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-black text-white font-semibold">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-semibold text-black">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 text-sm max-w-xl">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="h-12" />
          <div className="space-y-10">
            {userSteps.map((step, index) => (
              <div key={index} className="flex items-start gap-6 relative">
                <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-red-600 text-white font-semibold">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-semibold text-black">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 text-sm max-w-xl">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS FOOTER */}
      <section className="mx-auto w-full max-w-[90rem] px-6 pb-20 pt-6 md:px-16">
        <SectionFade>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0b] px-6 py-8 text-white shadow-[0_22px_56px_rgba(0,0,0,0.22)] md:px-10 md:py-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,45,45,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_35%)]" />
            <div className="relative grid grid-cols-1 gap-4 text-center sm:grid-cols-2 lg:grid-cols-4">
              {statsData.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-sm">
                  <p className="mt-2 font-[var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">{stat.label}</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/55" >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionFade>
      </section>

      <FormModal open={openForm} setOpen={setOpenForm} formType={formType} />
    </main>
  );
}