"use client";

import { motion } from "framer-motion";
import { 
  Sparkles, 
  Coins, 
  CloudLightning, 
  MessageSquareCode, 
  Zap, 
  ShieldCheck 
} from "lucide-react";

interface BentoItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  colSpan: string; // for tailwind grid layout
  glowColor: string;
}

const bentoItems: BentoItem[] = [
  {
    icon: <Sparkles className="w-5 h-5 text-cyan-400" />,
    title: "End-to-End Delivery",
    description: "We handle the entire product lifecycle — from initial wireframes and interactive designs to high-performance clean codebase execution and final secure server cloud deployments.",
    colSpan: "lg:col-span-8",
    glowColor: "group-hover:border-cyan-500/20 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.08)]",
  },
  {
    icon: <Coins className="w-5 h-5 text-amber-400" />,
    title: "Transparent Fixed Pricing",
    description: "No hidden charges, surprise fees, or vague estimations. We outline clear deliverables, scope boundaries, and fixed prices with simple payment milestones.",
    colSpan: "lg:col-span-4",
    glowColor: "group-hover:border-amber-500/20 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.08)]",
  },
  {
    icon: <CloudLightning className="w-5 h-5 text-blue-400" />,
    title: "Complimentary 1-Year SSD Hosting",
    description: "Every web package and hybrid application system comes with a complimentary first year of fully managed high-speed SSD web hosting. Built-in daily backups, edge DNS, and SSL configurations.",
    colSpan: "lg:col-span-4",
    glowColor: "group-hover:border-blue-500/20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.08)]",
  },
  {
    icon: <MessageSquareCode className="w-5 h-5 text-purple-400" />,
    title: "Direct Engineering Communication",
    description: "No middlemen or sales personnel. You collaborate directly with our senior software engineers and lead designers. This ensures swift revisions, exact detail translation, and fast builds.",
    colSpan: "lg:col-span-8",
    glowColor: "group-hover:border-purple-500/20 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.08)]",
  },
  {
    icon: <Zap className="w-5 h-5 text-emerald-400" />,
    title: "Strict Rapid Turnarounds",
    description: "Time is money. We establish rigorous development milestones and deliver fully functioning responsive products exactly on or before schedule.",
    colSpan: "lg:col-span-6",
    glowColor: "group-hover:border-emerald-500/20 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.08)]",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-rose-400" />,
    title: "Dedicated Launch Maintenance",
    description: "Launch is only the beginning. Every client tier receives custom post-launch maintenance, bug audits, compatibility updates, and performance checkups.",
    colSpan: "lg:col-span-6",
    glowColor: "group-hover:border-rose-500/20 group-hover:shadow-[0_0_20px_rgba(244,63,94,0.08)]",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-28 overflow-hidden bg-cyber-950/20">
      {/* Background blurs */}
      <div className="absolute top-[20%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: "1.5s" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            Why HHMATRICS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-slate-100"
          >
            Uncompromising Excellence in Every Code Line
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
          >
            We don&apos;t build cookie-cutter templates. We architect high-performance, premium digital experiences that give your business a dramatic competitive advantage.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {bentoItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-white/5 transition-all duration-300 relative overflow-hidden ${item.colSpan} ${item.glowColor}`}
            >
              {/* Highlight flare top border */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent group-hover:via-cyan-400/35 transition-all duration-500" />
              
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                
                <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight mb-3 text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
              </div>

              <p className="text-slate-400 text-xs sm:text-sm font-normal leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
