"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Sparkles } from "lucide-react";
import Link from "next/link";

export default function SalonCaseStudy() {
  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-24 px-4 md:px-8">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Navigation Breadcrumb */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white mb-12 transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        {/* Case Study Title */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono font-bold tracking-widest text-fuchsia-400 uppercase px-2.5 py-1 bg-fuchsia-500/10 rounded-full border border-fuchsia-500/20">
              Salon Case Study
            </span>
            <span className="text-neutral-500 text-xs font-mono flex items-center gap-1">
              <Clock className="w-3 h-3" /> 5 Weeks Duration
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6">
            MA The Family Saloon: Modern Hair & Grooming Portal.
          </h1>
          <p className="text-lg text-neutral-400 leading-relaxed max-w-3xl">
            A bespoke editorial branding project and booking web application that increased family styling utilization rates by 34% and average basket booking value by 18%.
          </p>
        </div>

        {/* Cinematic Large Banner */}
        <div className="aspect-[16/9] w-full rounded-3xl bg-gradient-to-br from-fuchsia-600/20 to-[#111111] border border-white/10 p-12 flex flex-col justify-between overflow-hidden relative mb-20 shadow-2xl">
          <div className="absolute inset-0 bg-[#0d0d0d] m-6 rounded-2xl border border-white/5 p-8 flex flex-col justify-between shadow-inner">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <span className="font-bold text-sm tracking-wide text-white">MA The Family Saloon Experience</span>
              <span className="text-[10px] text-purple-400 font-mono">LIVE / 99% LIGHTSPEED</span>
            </div>
            <div className="flex-1 flex flex-col justify-center items-center gap-3 text-center">
              <Sparkles className="w-16 h-16 text-fuchsia-400/80 mb-2" />
              <h2 className="text-2xl md:text-4xl font-extrabold text-white">Premium Spa & Aesthetic Lounge</h2>
              <p className="text-xs text-neutral-400 max-w-md">
                Bespoke staggered grids, stylist portfolio displays, and dynamic calendar checkouts.
              </p>
            </div>
            <div className="h-8 border-t border-white/5 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
              <span>DESIGNED BY ATELIER DIGITAL</span>
              <span className="text-fuchsia-400">99% PERFORMANCE AUDIT</span>
            </div>
          </div>
        </div>

        {/* Technical Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="p-6 rounded-2xl glassmorphism border border-white/5">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Performance</span>
            <span className="text-3xl font-extrabold text-emerald-400">98%</span>
          </div>
          <div className="p-6 rounded-2xl glassmorphism border border-white/5">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Accessibility</span>
            <span className="text-3xl font-extrabold text-emerald-400">100%</span>
          </div>
          <div className="p-6 rounded-2xl glassmorphism border border-white/5">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">SEO Audit</span>
            <span className="text-3xl font-extrabold text-emerald-400">100%</span>
          </div>
          <div className="p-6 rounded-2xl glassmorphism border border-white/5">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Basket Size Lift</span>
            <span className="text-3xl font-extrabold text-white">+18%</span>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="space-y-16">
          {/* Section: The Problem */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/5">
            <h3 className="text-xl font-bold font-mono text-white">THE PROBLEM</h3>
            <div className="md:col-span-2 space-y-4">
              <p className="text-sm text-neutral-300 leading-relaxed">
                MA The Family Saloon wanted to showcase their high-profile stylist portfolios and premium grooming packages online. However, they were restricted by a generic template site that was slow to load and had high drop-off rates on mobile screens.
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                They needed an immersive visual platform that matched their luxury physical location and converted high-end clients.
              </p>
            </div>
          </div>

          {/* Section: Research & Strategy */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/5">
            <h3 className="text-xl font-bold font-mono text-white">RESEARCH</h3>
            <div className="md:col-span-2 space-y-4">
              <p className="text-sm text-neutral-300 leading-relaxed">
                We observed that customers scheduling salon appointments prioritize stylist trust and service specificity. By embedding styling portfolios directly within the booking path, we could enhance average booking values.
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                <strong>Our approach:</strong> Build a custom Next.js web application utilizing Tailwind CSS and Framer Motion for editorial animation layouts. Supplying stylized portfolio cards with quick-booking actions.
              </p>
            </div>
          </div>


          {/* Section: Tech Stack */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/5">
            <h3 className="text-xl font-bold font-mono text-white">TECH STACK</h3>
            <div className="md:col-span-2">
              <div className="flex flex-wrap gap-2">
                {["Next.js", "Tailwind CSS", "Framer Motion", "Supabase Database", "Supabase Auth", "Resend Mailer"].map((tech) => (
                  <span key={tech} className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-white/5 text-xs text-neutral-300 font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Lessons Learned */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <h3 className="text-xl font-bold font-mono text-white">LESSONS LEARNED</h3>
            <div className="md:col-span-2">
              <p className="text-sm text-neutral-300 leading-relaxed">
                Implementing styling recommendations directly in checkout increased overall client spending. Providing stylists with custom profile logins to update their specific grids kept content fresh and up-to-date.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 p-8 rounded-3xl bg-neutral-900/50 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-bold text-white mb-2">Ready to elevate your salon branding?</h4>
            <p className="text-xs text-neutral-400">Let's craft a bespoke high-performance digital presence together.</p>
          </div>
          <Link
            href="/#contact"
            className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 text-xs transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </main>
  );
}
