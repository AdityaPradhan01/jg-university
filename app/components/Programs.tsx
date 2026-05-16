"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, TrendingUp, Scale, Microscope, Cpu, Globe2, BookOpen, Target, Layers, Zap, ArrowRight } from "lucide-react";

const TABS = ["Undergraduate", "Postgraduate", "Doctoral", "Certificate"] as const;
type Tab = typeof TABS[number];

type Program = {
  icon: React.ElementType;
  title: string;
  duration: string;
  color: string;
  badge?: string;
};

const PROGRAMS: Record<Tab, Program[]> = {
  Undergraduate: [
    { icon: Code2, title: "B.Tech Computer Science", duration: "4 Years", color: "#ECC94B", badge: "Most Popular" },
    { icon: TrendingUp, title: "BBA Management", duration: "3 Years", color: "#4ECDC4", badge: "Hot" },
    { icon: Scale, title: "LLB Law", duration: "5 Years", color: "#ECC94B" },
    { icon: Microscope, title: "B.Sc Biotechnology", duration: "3 Years", color: "#4ECDC4", badge: "New" },
    { icon: Cpu, title: "B.Tech Electronics", duration: "4 Years", color: "#ECC94B" },
    { icon: Globe2, title: "BA International Studies", duration: "3 Years", color: "#4ECDC4", badge: "Emerging" },
    { icon: BookOpen, title: "B.Com Accounting", duration: "3 Years", color: "#ECC94B" },
    { icon: Target, title: "B.Des Industrial Design", duration: "4 Years", color: "#4ECDC4" },
  ],
  Postgraduate: [
    { icon: Code2, title: "M.Tech AI & ML", duration: "2 Years", color: "#ECC94B", badge: "Most Popular" },
    { icon: TrendingUp, title: "MBA Business Admin", duration: "2 Years", color: "#4ECDC4", badge: "Hot" },
    { icon: Scale, title: "LLM Corporate Law", duration: "1 Year", color: "#ECC94B" },
    { icon: Microscope, title: "M.Sc Data Science", duration: "2 Years", color: "#4ECDC4", badge: "New" },
    { icon: Layers, title: "M.Tech Robotics", duration: "2 Years", color: "#ECC94B", badge: "Emerging" },
    { icon: Globe2, title: "MA International Relations", duration: "2 Years", color: "#4ECDC4" },
    { icon: BookOpen, title: "M.Com Finance", duration: "2 Years", color: "#ECC94B" },
    { icon: Zap, title: "M.Tech Renewable Energy", duration: "2 Years", color: "#4ECDC4" },
  ],
  Doctoral: [
    { icon: Microscope, title: "Ph.D Computer Science", duration: "3–5 Years", color: "#ECC94B", badge: "Most Popular" },
    { icon: TrendingUp, title: "Ph.D Management", duration: "3–5 Years", color: "#4ECDC4" },
    { icon: Scale, title: "Ph.D Law & Governance", duration: "3–5 Years", color: "#ECC94B" },
    { icon: Code2, title: "Ph.D Artificial Intelligence", duration: "3–5 Years", color: "#4ECDC4", badge: "New" },
    { icon: Globe2, title: "Ph.D Environmental Science", duration: "3–5 Years", color: "#ECC94B" },
    { icon: Layers, title: "Ph.D Biomedical Engineering", duration: "3–5 Years", color: "#4ECDC4", badge: "Emerging" },
    { icon: Zap, title: "Ph.D Quantum Computing", duration: "3–5 Years", color: "#ECC94B" },
    { icon: Target, title: "Ph.D Social Sciences", duration: "3–5 Years", color: "#4ECDC4" },
  ],
  Certificate: [
    { icon: Code2, title: "Full Stack Development", duration: "6 Months", color: "#ECC94B", badge: "Most Popular" },
    { icon: TrendingUp, title: "Digital Marketing", duration: "3 Months", color: "#4ECDC4", badge: "Hot" },
    { icon: Cpu, title: "Cloud Computing", duration: "4 Months", color: "#ECC94B", badge: "New" },
    { icon: Microscope, title: "Data Analytics", duration: "3 Months", color: "#4ECDC4" },
    { icon: Layers, title: "Cybersecurity Essentials", duration: "4 Months", color: "#ECC94B" },
    { icon: Globe2, title: "International Business", duration: "3 Months", color: "#4ECDC4", badge: "Emerging" },
    { icon: Scale, title: "Legal Compliance", duration: "3 Months", color: "#ECC94B" },
    { icon: Zap, title: "Renewable Energy Tech", duration: "6 Months", color: "#4ECDC4" },
  ],
};

const BADGE_COLORS: Record<string, string> = {
  "Most Popular": "bg-yellow-400/20 text-yellow-400 border-yellow-400/30",
  "New": "bg-teal-400/20 text-teal-400 border-teal-400/30",
  "Hot": "bg-red-400/20 text-red-400 border-red-400/30",
  "Emerging": "bg-purple-400/20 text-purple-400 border-purple-400/30",
};

export default function Programs() {
  const [active, setActive] = useState<Tab>("Undergraduate");

  return (
    <section id="programs" className="py-24 relative overflow-hidden" aria-label="Academic programs">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 80% 20%, rgba(212,160,23,0.06) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs text-gold-400 uppercase tracking-widest mb-4">
            <span className="w-8 h-px bg-gold-400 inline-block" />
            Academic Programs
            <span className="w-8 h-px bg-gold-400 inline-block" />
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl">
            <span className="text-cream-50">Discover Your </span>
            <span className="text-gradient-gold">Perfect Program</span>
          </h2>
          <p className="text-cream-50/50 mt-4 max-w-xl mx-auto">
            60+ programs across disciplines, designed with industry leaders to give you a competitive edge.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Program categories">
          {TABS.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={active === tab}
              onClick={() => setActive(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-400/50 ${
                active === tab
                  ? "bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900"
                  : "border border-white/20 text-cream-50/60 hover:border-gold-400/40 hover:text-cream-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {PROGRAMS[active].map((prog) => {
              const Icon = prog.icon;
              return (
                <div
                  key={prog.title}
                  className="relative group bg-gradient-to-br from-ink-800 to-ink-700 border border-white/10 rounded-2xl p-5 card-hover cursor-pointer overflow-hidden"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `linear-gradient(90deg, transparent, ${prog.color}, transparent)` }}
                    aria-hidden="true"
                  />
                  {prog.badge && (
                    <span className={`absolute top-4 right-4 font-mono text-[9px] px-2 py-0.5 rounded-full border ${BADGE_COLORS[prog.badge]}`}>
                      {prog.badge}
                    </span>
                  )}
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: prog.color + "22" }}>
                    <Icon className="w-5 h-5" style={{ color: prog.color }} aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-cream-50 text-sm leading-snug mb-1">{prog.title}</h3>
                  <p className="font-mono text-xs text-cream-50/40">{prog.duration}</p>
                  <div className="mt-3 flex items-center gap-1 text-xs opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" style={{ color: prog.color }}>
                    View Details <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-gold-400/40 text-gold-400 font-medium text-sm hover:bg-gold-400/10 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400/50"
            aria-label="View all 60+ programs offered at JG University"
          >
            View All 60+ Programs <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
