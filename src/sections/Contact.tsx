"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import LeadForm from "@/components/LeadForm";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-brand-dark border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column - Contact Details */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between h-full lg:sticky lg:top-28">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-surface border border-brand-border text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-4"
              >
                Get In Touch
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white"
              >
                Let&apos;s Build Something Incredible Together.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-slate-300 text-sm leading-relaxed mb-10"
              >
                Whether you possess a fully detailed technical briefing document or just a raw initial concept spark — our engineering team is here to help you outline, design, and code it.
              </motion.p>

              {/* Quick Info Grid */}
              <div className="space-y-6">
                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-surface flex items-center justify-center border border-brand-border group-hover:border-brand-200 group-hover:bg-brand-cyan/10 transition-all duration-300 shadow-sm">
                    <Mail className="w-5 h-5 text-brand-cyan" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Email Inquiry</span>
                    <a href="mailto:hhmatrics@gmail.com" className="text-xs sm:text-sm font-bold text-white hover:text-brand-cyan transition-colors">
                      hhmatrics@gmail.com
                    </a>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-surface flex items-center justify-center border border-brand-border group-hover:border-brand-200 group-hover:bg-brand-cyan/10 transition-all duration-300 shadow-sm">
                    <MapPin className="w-5 h-5 text-brand-cyan" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Location Office</span>
                    <span className="text-xs sm:text-sm font-bold text-white">
                      Surat, Gujarat, India
                    </span>
                  </div>
                </motion.div>

                {/* Response Guarantee */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-surface flex items-center justify-center border border-brand-border group-hover:border-brand-200 group-hover:bg-brand-cyan/10 transition-all duration-300 shadow-sm">
                    <Clock className="w-5 h-5 text-brand-cyan" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Response Speed</span>
                    <span className="text-xs sm:text-sm font-bold text-white">
                      Guaranteed within 24 hours
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Shield tag guarantee */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-12 hidden lg:flex items-center gap-2.5 p-4 rounded-2xl bg-brand-surface border border-brand-border shadow-sm"
            >
              <ShieldCheck className="w-5 h-5 text-brand-cyan shrink-0" />
              <p className="text-[10px] text-slate-300 leading-normal font-medium">
                Your data is fully encrypted. All inquiries remain strictly confidential under non-disclosure agreements.
              </p>
            </motion.div>
          </div>

          {/* Right Column - Premium Lead Briefing Form */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <LeadForm />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
