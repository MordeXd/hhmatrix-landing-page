"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";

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
    title: "AETHERIA PLATFORM",
    category: "Web Application",
    industry: "Fintech & Web3",
    description: "A secure, institutional-grade decentralized trading framework featuring real-time telemetry, advanced candlestick visualization, and instant node validations.",
    tech: ["Next.js", "Zustand", "FastAPI", "MongoDB"],
    gradient: "from-brand-cyan/20 via-brand-cyan/5 to-transparent",
  },
  {
    id: 2,
    title: "CHRONOS MOBILE OS",
    category: "Mobile Application",
    industry: "Logistics Automation",
    description: "Highly optimized cross-platform inventory tracking tool utilizing offline synchronization engines, rapid QR scanning, and push notification relays.",
    tech: ["React Native", "Zod", "FastAPI", "PostgreSQL"],
    gradient: "from-brand-pink/20 via-brand-pink/5 to-transparent",
  },
  {
    id: 3,
    title: "VERIDIAN ENGINE",
    category: "3D Interactive System",
    industry: "Luxury Automotive",
    description: "Immersive WebGL configurator allowing clients to customize vehicle specs in premium 60FPS real-time 3D, using high-fidelity shadow rendering models.",
    tech: ["Three.js", "React Three Fiber", "GSAP", "Vercel"],
    gradient: "from-brand-cyan/20 via-brand-pink/5 to-transparent",
  },
  {
    id: 4,
    title: "NEXUS ERP HUB",
    category: "Custom Business Software",
    industry: "Enterprise Operations",
    description: "An operations manager mapping complex inventory pipelines, automated payroll engines, and intelligent multi-channel analytics for supply chains.",
    tech: ["Next.js", "FastAPI", "MongoDB", "AWS S3"],
    gradient: "from-brand-pink/20 via-brand-cyan/5 to-transparent",
  },
];

export default function Portfolio() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-surface border border-white/10 text-white text-xs font-bold uppercase tracking-widest mb-6"
          >
            Featured Works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-black tracking-tighter text-white uppercase"
          >
            MASTERPIECES IN <br />
            <span className="text-white">CODE & DESIGN</span>
          </motion.h2>
        </div>

        {/* Interactive List */}
        <div className="flex flex-col border-t border-white/10">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative border-b border-white/10 py-12 md:py-16 transition-colors duration-500 cursor-pointer overflow-hidden"
            >
              {/* Hover Background Gradient */}
              <div 
                className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0`}
              />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                {/* Huge Title */}
                <h3 className="font-heading text-4xl md:text-6xl lg:text-[5rem] font-black tracking-tighter text-slate-400 group-hover:text-white transition-colors duration-500 will-change-transform group-hover:translate-x-4">
                  {project.title}
                </h3>
                
                {/* Meta Info (Always visible on md+, fades in on hover for mobile) */}
                <div className="flex flex-col items-start md:items-end gap-2 shrink-0 md:opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-brand-cyan text-sm font-bold tracking-widest uppercase">{project.category}</span>
                  <span className="text-slate-400 text-xs tracking-widest uppercase">{project.industry}</span>
                </div>
              </div>

              {/* Expandable Content Area */}
              <AnimatePresence>
                {hoveredProject === project.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="relative z-10 overflow-hidden"
                  >
                    <div className="pt-8 md:pt-12 pb-4 flex flex-col lg:flex-row gap-8 justify-between">
                      <p className="text-slate-300 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-col gap-6 lg:items-end justify-between">
                        <div className="flex flex-wrap gap-2 lg:justify-end">
                          {project.tech.map((t, i) => (
                            <span
                              key={i}
                              className="px-3 py-1.5 rounded-full border border-white/20 text-xs font-bold text-white uppercase tracking-widest"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-brand-cyan transition-colors"
                        >
                          Request Similar Project
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
