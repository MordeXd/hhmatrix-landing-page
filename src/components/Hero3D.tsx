"use client";

import { motion } from "framer-motion";

export default function Hero3D() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Abstract Corporate Graphic */}
      <div className="relative w-72 h-72 sm:w-96 sm:h-96">
        {/* Decorative Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-brand-border border-dashed"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute inset-8 rounded-full border border-brand-border/50"
        />
        
        {/* Floating Cards */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 -left-10 bg-brand-surface p-4 rounded-xl shadow-lg border border-brand-border/50 backdrop-blur-sm z-20 hidden sm:block"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-cyan/20 flex items-center justify-center">
              <div className="w-4 h-4 text-brand-cyan">📈</div>
            </div>
            <div>
              <div className="h-2 w-16 bg-brand-border rounded-full mb-2"></div>
              <div className="h-2 w-10 bg-brand-surface rounded-full"></div>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-10 -right-10 bg-brand-surface p-4 rounded-xl shadow-lg border border-brand-border/50 backdrop-blur-sm z-20 hidden sm:block"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-pink/20 flex items-center justify-center">
              <div className="w-4 h-4 text-brand-pink">✓</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100">Deployed</div>
              <div className="text-[10px] text-slate-400">0 ms latency</div>
            </div>
          </div>
        </motion.div>

        {/* Center Glowing Element */}
        <div className="absolute inset-16 bg-gradient-brand rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(0,255,255,0.4)] animate-glow-pulse">
           <div className="w-full h-full bg-brand-dark/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
              <span className="text-4xl">⚡</span>
           </div>
        </div>
      </div>
    </div>
  );
}
