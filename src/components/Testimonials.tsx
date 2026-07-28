"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "The brand image we gained from Aura Studio's work is immeasurable. Our customers constantly comment on how beautiful and responsive the site is. Table bookings grew overnight.",
      author: "Matteo Rossini",
      role: "Founder, Caffè Nuvo",
      rating: 5,
      project: "Artisan Bakery & Espresso Bar"
    },
    {
      quote: "Working with them was like hiring a top-tier digital agency. They took total ownership of our stylistic direction, stylist portfolios, and integrated a Supabase calendar that stylist team members love.",
      author: "Evelyn Laurent",
      role: "Managing Director, L'Aura Salon",
      rating: 5,
      project: "Premium Day Spa & Aesthetic Lounge"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-32 px-4 md:px-8 bg-[#050505] relative overflow-hidden w-full">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#8b5cf6]/5 to-[#0070f3]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-[#8b5cf6] uppercase mb-3 block">
            Endorsements
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Client Voices
          </h2>
        </div>

        {/* Carousel Content */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="glassmorphism-premium border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative w-full flex flex-col gap-6"
            >
              <Quote className="w-12 h-12 text-[#0070f3]/20 absolute top-6 right-8 pointer-events-none" />
              
              <div className="flex gap-1">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>

              <p className="text-lg md:text-xl text-neutral-200 leading-relaxed font-medium italic">
                "{testimonials[activeIndex].quote}"
              </p>

              <div className="flex flex-col md:flex-row md:items-center justify-between border-t border-white/5 pt-6 gap-4">
                <div>
                  <h4 className="font-bold text-white text-base">{testimonials[activeIndex].author}</h4>
                  <p className="text-xs text-neutral-400 font-medium mt-0.5">
                    {testimonials[activeIndex].role} &bull; <span className="text-[#0070f3]">{testimonials[activeIndex].project}</span>
                  </p>
                </div>
                
                {/* Arrow Controls */}
                <div className="flex gap-3">
                  <button
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full border border-white/10 hover:border-white/20 bg-neutral-900/50 hover:bg-neutral-900 flex items-center justify-center text-white transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-10 h-10 rounded-full border border-white/10 hover:border-white/20 bg-neutral-900/50 hover:bg-neutral-900 flex items-center justify-center text-white transition-all cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
