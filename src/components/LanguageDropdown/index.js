import { useState, useEffect } from "react";
import i18n from "../../i18n";
import { reactIcons } from "../../utils/icons";

const LANG_LABELS = {
  en: "English",
  hi: "हिंदी",
  te: "తెలుగు", // Telugu
  // ta: "தமிழ்", // Tamil
  // ml: "മലയാളം", // Malayalam
  // kn: "ಕನ್ನಡ", // Kannada
  // vt: "Tiếng Việt",
  // th: "ไทย",
  // fil: "Filipino",
  // km: "ខ្មែរ",
  // dv: "ދިވެހި",
  // zh: "中文（普通话）", // China
  // "zh-TW": "中文（台灣）", // Taiwan Mandarin
  // "nan-TW": "台語（閩南語）", // Taiwanese Hokkien
  // "hak-TW": "客家語", // Hakka
  // ru: "Русский", // Russia
  // tr: "Türkçe", // Turkey
  // uk: "Українська", // Ukraine
  // ko: "한국어", // South Korea
  // ptBR: "Português (Brasil)", // Brazil
  // id: "Bahasa Indonesia", // Indonesia
  // ha: "Hausa",
  // yo: "Yorùbá",
  // ig: "Igbo",
  // bn: "বাংলা (বাংলাদেশ)",
};

const normalizeLang = (lng) => {
  if (!lng) return "en"; // default
  if (lng.startsWith("hi")) return "hi";
  if (lng.startsWith("te")) return "te";
  if (lng.startsWith("ta")) return "ta";
  if (lng.startsWith("ml")) return "ml";
  if (lng.startsWith("kn")) return "kn";
  if (lng.startsWith("vt")) return "vt";
  if (lng.startsWith("th")) return "th"; // Thai
  if (lng.startsWith("fil")) return "fil";
  if (lng.startsWith("km")) return "km";
  if (lng.startsWith("dv")) return "dv";
  if (lng.startsWith("zh-TW")) return "zh-TW";
  if (lng.startsWith("nan")) return "nan-TW";
  if (lng.startsWith("hak")) return "hak-TW";
  if (lng.startsWith("zh")) return "zh";
  if (lng.startsWith("ru")) return "ru"; // Russian
  if (lng.startsWith("tr")) return "tr";
  if (lng.startsWith("uk")) return "uk";
  if (lng.startsWith("ko")) return "ko";
  if (lng.startsWith("ptBR")) return "ptBR";
  if (lng.startsWith("id")) return "id";
  if (lng.startsWith("ha")) return "ha";
  if (lng.startsWith("yo")) return "yo";
  if (lng.startsWith("ig")) return "ig";
  if (lng.startsWith("bn")) return "bn";

  if (lng.startsWith("zhTW")) return "zh-TW";

  return "en";
};

const LanguageDropdown = ({ isWhitePage = false }) => {
  const [open, setOpen] = useState(false);

  const [selected, setSelected] = useState(
    normalizeLang(localStorage.getItem("i18nextLng")),
  );

  useEffect(() => {
    localStorage.setItem("i18nextLng", selected);
    i18n.changeLanguage(selected);
  }, [selected]);

  const changeLang = (lng) => {
    const normalized = normalizeLang(lng);
    localStorage.setItem("i18nextLng", normalized);
    setSelected(normalized);
    setOpen(false);
  };

  return (
    <div className="relative w-full">
      <div
        onClick={() => setOpen((prev) => !prev)}
        className={`
          w-full min-w-[120px]
          flex items-center justify-between
          ${isWhitePage ? "text-black" : "text-white"}
          py-2 border-b border-primary-200
          font-medium cursor-pointer
        `}
      >
        <span className="select-none">{LANG_LABELS[selected]}</span>
        <span
          className={`transition-transform text-2xl ${
            open ? "rotate-180" : ""
          }`}
        >
          {reactIcons.arrowDown}
        </span>
      </div>

      {open && (
        <div
          className="
            absolute left-0 top-full mt-1 w-full
            bg-black border border-primary-200
            shadow-[0_8px_24px_rgba(0,0,0,0.35)]
            z-50 max-h-[250px] overflow-y-auto 
          "
        >
          {Object.keys(LANG_LABELS).map((lng) => (
            <button
              key={lng}
              className="w-full text-left px-3 py-2 text-white hover:bg-white/10"
              onClick={() => changeLang(lng)}
            >
              {LANG_LABELS[lng]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;
