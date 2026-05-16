"use client";

import { motion } from "framer-motion";
import { Trophy, Music, Cpu, Dumbbell, Palette, Globe2 } from "lucide-react";

const HIGHLIGHTS = [
  { emoji: "🏫", title: "Smart Classrooms", desc: "200+ tech-enabled rooms with AI-assisted learning tools and live collaboration boards." },
  { emoji: "⚗️", title: "Research Labs", desc: "40+ advanced laboratories for biotech, AI, materials science, and engineering research." },
  { emoji: "🌿", title: "Green Campus", desc: "50-acre eco-campus with solar energy, rainwater harvesting, and biodiversity gardens." },
  { emoji: "🏊", title: "Sports Complex", desc: "Olympic-size pool, indoor courts, athletics track, and professional fitness facilities." },
];

const CLUBS = [
  { icon: Trophy, label: "Sports Club", color: "#ECC94B", members: "1,200+" },
  { icon: Music, label: "Arts & Culture", color: "#4ECDC4", members: "800+" },
  { icon: Cpu, label: "Tech Society", color: "#ECC94B", members: "2,000+" },
  { icon: Dumbbell, label: "Fitness Hub", color: "#4ECDC4", members: "600+" },
  { icon: Palette, label: "Design Club", color: "#ECC94B", members: "400+" },
  { icon: Globe2, label: "Model UN", color: "#4ECDC4", members: "350+" },
];

const PLACEMENT_STATS = [
  { value: "95%", label: "Placement Rate" },
  { value: "₹12L", label: "Avg Package" },
  { value: "500+", label: "Recruiters" },
  { value: "₹48L", label: "Highest Package" },
];

export default function Campus() {
  return (
    <section id="campus" className="py-24 relative overflow-hidden" aria-label="Campus life and facilities">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 10% 80%, rgba(78,205,196,0.07) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs text-gold-400 uppercase tracking-widest mb-4">
            <span className="w-8 h-px bg-gold-400 inline-block" />
            Campus Life
            <span className="w-8 h-px bg-gold-400 inline-block" />
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl">
            <span className="text-cream-50">Life Beyond the </span>
            <span className="text-gradient-gold">Classroom</span>
          </h2>
          <p className="text-cream-50/50 mt-4 max-w-xl mx-auto">A vibrant campus where learning never stops — inside or outside lecture halls.</p>
        </motion.div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-gradient-to-br from-ink-800 to-ink-700 border border-white/10 rounded-2xl p-6 card-hover"
            >
              <span className="text-4xl mb-4 block" role="img" aria-label={h.title}>{h.emoji}</span>
              <h3 className="font-semibold text-cream-50 mb-2">{h.title}</h3>
              <p className="text-cream-50/50 text-sm leading-relaxed">{h.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Activity clubs */}
        <div className="mb-16">
          <h3 className="font-display text-2xl text-cream-50 text-center mb-8">Student Clubs & Activities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CLUBS.map((club, i) => {
              const Icon = club.icon;
              return (
                <motion.div
                  key={club.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="flex flex-col items-center gap-3 py-5 px-3 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-colors card-hover"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: club.color + "22" }}>
                    <Icon className="w-6 h-6" style={{ color: club.color }} aria-hidden="true" />
                  </div>
                  <span className="font-medium text-cream-50 text-xs text-center">{club.label}</span>
                  <span className="font-mono text-[10px] text-cream-50/40">{club.members} members</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Placements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden p-8 sm:p-12"
          style={{ background: "linear-gradient(135deg, rgba(212,160,23,0.15) 0%, rgba(78,205,196,0.15) 100%)", border: "1px solid rgba(212,160,23,0.2)" }}
        >
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
            style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,160,23,0.1) 0%, transparent 70%)" }}
          />
          <div className="relative text-center mb-8">
            <h3 className="font-display text-3xl sm:text-4xl text-cream-50 mb-2">
              <span className="text-gradient-gold">95%</span> Placement Rate
            </h3>
            <p className="text-cream-50/50">Consistent excellence in career outcomes for our graduates</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {PLACEMENT_STATS.map((s) => (
              <div key={s.label} className="text-center py-4 px-3 rounded-xl bg-black/20 border border-white/10">
                <span className="font-display text-2xl font-bold text-gold-400 block">{s.value}</span>
                <span className="text-cream-50/50 text-xs mt-1">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
