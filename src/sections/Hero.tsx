"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Sparkles, Code, Rocket, ShieldCheck } from "lucide-react";

export default function Hero() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Decorative Cyber Gradients & Blurs */}
      <div className="absolute top-[10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-cyan-500/10 blur-[100px] animate-pulse-slow pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-600/10 blur-[100px] animate-pulse-slow pointer-events-none -z-10" />

      {/* Futuristic Grid Overlay */}
      <div className="absolute inset-0 bg-grid-overlay opacity-65 pointer-events-none -z-20" />
      
      {/* Cinematic Dark Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-950 via-transparent to-cyber-950/40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
          {/* Branded pill tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber-900/80 backdrop-blur-md border border-cyan-500/20 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-6 shadow-glow-cyan"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            Next-Gen Digital Architecture
          </motion.div>

          {/* Core Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-6 text-slate-100"
          >
            Building{" "}
            <span className="text-cyan-gradient block sm:inline">
              Digital Experiences
            </span>{" "}
            That Grow Businesses
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg md:text-xl font-normal leading-relaxed mb-8 max-w-xl"
          >
            HHMATRICS is a premium digital agency specializing in immersive web
            systems, hybrid mobile apps, custom business automation, and 3D
            interfaces tailored for next-generation brands.
          </motion.p>

          {/* Call to action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              onClick={handleScrollToContact}
              className="px-8 py-4 rounded-xl text-sm font-semibold tracking-wide btn-cyber-primary flex items-center justify-center gap-2 shadow-cyan-glow group"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              onClick={handleScrollToContact}
              className="px-8 py-4 rounded-xl text-sm font-semibold tracking-wide btn-cyber-secondary flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-cyan-400" />
              Book Free Consultation
            </a>
          </motion.div>
        </div>

        {/* Right Side Mockup Visuals */}
        <div className="lg:col-span-5 relative w-full h-[400px] sm:h-[480px] lg:h-[520px] flex items-center justify-center pointer-events-none">
          {/* Main Simulated Mockup Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[420px] aspect-[4/5] bg-gradient-to-tr from-cyan-500/10 via-blue-500/5 to-purple-500/10 backdrop-blur-md rounded-3xl border border-white/10 shadow-[0_30px_100px_rgba(6,182,212,0.15)] flex flex-col justify-between p-6 overflow-hidden animate-float-slow"
          >
            {/* Glossy inner metallic shine */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60" />
            
            {/* Header info */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-glow-cyan" />
                <span className="text-xs font-heading font-semibold text-slate-300">HHMATRICS CORE</span>
              </div>
              <span className="text-[10px] text-slate-500 tracking-wider">SECURE LINK</span>
            </div>

            {/* Simulated 3D graph / metrics area */}
            <div className="flex-1 flex flex-col justify-center gap-4 py-6">
              <div className="h-6 w-3/4 rounded bg-white/5 animate-pulse" />
              <div className="flex items-end gap-2 h-28 px-2 justify-between">
                {[40, 60, 50, 80, 70, 95, 85].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 1.2, delay: 0.4 + i * 0.1, ease: "easeOut" }}
                    className="w-full rounded bg-gradient-to-t from-blue-600 to-cyan-400 shadow-glow-cyan"
                  />
                ))}
              </div>
            </div>

            {/* Footer indicators */}
            <div className="flex justify-between items-center bg-cyber-950/80 border border-white/5 p-3.5 rounded-2xl">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center">
                  <Rocket className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">System Load</div>
                  <div className="text-[9px] text-emerald-400">Optimum Health</div>
                </div>
              </div>
              <div className="text-xs font-bold text-cyan-400">99.9% Up</div>
            </div>
          </motion.div>

          {/* Floating UI Card 1 */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: -40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute top-10 -right-4 w-48 p-4 rounded-2xl bg-cyber-950/90 border border-white/10 backdrop-blur-lg shadow-2xl flex items-start gap-3 animate-float-medium"
          >
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 flex items-center justify-center shrink-0">
              <Code className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Clean Code</div>
              <div className="text-xs font-bold text-slate-200 mt-0.5">Next.js + TS</div>
              <div className="text-[9px] text-emerald-400 font-semibold mt-1">SEO Audited</div>
            </div>
          </motion.div>

          {/* Floating UI Card 2 */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: 40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute bottom-10 -left-6 w-44 p-4 rounded-2xl bg-cyber-950/90 border border-white/10 backdrop-blur-lg shadow-2xl flex items-start gap-3 animate-float-slow"
            style={{ animationDelay: "1s" }}
          >
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Support</div>
              <div className="text-xs font-bold text-slate-200 mt-0.5">Dedicated PM</div>
              <div className="text-[9px] text-cyan-400 font-semibold mt-1">Direct Contact</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
