"use client";

import Image from "next/image";
import { Mail, MapPin, Github, Linkedin, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetEl = document.getElementById(href.replace("#", ""));
    if (targetEl) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetEl.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative bg-cyber-950 border-t border-white/5 pt-20 pb-8 overflow-hidden">
      {/* Decorative top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />

      {/* Background radial overlays */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-cyan-600/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 items-start">
          {/* Logo & Agency Mission */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <a href="#" className="flex items-center gap-2 mb-6 focus:outline-none">
              <div className="relative w-10 h-10 overflow-hidden rounded-lg border border-white/10 p-1 bg-cyber-950">
                <Image
                  src="/logo-Photoroom.png"
                  alt="HHMATRICS Logo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <span className="font-heading font-bold text-xl tracking-wider text-slate-100">
                HHMATRICS
              </span>
            </a>
            <p className="text-slate-400 text-xs sm:text-sm font-normal leading-relaxed mb-6 max-w-sm">
              HHMATRICS is a global-standard digital solutions company building high-performance web applications, hybrid mobile systems, immersive WebGL environments, and business automation software.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/5 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-300"
                aria-label="GitHub Link"
              >
                <Github className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/5 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn Link"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/5 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-300"
                aria-label="Twitter Link"
              >
                <Twitter className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/5 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-300"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 text-left">
            <h4 className="font-heading text-sm font-bold text-slate-200 uppercase tracking-widest mb-6">
              Navigation
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  onClick={(e) => handleNavClick(e, "#why-us")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  onClick={(e) => handleNavClick(e, "#portfolio")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Featured Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => handleNavClick(e, "#process")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Work Methodology
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  onClick={(e) => handleNavClick(e, "#pricing")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Pricing Table
                </a>
              </li>
            </ul>
          </div>

          {/* Services Category */}
          <div className="lg:col-span-3 text-left">
            <h4 className="font-heading text-sm font-bold text-slate-200 uppercase tracking-widest mb-6">
              Ecosystem
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Web Development Services
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Mobile Application Builds
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Immersive 3D Experiences
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Custom Software Development
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  UI / UX Interaction Designs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 text-left">
            <h4 className="font-heading text-sm font-bold text-slate-200 uppercase tracking-widest mb-6">
              Contact Channels
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                  <Mail className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wide">Write to email</span>
                  <a href="mailto:hello@hhmatrics.com" className="text-xs text-slate-300 hover:text-cyan-400 transition-colors">
                    hello@hhmatrics.com
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wide">Office Address</span>
                  <span className="text-xs text-slate-300">
                    Surat, Gujarat, India
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright section */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/5 pt-8 text-slate-500 text-xs font-medium gap-4">
          <p className="text-center sm:text-left">
            &copy; 2026 HHMATRICS. All rights reserved.
          </p>
          <div className="flex gap-6 items-center">
            <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-slate-300 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
