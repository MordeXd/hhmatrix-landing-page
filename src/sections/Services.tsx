"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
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
    icon: <Globe className="w-12 h-12 text-brand-cyan" />,
    title: "Web Platforms",
    price: "₹10,000",
    description: "Launch static brand portfolios or complex scalable platforms built to convert, optimized with high-performance metrics.",
    features: ["Next.js Core", "Custom CMS", "SEO Optimized"],
  },
  {
    id: "app-development",
    icon: <Smartphone className="w-12 h-12 text-brand-pink" />,
    title: "Mobile iOS / Android",
    price: "₹25,000",
    description: "Immersive hybrid mobile interfaces deployed across Android and iOS ecosystems. Optimized for smooth native performance.",
    features: ["Cross-Platform", "Backend Cloud", "Secure Payments"],
  },
  {
    id: "3d-development",
    icon: <Layers className="w-12 h-12 text-brand-cyan" />,
    title: "3D Digital Environments",
    price: "₹35,000",
    description: "Break screen boundaries. Create luxury digital environments, interactive configurators, and 3D landing elements.",
    features: ["WebGL & Three.js", "Immersive Physics", "Product Showrooms"],
  },
  {
    id: "custom-software",
    icon: <Cpu className="w-12 h-12 text-brand-pink" />,
    title: "Bespoke Architectures",
    price: "₹25,000",
    description: "Replace generic solutions with bespoke software. High-performance databases, CRMs, and internal automations.",
    features: ["Custom Logic", "API Management", "Intelligent Automation"],
  },
  {
    id: "uiux-design",
    icon: <Palette className="w-12 h-12 text-brand-cyan" />,
    title: "Interaction UI / UX",
    price: "₹5,000",
    description: "Establish comprehensive design languages, interactive wireframes, and scalable component guides.",
    features: ["Detailed Wireframing", "Design Systems", "Dev Handoffs"],
  },
  {
    id: "tech-consulting",
    icon: <Compass className="w-12 h-12 text-brand-pink" />,
    title: "Strategic Consulting",
    price: "₹3,000/hr",
    description: "Consult before coding. Safeguard budgets, establish tech roadmaps, and outline backend structures.",
    features: ["Architecture Guides", "Product Direction", "Scalability Planning"],
  },
];

export default function Services() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);

  const handleServiceClick = (serviceTitle: string) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const offset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top - document.body.getBoundingClientRect().top;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
      setTimeout(() => {
        const selectElement = document.getElementById("service-select") as HTMLSelectElement;
        if (selectElement) {
          selectElement.value = serviceTitle;
          selectElement.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }, 800);
    }
  };

  return (
    <section ref={targetRef} id="services" className="relative h-[400vh] bg-brand-surface">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Background glow effects */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-brand-cyan mix-blend-screen blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[50vw] h-[50vw] rounded-full bg-brand-pink mix-blend-screen blur-[150px]" />
        </div>

        {/* Horizontal scrolling track */}
        <motion.div style={{ x }} className="flex gap-12 pl-8 lg:pl-24 pr-[50vw] items-center">
          
          {/* Section Intro as the First Slide */}
          <div className="shrink-0 w-[85vw] max-w-md flex flex-col justify-center mr-8 lg:mr-16">
            <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
              OUR <br /> <span className="text-white">ECOSYSTEM</span>
            </h2>
            <p className="text-slate-300 font-light text-sm md:text-base leading-relaxed">
              Scroll to explore our out-of-the-box digital solutions. We don&apos;t just build websites; we engineer digital realities.
            </p>
          </div>
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="group relative w-[85vw] sm:w-[450px] h-[500px] shrink-0 rounded-[2rem] bg-brand-dark/40 backdrop-blur-xl border border-white/10 overflow-hidden flex flex-col justify-between p-10 hover:border-brand-cyan/50 transition-colors duration-500"
            >
              {/* Dynamic hover gradient background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-brand transition-opacity duration-700 pointer-events-none" />

              <div>
                <div className="mb-8 p-4 rounded-2xl bg-white/5 inline-flex backdrop-blur-md border border-white/10">
                  {service.icon}
                </div>
                <h3 className="font-heading text-3xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-light mb-6">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feat, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-widest font-bold text-brand-cyan px-2 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block mb-1">Starting at</span>
                  <span className="text-xl font-bold text-brand-pink">{service.price}</span>
                </div>
                <button
                  onClick={() => handleServiceClick(service.title)}
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-gradient-brand group-hover:border-transparent transition-all duration-300"
                >
                  <ArrowUpRight className="w-5 h-5 group-hover:text-brand-dark transition-colors" />
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
