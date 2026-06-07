import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, BookOpen, Zap, Clock, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ClassConfig } from "@/types/lesson";

// Demo classes for the showcase
const DEMO_CLASSES: ClassConfig[] = [
  { id: "9a", name: "9A", color: "#FF4F3B", textColor: "#1C1A17", shadowColor: "rgba(0,0,0,0.9)", colSpan: 1 },
  { id: "9b", name: "9B", color: "#FFD600", textColor: "#1C1A17", shadowColor: "rgba(0,0,0,0.9)", colSpan: 1 },
  { id: "10a", name: "10A", color: "#1B6FFF", textColor: "#F5F0E8", shadowColor: "rgba(0,0,0,0.9)", colSpan: 1 },
  { id: "10b", name: "10B", color: "#00D68F", textColor: "#1C1A17", shadowColor: "rgba(0,0,0,0.9)", colSpan: 1 },
  { id: "11a", name: "11A", color: "#FF7A00", textColor: "#1C1A17", shadowColor: "rgba(0,0,0,0.9)", colSpan: 1 },
  { id: "11b", name: "11B", color: "#9B30FF", textColor: "#F5F0E8", shadowColor: "rgba(0,0,0,0.9)", colSpan: 1 },
  { id: "12a", name: "12A", color: "#FF3D9A", textColor: "#F5F0E8", shadowColor: "rgba(0,0,0,0.9)", colSpan: 1 },
  { id: "12b", name: "12B", color: "#00C2CC", textColor: "#1C1A17", shadowColor: "rgba(0,0,0,0.9)", colSpan: 1 },
];

const DEMO_LESSONS: Record<string, string> = {
  "9a": "Photosynthesis & light reactions",
  "9b": "Quadratic equations",
  "10a": "The French Revolution",
  "10b": "Shakespearean sonnets",
  "11a": "Periodic table groups",
  "11b": "Cold War origins",
  "12a": "Differentiation rules",
  "12b": "Cellular respiration",
};

const FEATURES = [
  {
    icon: Zap,
    title: "One tap to log",
    desc: "Hit a class button, fill in the lesson — done. No menus to dig through, no screens to navigate.",
  },
  {
    icon: Clock,
    title: "Cancellations tracked",
    desc: "Log cancelled lessons with a reason and date so your records are always complete, never confusing.",
  },
  {
    icon: Layers,
    title: "6-day schedule aware",
    desc: "Day numbers 1–6 are first-class. Rotating school schedules are finally treated like the reality they are.",
  },
  {
    icon: BookOpen,
    title: "Your data, forever yours",
    desc: "Everything lives in your browser's local storage. No accounts, no cloud, no data leaving your device.",
  },
];

function DemoClassButton({
  config,
  delay,
  lastTaught,
}: {
  config: ClassConfig;
  delay: number;
  lastTaught?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay,
        type: "spring",
        stiffness: 380,
        damping: 24,
      }}
      whileHover={{ scale: 1.03, y: -3 }}
      className="relative flex flex-col justify-between h-36 border-2 border-[#1C1A17] p-4 overflow-hidden cursor-default"
      style={{
        backgroundColor: config.color,
        color: config.textColor,
        boxShadow: "5px 5px 0px 0px rgba(0,0,0,0.9)",
      }}
    >
      <div
        className="font-black leading-none select-none"
        style={{
          fontSize: "clamp(2.4rem, 4vw, 3.8rem)",
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontWeight: 900,
        }}
      >
        {config.name}
      </div>
      {lastTaught && (
        <div
          className="text-xs font-semibold opacity-70 truncate"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {lastTaught}
        </div>
      )}
    </motion.div>
  );
}

export default function LandingPage() {
  const featuresRef = useRef<HTMLDivElement>(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: "-80px" });

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#1C1A17", fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.035,
        }}
      />

      <div className="relative z-10">
        {/* ── NAV ──────────────────────────────────────────────────── */}
        <Navbar />

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="px-6 md:px-12 pt-16 pb-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-4"
          >
            <span
              className="inline-block px-3 py-1 border-2 border-[#333028] text-[#888] text-xs font-black uppercase tracking-widest mb-6"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              For teachers who need to remember
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="font-black leading-none mb-6"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(3rem, 8vw, 6.5rem)",
              color: "#F5F0E8",
              letterSpacing: "-0.02em",
            }}
          >
            Never forget{" "}
            <span
              style={{
                color: "#FF4F3B",
                WebkitTextStroke: "2px #FF4F3B",
              }}
            >
              what you
            </span>
            <br />
            taught last.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.4 }}
            className="text-[#999] text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            A fast, tactile lesson tracker built for rotating 6-day school
            schedules. Log where you left off, in seconds, for every class.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.35 }}
            className="flex items-center gap-4 flex-wrap"
          >
            <Link to="/app">
              <motion.div
                whileHover={{ x: -2, y: -2 }}
                whileTap={{ scale: 0.97, x: 3, y: 3 }}
                className="flex items-center gap-3 px-7 py-4 border-2 border-[#F5F0E8] text-[#1C1A17] font-black uppercase text-base tracking-wide cursor-pointer"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  backgroundColor: "#F5F0E8",
                  boxShadow: "5px 5px 0px 0px rgba(255,255,255,0.25)",
                  fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
                }}
              >
                Start tracking — it's free
                <ArrowRight size={18} />
              </motion.div>
            </Link>
            <span className="text-[#555] text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
              No sign-up. No cloud. Just you and your classes.
            </span>
          </motion.div>
        </section>

        {/* ── SHOWCASE GRID ────────────────────────────────────────── */}
        <section className="px-6 md:px-12 py-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div
              className="text-[#555] text-xs font-black uppercase tracking-widest mb-5"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Your classes — at a glance
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {DEMO_CLASSES.map((config, i) => (
                <DemoClassButton
                  key={config.id}
                  config={config}
                  delay={0.32 + i * 0.065}
                  lastTaught={DEMO_LESSONS[config.id]}
                />
              ))}
            </div>

            <p
              className="text-[#555] text-sm mt-4 text-center"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Add any classes you need. Delete the ones you don't. Fully yours.
            </p>
          </motion.div>
        </section>

        {/* ── DIVIDER ──────────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="border-t-2 border-[#2a2723]" />
        </div>

        {/* ── FEATURES ─────────────────────────────────────────────── */}
        <section
          ref={featuresRef}
          className="px-6 md:px-12 py-16 max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="font-black text-[#F5F0E8] mb-10"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Built around how you{" "}
            <span style={{ color: "#FFD600" }}>actually</span> teach.
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.38 }}
                  className="p-6 border-2 border-[#2a2723] bg-[#201e1b]"
                  style={{
                    boxShadow: "4px 4px 0px 0px rgba(0,0,0,0.6)",
                  }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center border-2 border-[#333028] mb-4"
                    style={{ backgroundColor: "#2a2723" }}
                  >
                    <Icon size={18} color="#F5F0E8" />
                  </div>
                  <h3
                    className="text-[#F5F0E8] font-black text-lg mb-2"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800 }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-[#888] text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── COLOR STRIPE ─────────────────────────────────────────── */}
        <div className="flex overflow-hidden h-3">
          {["#FF4F3B", "#FFD600", "#1B6FFF", "#00D68F", "#FF7A00", "#9B30FF", "#FF3D9A", "#00C2CC"].map(
            (c) => (
              <div key={c} className="flex-1" style={{ backgroundColor: c }} />
            )
          )}
        </div>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <section className="px-6 md:px-12 py-20 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
          >
            <h2
              className="font-black text-[#F5F0E8] mb-4"
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 5vw, 4rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Ready to start?
            </h2>
            <p className="text-[#888] mb-10 text-lg">
              Set up your classes in under a minute. Free, forever.
            </p>
            <Link to="/app">
              <motion.div
                whileHover={{ x: -2, y: -2 }}
                whileTap={{ scale: 0.97, x: 3, y: 3 }}
                className="inline-flex items-center gap-3 px-8 py-5 border-2 border-[#F5F0E8] text-[#1C1A17] font-black uppercase text-base tracking-wide cursor-pointer"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  backgroundColor: "#F5F0E8",
                  boxShadow: "6px 6px 0px 0px rgba(255,255,255,0.2)",
                  fontSize: "clamp(0.9rem, 1.5vw, 1.1rem)",
                }}
              >
                Open Last Thing I Taught
                <ArrowRight size={20} />
              </motion.div>
            </Link>
          </motion.div>
        </section>

        {/* ── FOOTER ───────────────────────────────────────────────── */}
        <Footer />
      </div>
    </div>
  );
}
