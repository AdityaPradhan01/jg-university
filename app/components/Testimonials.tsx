"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Priya Mehta", program: "M.Tech AI & ML", company: "Google India",
    text: "JG University transformed my perspective on technology. The industry mentors and research labs gave me practical skills that made me stand out in interviews. I landed my dream role at Google within three months of graduating.",
    rating: 5, color: "#ECC94B", initials: "PM",
  },
  {
    name: "Rohan Desai", program: "MBA Business Admin", company: "McKinsey & Company",
    text: "The MBA program at JG isn't just about business theory — it's about real problem-solving. Case studies with live companies and access to a strong alumni network gave me the confidence and connections to excel at McKinsey.",
    rating: 5, color: "#4ECDC4", initials: "RD",
  },
  {
    name: "Anjali Nair", program: "B.Tech Computer Science", company: "Microsoft",
    text: "The faculty here are genuinely invested in your growth. My professor connected me with a research internship that led directly to my Microsoft offer. The campus culture of innovation is something truly special.",
    rating: 5, color: "#ECC94B", initials: "AN",
  },
  {
    name: "Karan Shah", program: "LLB Law", company: "Supreme Court of India",
    text: "JG University's law school gave me access to moot courts, legal aid clinics, and top judges as mentors. The practical training prepared me for the real courtroom in a way no textbook ever could.",
    rating: 5, color: "#4ECDC4", initials: "KS",
  },
  {
    name: "Sneha Patel", program: "B.Sc Biotechnology", company: "Sun Pharma",
    text: "The research labs at JG are world-class. I published two papers as an undergraduate — an opportunity that simply doesn't exist at most institutions. Those publications opened every door I needed in the pharma industry.",
    rating: 5, color: "#ECC94B", initials: "SP",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
  const current = TESTIMONIALS[idx];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden" aria-label="Student testimonials">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 60% 40%, rgba(212,160,23,0.06) 0%, transparent 60%)" }}
      />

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
            Student Stories
            <span className="w-8 h-px bg-jade-400 inline-block" />
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl">
            <span className="text-cream-50">Voices of Our </span>
            <span className="text-gradient-jade">Alumni</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Main card */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="bg-gradient-to-br from-ink-800 to-ink-700 border border-white/10 rounded-3xl p-8 sm:p-10 relative"
                aria-live="polite"
                aria-atomic="true"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 opacity-10" style={{ color: current.color }} aria-hidden="true" />

                <div className="flex gap-1 mb-6" aria-label={`Rating: ${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" aria-hidden="true" />
                  ))}
                </div>

                <blockquote>
                  <p className="font-display italic text-xl sm:text-2xl text-cream-50/90 leading-relaxed mb-8">
                    &ldquo;{current.text}&rdquo;
                  </p>
                  <footer className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                        style={{ background: current.color + "33", color: current.color }}
                        aria-hidden="true"
                      >
                        {current.initials}
                      </div>
                      <div>
                        <cite className="not-italic font-semibold text-cream-50 block">{current.name}</cite>
                        <span className="text-cream-50/50 text-sm">{current.program}</span>
                      </div>
                    </div>
                    <div
                      className="px-4 py-1.5 rounded-full text-xs font-mono border"
                      style={{ borderColor: current.color + "40", color: current.color, background: current.color + "15" }}
                    >
                      {current.company}
                    </div>
                  </footer>
                </blockquote>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
                  <button onClick={prev} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold-400/50 hover:bg-gold-400/10 transition-all focus:outline-none focus:ring-2 focus:ring-gold-400/50" aria-label="Previous testimonial">
                    <ChevronLeft className="w-4 h-4 text-cream-50/70" aria-hidden="true" />
                  </button>
                  <button onClick={next} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold-400/50 hover:bg-gold-400/10 transition-all focus:outline-none focus:ring-2 focus:ring-gold-400/50" aria-label="Next testimonial">
                    <ChevronRight className="w-4 h-4 text-cream-50/70" aria-hidden="true" />
                  </button>
                  <div className="flex gap-2 ml-2" role="tablist" aria-label="Testimonial indicators">
                    {TESTIMONIALS.map((_, i) => (
                      <button
                        key={i}
                        role="tab"
                        aria-selected={i === idx}
                        aria-label={`Go to testimonial ${i + 1}`}
                        onClick={() => setIdx(i)}
                        className={`rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400/50 ${i === idx ? "w-6 h-2 bg-gold-400" : "w-2 h-2 bg-white/20 hover:bg-white/40"}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Side list */}
          <div className="hidden lg:flex flex-col gap-3" aria-label="All testimonials list">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setIdx(i)}
                className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-400/50 ${
                  i === idx ? "border-gold-400/40 bg-gold-400/10" : "border-white/10 bg-ink-800/50 hover:border-white/20"
                }`}
                aria-label={`View testimonial from ${t.name}`}
                aria-pressed={i === idx}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0" style={{ background: t.color + "33", color: t.color }} aria-hidden="true">
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-cream-50 text-sm truncate">{t.name}</div>
                  <div className="text-cream-50/40 text-xs truncate">{t.program}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
