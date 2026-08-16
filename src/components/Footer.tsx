"use client";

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
    <footer className="relative bg-brand-surface border-t border-brand-border pt-20 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 items-start">
          {/* Logo & Agency Mission */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <a href="#" className="flex items-center gap-2 mb-6 focus:outline-none">
              <div className="flex items-center text-2xl font-bold tracking-[0.2em]">
                <span className="text-brand-cyan">HH</span>
                <span className="text-brand-pink ml-1">M<span className="inline-block transform -rotate-12 px-0.5">Λ</span>TRICS</span>
              </div>
            </a>
            <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed mb-6 max-w-sm">
              HHMATRICS is a global-standard digital solutions company building high-performance web applications, hybrid mobile systems, immersive WebGL environments, and business automation software.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-brand-dark border border-brand-border hover:border-brand-200 hover:bg-brand-cyan/10 text-slate-300 hover:text-brand-cyan flex items-center justify-center transition-all duration-300"
                aria-label="GitHub Link"
              >
                <Github className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-brand-dark border border-brand-border hover:border-brand-200 hover:bg-brand-cyan/10 text-slate-300 hover:text-brand-cyan flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn Link"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-brand-dark border border-brand-border hover:border-brand-200 hover:bg-brand-cyan/10 text-slate-300 hover:text-brand-cyan flex items-center justify-center transition-all duration-300"
                aria-label="Twitter Link"
              >
                <Twitter className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-brand-dark border border-brand-border hover:border-brand-200 hover:bg-brand-cyan/10 text-slate-300 hover:text-brand-cyan flex items-center justify-center transition-all duration-300"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 text-left">
            <h4 className="font-heading text-sm font-bold text-white uppercase tracking-widest mb-6">
              Navigation
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  onClick={(e) => handleNavClick(e, "#why-us")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  onClick={(e) => handleNavClick(e, "#portfolio")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Featured Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => handleNavClick(e, "#process")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Work Methodology
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  onClick={(e) => handleNavClick(e, "#pricing")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Pricing Table
                </a>
              </li>
            </ul>
          </div>

          {/* Services Category */}
          <div className="lg:col-span-3 text-left">
            <h4 className="font-heading text-sm font-bold text-white uppercase tracking-widest mb-6">
              Ecosystem
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Web Development Services
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Mobile Application Builds
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Immersive 3D Experiences
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  Custom Software Development
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="text-xs sm:text-sm text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  UI / UX Interaction Designs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 text-left">
            <h4 className="font-heading text-sm font-bold text-white uppercase tracking-widest mb-6">
              Contact Channels
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-brand-cyan/10 flex items-center justify-center shrink-0 border border-brand-100">
                  <Mail className="w-4 h-4 text-brand-cyan" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wide">Write to email</span>
                  <a href="mailto:hhmatrics@gmail.com" className="text-xs text-slate-300 hover:text-brand-cyan transition-colors">
                    hhmatrics@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-brand-cyan/10 flex items-center justify-center shrink-0 border border-brand-100">
                  <MapPin className="w-4 h-4 text-brand-cyan" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wide">Office Address</span>
                  <span className="text-xs text-slate-300">
                    Surat, Gujarat, India
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright section */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-brand-border pt-8 text-slate-400 text-xs font-medium gap-4">
          <p className="text-center sm:text-left">
            &copy; 2026 HHMATRICS. All rights reserved.
          </p>
          <div className="flex gap-6 items-center">
            <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
