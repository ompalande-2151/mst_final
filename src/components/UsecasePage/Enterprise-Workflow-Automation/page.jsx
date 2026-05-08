
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Database, ArrowRight } from 'lucide-react';
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import FormModal from '../../form/FormModal';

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
      <div className="relative h-[170px] overflow-hidden bg-[linear-gradient(135deg,rgba(255,45,45,0.16),rgba(0,0,0,0.04))]">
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
        {/* <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#ff2d2d] transition-transform duration-300 group-hover:translate-x-1">
          Read More <ArrowRight className="h-4 w-4" />
        </span> */}
      </div>
    </motion.article>
  );
}

function StepFlow({ title, steps, accent = false }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_14px_34px_rgba(0,0,0,0.05)]">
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

export default function EnterpriseWorkFlow() {
  const { t } = useTranslation(['usecase_details', 'common']);
  const [openForm, setOpenForm] = useState(false);
  const [formType, setFormType] = useState("General Enquiry");

  const featureItems = [
    {
      title: t('EWA.feature_1_title'),
      description: t('EWA.feature_1_desc'),
      icon: CheckCircle2
    },
    {
      title: t('EWA.feature_2_title'),
      description: t('EWA.feature_2_desc'),
      icon: ShieldCheck
    },
    {
      title: t('EWA.feature_3_title'),
      description: t('EWA.feature_3_desc'),
      icon: Database
    }
  ];

  const proofItems = [
    {
      title: t('EWA.proof_1_title'),
      description: t('EWA.proof_1_desc'),
      image: '/Enterprise-workflow/Multi-Department Purchase Approval.jpg',
      alt: t('EWA.proof_1_alt')
    },
    {
      title: t('EWA.proof_2_title'),
      description: t('EWA.proof_2_desc'),
      image: '/Enterprise-workflow/Vendor Onboarding and Compliance.jpg',
      alt: t('EWA.proof_2_alt')
    },
    {
      title: t('EWA.proof_3_title'),
      description: t('EWA.proof_3_desc'),
      image: '/Enterprise-workflow/CrossOrganization Contract Management.jpg',
      alt: t('EWA.proof_3_alt')
    }
  ];

  const creatorFlow = [
    t('EWA.creator_step_1'),
    t('EWA.creator_step_2'),
    t('EWA.creator_step_3'),
    t('EWA.creator_step_4'),
    t('EWA.creator_step_5'),
  ];

  const userFlow = [
    t('EWA.verifier_step_1'),
    t('EWA.verifier_step_2'),
    t('EWA.verifier_step_3'),
    t('EWA.verifier_step_4'),
    t('EWA.verifier_step_5'),
  ];

  const stats_data = [
    { label: t('EWA.stat_1_label'), value: t('EWA.stat_1_value'), sub: t('EWA.stat_1_sub'), source: t('EWA.stat_1_source') },
    { label: t('EWA.stat_2_label'), value: t('EWA.stat_2_value'), sub: t('EWA.stat_2_sub'), source: t('EWA.stat_2_source') },
    { label: t('EWA.stat_3_label'), value: t('EWA.stat_3_value'), sub: t('EWA.stat_3_sub'), source: t('EWA.stat_3_source') },
    { label: t('EWA.stat_4_label'), value: t('EWA.stat_4_value'), sub: t('EWA.stat_4_sub'), source: t('EWA.stat_4_source') }
  ];

  const stats_summary = [
    { label: t('EWA.stat_1_label'), value: t('EWA.stat_1_value') },
    { label: t('EWA.stat_2_label'), value: t('EWA.stat_2_value') },
    { label: t('EWA.stat_3_label'), value: t('EWA.stat_3_value') },
    { label: t('EWA.stat_4_label'), value: t('EWA.stat_4_value') }
  ];

  return (
    <main className="bg-white text-black">
      <Helmet>
        <title>{t('EWA.seo_title')}</title>
        <meta name="description" content={t('EWA.seo_desc')} />
        <meta name="keywords" content={t('EWA.seo_keywords')} />
      </Helmet>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-24 pb-16 md:px-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.10),transparent_35%),radial-gradient(circle_at_top_right,rgba(0,0,0,0.05),transparent_30%)]" />
        <SectionFade className="relative mx-auto max-w-[90rem] space-y-6">
          <div className="max-w-4xl space-y-5">
            <div className="relative inline-block">
              <h1 className="bungee-regular text-3xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
                <span className="block">
                  {t('EWA.hero_title')} <span className="text-[#ff2d2d]">{t('EWA.hero_subtitle')}</span>
                </span>
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-black/68 sm:text-lg">
              {t('EWA.hero_desc')}
            </p>
          </div>

          {/* Responsive Button Group */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-start sm:items-center mt-6 mb-8 w-full">
            {/* DEMO */}
            <button
              onClick={() => {
                setFormType("Book a Demo");
                setOpenForm(true);
              }}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#ff2d2d] text-white font-semibold transition-all duration-200 transform hover:scale-105  hover:bg-[#000000]"
            >
              {t('common:book_a_demo', 'Book a Demo')}
            </button>

            {/* EXPERT */}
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
                  src="/Enterprise-workflow/Enterprise Workflow Automation.jpg"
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

      {/* STATS */}
      <section className="mx-auto w-full max-w-[90rem] px-6 py-6 md:px-16">
        <SectionFade>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats_data.map((stat, idx) => (
              <div key={idx} className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
                <div className="relative">
                  <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{stat.label}</p>
                  <p className="mt-2 text-sm font-medium text-white/70">{stat.sub}</p>
                  <p className="mt-1 text-xs italic text-white/50">{stat.source}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionFade>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-10 px-6 py-16 md:px-16 lg:grid-cols-2 lg:items-center">
        <SectionFade className="space-y-5">
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
            {t('EWA.intro_title')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-black/70">
            {t('EWA.intro_desc')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.04))]">
            <img
              src="/Enterprise-workflow/What is Blockchain Enterprise Workflow Automation on MST.jpg"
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
          {t('EWA.table_title')}
        </h2>
        <p className="text-base text-black/70 mb-7 max-w-2xl">
          {t('EWA.table_desc')}
        </p>
        <div className="overflow-x-auto rounded-2xl shadow-sm border border-black/10 bg-white">
          <table className="min-w-full text-left text-base">
            <thead>
              <tr>
                <th className="bg-[#e9eef7] text-[#1a2745] font-bold px-6 py-4 rounded-tl-2xl uppercase">{t('EWA.table_header_1')}</th>
                <th className="bg-[#0b1a36] text-white font-bold px-6 py-4 rounded-tr-2xl uppercase">{t('EWA.table_header_2')} <span className="font-normal text-xs text-[#b3c2e0] uppercase">{t('EWA.table_header_2_sub')}</span></th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span> {t('EWA.table_row_1_col_1')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('EWA.table_row_1_col_2')}</span></span>
                </td>
              </tr>
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span> {t('EWA.table_row_2_col_1')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('EWA.table_row_2_col_2')}</span></span>
                </td>
              </tr>
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span> {t('EWA.table_row_3_col_1')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('EWA.table_row_3_col_2')}</span></span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd] rounded-bl-2xl">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span> {t('EWA.table_row_4_col_1')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745] rounded-br-2xl">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('EWA.table_row_4_col_2')}</span></span>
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
            {t('EWA.problem_title')}
          </h2>
          <p className="text-base leading-8 text-black/70">
            {t('EWA.problem_desc')}
          </p>

          <h3 className="bungee-regular text-xl sm:text-2xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5 pt-2">{t('EWA.solution_title')}</h3>
          <p className="text-base leading-8 text-black/70">
            {t('EWA.solution_desc')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.05))]">
            <img
              src="/Enterprise-workflow/Manual Enterprise Processes CostTrillion Annually.jpg"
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
                {t('EWA.why_mst_title')}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-white/70">
                {t('EWA.why_mst_desc')}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('EWA.why_mst_card_1_label')}</p>
                  <h3 className="bungee-regular text-2xl md:text-2xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5 mt-3">
                    {t('EWA.why_mst_card_1_title')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('EWA.why_mst_card_1_desc')}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('EWA.why_mst_card_2_label')}</p>
                  <h3 className="bungee-regular text-2xl md:text-2xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5 mt-3">
                    {t('EWA.why_mst_card_2_title')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('EWA.why_mst_card_2_desc')}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('EWA.why_mst_card_3_label')}</p>
                  <h3 className="bungee-regular text-2xl md:text-2xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5 mt-3">
                    {t('EWA.why_mst_card_3_title')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('EWA.why_mst_card_3_desc')}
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
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{t('EWA.proofs_title')}</h2>
          <p className="max-w-2xl text-base leading-8 text-black/68">
            {t('EWA.proofs_desc')}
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
        <div className="max-w-6xl mx-auto px-6">

          {/* Heading */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-black uppercase">
              {t('EWA.journey_title')}
            </h2>
            <p className="text-gray-500 mt-2 max-w-2xl">
              {t('EWA.journey_desc')}
            </p>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-12">

            {/* CREATOR FLOW */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-5 bg-red-600" />
                <h3 className="text-sm tracking-wider font-semibold text-black uppercase">
                  {t('EWA.creator_flow_title')}
                </h3>
              </div>

              <div className="space-y-6">
                {creatorFlow.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">

                    {/* Number */}
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white text-sm font-semibold">
                      {index + 1}
                    </div>

                    {/* Text */}
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* USER FLOW */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-5 bg-red-600" />
                <h3 className="text-sm tracking-wider font-semibold text-black uppercase">
                  {t('EWA.verifier_flow_title')}
                </h3>
              </div>

              <div className="space-y-6">
                {userFlow.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">

                    {/* Number */}
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-red-600 text-white text-sm font-semibold">
                      {index + 1}
                    </div>

                    {/* Text */}
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto w-full max-w-[90rem] px-6 pb-20 pt-6 md:px-16">
        <SectionFade>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0b] px-6 py-8 text-white shadow-[0_22px_56px_rgba(0,0,0,0.22)] md:px-10 md:py-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,45,45,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_35%)]" />
            <div className="relative grid grid-cols-1 gap-4 text-center sm:grid-cols-2 lg:grid-cols-4">
              {stats_summary.map((stat, idx) => (
                <div key={idx} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-sm">
                  <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5">{stat.label}</h2>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/55" >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionFade>
      </section>

      <FormModal
        open={openForm}
        setOpen={setOpenForm}
        formType={formType}
      />
    </main>
  );
}