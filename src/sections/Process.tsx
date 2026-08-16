"use client";

import { motion } from "framer-motion";
import { 
  Eye, 
  Map, 
  Layout, 
  Terminal, 
  ShieldCheck, 
  Rocket 
} from "lucide-react";

interface StepItem {
  number: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}

const stepsData: StepItem[] = [
  {
    number: "01",
    icon: <Eye className="w-5 h-5 text-brand-cyan" />,
    title: "Discovery Phase",
    subtitle: "Auditing & Requirements",
    description: "We dive deep into your company ecosystem, identify conversion gaps, analyze competitors, and map out exactly what is required to win.",
  },
  {
    number: "02",
    icon: <Map className="w-5 h-5 text-brand-cyan" />,
    title: "Strategic Planning",
    subtitle: "Roadmap & Tech-Stack Selection",
    description: "We establish a rigid development calendar, detail technical systems blueprints, design backend schemas, and select the optimal modern stack.",
  },
  {
    number: "03",
    icon: <Layout className="w-5 h-5 text-brand-cyan" />,
    title: "Interactive UI/UX Design",
    subtitle: "High-Fidelity Wireframes",
    description: "We craft immersive, custom high-fidelity visual mockups, construct cohesive design components libraries, and wireframe client flows.",
  },
  {
    number: "04",
    icon: <Terminal className="w-5 h-5 text-brand-cyan" />,
    title: "Full-Stack Development",
    subtitle: "Clean Code & System Assembly",
    description: "Our senior software engineering group develops clean, scalable TypeScript/Next.js code matching all responsive layout requirements.",
  },
  {
    number: "05",
    icon: <ShieldCheck className="w-5 h-5 text-brand-cyan" />,
    title: "Quality Assurance & Testing",
    subtitle: "Rigorous Audits & Speed Tuning",
    description: "We conduct detailed cross-browser capability tests, load assessment runs, responsive layout audits, and perform fine-grained SEO checks.",
  },
  {
    number: "06",
    icon: <Rocket className="w-5 h-5 text-brand-cyan" />,
    title: "Production Launch",
    subtitle: "Cloud Deploys & Indexing",
    description: "We coordinate secure, cloud deployments on AWS EC2 or modern edge networks, set up automated daily backup scripts, and index with search engines.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 overflow-hidden bg-brand-dark border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-surface border border-brand-border text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-4"
          >
            Our Methodology
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white"
          >
            From Concept to Market Impact
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 text-sm sm:text-base leading-relaxed"
          >
            A systematic, collaborative six-step engineering workflow designed to minimize project risk, preserve deadlines, and deliver flawless results.
          </motion.p>
        </div>

        {/* Timeline container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Vertical connecting Line for desktop */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-[1px] bg-brand-border hidden md:block" />

          <div className="space-y-16 md:space-y-24">
            {stepsData.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center gap-8 relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Step Card Side */}
                  <div className="w-full md:w-1/2 flex justify-center md:justify-end group">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className={`w-full max-w-[440px] clean-card bg-brand-surface p-6 sm:p-8 rounded-3xl border border-brand-border relative overflow-hidden text-left hover:border-brand-200 transition-all duration-300 ${
                        isEven ? "md:text-left" : "md:text-right"
                      }`}
                    >
                      <div className={`flex items-center gap-3 mb-4 ${isEven ? "justify-start" : "justify-start md:justify-end"}`}>
                        <div className="w-9 h-9 rounded-xl bg-brand-cyan/10 flex items-center justify-center">
                          {step.icon}
                        </div>
                        <div>
                          <span className="text-[10px] text-brand-cyan font-bold block tracking-wider uppercase">
                            {step.subtitle}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight mb-3 text-white group-hover:text-brand-cyan transition-colors">
                        {step.title}
                      </h3>

                      <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Desktop Central glowing node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center z-10 hidden md:flex shadow-sm">
                    <span className="text-[11px] font-bold text-brand-cyan font-heading">
                      {step.number}
                    </span>
                  </div>

                  {/* Empty side placeholder to balance desktop layout */}
                  <div className="w-full md:w-1/2 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
