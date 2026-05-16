"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { MapPin, Play, ArrowRight, Award, Users, BookOpen } from "lucide-react";

const TYPEWRITER_WORDS = ["Innovation", "Excellence", "Leadership", "Future"];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const STATS = [
  { value: "60+", label: "Years of Excellence", color: "text-gold-400" },
  { value: "60+", label: "Programs Offered", color: "text-jade-400" },
  { value: "200+", label: "Industry Partners", color: "text-gold-400" },
  { value: "95%", label: "Placement Rate", color: "text-jade-400" },
];

const FLOATING_CARDS = [
  { icon: Award, title: "UGC Approved", sub: "Since 2020", angle: -40, dist: 195, color: "#ECC94B" },
  { icon: Users, title: "Students", sub: "10,000+", angle: 90, dist: 210, color: "#4ECDC4" },
  { icon: BookOpen, title: "Programs", sub: "60+ Courses", angle: 200, dist: 200, color: "#ECC94B" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  const [typeword, setTypeword] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [typing, setTyping] = useState(true);
  const [charIdx, setCharIdx] = useState(0);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = ["#ECC94B", "#D4A017", "#4ECDC4", "#26A69A", "#F5E6A3"];
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + "99";
        ctx.fill();
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(212,160,23,${0.15 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Typewriter
  useEffect(() => {
    const word = TYPEWRITER_WORDS[wordIdx];
    if (typing) {
      if (charIdx < word.length) {
        const t = setTimeout(() => {
          setTypeword(word.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        }, 100);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1500);
        return () => clearTimeout(t);
      }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => {
          setTypeword(word.slice(0, charIdx - 1));
          setCharIdx((c) => c - 1);
        }, 60);
        return () => clearTimeout(t);
      } else {
        setWordIdx((i) => (i + 1) % TYPEWRITER_WORDS.length);
        setTyping(true);
      }
    }
  }, [typing, charIdx, wordIdx]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden" aria-label="Hero section">
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Animated particle network background"
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Blobs */}
      <div
        className="blob absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse, rgba(212,160,23,0.18) 0%, transparent 70%)" }}
      />
      <div
        className="blob absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse, rgba(78,205,196,0.15) 0%, transparent 70%)", animationDelay: "3s" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/30 bg-gold-400/10 font-mono text-xs text-gold-400">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse inline-block" />
                Admissions Open 2026
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
                <span className="text-cream-50 block">Shaping the</span>
                <span className="text-gradient-gold block min-h-[1.2em]">
                  {typeword}
                  <span className="inline-block w-0.5 h-[1em] bg-gold-400 ml-1 animate-pulse align-middle" aria-hidden="true" />
                </span>
                <span className="text-cream-50/50 italic block text-3xl sm:text-4xl lg:text-5xl">of Tomorrow</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-cream-50/60 text-lg leading-relaxed max-w-xl">
              JG University is a UGC-approved institution delivering world-class education across 60+ programs.
              Empowering students with industry-ready skills for a rapidly evolving world.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900 font-semibold text-sm hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                aria-label="Explore all programs offered at JG University"
              >
                Explore Programs
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-cream-50/80 font-medium text-sm hover:border-white/40 hover:text-cream-50 transition-all focus:outline-none focus:ring-2 focus:ring-white/20"
                aria-label="Watch the JG University story video"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-cream-50 fill-cream-50" aria-hidden="true" />
                </span>
                Watch Story
              </button>
            </motion.div>

            {/* Location */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 text-cream-50/50 text-sm">
              <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0" aria-hidden="true" />
              <span>Jamnagar, Gujarat, India — UGC | NAAC | AICTE Approved</span>
            </motion.div>
          </motion.div>

          {/* Right: Orbital visual (hidden on mobile) */}
          <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
            <div className="relative w-[420px] h-[420px]">
              {/* Outer spinning ring */}
              <div
                className="absolute inset-0 rounded-full spin-slow"
                style={{ background: "conic-gradient(from 0deg, #ECC94B33, #4ECDC433, #ECC94B33, transparent)", padding: "2px" }}
              >
                <div className="w-full h-full rounded-full bg-ink-900" />
              </div>

              {/* Inner counter-spinning ring */}
              <div
                className="absolute inset-8 rounded-full"
                style={{
                  background: "conic-gradient(from 180deg, #4ECDC433, #ECC94B33, #4ECDC433, transparent)",
                  padding: "1px",
                  animation: "spinSlow 14s linear infinite reverse",
                }}
              >
                <div className="w-full h-full rounded-full bg-ink-900" />
              </div>

              {/* Center card */}
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-ink-800 to-ink-700 border border-white/10 flex flex-col items-center justify-center gap-2 shadow-2xl">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center">
                  <span className="text-ink-900 font-display font-bold text-lg">JG</span>
                </div>
                <span className="font-display font-semibold text-cream-50 text-sm text-center leading-tight">JG University</span>
                <span className="font-mono text-xs text-cream-50/40">Jamnagar</span>
                <div className="flex gap-1 mt-1">
                  {["UGC", "NAAC", "AICTE"].map((b) => (
                    <span key={b} className="font-mono text-[8px] px-1.5 py-0.5 rounded bg-gold-400/15 text-gold-400 border border-gold-400/20">{b}</span>
                  ))}
                </div>
              </div>

              {/* Floating stat cards */}
              {FLOATING_CARDS.map((card, i) => {
                const rad = (card.angle * Math.PI) / 180;
                const x = 210 + card.dist * Math.cos(rad);
                const y = 210 + card.dist * Math.sin(rad);
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="float absolute flex items-center gap-2 px-3 py-2 rounded-xl bg-ink-800/90 border border-white/10 backdrop-blur-sm shadow-xl"
                    style={{ left: x - 70, top: y - 28, width: 140, animationDelay: `${i * 0.8}s` }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: card.color + "22" }}>
                      <Icon className="w-4 h-4" style={{ color: card.color }} />
                    </div>
                    <div>
                      <div className="text-cream-50 text-xs font-semibold leading-tight">{card.title}</div>
                      <div className="text-cream-50/50 text-[10px] font-mono">{card.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center py-5 px-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <span className={`font-display text-3xl font-bold ${stat.color}`}>{stat.value}</span>
              <span className="text-cream-50/50 text-xs text-center mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
