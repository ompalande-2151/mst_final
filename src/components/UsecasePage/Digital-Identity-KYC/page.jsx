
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
      <div className="relative aspect-video shrink-0 overflow-hidden bg-[linear-gradient(135deg,rgba(255,45,45,0.16),rgba(0,0,0,0.04))]">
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
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_14px_34px_rgba(0,0,0,0.05)]">
      <h3 className="bungee-regular text-2xl md:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{title}</h3>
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

export default function DigitalIdentityKyc() {
  const { t } = useTranslation(['usecase_details', 'common']);
  const [openForm, setOpenForm] = useState(false);
  const [formType, setFormType] = useState("General Enquiry");

  const featureItems = [
    {
      title: t('DI.feature_1_title', 'Verify Once, Use Everywhere'),
      description: t('DI.feature_1_desc', 'Complete identity verification one time and carry a trusted digital credential to every new platform , no repeated forms, no repeated document uploads.'),
      icon: ShieldCheck
    },
    {
      title: t('DI.feature_2_title', 'Your Data Stays Yours'),
      description: t('DI.feature_2_desc', 'SARAL Protocol keeps credentials in your own wallet. Platforms get the verification confirmation they need , without ever holding your personal documents.'),
      icon: CheckCircle2
    },
    {
      title: t('DI.feature_3_title', 'Instant Onboarding'),
      description: t('DI.feature_3_desc', 'New users verify in seconds instead of days. Platforms get compliance-ready confirmations instantly — without the overhead of running their own KYC.'),
      icon: Home  
    }
  ];

  const proofItems = [
    {
      title: t('DI.proof_1_title', 'Fintech & Exchange Onboarding'),
      description: t('DI.proof_1_desc', 'Users verify once and onboard to multiple financial platforms without repeating KYC , dramatically reducing drop-off at signup.'),
      image: '/Digital-identity-kyc/Fintech and Exchange Onboarding.jpg',
      alt: t('DI.proof_1_alt', 'Fintech and exchange onboarding')
    },
    {
      title: t('DI.proof_2_title', 'Healthcare Provider Access'),
      description: t('DI.proof_2_desc', 'Verified patient identity credentials accepted across hospitals, clinics, and telemedicine providers without repeated registration.'),
      image: '/Digital-identity-kyc/Healthcare Provider Access.jpg',
      alt: t('DI.proof_2_alt', 'Healthcare provider access')
    },
    {
      title: t('DI.proof_3_title', 'Government Service Portals'),
      description: t('DI.proof_3_desc', 'Citizens use a single verified digital identity to access multiple government services , securely and instantly.'),
      image: '/Digital-identity-kyc/Government Service Portals.jpg',
      alt: t('DI.proof_3_alt', 'Government service portals')
    }
  ];

  const creatorSteps = [
    t('DI.creator_step_1', 'User completes identity verification through an MST-approved onboarding flow'),
    t('DI.creator_step_2', 'A verifiable credential (digital proof of identity) is issued and anchored on MST blockchain'),
    t('DI.creator_step_3', 'User stores the credential in their own wallet via SARAL Protocol'),
    t('DI.creator_step_4', 'When signing up for a new service, user shares the credential , no documents sent'),
    t('DI.creator_step_5', 'The new service checks the blockchain to confirm the credential is valid and compliant')
  ];

  const verifierSteps = [
    t('DI.verifier_step_1', 'User arrives at a new platforms signup page'),
    t('DI.verifier_step_2', 'Instead of uploading documents, they present their MST identity credential'),
    t('DI.verifier_step_3', 'Platform checks the credential on the blockchain , instant verification result'),
    t('DI.verifier_step_4', 'User gains access or compliance clearance without the traditional KYC wait'),
    t('DI.verifier_step_5', 'All credential interactions are logged with user-controlled permissions for full auditability')
  ];

  const statsData = [
    { label: t('DI.stat_1_label', 'Verification Needed'), value: t('DI.stat_1_value', 'One') },
    { label: t('DI.stat_2_label', 'Onboarding Speed'), value: t('DI.stat_2_value', 'Instant') },
    { label: t('DI.stat_3_label', 'Repeated Document Uploads'), value: t('DI.stat_3_value', 'Zero') },
    { label: t('DI.stat_4_label', 'User Data Control'), value: t('DI.stat_4_value', 'Full') }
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
                  {t('DI.hero_title_1', 'Digital Identity &')} <span className="text-[#ff2d2d]">{t('DI.hero_title_2', 'KYC')}</span>
                </span>
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-black/68 sm:text-lg">
              {t('DI.hero_desc', 'One verification. Trusted everywhere. You stay in control.')}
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
                  src="/Digital-identity-kyc/Digital Identity & KYC.jpg"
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
            {t('DI.intro_title', 'What is Blockchain-Based Digital Identity?')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-black/70">
            {t('DI.intro_desc', 'Every time you sign up for a new service , a bank, an exchange, a healthcare platform , you go through the same identity verification process all over again. Upload your ID, take a selfie, wait for approval. It is repetitive, slow, and your sensitive documents end up stored in dozens of different company databases. MST Blockchain makes it possible to verify your identity once, get a digital credential that lives in your own wallet, and simply present that credential to any new service , instantly, without sharing your documents again.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.04))]">
            <img
              src="/Digital-identity-kyc/What is Blockchain-Based Digital Identity.jpg"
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
            {t('DI.problem_title', 'The Problem: KYC is Repetitive, Expensive, and Insecure')}
          </h2>
          <p className="text-base leading-8 text-black/70">
            {t('DI.problem_desc', 'Traditional Know Your Customer (KYC) processes cost businesses enormous time and money , and still fail regularly. Customers abandon signups because verification takes too long. Centralized identity databases become major targets for data breaches. Sensitive personal documents get stored by dozens of companies, most of which never needed to hold them in the first place.')}
          </p>

          <h3 className="bungee-regular text-xl sm:text-2xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5 pt-2">{t('DI.solution_title', 'How MST Fixes It')}</h3>
          <p className="text-base leading-8 text-black/70">
            {t('DI.solution_desc', 'With MST\'s Digital Identity system, a user goes through verification once with an approved provider. A verifiable credential is issued , essentially a digital proof that says "this person\'s identity has been verified" , and it is anchored on the blockchain. The user stores this in their own wallet via the SARAL Protocol. When they sign up for a new service, they simply share the credential. The new service checks the blockchain to confirm it is valid , no documents shared, no data stored.')}
          </p>
        </SectionFade>

        <SectionFade className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,45,45,0.08),rgba(0,0,0,0.05))]">
            <img
              src="/Digital-identity-kyc/KYC is Repetitive, Expensive, and Insecure.jpg"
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
          <h2 className="bungee-regular text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">{t('DI.proofs_title', 'Proofs of Concept')}</h2>
          <p className="max-w-2xl text-base leading-8 text-black/68">
            {t('DI.proofs_desc', 'Real-world examples showing how this use case works in practice across different industries and regions.')}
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
        <h3 className="bungee-regular text-xl sm:text-2xl md:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5 pt-2">{t('DI.step_by_step_title', 'See How It Works Step by Step')}</h3>
        <p className="text-base leading-8 text-black/70">
          {t('DI.step_by_step_desc', 'Two simple flows , one for whoever is issuing or creating, and one for whoever is verifying or using. Both powered by MST blockchain behind the scenes.')}
        </p>

        <section className="mx-auto w-full max-w-[90rem] px-2 py-10 sm:px-6 sm:py-16 md:px-16 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-6 min-h-0">
          <SectionFade className="h-full min-h-0 flex flex-col">
            <div className="flex flex-col h-full min-h-0 flex-1 bg-white rounded-xl overflow-hidden">
              <div className="p-4 border-b font-semibold">{t('DI.creator_flow_title', 'Creator / Issuer Flow')}</div>
              <div className="flex-1 w-full min-h-0 overflow-y-auto p-4">
                <StepFlow steps={creatorSteps} />
              </div>
            </div>
          </SectionFade>

          <SectionFade className="h-full min-h-0 flex flex-col">
            <div className="flex flex-col h-full min-h-0 flex-1 bg-white rounded-xl overflow-hidden">
              <div className="p-4 border-b font-semibold">{t('DI.verifier_flow_title', 'User / Verifier Flow')}</div>
              <div className="flex-1 w-full min-h-0 overflow-y-auto p-4">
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
                  <p className="mt-2 font-[var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">{stat.value}</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/55">
                    {stat.label}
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