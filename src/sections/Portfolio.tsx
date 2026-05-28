"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Code } from "lucide-react";

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  industry: string;
  description: string;
  tech: string[];
  gradient: string;
}

const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "Aetheria Platform",
    category: "Web Application",
    industry: "Fintech & Web3",
    description: "A secure, institutional-grade decentralized trading framework featuring real-time telemetry, advanced candlestick visualization, and instant node validations.",
    tech: ["Next.js", "Zustand", "FastAPI", "MongoDB"],
    gradient: "from-cyan-500/20 via-blue-600/10 to-transparent",
  },
  {
    id: 2,
    title: "Chronos Mobile OS",
    category: "Mobile Application",
    industry: "Logistics Automation",
    description: "Highly optimized cross-platform inventory tracking tool utilizing offline synchronization engines, rapid QR scanning, and push notification relays.",
    tech: ["React Native", "Zod", "FastAPI", "PostgreSQL"],
    gradient: "from-purple-500/20 via-pink-600/10 to-transparent",
  },
  {
    id: 3,
    title: "Veridian Configurator",
    category: "3D Interactive System",
    industry: "Luxury Automotive",
    description: "Immersive WebGL configurator allowing clients to customize vehicle specs in premium 60FPS real-time 3D, using high-fidelity shadow rendering models.",
    tech: ["Three.js", "React Three Fiber", "GSAP", "Vercel"],
    gradient: "from-emerald-500/20 via-teal-600/10 to-transparent",
  },
  {
    id: 4,
    title: "Nexus ERP Hub",
    category: "Custom Business Software",
    industry: "Enterprise Operations",
    description: "An operations manager mapping complex inventory pipelines, automated payroll engines, and intelligent multi-channel analytics for supply chains.",
    tech: ["Next.js", "FastAPI", "MongoDB", "AWS S3"],
    gradient: "from-rose-500/20 via-red-600/10 to-transparent",
  },
];

export default function Portfolio() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -360, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 360, behavior: "smooth" });
    }
  };

  return (
    <section id="portfolio" className="relative py-28 overflow-hidden">
      {/* Glow Backdrops */}
      <div className="absolute top-[40%] left-[-15%] w-[40rem] h-[40rem] rounded-full bg-cyan-600/5 blur-[130px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: "2.5s" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4"
            >
              Featured Works
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-slate-100"
            >
              Masterpieces in Code & Design
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-400 text-xs sm:text-sm font-normal leading-relaxed"
            >
              Explore a curated selection of systems and applications engineered to deliver rapid load speeds, seamless interactions, and dramatic growth.
            </motion.p>
          </div>

          {/* Navigation buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 self-start md:self-end"
          >
            <button
              onClick={scrollLeft}
              className="w-11 h-11 rounded-full border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/5 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-300 active:scale-95"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="w-11 h-11 rounded-full border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/5 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-300 active:scale-95"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* Swipeable Custom Horizontal Carousel Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 sm:gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth no-scrollbar select-none will-change-transform"
        >
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="snap-start shrink-0 w-[300px] sm:w-[380px] lg:w-[420px] aspect-[4/5] glass-card border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Dynamic glowing core flare */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10`} />
              
              {/* Top hairline highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:via-cyan-400/30 transition-all duration-500" />

              <div>
                {/* Header tag overlays */}
                <div className="flex items-center justify-between mb-8">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold tracking-wide uppercase">
                    {project.industry}
                  </span>
                </div>

                {/* Simulated Visual Mockup Cover */}
                <div className="w-full aspect-[16/9] rounded-2xl bg-cyber-950 border border-white/5 flex items-center justify-center p-6 mb-6 group-hover:border-cyan-500/20 transition-all duration-300 relative overflow-hidden">
                  {/* Subtle code illustration */}
                  <Code className="w-12 h-12 text-slate-800 group-hover:text-cyan-500/10 group-hover:scale-110 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyber-950/80 to-transparent pointer-events-none" />
                </div>

                {/* Project Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight mb-3 text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-slate-400 text-xs sm:text-sm font-normal leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-cyber-900 border border-white/5 text-[9px] sm:text-[10px] font-semibold text-slate-300 group-hover:border-cyan-500/10 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action trigger */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 group-hover:text-cyan-400 transition-colors"
                >
                  Request Similar Project
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
