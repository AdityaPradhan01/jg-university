"use client";

import { GraduationCap, MapPin, Phone, Mail, Globe, Share2, Play, ExternalLink, ArrowUpRight } from "lucide-react";

const LINKS = {
  Programs: [
    { label: "Engineering & Technology", href: "#programs" },
    { label: "Management & Business", href: "#programs" },
    { label: "Law & Governance", href: "#programs" },
    { label: "Sciences & Research", href: "#programs" },
    { label: "Certificate Courses", href: "#programs" },
  ],
  University: [
    { label: "About JG University", href: "#about" },
    { label: "Our Strengths", href: "#strengths" },
    { label: "Campus Life", href: "#campus" },
    { label: "Faculty & Research", href: "#about" },
    { label: "Alumni Network", href: "#testimonials" },
  ],
  Admissions: [
    { label: "Apply Now", href: "#contact" },
    { label: "Scholarships", href: "#contact" },
    { label: "Eligibility Criteria", href: "#contact" },
    { label: "Fee Structure", href: "#contact" },
    { label: "Contact Admissions", href: "#contact" },
  ],
};

const SOCIALS = [
  { icon: Globe, label: "Visit our website" },
  { icon: Share2, label: "Share JG University" },
  { icon: Play, label: "Watch JG University videos" },
  { icon: ExternalLink, label: "External links and resources" },
  { icon: Globe, label: "International campus info" },
];

const ACCREDITATIONS = ["UGC", "NAAC A+", "AICTE", "AIU Member", "ISO 9001:2015"];
const FOOTER_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "Sitemap", href: "#" },
  { label: "Grievance", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: "#070710" }} aria-label="Footer">
      <div className="h-px w-full" aria-hidden="true"
        style={{ background: "linear-gradient(90deg, transparent, #ECC94B, #4ECDC4, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-5 group" aria-label="JG University home">
              <div className="relative w-10 h-10 flex-shrink-0">
                <div className="absolute inset-0 rounded-full animated-border p-[2px]" aria-hidden="true">
                  <div className="w-full h-full rounded-full flex items-center justify-center" style={{ background: "#070710" }}>
                    <GraduationCap className="w-5 h-5 text-gold-400" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-cream-50 leading-none">JG University</span>
                <span className="block font-mono text-[10px] text-gold-400 leading-none mt-0.5">Est. 1965</span>
              </div>
            </a>

            <p className="text-cream-50/50 text-sm leading-relaxed mb-6">
              Empowering generations of leaders through world-class education, research, and industry partnership since 1965.
            </p>

            <div className="flex flex-col gap-3 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-cream-50/50 text-xs leading-relaxed">University Road, Jamnagar, Gujarat 361 004, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+911234567890" className="text-cream-50/50 text-xs hover:text-gold-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400/50 rounded" aria-label="Call JG University">+91 12345 67890</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:admissions@jguni.in" className="text-cream-50/50 text-xs hover:text-gold-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400/50 rounded" aria-label="Email JG University admissions">admissions@jguni.in</a>
              </div>
            </div>

            <div className="flex gap-2">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <button key={label} className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold-400/15 hover:border-gold-400/30 transition-all focus:outline-none focus:ring-2 focus:ring-gold-400/50" aria-label={label}>
                  <Icon className="w-4 h-4 text-cream-50/60" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="font-semibold text-cream-50 text-sm mb-5">{section}</h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="group flex items-center gap-1 text-cream-50/50 text-sm hover:text-cream-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400/50 rounded" aria-label={`Navigate to ${link.label}`}>
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Accreditations + bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            {ACCREDITATIONS.map((a) => (
              <span key={a} className="font-mono text-xs px-4 py-1.5 rounded-full border border-gold-400/25 text-gold-400/70 bg-gold-400/5">{a}</span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-cream-50/30 text-xs">© {new Date().getFullYear()} JG University. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              {FOOTER_LINKS.map((l) => (
                <a key={l.label} href={l.href} className="text-cream-50/30 text-xs hover:text-cream-50/60 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400/50 rounded" aria-label={l.label}>{l.label}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
