"use client";

import { motion } from "framer-motion";
import { Layers, Zap, Globe2, Microscope, Building2, Users2 } from "lucide-react";

const CARDS = [
  { icon: Layers, color: "#ECC94B", title: "Interdisciplinary Approach", stat: "60+", statLabel: "Programs", desc: "Crossing disciplinary boundaries to equip students with holistic, adaptive thinking for complex real-world problems." },
  { icon: Zap, color: "#4ECDC4", title: "Industry Integration", stat: "200+", statLabel: "Partners", desc: "Deep collaboration with leading companies ensures curriculum stays current and students graduate job-ready." },
  { icon: Globe2, color: "#ECC94B", title: "Global Recognition", stat: "50+", statLabel: "Countries", desc: "International partnerships, exchange programs, and dual-degree opportunities create globally competitive graduates." },
  { icon: Microscope, color: "#4ECDC4", title: "Research & Innovation", stat: "120+", statLabel: "Publications", desc: "State-of-the-art research centers driving breakthroughs in AI, biotech, renewable energy, and policy." },
  { icon: Building2, color: "#ECC94B", title: "Modern Infrastructure", stat: "50 Acre", statLabel: "Campus", desc: "Smart classrooms, advanced labs, world-class sports facilities, and dedicated innovation hubs across campus." },
  { icon: Users2, color: "#4ECDC4", title: "Expert Faculty", stat: "500+", statLabel: "Educators", desc: "PhD-qualified professors and industry practitioners who mentor, research, and inspire every day." },
];

const MARQUEE_ITEMS = [
  "10,000+ Students", "60+ Programs", "95% Placements", "200+ Partners",
  "50+ Countries", "1965 Founded", "NAAC A+", "UGC Approved",
];

export default function Strengths() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section id="strengths" className="py-24 relative overflow-hidden" aria-label="University strengths">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        {[600, 800, 1000].map((size) => (
          <div key={size} className="absolute rounded-full border border-white/[0.03]" style={{ width: size, height: size }} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs text-jade-400 uppercase tracking-widest mb-4">
            <span className="w-8 h-px bg-jade-400 inline-block" />
            Why Choose Us
            <span className="w-8 h-px bg-jade-400 inline-block" />
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl">
            <span className="text-cream-50">What Sets Us </span>
            <span className="text-gradient-jade">Apart</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="group relative bg-gradient-to-br from-ink-800 to-ink-700 border border-white/10 rounded-2xl p-6 card-hover overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: card.color + "22" }}>
                    <Icon className="w-6 h-6" style={{ color: card.color }} aria-hidden="true" />
                  </div>
                  <div className="text-right">
                    <span className="font-display font-bold text-xl" style={{ color: card.color }}>{card.stat}</span>
                    <span className="block font-mono text-[10px] text-cream-50/40">{card.statLabel}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-cream-50 mb-2">{card.title}</h3>
                <p className="text-cream-50/50 text-sm leading-relaxed">{card.desc}</p>
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 overflow-hidden marquee-wrapper" aria-label="University statistics">
          <div className="marquee-track">
            {doubled.map((item, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-3 mx-2 rounded-full bg-white/5 border border-white/10 whitespace-nowrap flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" aria-hidden="true" />
                <span className="font-mono text-sm text-cream-50/70">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
