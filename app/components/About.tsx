"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Target, Globe2, TrendingUp } from "lucide-react";

const CHECKLIST = [
  "Industry-integrated curriculum designed with 200+ partners",
  "UGC approved with NAAC A+ accreditation",
  "95% placement rate with top-tier companies",
  "World-class research facilities and innovation labs",
];

const PILLARS = [
  { icon: Target, label: "Mission-Driven", color: "text-gold-400" },
  { icon: Globe2, label: "Global Outlook", color: "text-jade-400" },
  { icon: TrendingUp, label: "Growth Focused", color: "text-gold-400" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative overflow-hidden" aria-label="About JG University">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(78,205,196,0.06) 0%, transparent 60%)" }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Quote card */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-ink-800 to-ink-700 border border-white/10 rounded-3xl p-8 shadow-2xl">
              <div className="absolute top-6 right-6 text-7xl font-display text-gold-400/10 leading-none select-none" aria-hidden="true">&ldquo;</div>

              <blockquote className="relative z-10">
                <p className="font-display italic text-xl text-cream-50/90 leading-relaxed mb-6">
                  &ldquo;Education is not just about degrees — it&apos;s about shaping minds that will transform our world for the better.&rdquo;
                </p>
                <footer className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center text-ink-900 font-bold text-sm">VC</div>
                  <div>
                    <cite className="not-italic font-semibold text-cream-50 text-sm block">Dr. Ramesh Sharma</cite>
                    <span className="text-cream-50/50 text-xs">Chancellor, JG University</span>
                  </div>
                </footer>
              </blockquote>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {["UGC Approved", "NAAC A+", "AICTE"].map((cert) => (
                  <div key={cert} className="flex items-center justify-center py-2.5 px-2 rounded-xl bg-white/5 border border-white/10 font-mono text-[11px] text-gold-400 text-center">
                    {cert}
                  </div>
                ))}
              </div>
            </div>

            <div
              className="float absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex flex-col items-center justify-center shadow-2xl glow-gold"
              style={{ animationDelay: "1s" }}
            >
              <span className="font-mono text-ink-900 font-bold text-xl leading-none">1965</span>
              <span className="font-mono text-ink-900/70 text-[9px] mt-0.5">Founded</span>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs text-gold-400 uppercase tracking-widest">
              <span className="w-8 h-px bg-gold-400 inline-block" />
              Our Story
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
              <span className="text-cream-50">Sixty Years of </span>
              <span className="text-gradient-gold">Shaping Leaders</span>
            </h2>

            <p className="text-cream-50/60 leading-relaxed">
              Founded in 1965, JG University has been at the forefront of higher education in India for over six decades.
              Our commitment to academic excellence, research innovation, and industry collaboration has produced thousands
              of leaders across every sector of the global economy.
            </p>

            <p className="text-cream-50/60 leading-relaxed">
              With 60+ programs spanning engineering, management, law, sciences, and humanities, we offer a truly
              multidisciplinary environment where knowledge meets purpose and potential meets opportunity.
            </p>

            <ul className="flex flex-col gap-3" aria-label="Key highlights">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-jade-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-cream-50/70 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-3 mt-2">
              {PILLARS.map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex flex-col items-center gap-2 py-4 px-3 rounded-xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-colors">
                  <Icon className={`w-6 h-6 ${color}`} aria-hidden="true" />
                  <span className="text-cream-50/70 text-xs text-center font-medium">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
