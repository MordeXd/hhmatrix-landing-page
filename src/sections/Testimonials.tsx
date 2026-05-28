"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  stars: number;
  avatarChar: string;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    name: "Vikram Mehta",
    role: "Founding Partner",
    company: "Aetheria Trade",
    text: "HHMATRICS designed and engineered our trading platform ahead of schedule. The direct communication with developers made revisions incredibly fast and hassle-free.",
    stars: 5,
    avatarChar: "V",
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Product Lead",
    company: "Veridian Motors",
    text: "The 3D configurator they built for our product lineup is a work of art. Our site visitor session duration doubled, and conversions increased by 40% in two weeks.",
    stars: 5,
    avatarChar: "S",
  },
  {
    id: 3,
    name: "Rajesh K Patel",
    role: "Chief of Operations",
    company: "Nexus Supply Chain",
    text: "We replaced our messy spreadsheets with a custom ERP system engineered by their team. Complete business logic, flawless permissions, and great speed. Strongly recommended.",
    stars: 5,
    avatarChar: "R",
  },
  {
    id: 4,
    name: "David Chen",
    role: "CTO",
    company: "Chronos Delivery",
    text: "Exceptional mobile app developers. The offline-first architecture they set up is highly reliable and handles sync flawlessly even on low connectivity routes.",
    stars: 5,
    avatarChar: "D",
  },
  {
    id: 5,
    name: "Elena Rostova",
    role: "Founder",
    company: "Solis Agency",
    text: "Their wireframing and design layouts are outstanding. They delivered a fully scalable design system in Figma that integrates perfectly with our internal codes.",
    stars: 5,
    avatarChar: "E",
  },
  {
    id: 6,
    name: "Manish Shah",
    role: "Director",
    company: "Glow Tech",
    text: "We were skeptical about 1-year free hosting, but they delivered enterprise-grade speed with daily backup configurations. Post-launch support is highly active.",
    stars: 5,
    avatarChar: "M",
  },
];

export default function Testimonials() {
  // Split data into two rows for dynamic multi-directional marquees
  const firstRow = testimonialsData.slice(0, 3);
  const secondRow = testimonialsData.slice(3, 6);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[30%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: "2.5s" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-16 text-center">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            Client Reviews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-slate-100"
          >
            What Our Partners Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-sm leading-relaxed"
          >
            We prioritize long-term partner relationships by engineering high-converting platforms and maintaining high standards.
          </motion.p>
        </div>
      </div>

      {/* Marquee Row 1 - Slides Left */}
      <div className="w-full flex overflow-hidden select-none mb-6 relative">
        {/* Shadow overlays for smooth edge fading */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-cyber-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-cyber-950 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 animate-marquee-left shrink-0 py-4">
          {[...firstRow, ...firstRow, ...firstRow].map((item, index) => (
            <div
              key={index}
              className="w-[280px] sm:w-[360px] glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between shrink-0 hover:border-cyan-500/20 hover:scale-[1.01] transition-all duration-300 relative group"
            >
              {/* Card top shine */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent group-hover:via-cyan-400/30 transition-all duration-500" />

              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(item.stars)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
                  ))}
                </div>
                {/* Testimonial body */}
                <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed mb-6">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              {/* Client info */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center font-heading font-bold text-cyan-400 text-sm border border-cyan-500/25 shrink-0">
                  {item.avatarChar}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-200">{item.name}</div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">
                    {item.role} &middot; <span className="text-cyan-400">{item.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 - Slides Right */}
      <div className="w-full flex overflow-hidden select-none relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-cyber-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-cyber-950 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 animate-marquee-right shrink-0 py-4">
          {[...secondRow, ...secondRow, ...secondRow].map((item, index) => (
            <div
              key={index}
              className="w-[280px] sm:w-[360px] glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between shrink-0 hover:border-cyan-500/20 hover:scale-[1.01] transition-all duration-300 relative group"
            >
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent group-hover:via-cyan-400/30 transition-all duration-500" />

              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(item.stars)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
                  ))}
                </div>
                <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed mb-6">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center font-heading font-bold text-blue-400 text-sm border border-blue-500/25 shrink-0">
                  {item.avatarChar}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-200">{item.name}</div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">
                    {item.role} &middot; <span className="text-blue-400">{item.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Animations CSS */}
      <style jsx global>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-33.333% - 8px)); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(calc(-33.333% - 8px)); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 25s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 25s linear infinite;
        }
        .animate-marquee-left:hover,
        .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
