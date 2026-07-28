"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Cpu,
  Layers,
  Palette,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Bespoke Design",
      desc: "Brand-aligned layout architectures that communicate luxury, trust, and premium product positioning.",
      icon: Palette,
    },
    {
      title: "Business Websites",
      desc: "High-conversion platforms engineered for local brick-and-mortar storefronts to turn traffic into clients.",
      icon: Layers,
    },
    {
      title: "Landing Pages",
      desc: "Single-page visual narratives engineered for marketing campaigns, high conversions, and lead generation.",
      icon: TrendingUp,
    },
    {
      title: "Next.js Development",
      desc: "Modern server-side rendered architectures ensuring instant loads, robust security, and reliable scale.",
      icon: Code,
    },
    {
      title: "Speed Optimization",
      desc: "Tuning Core Web Vitals to achieve near-100 scores, improving organic search visibility and mobile UX.",
      icon: Cpu,
    },
    {
      title: "Technical SEO",
      desc: "Schema markup, semantic structures, and automated sitemaps to ensure top placements on Google maps & search.",
      icon: Search,
    },
    {
      title: "SLA Maintenance",
      desc: "Continuous software patch monitoring, styling tweaks, content updates, and active threat shielding.",
      icon: Settings,
    },
    {
      title: "Cloud Deployment",
      desc: "Configuring edge deployments on Vercel or AWS for low-latency worldwide delivery and instant cache purges.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="services" className="py-32 px-4 md:px-8 bg-[#0b0b0b] relative overflow-hidden w-full">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#8b5cf6]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="max-w-3xl mb-24">
          <span className="text-xs font-mono font-bold tracking-widest text-[#8b5cf6] uppercase mb-3 block">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Bespoke Services Engineered For Success
          </h2>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            We don't use generic templates. Every line of code and visual pixel is custom crafted to elevate your business into a digital brand.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                className="glassmorphism rounded-2xl p-6 border border-white/5 premium-border premium-border-hover flex flex-col justify-between min-h-[220px] transition-all duration-300"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.02)]">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-white mb-2">{svc.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">{svc.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
