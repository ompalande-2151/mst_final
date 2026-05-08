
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
        <h3 className="bungee-regular text-2xl md:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-black/68">{description}</p>
      </div>
    </motion.article>
  );
}

function StepFlow({ title, steps, accent = false }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-6 shadow-[0_14px_34px_rgba(0,0,0,0.05)]">
      <h3 className="bungee-regular text-3xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{title}</h3>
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

export default function DecentralizedPlateform() {
  const { t } = useTranslation(['usecase_details', 'common']);
  const [openForm, setOpenForm] = useState(false);
  const [formType, setFormType] = useState("General Enquiry");

  const featureItems = [
    {
      title: t('DSP.feature_1_title', 'Your Identity , Owned by You on MST'),
      description: t('DSP.feature_1_desc', 'Your social profile is a verifiable credential in your Bridge-Key Wallet. No platform can delete it, suppress it, or restrict it without your consent , it is cryptographically yours on MST blockchain.'),
      icon: CheckCircle2
    },
    {
      title: t('DSP.feature_2_title', 'Content Authorship Anchored On-Chain'),
      description: t('DSP.feature_2_desc', 'Content references and ownership are permanently recorded on MST. Your creative work has a verifiable authorship record , portable across any platform that reads MST blockchain.'),
      icon: ShieldCheck
    },
    {
      title: t('DSP.feature_3_title', 'Direct Creator Monetization via Smart Contracts'),
      description: t('DSP.feature_3_desc', 'Monetization runs directly between creators and their audience via MST smart contracts. No platform takes a majority cut , 100% of agreed monetization flows to the creator who created the value.'),
      icon: Database
    }
  ];

  const proofItems = [
    {
      title: t('DSP.proof_1_title', 'Creator Community Platform'),
      description: t('DSP.proof_1_desc', 'Content creator communities with MST on-chain membership tokens, direct audience monetization via smart contracts, and portable reputation across compatible platforms.'),
      image: '/decentralized-social/Creator Community Platform.jpg',
      alt: t('DSP.proof_1_alt', 'Creator community platform')
    },
    {
      title: t('DSP.proof_2_title', 'Professional Network with Verified Credentials'),
      description: t('DSP.proof_2_desc', 'Professional profiles with MST-verified credential display, skill reputation scores, and connection history , independent of any single professional network platform.'),
      image: '/decentralized-social/Professional Network Credentials.jpg',
      alt: t('DSP.proof_2_alt', 'Professional network credentials')
    },
    {
      title: t('DSP.proof_3_title', 'Fan Membership Communities'),
      description: t('DSP.proof_3_desc', 'Artist and creator fan clubs with blockchain membership tokens, exclusive on-chain access rights, and transparent governance over community rules via MST voting smart contracts.'),
      image: '/decentralized-social/Fan Membership Communities.jpg',
      alt: t('DSP.proof_3_alt', 'Fan membership communities')
    }
  ];

  const creatorSteps = [
    t('DSP.creator_step_1', 'User creates portable MST identity-linked social profile via Bridge-Key Wallet , familiar app interface'),
    t('DSP.creator_step_2', 'Content authorship and community memberships anchored on MST as user engages , no extra steps'),
    t('DSP.creator_step_3', 'Community governance smart contracts deployed , same rules enforced for every member on MST'),
    t('DSP.creator_step_4', 'Creator configures monetization smart contract , sets terms directly with audience, platform not involved'),
    t('DSP.creator_step_5', 'All identity, content, and community records on MST , user takes full history to any compatible platform')
  ];

  const verifierSteps = [
    t('DSP.verifier_step_1', 'User signs up with Bridge-Key Wallet MST identity , no new account creation, no repeated verification'),
    t('DSP.verifier_step_2', 'Joins communities by acquiring on-chain membership tokens , membership is theirs, on MST, not the platform'),
    t('DSP.verifier_step_3', 'Consumes content and engages , interaction history built on MST, belongs to user not platform'),
    t('DSP.verifier_step_4', 'Supports creators directly via MST smart contract monetization , agreed terms, automatic execution'),
    t('DSP.verifier_step_5', 'Changes platform , full MST identity, all community memberships, complete content history travels with them')
  ];

  const statsData = [
    { label: t('DSP.stat_1_label', 'Users Currently Own Nothing'), value: '4.9B' },
    { label: t('DSP.stat_2_label', 'Creator Revenue Share (Direct)'), value: '100%' },
    { label: t('DSP.stat_3_label', 'Identity Across Platforms'), value: t('DSP.stat_3_value', 'Portable') },
    { label: t('DSP.stat_4_label', 'Unilateral Platform Control'), value: t('DSP.stat_4_value', 'Zero') }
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
                  {t('DSP.hero_title_1', 'Decentralized')}
                </span>
                <span className="text-[#ff2d2d]"> {t('DSP.hero_title_2', 'Social Platforms')}</span>
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-black/68 sm:text-lg">
              {t('DSP.hero_desc', 'Your identity. Your content. Your community. All on MST blockchain. All permanently yours.')}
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
                  src="/decentralized-social/Decentralized Social Platforms.jpg"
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
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">4.9B</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DSP.stat_1_label')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DSP.stat_1_source', 'We Are Social / Hootsuite')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">$131B</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DSP.stat_2_label')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DSP.stat_2_source', 'Statista Digital Advertising')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">1%</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DSP.stat_3_label')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DSP.stat_3_source', 'Platform Standard')}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1a36] px-5 py-6 text-center text-white shadow-[0_14px_36px_rgba(0,0,0,0.20)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />
              <div className="relative">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">$$$</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t('DSP.stat_4_label')}</p>
                <p className="mt-1 text-xs italic text-white/50">{t('DSP.stat_4_source', 'Smart Contract Monetization')}</p>
              </div>
            </div>
          </div>
        </SectionFade>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-10 px-6 py-16 md:px-16 lg:grid-cols-2 lg:items-center">
        <SectionFade className="space-y-5">
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
            {t('DSP.intro_title', 'What is a Decentralized Social Platform on MST?')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-black/70">
            {t('DSP.intro_desc', 'A decentralized social platform on MST is one where your profile, your content, and your community memberships live on the blockchain , not in a companies database the company controls. You cannot be deplatformed from your own identity. Your followers and content history travel with you. Community rules run in smart contracts that apply equally to everyone. Creator monetization flows directly , no platform taking the majority of advertising revenue generated from your content.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.04))]">
            <img
              src="/decentralized-social/What is a Decentralized Social Platform.jpg"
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
          {t('DSP.table_title_1', 'Why Build This on MST ,')} <span className="text-red-600"> {t('DSP.table_title_2', 'Not the Traditional Way?')}</span>
        </h2>
        <p className="text-base text-black/70 mb-7 max-w-2xl">
          {t('DSP.table_subtitle', 'Solutions like this exist in Web2 today. Here is exactly why MST blockchain changes the outcome , and why MST specifically is the right choice.')}
        </p>
        <div className="overflow-x-auto rounded-2xl shadow-sm border border-black/10 bg-white">
          <table className="min-w-full text-left text-base">
            <thead>
              <tr>
                <th className="bg-[#e9eef7] text-[#1a2745] font-bold px-6 py-4 rounded-tl-2xl">{t('DSP.table_header_traditional', 'TRADITIONAL / WEB2 APPROACH')}</th>
                <th className="bg-[#0b1a36] text-white font-bold px-6 py-4 rounded-tr-2xl">{t('DSP.table_header_mst', 'MST BLOCKCHAIN')} <span className="font-normal text-xs text-[#b3c2e0]">{t('DSP.table_header_advantage', 'SPECIFIC ADVANTAGE')}</span></th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DSP.table_row_1_traditional', 'Platforms own your account , deletion can happen without warning or appeal')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DSP.table_row_1_mst', 'MST identity in Bridge-Key Wallet , no platform can delete what they never controlled')}</span></span>
                </td>
              </tr>
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DSP.table_row_2_traditional', 'Creator content generates platform ad revenue , creators receive 0% of that revenue')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DSP.table_row_2_mst', 'MST smart contract monetization , creator and audience agree terms directly, zero platform cut')}</span></span>
                </td>
              </tr>
              <tr className="border-b border-[#f5eaea]">
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DSP.table_row_3_traditional', 'Followers are owned by the platform , switching platforms means starting over from zero')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DSP.table_row_3_mst', 'On-chain community memberships travel with user , followers exist on MST, not on any platform')}</span></span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-5 text-[#1a2745] bg-[#f8fafd] rounded-bl-2xl">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✗</span>{t('DSP.table_row_4_traditional', 'Moderation rules set unilaterally by platform , can change without notice or community consent')}</span>
                </td>
                <td className="px-6 py-5 bg-[#fff3f3] text-[#1a2745] rounded-br-2xl">
                  <span className="inline-flex items-center gap-2"><span className="text-[#ff2d2d] text-lg">✓</span> <span className="font-semibold">{t('DSP.table_row_4_mst', 'Community governance rules in smart contracts , same rules for every member, no unilateral platform changes')}</span></span>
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
            {t('DSP.problem_title', 'The Problem: 4.9 Billion People Own Nothing on Social Platforms They Built')}
          </h2>
          <p className="text-base leading-8 text-black/70">
            {t('DSP.problem_desc', 'On every major social platform, the company owns everything , your account, your followers, your content, your monetization access. Accounts are deleted without due process. Algorithmic suppression happens without explanation. Creators build audiences over years only to have access revoked overnight. The platform captures 100% of advertising revenue generated from your content.')}
          </p>

          <h3 className="bungee-regular text-3xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5 pt-2">{t('DSP.solution_title', 'How MST Specifically Solves It')}</h3>
          <p className="text-base leading-8 text-black/70">
            {t('DSP.solution_desc', 'Bridge-Key Wallet makes the user experience identical to any existing social app , users manage on-chain identity without knowing what a blockchain is. SARAL Protocol means existing platforms can adopt MST identity without rebuilding. Klethesia protects privacy while enabling public proof of authorship. Smart contract monetization eliminates the platform intermediary , the $131B advertising market gets redistributed toward the creators who generate the content.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.05))]">
            <img
              src="/decentralized-social/4.9 Billion People Own Nothing on Social Platforms They Built.jpg"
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
                {t('DSP.why_mst_title', 'What Makes MST the Right Blockchain for This')}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-white/70">
                {t('DSP.why_mst_desc', 'MST was built specifically for real-world use cases , not adapted from DeFi tooling. Here is how MSTs unique protocols give this application capabilities no generic blockchain solution can match.')}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DSP.protocol_bridgekey_name', 'Bridge-Key Wallet')}</p>
                  <h3 className="mt-3 font-[var(--font-space-grotesk)] text-xl font-bold tracking-[-0.01em] text-white">
                    {t('DSP.protocol_bridgekey_title', 'Users Never Need to Know Its Blockchain')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DSP.protocol_bridgekey_desc', 'The Bridge-Key Wallet gives users a standard social app experience , they manage their on-chain profile and monetization through a familiar interface without any blockchain awareness required.')}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DSP.protocol_saral_name', 'SARAL Protocol')}</p>
                  <h3 className="mt-3 font-[var(--font-space-grotesk)] text-xl font-bold tracking-[-0.01em] text-white">
                    {t('DSP.protocol_saral_title', 'Any Social Platform Integrates MST Identity')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DSP.protocol_saral_desc', 'SARAL Protocol connectors enable any social platform to support MST-based portable identity and content ownership , giving existing platforms the option to adopt user ownership without rebuilding from scratch.')}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ff2d2d]">{t('DSP.protocol_klethesia_name', 'Klethesia Protocol')}</p>
                  <h3 className="mt-3 font-[var(--font-space-grotesk)] text-xl font-bold tracking-[-0.01em] text-white">
                    {t('DSP.protocol_klethesia_title', 'Private User Data, Public Proof of Authorship')}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {t('DSP.protocol_klethesia_desc', 'Klethesia ensures user personal data remains private while content authorship and community membership proofs are publicly verifiable , protecting user privacy without sacrificing transparency.')}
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
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{t('DSP.proofs_title', 'Proofs of Concept')}</h2>
          <p className="max-w-2xl text-base leading-8 text-black/68">
            {t('DSP.proofs_desc', 'Real-world applications showing how MST blockchain delivers this use case across different industries and contexts.')}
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
          <StepFlow title={t('DSP.creator_flow_title', 'Creator / Issuer Flow')} steps={creatorSteps} />
        </SectionFade>
        <SectionFade className="h-full">
          <StepFlow title={t('DSP.verifier_flow_title', 'User / Verifier Flow')} steps={verifierSteps} accent />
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