import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import {
  FiShield,
  FiCpu,
  FiLayers,
  FiGlobe,
  FiArrowRight,
  FiLinkedin,
  FiCode,
} from "react-icons/fi";
import SectionHeader3D from "../../../components/SectionHeader3D";

const AboutUs = () => {
  const { t } = useTranslation("learn_details");

  /** * DATA CONFIGURATION
   */
  const stats = [
    { label: t("AB.stat_1_label"), value: t("AB.stat_1_val") },
    { label: t("AB.stat_2_label"), value: t("AB.stat_2_val") },
    { label: t("AB.stat_3_label"), value: t("AB.stat_3_val") },
    { label: t("AB.stat_4_label"), value: t("AB.stat_4_val") },
  ];

  const team = [
    {
      name: t("AB.team_1_name"),
      role: t("AB.team_1_role"),
      image: "/assets/Pramod Sir (2).png",
      bio: t("AB.team_1_bio"),
      bio2: t("AB.team_1_bio2"),
      linkedinHandle: "@Pramod_Borate",
      linkedinHref:
        "https://www.linkedin.com/in/pramod-borate?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      designation: t("Chairman & Founder Director"),
    },
    {
      name: t("AB.team_2_name"),
      role: t("AB.team_2_role"),
      image: "/assets/Swapnil Sir.jpeg",
      bio: t("AB.team_2_bio"),
      bio2: t("AB.team_2_bio2"),
      linkedinHandle: "@swapnil_Dere",
      linkedinHref: "#",
      designation: t("Co-Founder & Director"),
    },
    {
      name: t("AB.team_3_name"),
      role: t("AB.team_3_role"),
      image: "/assets/Mahendra.jpeg",
      bio: t("AB.team_3_bio"),
      bio2: t("AB.team_3_bio2"),
      linkedinHandle: "@Mahendra_Dhomase",
      linkedinHref:
        "https://www.linkedin.com/in/mahendra-dhomase?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      designation: t("Chief Financial Officer (CFO)"),
    },
    {
      name: t("AB.team_4_name"),
      role: t("AB.team_4_role"),
      image: "/assets/Kamlesh sir.jpg",
      bio: t("AB.team_4_bio"),
      bio2: t("AB.team_4_bio2"),
      linkedinHandle: "@kamlesh_Nagware",
      linkedinHref:
        "https://www.linkedin.com/in/kamlesh-nagware-1456094b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      designation: t("Director"),
    },
    {
      name: t("AB.team_5_name"),
      role: t("AB.team_5_role"),
      image: "/assets/Kalika Sir.png",
      bio: t("AB.team_5_bio"),
      bio2: t("AB.team_5_bio2"),
      linkedinHandle: "@kalika_Prasad",
      linkedinHref:
        "https://www.linkedin.com/in/kalika-prasad-mishra-036b27103?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      designation: t("Chief Technology Officer (CTO)"),
    },
    {
      name: t("AB.team_6_name"),
      role: t("AB.team_6_role"),
      image: "/assets/Ashish Sir.jpeg",
      bio: t("AB.team_6_bio"),
      bio2: t("AB.team_6_bio2"),
      linkedinHandle: "@Ashish_Kumar_Jain",
      linkedinHref:
        "https://www.linkedin.com/in/c2ashish?utm_source=share_via&utm_content=profile&utm_medium=member_ios  ",
      designation: t("Chief Marketing Officer (CMO)"),
    },
    {
      name: t("AB.team_7_name"),
      role: t("AB.team_7_role"),
      image: "/assets/nigelsir.jpeg",
      bio: t("AB.team_7_bio"),
      bio2: t("AB.team_7_bio2"),
      linkedinHandle: "@mst_Suresh",
      linkedinHref: "#",
      designation: t("Chief Operating Officer (COO)"),
    },
  ];

  const advisors = [
    {
      name: t("AB.adv_1_name"),
      role: t("AB.adv_1_role"),
      image: "/assets/Prasanna Lohar.jpg",
      bio: t("AB.adv_1_bio"),
      bio2: t("AB.adv_1_bio2"),
      designation: t("AB.adv_1_designation"),
    },
    {
      name: t("AB.adv_2_name"),
      role: t("AB.adv_2_role"),
      image: "/assets/ishita.png",
      bio: t("AB.adv_2_bio"),
      bio2: t("AB.adv_2_bio2"),
      designation: t("AB.adv_2_designation"),
    },
  ];

  const features = [
    {
      title: t("AB.feature_1_title"),
      desc: t("AB.feature_1_desc"),
      icon: <FiCpu className="text-red-500 w-6 h-6" />,
    },
    {
      title: t("AB.feature_2_title"),
      desc: t("AB.feature_2_desc"),
      icon: <FiShield className="text-red-500 w-6 h-6" />,
    },
    {
      title: t("AB.feature_3_title"),
      desc: t("AB.feature_3_desc"),
      icon: <FiLayers className="text-red-500 w-6 h-6" />,
    },
    {
      title: t("AB.feature_4_title"),
      desc: t("AB.feature_4_desc"),
      icon: <FiGlobe className="text-red-500 w-6 h-6" />,
    },
  ];

  const whyList = Array.isArray(t("AB.why_list", { returnObjects: true }))
    ? t("AB.why_list", { returnObjects: true })
    : [];

  /** * ANIMATION VARIANTS
   */
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="bg-[#fffaff] text-gray-900 selection:bg-red-100 overflow-x-hidden">
      <Helmet>
        <title>{t("AB.seo_title")}</title>
        <meta name="description" content={t("AB.seo_desc")} />
        <meta name="keywords" content={t("AB.seo_keywords")} />
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        {/* Animated Background Orbits */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -left-1/4 w-[80%] h-[80%] border border-red-200/50 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 -right-1/4 w-[70%] h-[70%] border border-pink-200/50 rounded-full border-dashed"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center relative z-10 mb-8 sm:mb-12 md:mb-0">
          {/* TITLE - Top on Mobile */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-none"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-red-600 uppercase bg-red-50 rounded-full">
              {t("AB.hero_badge")}
            </span>
            <h1 className="bungee-regular text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
              {t("AB.hero_title_1")}{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-red-500">
                {t("AB.hero_title_2")}
              </span>
            </h1>
          </motion.div>

          {/* IMAGE - Middle on Mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center items-center h-full w-full order-2 lg:order-none lg:col-start-2 lg:row-span-2"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-[2.5rem] opacity-20 blur-2xl animate-pulse hidden sm:block" />
            <div className="relative w-full max-w-xs sm:max-w-md md:max-w-none aspect-[4/3] sm:aspect-[5/3] md:aspect-[16/7] md:h-[450px] md:w-full md:col-span-1 rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl flex items-center justify-center md:items-stretch md:justify-stretch mx-auto md:mx-0">
              <img
                src="https://images.unsplash.com/photo-1669060475569-a7e0c78bce30?q=80&w=1032&auto=format&fit=crop"
                alt="blockchain"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                style={{ aspectRatio: "inherit" }}
              />
            </div>
          </motion.div>

          {/* TEXT CONTENT - Bottom on Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-3 lg:order-none lg:col-start-1"
          >
            <p className="mt-8 text-gray-600 text-xl leading-relaxed max-w-2xl">
              {t("AB.hero_desc")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="px-4 sm:px-6 mt-2 sm:mt-0 relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white/90 backdrop-blur-2xl border border-white p-6 sm:p-8 md:p-10 rounded-3xl md:rounded-[3rem] shadow-2xl shadow-gray-200/50">
          {stats.map((item, i) => (
            <div
              key={i}
              className="text-center lg:border-r last:border-0 border-gray-100 py-2"
            >
              <h3 className="text-4xl font-black text-gray-900">
                {item.value}
              </h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MISSION & VISION SECTION */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          {[
            {
              title: t("AB.mission_title"),
              text: t("AB.mission_text"),
              icon: <FiCode className="w-10 h-10 text-red-500" />,
            },
            {
              title: t("AB.vision_title"),
              text: t("AB.vision_text"),
              icon: <FiGlobe className="w-10 h-10 text-red-500" />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3rem] bg-white border border-gray-100 hover:border-red-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="mb-6">{item.icon}</div>
              <h3 className="bungee-regular text-2xl sm:text-3xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
                {item.title}
              </h3>
              <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FEATURES (CORE INFRASTRUCTURE) */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="bungee-regular text-3xl sm:text-4xl leading-tight tracking-tight text-black font-extrabold uppercase mb-5">
              {t("AB.infra_title_1")} <span className="text-red-600">{t("AB.infra_title_2")}</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
              {t("AB.infra_desc")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all"
              >
                <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-8">
                  {item.icon}
                </div>
                <h4 className="font-bold text-xl mb-4 text-gray-900">
                  {item.title}
                </h4>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET THE TEAM (SCREENSHOT-STYLE) */}
      <section className="bg-gray-100">
        <div className="pt-24 pb-12 sm:pb-16 px-6 text-center">
          <h2 className="bungee-regular text-4xl sm:text-5xl md:text-7xl leading-tight tracking-tight text-black font-extrabold uppercase mb-8">
            {t("AB.team_page_title")}
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed">
            {t("AB.team_page_desc")}
          </p>
        </div>

        {/* 5. THE ARCHITECTS SECTION */}
        <SectionHeader3D
          title={t("AB.team_header_title")}
          subtitle={t("AB.team_header_subtitle")}
        />

        <div className="mx-auto max-w-7xl px-6 py-12 md:py-24">
          <div className="grid grid-cols-1 gap-16 md:gap-32">
            {team.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col md:flex-row items-center gap-16 ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Image Component with Hover Parallax */}
                <div className="relative group w-full md:w-1/2 aspect-square max-w-[400px] lg:max-w-[500px] mx-auto md:mx-0">
                  <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100" />
                  <div className="relative h-full w-full overflow-hidden rounded-[3rem] border border-gray-200 bg-white p-4 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                    <motion.img
                      whileInView={{
                        scale: [0.95, 1],
                        filter: ["grayscale(100%)", "grayscale(0%)"],
                      }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.8 }}
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-contain md:grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  {/* Floating Role Badge */}
                  <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 md:right-0 bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl shadow-2xl z-20 transform md:rotate-3 md:group-hover:rotate-0 transition-transform">
                    <p className="text-xs md:text-sm font-bold">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Content side */}
                <div className="w-full md:w-1/2 space-y-8">
                  <div className="space-y-4">
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      className="inline-block text-red-600 font-black text-xs tracking-[0.4em] uppercase"
                    >
                      {member.designation}
                    </motion.span>
                    <h3 className="bungee-regular text-3xl sm:text-4xl md:text-5xl text-gray-900 leading-tight">
                      {member.name.split(" ")[0]}{" "}
                      <span className="text-red-600">
                        {member.name.split(" ").slice(1).join(" ")}
                      </span>
                    </h3>
                  </div>

                  <div className="space-y-6 text-gray-500 text-lg leading-relaxed max-w-xl">
                    <p className="font-medium text-gray-900">{member.bio}</p>
                    <p>{member.bio2}</p>
                  </div>

                  <div className="flex items-center gap-6 pt-4">
                    <a
                      href={member.linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 text-gray-900 no-underline"
                    >
                      <div className="h-12 w-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
                        <FiLinkedin className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                          {t("AB.connect_label")}
                        </span>
                        <span className="text-sm font-bold">
                          {member.linkedinHandle}
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
            {/* Render Advisors in the same flow */}
            {advisors.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col md:flex-row items-center gap-16 ${(team.length + idx) % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Image Component */}
                <div className="relative group w-full md:w-1/2 aspect-square max-w-[400px] lg:max-w-[500px] mx-auto md:mx-0">
                  <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100" />
                  <div className="relative h-full w-full overflow-hidden rounded-[3rem] border border-gray-200 bg-white p-4 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                    <motion.img
                      whileInView={{
                        scale: [0.95, 1],
                        filter: ["grayscale(50%)", "grayscale(0%)"],
                      }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.8 }}
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-contain md:grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  {/* Floating Role Badge */}
                  <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 md:right-0 bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl shadow-2xl z-20 transform md:rotate-3 md:group-hover:rotate-0 transition-transform">
                    <p className="text-xs md:text-sm font-bold">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Content side */}
                <div className="w-full md:w-1/2 space-y-8">
                  <div className="space-y-4">
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      className="inline-block text-red-600 font-black text-xs tracking-[0.4em] uppercase"
                    >
                      {member.designation}
                    </motion.span>
                    <h3 className="bungee-regular text-3xl sm:text-4xl md:text-5xl text-gray-900 leading-tight">
                      {member.name.split(" ")[0]}{" "}
                      <span className="text-red-600">
                        {member.name.split(" ").slice(1).join(" ")}
                      </span>
                    </h3>
                  </div>

                  <div className="space-y-6 text-gray-500 text-lg leading-relaxed max-w-xl">
                    <p className="font-medium text-gray-900">{member.bio}</p>
                    <p>{member.bio2}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Meet Internal Teams Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center pt-16 pb-16"
          >
            <Link to="/teams">
              <button className="group flex items-center gap-3 bg-black text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-red-600 transition-all duration-300 shadow-xl hover:shadow-red-500/30 hover:scale-105">
                {t("AB.btn_teams")}
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 6. WHY CHOOSE MST SECTION */}
      <section className="pt-24 pb-8">
        <div className="max-w-5xl mx-auto px-6 bg-gradient-to-br from-white to-red-50/30 border border-gray-100 rounded-[2.5rem] sm:rounded-[4rem] p-8 sm:p-12 md:p-20 shadow-2xl shadow-red-100/20">
          <h2 className="bungee-regular text-3xl sm:text-4xl md:text-6xl leading-tight tracking-tight text-black font-extrabold uppercase text-center mb-12">
            {t("AB.why_title_1")} <span className="text-red-600">{t("AB.why_title_2")}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
            {whyList.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="bg-red-100 p-1 rounded-full">
                  <FiCode className="text-red-600" />
                </div>
                <span className="font-bold text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-gray-900 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-[150px] opacity-20 -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-600 rounded-full blur-[150px] opacity-10 -ml-32 -mb-32" />

          <div className="relative z-10">
            <h2 className="bungee-regular text-3xl sm:text-4xl md:text-6xl leading-tight tracking-tight text-white font-extrabold uppercase">
              {t("AB.cta_title_1")} <span className="text-red-600">{t("AB.cta_title_2")}</span>{" "}
              <br className="hidden sm:block" />
              {t("AB.cta_title_3")} <span className="text-red-600">{t("AB.cta_title_4")}</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              {t("AB.cta_desc")}
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="https://t.me/mstblockchain"
                rel="noopener noreferrer"
                target="_blank"
              >
                <button className="bg-blue-500 text-white px-8 py-3 rounded-2xl font-semibold hover:bg-blue-400 transition-all shadow-xl shadow-blue-900/40 text-lg">
                  {t("AB.btn_telegram")}
                </button>
              </a>
              <a
                href="https://whatsapp.com/channel/0029Vb6jTUk0VycBIjCEe11x"
                rel="noopener noreferrer"
                target="_blank"
              >
                <button className="bg-green-600 text-white border border-white/20  px-8 py-3 rounded-2xl font-semibold hover:bg-green-500 shadow-xl shadow-green-900/40 transition-all backdrop-blur-md text-lg">
                  {t("AB.btn_community")}
                </button>
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutUs;
