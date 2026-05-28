"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Calendar, Sparkles } from "lucide-react";

interface PlanTier {
  name: string;
  price: string;
  delivery: string;
  isPopular?: boolean;
  features: string[];
  bestFor: string;
}

interface ServicePricing {
  serviceName: string;
  plans: {
    Basic: PlanTier;
    Plus: PlanTier;
    Pro: PlanTier;
  };
}

const pricingData: Record<string, ServicePricing> = {
  web: {
    serviceName: "Web Development",
    plans: {
      Basic: {
        name: "Basic Web",
        price: "₹10,000",
        delivery: "~2-3 weeks",
        bestFor: "Personal websites, portfolios, local businesses",
        features: [
          "Up to 5 pages",
          "Standard responsive design",
          "Basic SEO optimization",
          "Contact & Inquiry Forms",
          "🎁 Complimentary 1-Year Hosting",
          "1 Support / Year",
        ],
      },
      Plus: {
        name: "Plus Web",
        price: "₹30,000",
        delivery: "~4-6 weeks",
        isPopular: true,
        bestFor: "Small-to-mid businesses needing a blog, CMS, or content-rich site",
        features: [
          "Up to 10 pages",
          "Custom UI design",
          "Blog / Admin Panel (CMS)",
          "Full SEO Optimization",
          "Contact & Inquiry Forms",
          "Social Media Integrations",
          "🎁 Complimentary 1-Year Hosting",
          "2 Supports / Year",
        ],
      },
      Pro: {
        name: "Pro Web",
        price: "₹60,000+",
        delivery: "~8-12 weeks",
        bestFor: "Platforms, SaaS products, enterprise-grade websites",
        features: [
          "Unlimited pages",
          "Advanced custom UI/UX design",
          "Blog / Admin Panel (CMS)",
          "Full SEO & Security Audits",
          "Scalable Architecture",
          "Admin Dashboard & APIs",
          "🎁 Complimentary 1-Year Hosting",
          "4 Supports / Year",
        ],
      },
    },
  },
  app: {
    serviceName: "App Development",
    plans: {
      Basic: {
        name: "Basic App",
        price: "₹25,000",
        delivery: "~3-5 weeks",
        bestFor: "MVP or proof-of-concept apps for a single platform",
        features: [
          "Single Platform (Android or iOS)",
          "Standard responsive UI",
          "Basic API integration",
          "Standard security layers",
          "🎁 Complimentary 1-Year Hosting",
          "1 Support / Year",
        ],
      },
      Plus: {
        name: "Plus App",
        price: "₹55,000",
        delivery: "~6-10 weeks",
        isPopular: true,
        bestFor: "Consumer apps needing cross-platform reach and backend",
        features: [
          "Android + iOS (Cross-Platform)",
          "Better, modern UI/UX design",
          "User Authentication system",
          "Full Backend API integration",
          "Push Notifications integration",
          "Basic Analytics metrics",
          "🎁 Complimentary 1-Year Hosting",
          "2 Supports / Year",
        ],
      },
      Pro: {
        name: "Pro App",
        price: "₹1,20,000+",
        delivery: "~12-16 weeks",
        bestFor: "Full-scale product apps with payments, dashboards, and advanced flows",
        features: [
          "Android + iOS (Cross-Platform)",
          "Fully Custom Premium UI/UX",
          "User Authentication & Roles",
          "Full Backend API integration",
          "Push Notifications & Analytics",
          "Admin Control Dashboard",
          "Secure Payment Gateway",
          "Advanced performance tuning",
          "🎁 Complimentary 1-Year Hosting",
          "4 Supports / Year",
        ],
      },
    },
  },
  "3d": {
    serviceName: "3D Development",
    plans: {
      Basic: {
        name: "Basic 3D",
        price: "₹35,000",
        delivery: "~3-4 weeks",
        bestFor: "Product landing pages with a 'wow' factor",
        features: [
          "Basic interactive 3D sections",
          "Interactive Product Showcase",
          "Fluid scroll animations",
          "WebGL / Canvas rendering",
          "🎁 Complimentary 1-Year Hosting",
          "1 Support / Year",
        ],
      },
      Plus: {
        name: "Plus 3D",
        price: "₹75,000+",
        delivery: "~6-8 weeks",
        isPopular: true,
        bestFor: "Brand websites needing premium visual storytelling",
        features: [
          "Multiple interactive 3D sections",
          "Interactive Product Showcase",
          "Fluid scroll animations",
          "Product Interactions controls",
          "Advanced Visual Effects",
          "🎁 Complimentary 1-Year Hosting",
          "2 Supports / Year",
        ],
      },
      Pro: {
        name: "Pro 3D",
        price: "₹1,50,000+",
        delivery: "~10-14 weeks",
        bestFor: "Luxury brands, product configurators, immersive showrooms",
        features: [
          "Full immersive experience",
          "Interactive Product Showcase",
          "Fluid scroll animations",
          "Product Interactions controls",
          "Advanced Visual Effects",
          "Custom animated workflow",
          "Advanced interactions & physics",
          "🎁 Complimentary 1-Year Hosting",
          "4 Supports / Year",
        ],
      },
    },
  },
  software: {
    serviceName: "Custom Software",
    plans: {
      Basic: {
        name: "Basic Software",
        price: "₹25,000",
        delivery: "~3-4 weeks",
        bestFor: "Internal admin tools, simple trackers, small dashboards",
        features: [
          "Small dashboard / tracker tool",
          "Core business logic modules",
          "Database integration setup",
          "Clean administration controls",
          "🎁 Complimentary 1-Year Hosting",
          "1 Support / Year",
        ],
      },
      Plus: {
        name: "Plus Software",
        price: "₹50,000+",
        delivery: "~6-10 weeks",
        isPopular: true,
        bestFor: "CRMs, inventory systems, team management tools",
        features: [
          "Medium CRM / business system",
          "Core business logic modules",
          "Database integration setup",
          "Interactive Reports & Analytics",
          "User Roles & Permissions system",
          "Workflow Automation tools",
          "🎁 Complimentary 1-Year Hosting",
          "2 Supports / Year",
        ],
      },
      Pro: {
        name: "Pro Software",
        price: "Custom Quote",
        delivery: "Discussed at brief",
        bestFor: "Enterprise-grade business platforms with custom workflows",
        features: [
          "Full enterprise business software",
          "Core business logic modules",
          "Database integration setup",
          "Advanced Reports & Analytics",
          "User Roles & Permissions system",
          "Workflow Automation tools",
          "Secure API Integrations",
          "Advanced Workflows engines",
          "Enterprise Security layers",
          "🎁 Complimentary 1-Year Hosting",
          "4 Supports / Year",
        ],
      },
    },
  },
  design: {
    serviceName: "UI / UX Design",
    plans: {
      Basic: {
        name: "Basic Design",
        price: "₹5,000",
        delivery: "~1 week",
        bestFor: "Early-stage validation, concept exploration",
        features: [
          "Wireframe systems blueprinting",
          "Basic UI Screen Designs",
          "Clean design layout spacing",
          "Figma source delivery files",
          "1 Support / Year",
        ],
      },
      Plus: {
        name: "Plus Design",
        price: "₹25,000+",
        delivery: "~2-3 weeks",
        isPopular: true,
        bestFor: "Full product UI ready for development",
        features: [
          "Wireframe systems blueprinting",
          "Full Website / App Screen Designs",
          "UX Flow pathways testing",
          "Interactive Proto mockups",
          "Figma source delivery files",
          "2 Supports / Year",
        ],
      },
      Pro: {
        name: "Pro Design",
        price: "₹60,000+",
        delivery: "~4-6 weeks",
        bestFor: "Scalable design systems for growing product teams",
        features: [
          "Complete scalable product designs",
          "Wireframe systems blueprinting",
          "Cohesive UI Design System",
          "UX Flow pathways testing",
          "Interactive Proto mockups",
          "Developer handoff parameters",
          "4 Supports / Year",
        ],
      },
    },
  },
};

export default function Pricing() {
  const [activeTab, setActiveTab] = useState<string>("web");

  const handleSelectPlan = (serviceTitle: string, planTierName: string) => {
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

      // Find the input and dropdown elements to autofill
      setTimeout(() => {
        // Preselect Service Dropdown
        const selectElement = document.getElementById("service-select") as HTMLSelectElement;
        if (selectElement) {
          selectElement.value = serviceTitle;
          selectElement.dispatchEvent(new Event("change", { bubbles: true }));
        }

        // Prefill Message details context
        const detailsElement = document.getElementById("details-textarea") as HTMLTextAreaElement;
        if (detailsElement) {
          detailsElement.value = `Hello HHMATRICS! I am interested in your "${serviceTitle}" service, specifically the "${planTierName}" plan package package. Please reach out to discuss my project requirements.`;
          detailsElement.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }, 800);
    }
  };

  const activeService = pricingData[activeTab];

  return (
    <section id="pricing" className="relative py-28 overflow-hidden">
      {/* Background radial glares */}
      <div className="absolute top-[30%] left-[-15%] w-[40rem] h-[40rem] rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-purple-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            Pricing Preview
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-slate-100"
          >
            Transparent Tier Packages
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-sm leading-relaxed"
          >
            Choose the package best suited for your business scale, or request a custom quote for complex software systems.
          </motion.p>
        </div>

        {/* Dynamic Service Switcher Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-4xl mx-auto">
          {Object.entries(pricingData).map(([key, item]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-6 py-3 rounded-xl font-semibold text-xs tracking-wider uppercase transition-all duration-300 ${
                activeTab === key
                  ? "bg-gradient-to-tr from-cyan-500 to-blue-500 text-white shadow-cyan-glow scale-105"
                  : "bg-white/5 border border-white/5 text-slate-400 hover:text-slate-100 hover:border-white/10"
              }`}
            >
              {item.serviceName}
            </button>
          ))}
        </div>

        {/* Pricing Cards Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          <AnimatePresence mode="wait">
            {Object.entries(activeService.plans).map(([tierKey, plan]) => (
              <motion.div
                key={`${activeTab}-${tierKey}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className={`glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 border h-full ${
                  plan.isPopular
                    ? "border-cyan-500/40 bg-cyber-900/60 shadow-[0_15px_40px_rgba(6,182,212,0.15)] scale-[1.03] z-10"
                    : "border-white/5 hover:border-white/15 shadow-2xl"
                }`}
              >
                {/* Popularity Banner Tag */}
                {plan.isPopular && (
                  <div className="absolute top-0 right-0 py-1.5 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-bl-2xl text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1 shadow-glow-cyan">
                    <Sparkles className="w-3 h-3 animate-spin-slow" />
                    Most Popular
                  </div>
                )}

                {/* Top hairline flare border */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

                <div>
                  {/* Tier Label + Subtext */}
                  <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                    {tierKey} Package
                  </span>
                  <h3 className="font-heading text-2xl font-bold tracking-tight mb-2 text-slate-100">
                    {plan.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-normal leading-relaxed mb-6">
                    {plan.bestFor}
                  </p>

                  {/* Pricing details */}
                  <div className="flex items-baseline gap-1.5 mb-6 border-b border-white/5 pb-6">
                    <span className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-100">
                      {plan.price}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">starting</span>
                  </div>

                  {/* Delivery Timeline info */}
                  <div className="flex items-center gap-2 mb-6 px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-slate-300 text-xs font-semibold">
                    <Calendar className="w-4 h-4 text-cyan-400 shrink-0" />
                    Delivery Timeline: {plan.delivery}
                  </div>

                  {/* Features list */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300 font-medium leading-tight">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Select Plan Trigger Button */}
                <button
                  onClick={() => handleSelectPlan(activeService.serviceName, plan.name)}
                  className={`w-full py-4 rounded-2xl text-xs font-bold tracking-wide transition-all duration-300 ${
                    plan.isPopular
                      ? "btn-cyber-primary shadow-cyan-glow"
                      : "btn-cyber-secondary border-white/10"
                  }`}
                >
                  Select Plan
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
