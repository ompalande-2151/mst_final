"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { FiCheckCircle } from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { submitContactForm } from "../../api";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

const contactInfo = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: "CU.email_label",
    text: "support@mstblockchain.com",
    href: "mailto:support@mstblockchain.com",
    color: "bg-blue-50 text-blue-600",
  },
];

export default function ContactsUs() {
  const { t } = useTranslation("learn_details");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error(t("CU.toast_fill_fields"));
      return;
    }

    try {
      setLoading(true);

      const result = await submitContactForm({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });

      if (result.status === "success") {
        toast.success(t("CU.toast_success"));
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error("Something went wrong: " + (result.message || "Unknown error"));
      }
    } catch (err) {
      toast.error(t("CU.toast_error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#fcfcfd] text-slate-900 font-sans mt-12 overflow-hidden">
      <Helmet>
        <title>{t("CU.meta.title")}</title>
        <meta name="description" content={t("CU.meta.description")} />
        <meta name="keywords" content={t("CU.meta.keywords")} />
      </Helmet>

      {/* --- ORBITAL BACKGROUND --- */}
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

      {/* --- CONTACT HERO --- */}
      <section className="relative pt-32 pb-20 px-6 text-center z-10">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-rose-600 bg-rose-50 border border-rose-100 rounded-full mb-6">
            {t("CU.hero_badge")}
          </span>

          <h1 className="bungee-regular text-5xl md:text-7xl leading-tight tracking-tight text-black font-extrabold uppercase">
            {t("CU.hero_title_1")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-400">{t("CU.hero_title_2")}</span> <br />
            {t("CU.hero_title_3")}
          </h1>

          <p className="font-aeonik font-normal text-slate-500 mt-8 text-xl max-w-2xl mx-auto leading-relaxed">
            {t("CU.hero_desc")}
          </p>
        </div>
      </section>

      {/* --- CONTACT GRID --- */}
      <div className="max-w-7xl mx-auto px-6 pb-24 grid lg:grid-cols-3 gap-12 relative z-10">
        {/* LEFT INFO */}
        <div>
          <h2 className="bungee-regular text-2xl mb-8">{t("CU.section_title")}</h2>

          {contactInfo.map((item, i) => (
            <a
              key={i}
              href={item.href}
              className="flex items-center p-6 bg-white rounded-2xl border-[1px] border-gray-200 shadow mb-4 hover:shadow-md transition-all"
            >
              <div className={`p-3 rounded-lg mr-4 ${item.color}`}>{item.icon}</div>
              <div>
                <p className="text-xs text-gray-400">{t(item.label)}</p>
                <p className="font-medium">{item.text}</p>
              </div>
            </a>
          ))}

          <div className="bg-black text-white p-6 rounded-2xl border-[1px] border-gray-200 mb-2">
            <MapPin className="text-red-400 mb-2" />
            <p className="text-sm text-gray-300">
               Pune, India, 411018
            </p>
          </div>

          <a
            href="https://support.mstvalidator.com/portal/en/signin"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center p-6 bg-red-600 rounded-2xl border-[1px] border-gray-200 shadow mb-4 mt-4 hover:bg-red-700 transition-colors duration-300"
          >
            <FiCheckCircle className="text-white w-6 h-6 mr-3" />
            <div>
              <p className="text-xs text-white/80">{t("CU.support_badge")}</p>
              <p className="font-medium text-white">{t("CU.support_action")}</p>
            </div>
          </a>
        </div>

        {/* RIGHT FORM */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border-[1px] border-gray-200 shadow relative z-10">
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder={t("CU.field_name")}
              className="border p-4 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder={t("CU.field_email")}
              type="email"
              className="border p-4 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
            />
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder={t("CU.field_subject")}
              className="border p-4 rounded-xl md:col-span-2 focus:ring-2 focus:ring-red-500 outline-none transition-all"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder={t("CU.field_message")}
              rows={4}
              className="border p-4 rounded-xl md:col-span-2 focus:ring-2 focus:ring-red-500 outline-none transition-all resize-none"
            />
            <button
              disabled={loading}
              className="bg-red-600 text-white py-4 rounded-xl md:col-span-2 flex justify-center items-center gap-3 font-bold uppercase tracking-widest hover:bg-red-700 transition disabled:opacity-50"
            >
              {loading ? t("CU.btn_sending") : t("CU.btn_send")}
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}