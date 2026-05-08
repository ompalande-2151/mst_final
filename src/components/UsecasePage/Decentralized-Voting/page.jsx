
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

function StepFlow({ title, steps, accent = false }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-6 shadow-[0_14px_34px_rgba(0,0,0,0.05)]">
      <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{title}</h3>
      <div className="mt-6 flex-1 space-y-4">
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

export default function DecentralizedVoting() {
  const { t } = useTranslation(['usecase_details', 'common']);
  const [openForm, setOpenForm] = useState(false);
  const [formType, setFormType] = useState("General Enquiry");

  const featureItems = [
    {
      title: t('DV.feature_1_title', 'Every Vote Permanently Sealed'),
      description: t('DV.feature_1_desc', 'The moment a vote is cast on MST, FortunaX consensus seals it permanently. No administrator, no government, and no hacker can alter a vote after it is submitted.'),
      icon: CheckCircle2
    },
    {
      title: t('DV.feature_2_title', 'Counting by Code , Not People'),
      description: t('DV.feature_2_desc', 'Smart contracts count every vote using the same logic, with zero human involvement. The tally is automatic, instant, and independently verifiable by anyone with authorization.'),
      icon: ShieldCheck
    },
    {
      title: t('DV.feature_3_title', 'SARAL Identity Verification'),
      description: t('DV.feature_3_desc', 'Only verified, eligible voters gain access through the SARAL Protocols identity layer. Duplicate submissions are cryptographically impossible , each verified identity votes exactly once.'),
      icon: Database
    }
  ];

  const proofItems = [
    {
      title: t('DV.proof_1_title', 'DAO Governance Voting'),
      description: t('DV.proof_1_desc', 'Decentralized organization votes with on-chain proposals, discussion records, and immutable outcome logging , fully transparent to all token holders.'),
      image: '/voting/DAO Governance Voting.jpg',
      alt: t('DV.proof_1_alt', 'DAO governance voting')
    },
    {
      title: t('DV.proof_2_title', 'Corporate Shareholder Voting'),
      description: t('DV.proof_2_desc', 'Board resolutions and shareholder decisions with fully auditable, tamper-proof electronic voting records accepted by regulators.'),
      image: '/voting/Corporate Shareholder Voting.jpg',
      alt: t('DV.proof_2_alt', 'Corporate shareholder voting')
    },
    {
      title: t('DV.proof_3_title', 'Institutional & Municipal Elections'),
      description: t('DV.proof_3_desc', 'University, professional association, and local government elections with verifiable participation rates and publicly auditable results.'),
      image: '/voting/Institutional and Municipal Elections.jpg',
      alt: t('DV.proof_3_alt', 'Institutional and municipal elections')
    }
  ];

  const creatorSteps = [
    t('DV.creator_step_1', 'Admin configures ballot, eligible voters, and time window using SARAL Protocol integration'),
    t('DV.creator_step_2', 'Smart contract deployed with predefined logic , Satva Shuffle randomly assigns validator nodes'),
    t('DV.creator_step_3', 'Eligible voters verified via SARAL decentralized identity before access is granted'),
    t('DV.creator_step_4', 'Voting opens , every ballot immediately anchored on MST by FortunaX consensus'),
    t('DV.creator_step_5', 'Smart contract tallies results at close; Klethesia ensures secrecy while keeping audit public')
  ];

  const verifierSteps = [
    t('DV.verifier_step_1', 'Eligible voter verified via SARAL Protocol , no central database of their details'),
    t('DV.verifier_step_2', 'Ballot presented through secure interface , completely standard browser or mobile experience'),
    t('DV.verifier_step_3', 'Vote cast , FortunaX consensus seals it permanently on-chain within seconds'),
    t('DV.verifier_step_4', 'Cryptographic participation receipt issued , voter can prove they voted without revealing choice'),
    t('DV.verifier_step_5', 'Results published transparently on-chain; any authorized party audits independently')
  ];

  const statsData = [
    { label: t('DV.stat_1_label', 'Ballot Immutability'), value: '100%' },
    { label: t('DV.stat_2_label', 'Human Counting Bias'), value: t('DV.stat_2_value', 'Zero') },
    { label: t('DV.stat_3_label', 'Public Auditability'), value: t('DV.stat_3_value', 'Full') },
    { label: t('DV.stat_4_label', 'Mathematically Certain Result'), value: t('DV.stat_4_value', 'Proven') }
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
                  {t('DV.hero_title_1', 'Decentralized')}
                  <span className="text-[#ff2d2d]"> {t('DV.hero_title_2', 'Voting')}</span>
                </span>
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-black/68 sm:text-lg">
              {t('DV.hero_desc', 'When votes live on the blockchain, results cannot be disputed, altered, or hidden.')}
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
                  src="/voting/Decentralized Voting.jpg"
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
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">$3.7B</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DV.stat_1_label')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DV.stat_1_source', 'MIT Election Lab 2024')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">$2.1B</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DV.stat_2_label')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DV.stat_2_source', 'Brookings Institution')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">48</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DV.stat_3_label')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DV.stat_3_source', 'Freedom House')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{t('DV.stat_4_value', 'Zero')}</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DV.stat_4_label')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DV.stat_4_source', 'On MST Blockchain')}</p>
              </div>
            </div>
          </div>
        </SectionFade>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-10 px-6 py-16 md:px-16 lg:grid-cols-2 lg:items-center">
        <SectionFade className="space-y-5">
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
            {t('DV.intro_title', 'What is Decentralized Voting on MST?')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-black/70">
            {t('DV.intro_desc', 'Every vote cast is recorded permanently on MST blockchain , not in a system that one administrator controls. Think of it like a sealed, public notice board where every vote is stamped and sealed the moment it is cast. No one can go back and change it. Counting is done automatically by a smart contract , code that applies the same rules to every single vote with zero human interference. The result is not just claimed to be accurate , it is mathematically provable.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.04))]">
            <img
              src="/voting/What is Decentralized Voting on MST_.jpg"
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
          {t('DV.table_title_1', 'Why Build This on MST ,')} <span className="text-red-600">{t('DV.table_title_2', 'Not the Traditional Way?')}</span>
        </h2>
        <p className="text-base text-black/70 mb-7 max-w-2xl">
          {t('DV.table_subtitle', 'Solutions like this exist in Web2 today. Here is exactly why MST blockchain changes the outcome , and why MST specifically is the right choice.')}
        </p>
        <div className="overflow-x-auto rounded-2xl shadow-sm border border-black/10 bg-white">
          <table className="min-w-full text-left text-base">
            <thead>
              <tr>
                <th className="bg-[#e9eef7] text-[#1a2745] font-bold px-6 py-4 rounded-tl-2xl">{t('DV.table_header_traditional', 'TRADITIONAL / WEB2 APPROACH')}</th>
                <th className="bg-[#0b1a36] text-white font-bold px-6 py-4 rounded-tr-2xl">{t('DV.table_header_mst', 'MST BLOCKCHAIN')} <span className="font-normal text-xs text-[#b3c2e0]">{t('DV.table_header_advantage', 'SPECIFIC ADVANTAGE')}</span></th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DV.table_row_1_traditional', 'Electronic voting results can be disputed , no independent verification possible')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DV.table_row_1_mst', 'Every ballot on MST is independently verifiable on the public blockchain explorer')}</span></span>
                </td>
              </tr>
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DV.table_row_2_traditional', 'Centralized voting servers are single points of failure , hackable and corruptible')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DV.table_row_2_mst', "Votes distributed across MST's decentralized node network , no single point of attack")}</span></span>
                </td>
              </tr>
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DV.table_row_3_traditional', 'Vote counting involves manual processes and human administrators with potential bias')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DV.table_row_3_mst', 'Smart contract counting has no human involvement , same rules, every vote, no exceptions')}</span></span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd] rounded-bl-2xl">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DV.table_row_4_traditional', 'Voter identity verification relies on centralized government databases , breach-prone')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745] rounded-br-2xl">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DV.table_row_4_mst', 'SARAL Protocol keeps voter data decentralized , no central database of voter records')}</span></span>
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
            {t('DV.problem_title', 'The Problem: Nobody Trusts Digital Voting')}
          </h2>
          <p className="text-base leading-8 text-black/70">
            {t('DV.problem_desc', 'Even when digital voting systems work correctly, they are hard to trust because participants cannot see inside them. Results can be disputed. Administrators can be accused of bias. Systems can be hacked. Traditional paper voting is slow and expensive. The current state creates doubt, and doubt undermines the entire point of an election or governance decision.')}
          </p>

          <h3 className="bungee-regular text-3xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5 pt-2">{t('DV.solution_title', 'How MST Specifically Solves It')}</h3>
          <p className="text-base leading-8 text-black/70">
            {t('DV.solution_desc', "MST's Satva Shuffle Protocol randomly selects validators , making it impossible for any single entity to control the counting process. Klethesia maintains ballot secrecy while making the aggregate count publicly auditable , something no Web2 system has achieved. SARAL eliminates centralized voter databases. The result: a voting system where the integrity is mathematically provable, not just promised.")}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.05))]">
            <img
              src="/voting/Nobody Trusts Digital Voting.jpg"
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
                {t('DV.why_mst_title', 'What Makes MST the Right Blockchain for This')}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-white/70">
                {t('DV.why_mst_desc', "MST was built specifically for real-world use cases , not adapted from DeFi tooling. Here is how MST's unique protocols give this application capabilities no generic blockchain solution can match.")}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DV.protocol_saral_name', 'SARAL PROTOCOL')}</p>
                  <h3 className="mt-3 font-[var(--font-space-grotesk)] text-xl font-bold tracking-[-0.01em] text-white">
                    {t('DV.protocol_saral_title', 'Voter Identity Without Central Database')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DV.protocol_saral_desc', "SARAL's decentralized key management means voter identities are verified without storing sensitive data in any central database , dramatically reducing breach risk.")}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DV.protocol_satva_name', 'Satva Shuffle Protocol')}</p>
                  <h3 className="mt-3 font-[var(--font-space-grotesk)] text-xl font-bold tracking-[-0.01em] text-white">
                    {t('DV.protocol_satva_title', 'Random, Fair Validator Selection')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DV.protocol_satva_desc', "MST's Satva Shuffle Protocol ensures validators counting the vote are randomly selected , no party can stack the validation process in their favor.")}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DV.protocol_klethesia_name', 'Klethesia Protocol')}</p>
                  <h3 className="mt-3 font-[var(--font-space-grotesk)] text-xl font-bold tracking-[-0.01em] text-white">
                    {t('DV.protocol_klethesia_title', 'Ballot Secrecy With Public Auditability')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DV.protocol_klethesia_desc', "Klethesia's privacy-preserving framework keeps individual ballot choices secret while making the aggregate count publicly auditable , the holy grail of voting systems.")}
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
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{t('DV.proofs_title', 'Proofs of Concept')}</h2>
          <p className="max-w-2xl text-base leading-8 text-black/68">
            {t('DV.proofs_desc', 'Real-world applications showing how MST blockchain delivers this use case across different industries and contexts.')}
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
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-6 px-6 py-16 md:px-16 lg:grid-cols-2 lg:items-stretch">
        <SectionFade className="h-full">
          <StepFlow title={t('DV.creator_flow_title', 'Creator / Issuer Flow')} steps={creatorSteps} />
        </SectionFade>
        <SectionFade className="h-full">
          <StepFlow title={t('DV.verifier_flow_title', 'User / Verifier Flow')} steps={verifierSteps} accent />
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