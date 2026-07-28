"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, Milestone, PenTool, Rocket, ShieldCheck, Terminal, TestTube } from "lucide-react";

export default function Process() {
  const steps = [
    {
      title: "Discovery",
      desc: "Deep analysis of your local business model, competitor landscape, brand message, and target market.",
      icon: Eye,
      color: "border-blue-500/20 text-blue-400"
    },
    {
      title: "Planning",
      desc: "Mapping route paths, sitemaps, system performance checkpoints, and functional workflows.",
      icon: Milestone,
      color: "border-[#8b5cf6]/20 text-[#8b5cf6]"
    },
    {
      title: "Design",
      desc: "Creating high-fidelity editorial visual mockups in Figma, setting color rules, font hierarchy, and layout patterns.",
      icon: PenTool,
      color: "border-fuchsia-500/20 text-fuchsia-400"
    },
    {
      title: "Development",
      desc: "Coding with Next.js, implementing clean React component logic, and setting animations to run at 60 FPS.",
      icon: Terminal,
      color: "border-emerald-500/20 text-emerald-400"
    },
    {
      title: "Testing",
      desc: "Rigorous performance audits, layout shift verification, responsive device tests, and technical SEO schema check.",
      icon: TestTube,
      color: "border-amber-500/20 text-amber-400"
    },
    {
      title: "Launch",
      desc: "Routing to lightning-fast edge servers on Vercel, DNS config, and final sanity testing in the wild.",
      icon: Rocket,
      color: "border-red-500/20 text-red-400"
    },
    {
      title: "Support",
      desc: "Active post-launch performance monitoring, automated daily backups, and instant text updates when needed.",
      icon: ShieldCheck,
      color: "border-teal-500/20 text-teal-400"
    }
  ];

  return (
    <section id="process" className="py-32 px-4 md:px-8 bg-[#050505] w-full">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-28">
          <span className="text-xs font-mono font-bold tracking-widest text-[#0070f3] uppercase mb-3 block">
            Methodology
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            The Crafting Process
          </h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Our systematic engineering workflow builds trust, maximizes design quality, and delivers clean code.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 md:pl-0">
          {/* Central Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#0070f3] via-[#8b5cf6] to-transparent -translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-16">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={step.title}
                  className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot with Icon */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-black border border-white/10 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,112,243,0.15)]">
                    <Icon className="w-4 h-4 text-white" />
                  </div>

                  {/* Empty Spacer for desktop alignment */}
                  <div className="hidden md:block w-[45%]" />

                  {/* Content Box */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full md:w-[45%] glassmorphism p-6 rounded-2xl border border-white/5 premium-border shadow-lg ml-8 md:ml-0"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-neutral-900 border border-white/10 text-neutral-400">
                        0{idx + 1}
                      </span>
                      <h3 className="font-semibold text-lg text-white">{step.title}</h3>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">{step.desc}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
