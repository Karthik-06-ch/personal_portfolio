"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Mail, MessageSquare, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", projectType: "Cafe Website", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", projectType: "Cafe Website", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="py-32 px-4 md:px-8 bg-[#0b0b0b] relative overflow-hidden w-full">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#8b5cf6]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: text + quick action links */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#0070f3] uppercase mb-3 block">
                Initiation
              </span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
                Let's Build Something Premium.
              </h2>
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-md">
                Have a café, salon, or boutique business ready to claim its status as a premium brand? Get in touch and let's plan your project.
              </p>
            </div>

            {/* Quick Actions Buttons */}
            <div className="flex flex-col gap-4 max-w-sm pt-4">
              <a
                href="mailto:contact@auradevs.com"
                className="flex items-center justify-between p-4 rounded-xl bg-neutral-900 border border-white/5 hover:border-white/10 hover:bg-neutral-800/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#0070f3]" />
                  <span className="text-sm font-semibold text-white">Email Us</span>
                </div>
                <span className="text-[10px] font-mono text-neutral-500 group-hover:text-white transition-colors">contact@auradevs.com</span>
              </a>

              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-neutral-900 border border-white/5 hover:border-white/10 hover:bg-neutral-800/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-semibold text-white">WhatsApp Chat</span>
                </div>
                <span className="text-[10px] font-mono text-neutral-500 group-hover:text-white transition-colors">Quick Reply</span>
              </a>

              <a
                href="https://calendly.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-neutral-900 border border-white/5 hover:border-white/10 hover:bg-neutral-800/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#8b5cf6]" />
                  <span className="text-sm font-semibold text-white">Schedule Meet</span>
                </div>
                <span className="text-[10px] font-mono text-neutral-500 group-hover:text-white transition-colors">15 Min Discovery Call</span>
              </a>
            </div>
          </div>

          {/* Right Column: Beautiful Glass Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glassmorphism-premium border border-white/10 p-8 rounded-3xl shadow-2xl relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block mb-2">Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0070f3] transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. john@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0070f3] transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block mb-2">Project Classification</label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0070f3] transition-colors"
                >
                  <option value="Cafe Website">Artisan Cafe/Bakery Website</option>
                  <option value="Beauty Salon Website">Spa/Beauty Salon Website</option>
                  <option value="Business Website">Custom E-Commerce/Business Platform</option>
                  <option value="Landing Page">Landing Page Optimization</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block mb-2">Tell Us About Your Brand</label>
                <textarea
                  rows={4}
                  required
                  placeholder="What is your business story, challenges, and core goals?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0070f3] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-4 rounded-xl font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                  submitted ? "bg-emerald-500 text-white" : "bg-white text-black hover:bg-neutral-200"
                }`}
              >
                {submitted ? (
                  "Proposal Dispatched!"
                ) : (
                  <>
                    Submit Proposal <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
