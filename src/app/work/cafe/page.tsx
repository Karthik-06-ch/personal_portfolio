"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, ChevronRight, Clock, Coffee, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

export default function CafeCaseStudy() {
  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-24 px-4 md:px-8">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-600/10 blur-[120px] rounded-full pointer-events-none" />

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
            <span className="text-xs font-mono font-bold tracking-widest text-amber-500 uppercase px-2.5 py-1 bg-amber-500/10 rounded-full border border-amber-500/20">
              Cafe Case Study
            </span>
            <span className="text-neutral-500 text-xs font-mono flex items-center gap-1">
              <Clock className="w-3 h-3" /> 4 Weeks Duration
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6">
            Motown Stories: Elevating Motorcycle & Cafe Culture.
          </h1>
          <p className="text-lg text-neutral-400 leading-relaxed max-w-3xl">
            How we built a luxury artisan bakery and rider community hub storefront with instant responsive menu filtering and real-time booking syncing that drove a 42% reservation boost in under 30 days.
          </p>
        </div>

        {/* Cinematic Large Banner */}
        <div className="aspect-[16/9] w-full rounded-3xl bg-gradient-to-br from-amber-600/20 to-[#111111] border border-white/10 p-12 flex flex-col justify-between overflow-hidden relative mb-20 shadow-2xl">
          <div className="absolute inset-0 bg-[#0d0d0d] m-6 rounded-2xl border border-white/5 p-8 flex flex-col justify-between shadow-inner">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <span className="font-bold text-sm tracking-wide text-white">Motown Stories Showcase</span>
              <span className="text-[10px] text-green-400 font-mono">LIVE / 100% LIGHTSPEED</span>
            </div>
            <div className="flex-1 flex flex-col justify-center items-center gap-3 text-center">
              <Coffee className="w-16 h-16 text-amber-500/80 mb-2" />
              <h2 className="text-2xl md:text-4xl font-extrabold text-white">Artisan Bakery & Luxury Coffee</h2>
              <p className="text-xs text-neutral-400 max-w-md">
                Bespoke interactive booking systems and filterable menus.
              </p>
            </div>
            <div className="h-8 border-t border-white/5 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
              <span>DESIGNED BY ATELIER DIGITAL</span>
              <span className="text-amber-500">100% SEO OPTIMIZED</span>
            </div>
          </div>
        </div>

        {/* Technical Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="p-6 rounded-2xl glassmorphism border border-white/5">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Performance</span>
            <span className="text-3xl font-extrabold text-emerald-400">99%</span>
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
            <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-1">Booking Lift</span>
            <span className="text-3xl font-extrabold text-white">+42%</span>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="space-y-16">
          {/* Section: The Problem */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/5">
            <h3 className="text-xl font-bold font-mono text-white">THE PROBLEM</h3>
            <div className="md:col-span-2 space-y-4">
              <p className="text-sm text-neutral-300 leading-relaxed">
                Motown Stories serves artisan coffee and local diner options to motorcycle riders and tech professionals in Hitech City. However, they were losing business during weekend rushes. Phone lines were clogged, leading to missed bookings, and their event and menu changes were hard to view.
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                They needed a visual identity and a web application that felt as premium as their physical store, while giving users a lightweight, zero-friction booking system.
              </p>
            </div>
          </div>

          {/* Section: Research & Strategy */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/5">
            <h3 className="text-xl font-bold font-mono text-white">RESEARCH</h3>
            <div className="md:col-span-2 space-y-4">
              <p className="text-sm text-neutral-300 leading-relaxed">
                We analyzed booking drop-offs on traditional reservation websites. We found that forcing users to sign up or navigate away from the page reduced conversions by 28%. 
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                <strong>Our approach:</strong> Build a custom single-page booking application with Next.js Server Components for instant rendering, coupled with a Supabase back-end to manage reservation lists on the staff tablet in real time.
              </p>
            </div>
          </div>


          {/* Section: Tech Stack */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/5">
            <h3 className="text-xl font-bold font-mono text-white">TECH STACK</h3>
            <div className="md:col-span-2">
              <div className="flex flex-wrap gap-2">
                {["Next.js 15", "React 19", "Tailwind CSS", "Framer Motion", "Sanity CMS", "Supabase", "Resend API"].map((tech) => (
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
                By optimizing image assets and lazily loading reservation components, we achieved a page weight under 400kb. This case study proved that local businesses benefit immensely when treated with the same engineering rigor as multi-million dollar tech startups.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 p-8 rounded-3xl bg-neutral-900/50 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-bold text-white mb-2">Ready to elevate your local business brand?</h4>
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
