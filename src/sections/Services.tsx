"use client";

import { motion } from "framer-motion";
import { 
  Globe, 
  Smartphone, 
  Layers, 
  Cpu, 
  Palette, 
  Compass, 
  ArrowUpRight 
} from "lucide-react";

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  price: string;
  description: string;
  features: string[];
}

const servicesData: ServiceItem[] = [
  {
    id: "web-development",
    icon: <Globe className="w-6 h-6 text-cyan-400" />,
    title: "Web Development",
    price: "₹10,000",
    description: "Launch static brand portfolios or complex scalable platforms built to convert, optimized with high-performance metrics and search positioning.",
    features: ["Next.js & React Core", "Custom CMS Integrations", "Advanced SEO Optimization"],
  },
  {
    id: "app-development",
    icon: <Smartphone className="w-6 h-6 text-blue-400" />,
    title: "App Development",
    price: "₹25,000",
    description: "Immersive hybrid mobile interfaces deployed across Android and iOS ecosystems. Optimized for smooth native performance and push telemetry.",
    features: ["Cross-Platform Capabilities", "Backend Cloud Integrations", "Secure Payment Systems"],
  },
  {
    id: "3d-development",
    icon: <Layers className="w-6 h-6 text-purple-400" />,
    title: "3D Digital Experiences",
    price: "₹35,000",
    description: "Break screen boundaries. Create luxury digital environments, interactive configurators, and 3D landing elements that arrest scrolling.",
    features: ["WebGL & Three.js", "Immersive Physics Engine", "Luxury Product Showrooms"],
  },
  {
    id: "custom-software",
    icon: <Cpu className="w-6 h-6 text-emerald-400" />,
    title: "Custom Software",
    price: "₹25,000",
    description: "Replace generic solutions with bespoke software. High-performance databases, custom CRMs, internal admin trackers, and task automations.",
    features: ["Bespoke Logic Architectures", "Secure API Management", "Intelligent Automation Tools"],
  },
  {
    id: "uiux-design",
    icon: <Palette className="w-6 h-6 text-amber-400" />,
    title: "UI / UX Design",
    price: "₹5,000",
    description: "Great layout design goes beyond pixels. Establish comprehensive design languages, interactive wireframes, and scalable component guides.",
    features: ["Detailed Wireframing", "Custom Design Systems", "Developer-Friendly Handoffs"],
  },
  {
    id: "tech-consulting",
    icon: <Compass className="w-6 h-6 text-rose-400" />,
    title: "Tech Consulting",
    price: "₹3,000/hr",
    description: "Consult before coding. Safeguard budgets, establish tech roadmaps, outline backend structures, and solidify product growth vectors.",
    features: ["Detailed Architecture Outlines", "Product Direction Guides", "Scalability Consultations"],
  },
];

export default function Services() {
  const handleServiceClick = (serviceTitle: string) => {
    // Scroll to contact form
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

      // Find the dropdown element and select the service
      setTimeout(() => {
        const selectElement = document.getElementById("service-select") as HTMLSelectElement;
        if (selectElement) {
          selectElement.value = serviceTitle;
          // Dispatch native change event so React Hook Form registers it
          selectElement.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }, 800);
    }
  };

  return (
    <section id="services" className="relative py-28 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[30%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] left-[-15%] w-[35rem] h-[35rem] rounded-full bg-purple-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: "2s" }} />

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
            Our Ecosystem
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-slate-100"
          >
            Premium Digital Solutions Built for Growth
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
          >
            We combine strategic product design with elite development principles to deliver fast, highly secure, and visually breathtaking digital assets.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden h-full border border-white/5 hover:border-cyan-500/20"
            >
              {/* Top gradient glowing border */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent group-hover:via-cyan-400/40 transition-all duration-500" />
              
              <div>
                {/* Header Icon + Price */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-cyan-500/10 group-hover:scale-105 transition-all duration-300">
                    {service.icon}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-semibold block uppercase tracking-wider">Starting from</span>
                    <span className="text-sm font-heading font-bold text-cyan-400">{service.price}</span>
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="font-heading text-xl font-bold tracking-tight mb-4 text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-slate-400 text-xs sm:text-sm font-normal leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 mb-8">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-300 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-glow-cyan" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleServiceClick(service.title)}
                className="w-full py-3 rounded-xl border border-white/5 bg-white/[0.02] group-hover:border-cyan-500/20 group-hover:bg-cyan-500/5 text-xs font-semibold text-slate-300 group-hover:text-slate-100 transition-all duration-300 flex items-center justify-center gap-1.5"
              >
                Explore Service
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
