"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Strengths", href: "#strengths" },
  { label: "Campus", href: "#campus" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink-900/95 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" aria-label="JG University home">
            <div className="relative w-10 h-10 flex-shrink-0">
              <div className="absolute inset-0 rounded-full animated-border p-[2px]" aria-hidden="true">
                <div className="w-full h-full rounded-full bg-ink-900 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-gold-400" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div>
              <span className="font-display font-bold text-lg text-cream-50 leading-none">JG University</span>
              <span className="block font-mono text-[10px] text-gold-400 leading-none mt-0.5">Est. 1965</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-sm font-medium text-cream-50/70 hover:text-cream-50 transition-colors duration-200 group py-1"
                aria-label={`Navigate to ${link.label} section`}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              className="px-5 py-2 rounded-full text-sm font-medium border border-white/20 text-cream-50/80 hover:border-gold-400/50 hover:text-cream-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
              aria-label="Login to student portal"
            >
              Login
            </button>
            <a
              href="#contact"
              className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900 hover:opacity-90 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
              aria-label="Apply now to JG University"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-cream-50/80 hover:text-cream-50 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400/50"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-ink-800/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2 px-3 rounded-lg text-cream-50/80 hover:text-cream-50 hover:bg-white/10 transition-colors text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                  aria-label={`Navigate to ${link.label} section`}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-3 pt-2">
                <button
                  className="flex-1 py-2 rounded-full text-sm font-medium border border-white/20 text-cream-50/80 hover:border-gold-400/50 hover:text-cream-50 transition-all focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                  aria-label="Login to student portal"
                >
                  Login
                </button>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900 text-center hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                  aria-label="Apply now to JG University"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
