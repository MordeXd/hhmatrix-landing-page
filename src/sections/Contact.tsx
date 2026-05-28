"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import LeadForm from "@/components/LeadForm";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-cyber-950/40">
      {/* Dynamic Glowing Accents */}
      <div className="absolute top-[20%] left-[-15%] w-[40rem] h-[40rem] rounded-full bg-cyan-600/5 blur-[130px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-15%] w-[35rem] h-[35rem] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: "2.5s" }} />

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
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4"
              >
                Get In Touch
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-slate-100"
              >
                Let&apos;s Build Something Incredible Together.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-slate-400 text-sm leading-relaxed mb-10"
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
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-cyan-500/20 group-hover:bg-cyan-500/5 transition-all duration-300">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Email Inquiry</span>
                    <a href="mailto:hello@hhmatrics.com" className="text-xs sm:text-sm font-bold text-slate-200 hover:text-cyan-400 transition-colors">
                      hello@hhmatrics.com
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
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-blue-500/20 group-hover:bg-blue-500/5 transition-all duration-300">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Location Office</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-200">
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
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-emerald-500/20 group-hover:bg-emerald-500/5 transition-all duration-300">
                    <Clock className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Response Speed</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-200">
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
              className="mt-12 hidden lg:flex items-center gap-2.5 p-4 rounded-2xl bg-white/[0.01] border border-white/5"
            >
              <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
              <p className="text-[10px] text-slate-400 leading-normal font-medium">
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
