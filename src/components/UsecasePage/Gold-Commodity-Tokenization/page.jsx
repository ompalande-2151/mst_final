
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
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_18px_42px_rgba(255,45,45,0.12)] min-h-[480px]"
    >
      <div className="relative h-[240px] shrink-0 overflow-hidden bg-[linear-gradient(135deg,rgba(255,45,45,0.16),rgba(0,0,0,0.04))]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,45,45,0.25),transparent_65%)]" />
        <img
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-black/68">{description}</p>
      </div>
    </motion.article>
  );
}

function StepFlow({ title, steps, accent = false }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_14px_34px_rgba(0,0,0,0.05)] min-h-[340px] flex flex-col h-full">
      <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{title}</h3>
      <div className="mt-6 space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm ${accent ? 'bg-[#ff2d2d]' : 'bg-black'}`}>
              {index + 1}
            </div>
            <div className="pt-0.5">
              <p className="text-sm leading-relaxed text-black/74">{step}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GoldCommunityTokenization() {
  const { t } = useTranslation(['usecase_details', 'common']);
  const [openForm, setOpenForm] = useState(false);
  const [formType, setFormType] = useState("General Enquiry");

  const featureItems = [
    {
      title: t('GCT.feature_1_title', 'Real Commodity Backing'),
      description: t('GCT.feature_1_desc', 'Every token is backed by a verified physical commodity reserve. On-chain records provide full transparency into total issuance, reserves, and every movement.'),
      icon: CheckCircle2
    },
    {
      title: t('GCT.feature_2_title', 'Fractional Ownership for Everyone'),
      description: t('GCT.feature_2_desc', 'Buy as little or as much as you want. Tokenization removes minimum investment barriers , anyone can own a fraction of a commodity asset.'),
      icon: ShieldCheck
    },
    {
      title: t('GCT.feature_3_title', 'Instant Transfer and Settlement'),
      description: t('GCT.feature_3_desc', 'Transfer commodity-backed tokens to anyone, anywhere, in seconds. No dealers, no shipping, no storage arrangements , just fast, transparent digital movement.'),
      icon: Database
    }
  ];

  const proofItems = [
    {
      title: t('GCT.proof_1_title', 'Digital Gold Savings Product'),
      description: t('GCT.proof_1_desc', 'Tokenized gold that users buy in any amount, store in a digital wallet, and redeem or transfer without physical custody requirements.'),
      image: '/gold-commodity/Digital Gold Savings Product.png',
      alt: t('GCT.proof_1_alt', 'Digital gold savings product')
    },
    {
      title: t('GCT.proof_2_title', 'Commodity-Backed Collateral'),
      description: t('GCT.proof_2_desc', 'Commodity tokens used as collateral in DeFi applications , unlocking financial utility from physical asset holdings.'),
      image: '/gold-commodity/Commodity-Backed Collateral.jpg',
      alt: t('GCT.proof_2_alt', 'Commodity-backed collateral')
    },
    {
      title: t('GCT.proof_3_title', 'Cross-Border Commodity Trading'),
      description: t('GCT.proof_3_desc', 'Commodity tokens transferred instantly across borders , eliminating the friction of international physical commodity markets.'),
      image: '/gold-commodity/Cross-Border Commodity Trading.jpg',
      alt: t('GCT.proof_3_alt', 'Cross-border commodity trading')
    }
  ];

  const creatorSteps = [
    t('GCT.creator_step_1', 'A verified custodian establishes and audits a physical commodity reserve.'),
    t('GCT.creator_step_2', 'Equivalent digital tokens are issued on MST blockchain , one token per defined unit of commodity.'),
    t('GCT.creator_step_3', 'Token issuance and reserve details are permanently recorded on-chain for public auditability.'),
    t('GCT.creator_step_4', 'Users buy, hold, and transfer tokens through a simple digital wallet interface.'),
    t('GCT.creator_step_5', 'Redemption requests are processed against the physical reserve with on-chain confirmation.')
  ];

  const verifierSteps = [
    t('GCT.verifier_step_1', 'User purchases commodity tokens through the platform in any quantity.'),
    t('GCT.verifier_step_2', 'Tokens appear in their digital wallet immediately with reserve backing confirmation.'),
    t('GCT.verifier_step_3', 'User can transfer tokens to any other wallet instantly at any time.'),
    t('GCT.verifier_step_4', 'User views on-chain reserve audit records to verify their tokens are fully backed.'),
    t('GCT.verifier_step_5', 'Redemption request submitted on-chain , physical commodity dispatched from verified reserve.')
  ];

  const statsData = [
    { label: t('GCT.stat_1_label', 'Physical Backing'), value: '100%' },
    { label: t('GCT.stat_2_label', 'Transfer Speed'), value: t('GCT.stat_2_value', 'Instant') },
    { label: t('GCT.stat_3_label', 'Reserve Transparency'), value: t('GCT.stat_3_value', 'Full') },
    { label: t('GCT.stat_4_label', 'Investment Size'), value: t('GCT.stat_4_value', 'Any') }
  ];

  return (
    <main className="bg-white text-black">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-24 pb-16 md:px-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.10),transparent_35%),radial-gradient(circle_at_top_right,rgba(0,0,0,0.05),transparent_30%)]" />
        <SectionFade className="relative mx-auto max-w-[90rem] space-y-6">
          <div className="max-w-4xl space-y-5">
            <div className="relative inline-block">
              <h1 className="bungee-regular text-3xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-black font-extrabold uppercase">
                <span className="block">
                  {t('GCT.hero_title_1', 'Gold &')} <span className="text-[#ff2d2d]">{t('GCT.hero_title_2', 'Commodity')}</span>
                </span>
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-black/68 sm:text-lg">
              {t('GCT.hero_desc', 'The trust of gold. The accessibility of a digital wallet. The transparency of the blockchain.')}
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
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-black/80 border border-white/20 text-white font-semibold hover:bg-[#FF2D2D]"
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
                  src="/gold-commodity/Gold and Commodity Tokenization.png"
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

      {/* INTRO */}
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-10 px-6 py-16 md:px-16 lg:grid-cols-2 lg:items-center">
        <SectionFade className="space-y-5">
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
            {t('GCT.intro_title', 'What is Commodity Tokenization?')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-black/70">
            {t('GCT.intro_desc', 'Commodity tokenization simply means representing a real physical asset , like gold, silver, or oil , as digital tokens on the blockchain. Each token represents a verified amount of the underlying commodity held in a secure physical reserve. You can own, transfer, or use these tokens exactly like cash in a wallet. You can own a fraction of a gold bar for the price of a cup of coffee. Every token is backed by real commodity reserves, and the blockchain records every issuance, transfer, and redemption permanently.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.04))]">
            <img
              src="/gold-commodity/What is Commodity Tokenization.jpg"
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

      {/* PROBLEM + SOLUTION */}
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-10 px-6 py-16 md:px-16 lg:grid-cols-2 lg:items-center">
        <SectionFade className="space-y-5 border-l-2 border-[#ff2d2d] pl-5 md:pl-6">
          <h2 className="font-[var(--font-space-grotesk)] text-xl sm:text-2xl md:text-4xl font-bold tracking-[-0.03em] text-black">
            {t('GCT.problem_title', 'The Problem: Commodity Ownership is Inaccessible to Most People')}
          </h2>
          <p className="text-base leading-8 text-black/70">
            {t('GCT.problem_desc', 'Buying physical gold requires finding a reputable dealer, paying a premium, arranging secure storage, and accepting that selling it will be slow and involve further fees. Most commodity markets are built for institutional investors with large capital. For everyday people, accessing the value-preserving properties of gold and other commodities is either impractical or entirely impossible.')}
          </p>

          <h3 className="bungee-regular text-xl sm:text-2xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5 pt-2">{t('GCT.solution_title', 'How MST Fixes It')} </h3>
          <p className="text-base leading-8 text-black/70">
            {t('GCT.solution_desc', 'On MST Blockchain, a verified custodian holds the physical commodity in a secure, auditable reserve. Equivalent digital tokens are issued on-chain , each one representing a real, redeemable amount of the commodity. Users can buy, hold, transfer, or redeem tokens through a simple digital interface. Every token issuance, reserve audit, and transfer is permanently recorded on the blockchain , giving users the same transparency they would have if they could see inside the vault themselves.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.05))]">
            <img
              src="/gold-commodity/Commodity Ownership is Inaccessible to Most People.jpg"
              alt="Problem and solution visual"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </SectionFade>
      </section>

      {/* PROOFS */}
      <section className="mx-auto w-full max-w-[90rem] px-6 py-16 md:px-16">
        <SectionFade className="space-y-3">
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{t('GCT.proofs_title', 'Proofs of Concept')}</h2>
          <p className="max-w-2xl text-base leading-8 text-black/68">
            {t('GCT.proofs_desc', 'Real-world examples showing how this use case works in practice across different industries and regions.')}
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

      {/* STEPS */}
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-6 px-6 py-16 md:px-16 lg:grid-cols-2 items-stretch">
        <SectionFade>
          <StepFlow title={t('GCT.creator_flow_title', 'Creator / Issuer Flow')} steps={creatorSteps} />
        </SectionFade>
        <SectionFade>
          <StepFlow title={t('GCT.verifier_flow_title', 'User / Verifier Flow')} steps={verifierSteps} accent />
        </SectionFade>
      </section>

      {/* STATS FOOTER */}
      <section className="mx-auto w-full max-w-[90rem] px-6 pb-20 pt-6 md:px-16">
        <SectionFade>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0b] px-6 py-8 text-white shadow-[0_22px_56px_rgba(0,0,0,0.22)] md:px-10 md:py-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,45,45,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_35%)]" />
            <div className="relative grid grid-cols-1 gap-4 text-center sm:grid-cols-2 lg:grid-cols-4">
              {statsData.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/55">{stat.label}</p>
                  <p className="mt-2 font-[var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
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