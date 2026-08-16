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
}

const bentoItems: BentoItem[] = [
  {
    icon: <Sparkles className="w-5 h-5 text-brand-cyan" />,
    title: "End-to-End Delivery",
    description: "We handle the entire product lifecycle — from initial wireframes and interactive designs to high-performance clean codebase execution and final secure server cloud deployments.",
    colSpan: "lg:col-span-8",
  },
  {
    icon: <Coins className="w-5 h-5 text-brand-cyan" />,
    title: "Transparent Fixed Pricing",
    description: "No hidden charges, surprise fees, or vague estimations. We outline clear deliverables, scope boundaries, and fixed prices with simple payment milestones.",
    colSpan: "lg:col-span-4",
  },
  {
    icon: <CloudLightning className="w-5 h-5 text-brand-cyan" />,
    title: "Complimentary 1-Year SSD Hosting",
    description: "Every web package and hybrid application system comes with a complimentary first year of fully managed high-speed SSD web hosting. Built-in daily backups, edge DNS, and SSL configurations.",
    colSpan: "lg:col-span-4",
  },
  {
    icon: <MessageSquareCode className="w-5 h-5 text-brand-cyan" />,
    title: "Direct Engineering Communication",
    description: "No middlemen or sales personnel. You collaborate directly with our senior software engineers and lead designers. This ensures swift revisions, exact detail translation, and fast builds.",
    colSpan: "lg:col-span-8",
  },
  {
    icon: <Zap className="w-5 h-5 text-brand-cyan" />,
    title: "Strict Rapid Turnarounds",
    description: "Time is money. We establish rigorous development milestones and deliver fully functioning responsive products exactly on or before schedule.",
    colSpan: "lg:col-span-6",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-brand-cyan" />,
    title: "Dedicated Launch Maintenance",
    description: "Launch is only the beginning. Every client tier receives custom post-launch maintenance, bug audits, compatibility updates, and performance checkups.",
    colSpan: "lg:col-span-6",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-28 overflow-hidden bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-surface border border-brand-border text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-4"
          >
            Why HHMATRICS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white"
          >
            Uncompromising Excellence in Every Code Line
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 text-sm sm:text-base leading-relaxed"
          >
            We don&apos;t build cookie-cutter templates. We architect high-performance, premium digital experiences that give your business a dramatic competitive advantage.
          </motion.p>
        </div>

        {/* Clean Stack Layout */}
        <div className="flex flex-col gap-8">
          {bentoItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group flex flex-col md:flex-row md:items-center gap-6 p-6 sm:p-8 border-b border-brand-border hover:bg-brand-surface/50 transition-colors duration-300"
            >
              <div className="w-full md:w-1/3">
                <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-brand-cyan transition-colors">
                  {item.title}
                </h3>
              </div>
              <div className="w-full md:w-2/3">
                <p className="text-slate-300 text-sm sm:text-base font-normal leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
