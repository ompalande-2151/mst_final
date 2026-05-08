import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";

// ===== MOCK DATA =====
const UPCOMING_EVENTS = [
  {
    id: 1,
    title: 'CampusVerse 2026',
    date: 'May 10, 2026',
    time: '10:00 AM ITC',
    description: 'Students are trained on building with MST Network, fostering the next generation of Web3 innovators.',
    image: 'assets/upcoming-events.jpg',
    href: '#'
  },
  {
    id: 2,
    title: 'CampusVerse 2026',
    date: 'May 10, 2026',
    time: '10:00 AM ITC',
    description: 'Students are trained on building with MST Network, fostering the next generation of Web3 innovators.',
    image: 'assets/upcoming-events.jpg',
    href: '#'
  },
  {
    id: 3,
    title: 'CampusVerse 2026',
    date: 'May 10, 2026',
    time: '10:00 AM ITC',
    description: 'Students are trained on building with MST Network, fostering the next generation of Web3 innovators.',
    image: 'assets/upcoming-events.jpg',
    href: '#'
  }
];

const PAST_EVENTS = [
  {
    id: 4,
    title: 'IGNITE 2026',
    date: 'MAR 27, 2026',
    time: '04:00 PM ITC',
    description: 'Join our validator and developer community for discussions, demos, and networking.',
    image: './assets/mahabaleshwar.jpg',
    href: '#'
  },
  {
    id: 5,
    title: 'IGNITE 2026',
    date: 'MAR 27, 2026',
    time: '04:00 PM ITC',
    description: 'Join our validator and developer community for discussions, demos, and networking.',
    image: './assets/mahabaleshwar.jpg',
    href: '#'
  },
  {
    id: 6,
    title: 'IGNITE 2026',
    date: 'MAR 27, 2026',
    time: '04:00 PM ITC',
    description: 'Join our validator and developer community for discussions, demos, and networking.',
    image: './assets/mahabaleshwar.jpg',
    href: '#'
  }
];

function DotIndicators({ count, activeIndex, onSelect, className = "" }) {
  if (!count || count <= 1) return null;

  return (
    <div
      className={`flex items-center justify-center gap-2 ${className}`.trim()}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <button
          key={idx}
          type="button"
          aria-label={`Go to card ${idx + 1}`}
          onClick={() => onSelect(idx)}
          className={
            `h-2 w-2 rounded-full transition-all duration-300 ` +
            (idx === activeIndex
              ? "bg-red-500 shadow-[0_0_12px_rgba(255,45,45,0.7)]"
              : "bg-black/15 hover:bg-black/25")
          }
        />
      ))}
    </div>
  );
}

function EventCard({ event, variant, t }) {
  const isUpcoming = variant === "upcoming";

  // Determine the correct explore link based on event type and title
  let exploreHref = "#";
  if (isUpcoming) {
    exploreHref = "/upcoming-events";
  } else {
    exploreHref = "/past-event";
  }

  return (
    <motion.div
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-800 hover:bg-black/95 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl"
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="relative h-[180px] overflow-hidden sm:h-[279px]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

        <div className="absolute left-4 top-4 z-20 rounded-full bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-[0_0_18px_rgba(255,45,45,0.22)]">
          {isUpcoming ? t("Upcoming_Label", "Upcoming") : t("Past_Label", "Past")}
        </div>

        <motion.img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.0]"
          initial={{ scale: 1 }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-5 sm:p-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className=" text-xs font-bold text-red-500">
              {event.date}
            </span>
            <span className="text-white/50">•</span>
            <span className=" text-xs text-white">{event.time}</span>
          </div>

          <h3 className="bungee-regular text-xl font-bold leading-tight tracking-tighter transition-colors duration-300 text-red-500 line-clamp-2">
            {t(event.title, event.title)}
          </h3>

          <p
            className="mt-2 text-sm leading-relaxed text-white line-clamp-3"
            style={{ fontFamily: "Poppins", fontWeight: 400 }}
          >
            {t(event.description, "Students are trained on building with MST Network, fostering the next generation of Web3 innovators.")}
          </p>
        </div>

        <div className="mt-auto flex justify-center pt-4 sm:pt-5 w-full">
          <a
            href={exploreHref}
            className="inline-flex items-center justify-center rounded-xl bg-red-500 border-2 border-red-700 px-6 sm:px-14 py-2.5 sm:py-3 text-sm sm:text-base font-bold uppercase tracking-wide text-white transition-all duration-300 hover:bg-red-600 hover:border-red-800 hover:shadow-lg active:scale-95 w-full sm:w-fit max-w-[280px]"
            style={{ fontFamily: "Montserrat", fontWeight: 700 }}
          >
            {t("Explore_Button", "Explore")}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function RotatingEventPanel({ title, events, variant, t }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!events?.length || events.length <= 1) return;
    if (paused) return;

    const intervalId = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % events.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [events, paused]);

  useEffect(() => {
    if (!events?.length) return;
    if (index > events.length - 1) setIndex(0);
  }, [events, index]);

  const activeEvent = events?.[index];
  return (
    <div
      className="flex h-auto min-h-[550px] flex-col overflow-hidden rounded-3xl border border-red-500/20 bg-transparent px-4 pt-4 pb-5 shadow-[0_0_28px_rgba(255,45,45,0.10)] sm:min-h-[560px] sm:px-5 sm:pt-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
    >
      <div className="flex items-center justify-between gap-4">
        <div
          className="text-xs font-bold uppercase tracking-widest text-red-500"
          style={{ fontFamily: "Montserrat", fontWeight: 700 }}
        >
          {title}
        </div>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden">
        <AnimatePresence mode="wait">
          {activeEvent ? (
            <motion.div
              key={activeEvent.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="min-h-0 flex-1"
            >
              <EventCard event={activeEvent} variant={variant} t={t} />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <DotIndicators
          count={events?.length ?? 0}
          activeIndex={index}
          onSelect={(idx) => setIndex(idx)}
          className="mt-5"
        />
      </div>
    </div>
  );
}

export default function MSTEventSection() {
  const { t } = useTranslation("homepage");
  return (
    <section className="relative w-full overflow-hidden bg-white pt-12 pb-8 text-black sm:pt-16 sm:pb-10">
      {/* Hero-style background treatment centered behind panels */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,45,45,0.10),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.06),transparent_50%)]" />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/20 md:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10 border-dashed md:block"
        animate={{ rotate: -360 }}
        transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10 blur-[80px]"
      />
      <div
        className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6"
        id="Events"
      >
        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <h2 className="bungee-regular text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-black font-extrabold uppercase">
            {t("Events_Title", "ALL")}{" "}
            <span className="text-red-600">{t("Events_Subtitle", "EVENTS")}</span>
          </h2>
          <p
            className="mt-4 max-w-2xl text-sm text-black/60"
            style={{ fontFamily: "Poppins", fontWeight: 400 }}
          >
            {t("Events_Desc", "Track what’s next, revisit what shipped")}
          </p>
        </div>
        {/* Two-column dynamic layout */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-6">
          <RotatingEventPanel
            title={t("Upcoming_Events", "Upcoming Events")}
            events={UPCOMING_EVENTS}
            variant="upcoming"
            t={t}
          />
          <RotatingEventPanel
            title={t("Past_Events", "Past Events")}
            events={PAST_EVENTS}
            variant="past"
            t={t}
          />
        </div>
      </div>
    </section>
  );
}