"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, Smile, ShieldAlert, Award } from "lucide-react";

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

const statsData: StatItem[] = [
  {
    icon: <CheckCircle className="w-5 h-5 text-cyan-400" />,
    value: 150,
    suffix: "+",
    label: "Projects Delivered",
    description: "SaaS platforms, web systems, and custom apps",
  },
  {
    icon: <Smile className="w-5 h-5 text-blue-400" />,
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Exceptional ratings across global deliveries",
  },
  {
    icon: <ShieldAlert className="w-5 h-5 text-purple-400" />,
    value: 24,
    suffix: "/7",
    label: "Support Availability",
    description: "Direct connection with our development experts",
  },
  {
    icon: <Award className="w-5 h-5 text-emerald-400" />,
    value: 15,
    suffix: "+",
    label: "Technologies Mastered",
    description: "Modern tech stacks built for speed and security",
  },
];

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    const start = 0;
    const end = value;
    const totalFrames = Math.min(Math.floor(duration * 60), 120);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      // easeOutQuad easing
      const progress = frame / totalFrames;
      const easedProgress = progress * (2 - progress);
      
      setCount(Math.floor(easedProgress * (end - start) + start));

      if (frame === totalFrames) {
        clearInterval(counter);
        setCount(end);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  return (
    <section id="why-us" className="relative py-20 overflow-hidden border-y border-white/5 bg-cyber-950/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl relative overflow-hidden group"
            >
              {/* Card top flare border */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent group-hover:via-cyan-400/50 transition-all duration-500" />
              
              {/* Subtle background icon glow */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/[0.01] group-hover:bg-cyan-500/[0.02] blur-xl transition-all duration-500" />

              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
                  {stat.icon}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {stat.label}
                </span>
              </div>

              <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-2 text-slate-100 flex items-baseline">
                <Counter value={stat.value} />
                <span className="text-cyan-400">{stat.suffix}</span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
