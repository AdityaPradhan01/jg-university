"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, ArrowRight } from "lucide-react";

const PROGRAMS = [
  "B.Tech Computer Science",
  "M.Tech AI & Machine Learning",
  "MBA Business Administration",
  "LLB Law",
  "B.Sc Biotechnology",
  "Ph.D Research Program",
  "Certificate Courses",
  "Other Program",
];

type FormData = { name: string; email: string; phone: string; program: string };

export default function CTA() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "", program: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  const inputClass = (field: string) =>
    `w-full bg-ink-800 border rounded-xl px-4 py-3 text-cream-50 text-sm placeholder-cream-50/30 transition-colors focus:outline-none ${
      focused === field ? "border-gold-400/70 ring-1 ring-gold-400/30" : "border-white/15 hover:border-white/30"
    }`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden" aria-label="Apply to JG University">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(212,160,23,0.08) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs text-gold-400 uppercase tracking-widest">
              <span className="w-8 h-px bg-gold-400 inline-block" />
              Begin Your Journey
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
              <span className="text-cream-50">Your Future Starts </span>
              <span className="text-gradient-gold">Here</span>
            </h2>
            <p className="text-cream-50/60 leading-relaxed">
              Take the first step toward an exceptional education. Our admissions team is ready to guide you through every step of the process.
            </p>
            <ul className="flex flex-col gap-3" aria-label="Application benefits">
              {["Merit-based scholarships up to 100%", "Personalised career guidance from day one", "Industry internship guarantee program", "Alumni mentorship network access"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <ArrowRight className="w-4 h-4 text-gold-400 flex-shrink-0" aria-hidden="true" />
                  <span className="text-cream-50/70 text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-gold-400/10 border border-gold-400/25">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse flex-shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs text-gold-400">Limited seats — Apply before June 30, 2026</span>
            </div>
          </motion.div>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-ink-800 to-ink-700 border border-white/10 rounded-3xl p-8 shadow-2xl"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-5 py-8 text-center">
                <div className="w-16 h-16 rounded-full bg-jade-400/20 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-jade-400" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl text-cream-50">Application Submitted!</h3>
                <p className="text-cream-50/60 text-sm">
                  Thank you! We&apos;ve received your application for{" "}
                  <span className="text-gold-400 font-medium">{form.email}</span>. Our admissions team will contact you within 48 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", program: "" }); }}
                  className="text-gold-400 text-sm underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-gold-400/50 rounded"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl text-cream-50 mb-6">Apply Now</h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                  <div>
                    <label htmlFor="apply-name" className="block text-xs font-medium text-cream-50/60 mb-1.5">
                      Full Name <span aria-hidden="true" className="text-gold-400">*</span>
                    </label>
                    <input id="apply-name" type="text" required placeholder="e.g. Priya Mehta"
                      value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                      className={inputClass("name")} aria-required="true"
                    />
                  </div>
                  <div>
                    <label htmlFor="apply-email" className="block text-xs font-medium text-cream-50/60 mb-1.5">
                      Email Address <span aria-hidden="true" className="text-gold-400">*</span>
                    </label>
                    <input id="apply-email" type="email" required placeholder="you@example.com"
                      value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                      className={inputClass("email")} aria-required="true"
                    />
                  </div>
                  <div>
                    <label htmlFor="apply-phone" className="block text-xs font-medium text-cream-50/60 mb-1.5">
                      Phone Number <span aria-hidden="true" className="text-gold-400">*</span>
                    </label>
                    <input id="apply-phone" type="tel" required placeholder="+91 98765 43210"
                      value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                      className={inputClass("phone")} aria-required="true"
                    />
                  </div>
                  <div>
                    <label htmlFor="apply-program" className="block text-xs font-medium text-cream-50/60 mb-1.5">
                      Program of Interest <span aria-hidden="true" className="text-gold-400">*</span>
                    </label>
                    <select id="apply-program" required value={form.program}
                      onChange={(e) => setForm((f) => ({ ...f, program: e.target.value }))}
                      onFocus={() => setFocused("program")} onBlur={() => setFocused(null)}
                      className={`${inputClass("program")} cursor-pointer`} aria-required="true"
                    >
                      <option value="" disabled>Select a program</option>
                      {PROGRAMS.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="mt-2 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900 font-semibold text-sm hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                    aria-label="Submit application to JG University"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Submit Application
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
