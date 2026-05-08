"use client";

import React, { useState } from "react";
import { Mail, Briefcase, MapPin, Send, Users, Globe, ArrowRight } from "lucide-react";
import { FiCheckCircle } from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { submitCareerForm } from "../../api";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

export default function CareersPage() {
  const { t } = useTranslation("learn_details");
  const [form, setForm] = useState({ name: "", email: "", position: "", portfolio: "", message: "" });
  const [loading, setLoading] = useState(false);

  const careerBenefits = [
    {
      icon: <Briefcase className="w-5 h-5" />,
      label: t("CA.benefit_1_label"),
      text: t("CA.benefit_1_text"),
      href: "mailto:hr@mstblockchain.com",
      color: "text-rose-600 bg-rose-50",
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: t("CA.benefit_2_label"),
      text: t("CA.benefit_2_text"),
      href: "#",
      color: "text-indigo-600 bg-indigo-50",
    },
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error(t("CA.toast_error_fields"));
      return;
    }

    try {
      setLoading(true);
      const result = await submitCareerForm({
        name: form.name,
        email: form.email,
        position: form.position,
        URL: form.portfolio,
        message: form.message,
      });

      if (result.status === "success") {
        toast.success(t("CA.toast_success"));
        setForm({ name: "", email: "", position: "", portfolio: "", message: "" });
      } else {
        toast.error("Something went wrong: " + (result.message || "Unknown error"));
      }
    } catch (err) {
      toast.error(t("CA.toast_error_general"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 font-sans overflow-hidden">
      <Helmet>
        <title>{t("CA.seo_title")}</title>
        <meta name="description" content={t("CA.seo_desc")} />
      </Helmet>

      {/* --- Background Animated Orbits --- */}
      {/* Orbit 1 */}
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[0%] -left-[35%] w-[110%] h-[110%] border-[0.5px] border-red-300 rounded-full hidden lg:flex items-center justify-center pointer-events-none z-0"
      >
        <div className="absolute w-[6px] h-[6px] bg-red-600 rounded-full bottom-[18%] right-[8%] shadow-[0_0_10px_#ff2d2d]" />
        <motion.div
          animate={{ rotate: [-360, 0] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[10%] flex items-center gap-2"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
          </span>
          <span className="text-[9px] font-black tracking-[0.2em] text-red-300 whitespace-nowrap uppercase">{t("common.use_cases")}</span>
        </motion.div>
      </motion.div>

      {/* Orbit 2 */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -left-[60%] w-[140%] h-[140%] border-[0.5px] border-black/10 rounded-full border-dashed hidden lg:flex items-center justify-center pointer-events-none z-0"
      >
        <div className="absolute w-2 h-2 bg-accent rounded-full top-[12%] shadow-[0_0_15px_#ff2d2d]" />
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute -left-[5px] top-[50%] -translate-y-1/2 flex items-center gap-2 pr-4 bg-white/40 backdrop-blur-[2px] rounded-full p-1 border border-white/50"
        >
          <div className="h-px w-8 bg-gradient-to-r from-transparent via-accent to-red-200" />
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="text-[10px] font-black tracking-[0.2em] text-red-400 whitespace-nowrap uppercase">9+ {t("common.active_nodes")}</span>
        </motion.div>
      </motion.div>

      {/* Orbit 3 */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[35%] -left-[85%] w-[170%] h-[170%] border-[0.5px] border-black/5 rounded-full hidden lg:flex items-center justify-center pointer-events-none z-0"
      >
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[20%] left-[10%] flex items-center gap-2 opacity-50"
        >
          <span className="relative inline-flex rounded-full h-1 w-1 bg-black"></span>
          <span className="text-[8px] font-bold tracking-[0.25em] text-red-300 whitespace-nowrap uppercase">{t("common.consensus")}</span>
        </motion.div>
      </motion.div>

      {/* Floating Local Elements */}
      <motion.div
        animate={{ y: [-15, 15, -15], x: [-10, 10, -10], rotate: [0, 90, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute -top-5 -left-10 w-24 h-24 border border-red-500 rounded-full flex items-center justify-center opacity-60 z-0"
      >
        <div className="w-16 h-16 border border-red-500/20 rounded-full" />
        <div className="absolute w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_10px_#ff2d2d] top-0" />
      </motion.div>

      {/* --- CAREER HERO --- */}
      <section className="relative pt-32 pb-20 px-6 text-center z-10">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-rose-600 bg-rose-50 border border-rose-100 rounded-full mb-6">
            {t("CA.hero_badge")}
          </span>

          <h1 className="bungee-regular text-6xl md:text-6xl leading-tight tracking-tight text-black font-extrabold uppercase">
            {t("CA.hero_title_1")} <span className="text-transparent bg-clip-text bg-red-500">{t("CA.hero_title_2")}</span> {t("CA.hero_title_3")} <br />
            {t("CA.hero_title_4")}  <span className="text-transparent bg-clip-text bg-red-500">{t("CA.hero_title_5")}</span> {t("CA.hero_title_6")}
          </h1>

          <p className="font-aeonik font-normal text-slate-500 mt-8 text-xl max-w-2xl mx-auto leading-relaxed">
            {t("CA.hero_desc")}
          </p>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-6 pb-24 grid lg:grid-cols-12 gap-12 relative z-10">
        {/* LEFT: HR Info */}
        <div className="lg:col-span-4">
          <div className="relative ml-auto w-full max-w-[420px] pl-5 ">
            <div
              aria-hidden="true"
              className="absolute -inset-x-3 -top-3 -bottom-35 md:-bottom-35 translate-x-3 translate-y-3 rounded-2xl bg-white border border-black/50 shadow-sm pointer-events-none"
            />

            <div className="relative pt-9 md:pt-9 space-y-6" style={{ minHeight: '495px' }}>
              <h2 className="bungee-regular text-2xl md:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase flex items-center gap-3">
                <Users className="text-rose-500 w-6 h-6" />
                {t("CA.talent_title")}
              </h2>

              <div className="space-y-4">
                {careerBenefits.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="group flex w-full items-center p-6 bg-white border border-slate-300 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className={`p-5 rounded-xl mr-5 ${item.color}`}>{item.icon}</div>
                    <div>
                      <p className="font-aeonik font-normal text-[11px] font-semibold uppercase tracking-wider text-black">{item.label}</p>
                      <p className="font-aeonik font-normal font-semibold text-slate-700 group-hover:text-rose-600 transition-colors">{item.text}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="w-full p-7 bg-white border border-slate-300 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-3 text-slate-800">
                  <MapPin className="text-rose-500 w-5 h-5" />
                  <span className="font-aeonik font-normal font-semibold">{t("CA.location_label")}</span>
                </div>
                <p className="font-aeonik font-normal text-sm leading-relaxed text-slate-500">
                  {t("CA.location_text")} <br />
                  <span className="text-rose-600 font-medium mt-2 block underline">

                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Application Form */}
        <div className="lg:col-span-8 bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-black/50">
          <div className="mb-8">
            <h3 className="bungee-regular text-2xl md:text-2xl leading-tight tracking-tight text-black font-extrabold uppercase mb-2">{t("CA.form_title")}</h3>
            <p className="font-aeonik font-normal text-slate-400 text-sm">{t("CA.form_subtitle")}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-aeonik font-normal text-sm font-bold text-slate-700 ml-1">{t("CA.field_name")}</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t("CA.placeholder_name")}
                  className="w-full border font-aeonik font-normal border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="font-aeonik font-normal text-sm font-bold text-slate-700 ml-1">{t("CA.field_email")}</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t("CA.placeholder_email")}
                  type="email"
                  className="w-full border font-aeonik font-normal border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-aeonik font-normal text-sm font-bold text-slate-700 ml-1">{t("CA.field_position")}</label>
                <input
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  placeholder={t("CA.placeholder_position")}
                  className="w-full border font-aeonik font-normal border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="font-aeonik font-normal text-sm font-bold text-slate-700 ml-1">{t("CA.field_portfolio")}</label>
                <input
                  name="portfolio"
                  value={form.portfolio}
                  onChange={handleChange}
                  placeholder={t("CA.placeholder_portfolio")}
                  className="w-full border font-aeonik font-normal border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-aeonik font-normal text-sm font-bold text-slate-700 ml-1">{t("CA.field_message")}</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={t("CA.placeholder_message")}
                rows={4}
                className="w-full border font-aeonik font-normal border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 outline-none transition-all resize-none"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-red-500 text-white font-black py-5 rounded-2xl flex justify-center items-center gap-3 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-rose-500/20"
            >
              {loading ? (
                <div className="animate-spin h-6 w-6 border-4 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  {t("CA.btn_submit")}
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}