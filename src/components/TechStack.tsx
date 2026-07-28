"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Database, Layers, GitBranch, Globe, Server, Terminal, Zap } from "lucide-react";

export default function TechStack() {
  const stack = [
    { name: "React", category: "Frontend Core", icon: Globe, color: "text-[#0070f3]" },
    { name: "Next.js", category: "Meta Framework", icon: Cpu, color: "text-white" },
    { name: "TypeScript", category: "Static Typing", icon: Terminal, color: "text-[#0070f3]" },
    { name: "TailwindCSS", category: "Styling Utility", icon: Layers, color: "text-sky-400" },
    { name: "Framer Motion", category: "Animation Engine", icon: Zap, color: "text-fuchsia-400" },
    { name: "Node.js", category: "Backend Runtime", icon: Server, color: "text-emerald-500" },
    { name: "Supabase / Firebase", category: "Database & Auth", icon: Database, color: "text-orange-400" },
    { name: "Vercel", category: "Hosting / Cloud Edge", icon: Globe, color: "text-white" },
    { name: "Git", category: "Version Control", icon: GitBranch, color: "text-rose-400" }
  ];

  return (
    <section id="tech" className="py-32 px-4 md:px-8 bg-[#0b0b0b] relative overflow-hidden w-full">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00d2ff]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <span className="text-xs font-mono font-bold tracking-widest text-[#00d2ff] uppercase mb-3 block">
            Engine Room
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            The Modern Stack
          </h2>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            I specialize in cutting-edge, battle-tested technologies that prioritize runtime execution speed, indexable SEO architecture, and visual aesthetics.
          </p>
        </div>

        {/* Tech Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {stack.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="glassmorphism rounded-2xl p-6 border border-white/5 premium-border flex flex-col items-center justify-center text-center cursor-default gap-3 hover:bg-white/5 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${tech.color}`} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">{tech.name}</h3>
                  <span className="text-[10px] text-neutral-500 font-mono mt-1 block">{tech.category}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
