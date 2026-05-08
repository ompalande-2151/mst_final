
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Database, ArrowRight, Home } from 'lucide-react';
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
      <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-white font-extrabold uppercase mb-5 text-left w-full">{title}</h3>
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
        <h3 className="bungee-regular text-xl sm:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-black/68">{description}</p>
      </div>
    </motion.article>
  );
}

function StepFlow({ steps, accent = false }) {
  return (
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
  );
}

export default function LandRecords() {
  const { t } = useTranslation(['usecase_details', 'common']);
  const [openForm, setOpenForm] = useState(false);
  const [formType, setFormType] = useState("General Enquiry");

  const featureItems = [
    {
      title: t('LR.feature_1_title', 'No More Duplicate Titles'),
      description: t('LR.feature_1_desc', 'Blockchain can only accept ownership records consistent with the existing chain. Fraudulent duplicate titles are rejected at the system level.'),
      icon: ShieldCheck
    },
    {
      title: t('LR.feature_2_title', 'Instant Ownership Verification'),
      description: t('LR.feature_2_desc', 'Any buyer, bank, or legal party can verify current ownership and the complete ownership history of any property in seconds.'),
      icon: CheckCircle2
    },
    {
      title: t('LR.feature_3_title', 'Permanent Historical Record'),
      description: t('LR.feature_3_desc', 'Every ownership transfer is permanently recorded and linked to the previous record. The complete provenance of a property is always accessible and verifiable.'),
      icon: Home
    }
  ];

  const proofItems = [
    {
      title: t('LR.proof_1_title', 'Land Title Registration'),
      description: t('LR.proof_1_desc', 'Government land titles secured with blockchain hashes , buyers and legal firms verify authenticity instantly without relying on paper documents.'),
      image: '/land-records/Land Title Registration.jpg',
      alt: t('LR.proof_1_alt', 'Land title registration')
    },
    {
      title: t('LR.proof_2_title', 'Tanzania Revenue Authority'),
      description: t('LR.proof_2_desc', 'TRA-issued tax and property documents secured with immutable blockchain records , eliminating counterfeiting and misuse.'),
      image: '/land-records/Tanzania Revenue Authority.jpg',
      alt: t('LR.proof_2_alt', 'Tanzania revenue authority')
    },
    {
      title: t('LR.proof_3_title', 'Municipal Corporation Certificates'),
      description: t('LR.proof_3_desc', 'Civic, compliance, and operational certificates from municipal authorities anchored on MST for instant verification and fraud prevention.'),
      image: '/land-records/Municipal Corporation Certificates.jpg',
      alt: t('LR.proof_3_alt', 'Municipal corporation certificates')
    }
  ];

  const creatorSteps = [
    t('LR.creator_step_1', 'Land parcel is mapped and registered with a verified digital record on MST blockchain'),
    t('LR.creator_step_2', 'Ownership record is anchored with a unique hash linked to the registered owner'),
    t('LR.creator_step_3', 'Any ownership transfer is recorded on-chain with authorized government or legal validation'),
    t('LR.creator_step_4', 'WASMify connects existing government registry databases to the blockchain verification layer'),
    t('LR.creator_step_5', 'All updates, transfers, and access events are permanently logged with full accountability')
  ];

  const verifierSteps = [
    t('LR.verifier_step_1', 'Buyer, bank, or legal firm scans the QR code on the property title document'),
    t('LR.verifier_step_2', 'They are taken to a results page showing current owner and full ownership history'),
    t('LR.verifier_step_3', 'They verify the document appearance against the original blockchain record'),
    t('LR.verifier_step_4', 'They can independently check the unique hash on the MST blockchain directly'),
    t('LR.verifier_step_5', 'The event log shows every ownership change, update, and verification in chronological order')
  ];

  const statsData = [
    { label: t('LR.stat_1_label', 'Zero'), value: t('LR.stat_1_value', 'Duplicate Titles Possible') },
    { label: t('LR.stat_2_label', 'Instant'), value: t('LR.stat_2_value', 'Ownership Verification') },
    { label: t('LR.stat_3_label', 'Full'), value: t('LR.stat_3_value', 'Historical Record') },
    { label: t('LR.stat_4_label', '100%'), value: t('LR.stat_4_value', 'Tamper-Proof') }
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
                  {t('LR.hero_title', 'Land')} <span className="text-[#ff2d2d]">{t('LR.hero_subtitle', 'Records')}</span>
                </span>
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-black/68 sm:text-lg">
              {t('LR.hero_desc', 'If it is on the blockchain, it cannot be forged, duplicated, or disputed.')}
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
                  src="/land-records/Land Records.jpg"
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
            {t('LR.intro_title_1', 'What are Blockchain')} <span className="text-[#ff2d2d]">{t('LR.intro_title_2', 'Land')}</span> {t('LR.intro_title_3', 'Records?')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-black/70">
            {t('LR.intro_desc', 'Blockchain land records work exactly like a traditional land registry , except that the records are stored permanently on the blockchain and cannot be altered, duplicated, or destroyed. When a property is registered on MST, the ownership record is locked with a unique digital fingerprint. Transfers of ownership create new records linked to the original. Buyers, governments, legal firms, and banks can verify the current and historical ownership of any property instantly , without relying on paper documents or a single centralized government database.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.04))]">
            <img
              src="/land-records/What are Blockchain Land Records_.jpg"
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
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
            {t('LR.problem_title_1', 'The Problem: Land Disputes and Title')} <span className="text-[#ff2d2d]">{t('LR.problem_title_2', 'Fraud')}</span>
          </h2>
          <p className="text-base leading-8 text-black/70">
            {t('LR.problem_desc', 'In many regions across the world, land ownership records are still maintained on paper or in poorly secured digital systems. This creates enormous opportunities for fraud , duplicate titles, forged deeds, and deliberate ownership disputes. Legal battles over land can drag on for years and cost families their savings. In many cases, the fraudulent record is indistinguishable from the genuine one because both exist in the same vulnerable system.')}
          </p>

          <h3 className="bungee-regular text-xl sm:text-2xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5 pt-2">{t('LR.solution_title_1', 'How')} <span className="text-[#ff2d2d]">{t('LR.solution_title_2', 'MST')}</span> {t('LR.solution_title_3', 'Fixes It')}</h3>
          <p className="text-base leading-8 text-black/70">
            {t('LR.solution_desc', 'MST anchors land ownership records on the blockchain with a unique hash. Whenever ownership transfers, the new ownership is recorded in a way that links directly to the previous record , creating an unbroken chain of provenance. Anyone can verify the current owner and the complete ownership history instantly. Duplicate titles cannot exist because the blockchain only accepts records that are consistent with the existing chain. Fraud becomes structurally impossible.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.05))]">
            <img
              src="/land-records/Land Disputes and Title.jpg"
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
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{t('LR.proofs_title_1', 'Proofs of')} <span className="text-[#ff2d2d]">{t('LR.proofs_title_2', 'Concept')}</span></h2>
          <p className="max-w-2xl text-base leading-8 text-black/68">
            {t('LR.proofs_desc', 'Real-world examples showing how this use case works in practice across different industries and regions.')}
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
      <section className='mx-auto text-center w-full max-w-[90rem] px-6 py-16 md:px-16'>
        <h3 className="bungee-regular text-xl sm:text-2xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5 pt-2">{t('LR.step_by_step_title_1', 'See How It')} <span className="text-[#ff2d2d]">{t('LR.step_by_step_title_2', 'Works')}</span> {t('LR.step_by_step_title_3', 'Step by Step')}</h3>
        <p className="text-base leading-8 text-black/70">
          {t('LR.step_by_step_desc', 'Two simple flows , one for whoever is issuing or creating, and one for whoever is verifying or using. Both powered by MST blockchain behind the scenes.')}
        </p>

        <section className="mx-auto w-full max-w-[90rem] px-2 py-10 sm:px-6 sm:py-16 md:px-16 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-6 min-h-0">
          <SectionFade className="h-full min-h-0 flex flex-col">
            <div className="flex flex-col h-full min-h-0 flex-1 bg-white rounded-xl overflow-hidden border border-black/10 shadow-sm">
              <div className="p-4 border-b font-semibold bg-gray-50">{t('LR.creator_flow_title', 'Creator / Issuer Flow')}</div>
              <div className="flex-1 w-full min-h-0 overflow-y-auto p-4 text-left">
                <StepFlow steps={creatorSteps} />
              </div>
            </div>
          </SectionFade>

          <SectionFade className="h-full min-h-0 flex flex-col">
            <div className="flex flex-col h-full min-h-0 flex-1 bg-white rounded-xl overflow-hidden border border-black/10 shadow-sm">
              <div className="p-4 border-b font-semibold bg-gray-50">{t('LR.verifier_flow_title', 'User / Verifier Flow')}</div>
              <div className="flex-1 w-full min-h-0 overflow-y-auto p-4 text-left">
                <StepFlow steps={verifierSteps} accent />
              </div>
            </div>
          </SectionFade>
        </section>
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
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/55">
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