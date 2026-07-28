"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Coffee, Sparkles } from "lucide-react";

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20 overflow-hidden bg-[#050505] w-full">
      {/* Background Ambient Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#0070f3]/20 to-[#8b5cf6]/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-[#00d2ff]/10 blur-[90px] rounded-full pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-16 z-10">
        
        {/* Left Text content */}
        <div className="flex-1 text-center lg:text-left max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glassmorphism border border-white/5 mb-8 text-xs font-semibold tracking-wider text-white/80"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8b5cf6] animate-pulse" />
            AGENCY-LEVEL EXPERIENCES FOR LOCAL BRANDS
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-gradient mb-8"
          >
            Websites That Turn <br />
            <span className="text-gradient-purple">Local Businesses</span> <br />
            Into Brands.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-[#a0a0a0] leading-relaxed max-w-xl mb-10 mx-auto lg:mx-0"
          >
            I build premium, high-performance web experiences that help cafés, salons, restaurants, and local services attract more customers, command premium pricing, and scale their online presence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={() => handleScroll("work")}
              className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-colors duration-200 flex items-center justify-center gap-2 group cursor-pointer"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScroll("contact")}
              className="w-full sm:w-auto px-8 py-4 bg-[#111111] hover:bg-[#181818] text-white font-semibold rounded-full border border-white/10 transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              Start Your Project
            </button>
          </motion.div>
        </div>

        {/* Right Floating Mockups */}
        <div className="flex-1 w-full relative flex items-center justify-center min-h-[400px] lg:min-h-[500px]">
          {/* Card Mockup 1: Caffè Nuvo */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: -6 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ rotate: -2, y: -10, zIndex: 30 }}
            className="absolute w-[280px] sm:w-[350px] aspect-[4/3] rounded-2xl glassmorphism-premium border border-white/10 p-4 shadow-2xl cursor-pointer left-[10%] sm:left-[5%] md:left-[10%] top-[10%] z-15 group"
            onClick={() => handleScroll("work-cafe")}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="text-[10px] text-white/30 font-mono">caffenuvo.com</div>
            </div>
            <div className="relative h-[80%] rounded-lg overflow-hidden bg-[#181818] flex flex-col justify-between p-4 group-hover:border-white/20 border border-transparent transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <Coffee className="w-8 h-8 text-amber-500/80 mb-2" />
                  <h3 className="font-bold text-lg text-white">Caffè Nuvo</h3>
                  <p className="text-[10px] text-white/50">Luxury Espresso & Bakery</p>
                </div>
                <div className="bg-green-500/10 text-green-400 border border-green-500/20 text-[9px] px-2 py-0.5 rounded-full font-mono">
                  100% SEO
                </div>
              </div>
              <div className="flex justify-between items-end border-t border-white/5 pt-3">
                <span className="text-[11px] text-[#0070f3] font-semibold">View Case Study &rarr;</span>
                <span className="text-[9px] text-white/30 font-mono">NEXTJS / SANITY</span>
              </div>
            </div>
          </motion.div>

          {/* Card Mockup 2: L'Aura Salon */}
          <motion.div
            initial={{ opacity: 0, x: 80, rotate: 12 }}
            animate={{ opacity: 1, x: 50, rotate: 6 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ rotate: 2, y: -10, zIndex: 30 }}
            className="absolute w-[280px] sm:w-[350px] aspect-[4/3] rounded-2xl glassmorphism-premium border border-white/10 p-4 shadow-2xl cursor-pointer right-[10%] sm:right-[5%] md:right-[10%] top-[40%] sm:top-[35%] z-20 group"
            onClick={() => handleScroll("work-salon")}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="text-[10px] text-white/30 font-mono">laurasalon.com</div>
            </div>
            <div className="relative h-[80%] rounded-lg overflow-hidden bg-[#181818] flex flex-col justify-between p-4 group-hover:border-white/20 border border-transparent transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <Sparkles className="w-8 h-8 text-fuchsia-400/80 mb-2" />
                  <h3 className="font-bold text-lg text-white">L'Aura Salon</h3>
                  <p className="text-[10px] text-white/50">Premium Spa & Aesthetic Lounge</p>
                </div>
                <div className="bg-green-500/10 text-green-400 border border-green-500/20 text-[9px] px-2 py-0.5 rounded-full font-mono">
                  99 Perf
                </div>
              </div>
              <div className="flex justify-between items-end border-t border-white/5 pt-3">
                <span className="text-[11px] text-[#8b5cf6] font-semibold">View Case Study &rarr;</span>
                <span className="text-[9px] text-white/30 font-mono">NEXTJS / SUPABASE</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
