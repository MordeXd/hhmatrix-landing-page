"use client";

import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";
import Hero from "@/sections/Hero";
import Stats from "@/sections/Stats";
import Services from "@/sections/Services";
import WhyChooseUs from "@/sections/WhyChooseUs";
import Portfolio from "@/sections/Portfolio";
import Process from "@/sections/Process";
import Testimonials from "@/sections/Testimonials";
import Pricing from "@/sections/Pricing";
import Contact from "@/sections/Contact";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Sticky Top-level Blur Navigation Header */}
      <Navbar />

      {/* Floating Canvas Particles Layer */}
      <ParticleBackground />

      {/* Main Sections Stack */}
      <main>
        {/* Full-screen Cinematic Hero */}
        <Hero />

        {/* Stats CountUp Grid */}
        <Stats />

        {/* Dynamic Services Cards */}
        <Services />

        {/* Value Proposition Bento Grid */}
        <WhyChooseUs />

        {/* Horizontal Case Study Slider */}
        <Portfolio />

        {/* Animated Connected Process Timeline */}
        <Process />

        {/* Continuous Autoscroll Testimonials */}
        <Testimonials />

        {/* Interactive Price Switcher */}
        <Pricing />

        {/* Detailed Contact Brief Form */}
        <Contact />
      </main>

      {/* Floating Action WhatsApp Contact widget */}
      <FloatingWhatsApp />

      {/* Sleek Translucent Footer */}
      <Footer />
    </div>
  );
}
