"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

interface MetricProps {
  label: string;
  val: number;
}

function PerformanceRing({ label, val }: MetricProps) {
  return (
    <div className="flex flex-col items-center p-3 rounded-xl bg-neutral-900/80 border border-white/5 w-20">
      <div className="relative flex items-center justify-center">
        <svg className="w-12 h-12 transform -rotate-90">
          <circle cx="24" cy="24" r="20" className="stroke-neutral-800" strokeWidth="2.5" fill="transparent" />
          <circle
            cx="24"
            cy="24"
            r="20"
            className="stroke-emerald-500"
            strokeWidth="2.5"
            fill="transparent"
            strokeDasharray={125.6}
            strokeDashoffset={125.6 - (125.6 * val) / 100}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-xs font-mono font-bold text-emerald-400">{val}</span>
      </div>
      <span className="text-[9px] text-neutral-400 mt-2 font-semibold uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function Showroom() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track mouse coordinates for 3D tilt effects
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20; // degrees limit
      const y = (clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const projects = [
    {
      id: "oldtown",
      client: "Old Town 80's Cafe",
      industry: "Nostalgic Cafe & Bakery",
      video: "/cafe.mp4",
      goal: "Create a nostalgic premium cafe experience online to attract local customers.",
      highlights: [
        "Retro editorial design",
        "Interactive specials menu",
        "SMS table booking system",
        "Performance optimized (98)",
        "Nostalgic storytelling copy",
        "Fully responsive layout",
        "Dynamic image showcase",
        "Contact integration"
      ],
      tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
      performance: { perf: 98, a11y: 100, best: 100, seo: 100 },
      story: {
        challenge: "Old Town Cafe had a premium physical experience but zero search visibility. Customers couldn't view daily specials or reserve tables.",
        solution: "We built a retro-themed, highly animated Next.js storefront highlighting menu collections and a customized table reservation widget.",
        process: "Designed a quick-access menu funnel, set a custom dark-amber color space, and optimized image compression to secure sub-second page rendering.",
        impact: "Drove 42% reservation growth and decreased phone reservation overhead by 65% in the first month."
      }
    },
    {
      id: "cafe",
      client: "Motown Stories",
      industry: "Motorcycle Cafe & Community Hub",
      video: "/screen_recording_1.mp4",
      goal: "Establish a premium community hub and digital storefront reflecting motorcycle and coffee culture in Hitech City.",
      highlights: [
        "Brushed metal design language",
        "Interactive menu animations",
        "Rider meetup planner",
        "Performance optimized (98)",
        "Nostalgic storytelling copy",
        "Table reservation system",
        "Artisan menu filters",
        "Contact integration"
      ],
      tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
      performance: { perf: 98, a11y: 100, best: 100, seo: 100 },
      story: {
        challenge: "Motown Stories in Hitech City wanted to capture local biker and tech crowds, but had no central site to broadcast events and booking specials.",
        solution: "Built a customized dark-metallic visual portal showcasing local rider meetups, premium roasts, and artisan diner specials.",
        process: "Designed a quick-access menu funnel, set a custom dark-amber color space, and optimized image compression to secure sub-second page rendering.",
        impact: "Biker event attendance grew by 45% and online reservation orders increased by 38%."
      }
    },
    {
      id: "salon",
      client: "MA The Family Saloon",
      industry: "Family Saloon & Spa Lounge",
      video: "/website_demo.mp4",
      goal: "Elevate luxury hair styling and family salon booking via an editorial application.",
      highlights: [
        "Elegant luxury branding",
        "Appointment booking",
        "Services & Pricing",
        "WhatsApp integration",
        "Interactive gallery",
        "Testimonials module",
        "Mobile first design",
        "Lightweight page weights"
      ],
      tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Firebase"],
      performance: { perf: 99, a11y: 100, best: 100, seo: 100 },
      story: {
        challenge: "MA The Family Saloon needed a premium interface to display their luxury styling treatments, avoiding generic lists.",
        solution: "Implemented a rich visual showcase showing active stylist rosters and an integrated Resend email booking confirmation portal.",
        process: "Tuned image sizes and lazy-loaded assets to maintain a sub-second performance score across mobile devices.",
        impact: "Overall booking reservations rose by 34%, with customer satisfaction scores reaching 98%."
      }
    },
    {
      id: "iconic",
      client: "Iconic Studio",
      industry: "Creative Brand & Design Agency",
      video: "/iconic_studio.mp4",
      goal: "Showcase agency-level brand design, high-end photography, and cinematic video portfolios.",
      highlights: [
        "Editorial portfolio grid",
        "Dynamic category filtering",
        "Staggered media layouts",
        "Framer Motion transitions",
        "Interactive case study deck",
        "Fluid mouse trail highlights",
        "Performance optimization (99)",
        "Technical SEO optimization"
      ],
      tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
      performance: { perf: 99, a11y: 100, best: 100, seo: 100 },
      story: {
        challenge: "Iconic Studio had gorgeous photography and visual works but their template website was slow, compressing visual assets poorly.",
        solution: "Developed an ultra-fast Next.js gallery app loading optimized dynamic layouts.",
        process: "Tuned asset delivery parameters and set staggered load animations.",
        impact: "Client inquiry retention increased by 36% and load times reduced by 70%."
      }
    }
  ];

  return (
    <div ref={containerRef} className="relative bg-[#050505] w-full selection:bg-[#0070f3] select-none">
      {/* Floating Particles Background */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-30">
        <div className="absolute top-[10%] left-[20%] w-2 h-2 bg-[#0070f3] rounded-full animate-ping" />
        <div className="absolute top-[40%] right-[15%] w-3 h-3 bg-[#8b5cf6] rounded-full animate-pulse" />
        <div className="absolute top-[75%] left-[10%] w-2.5 h-2.5 bg-[#00d2ff] rounded-full animate-ping" />
      </div>

      {/* Pinning Title Section */}
      <div className="h-screen w-full flex flex-col justify-center items-center overflow-hidden z-20 px-4 md:px-8 bg-radial-grid">
        <div className="flex justify-center mb-6">
          <span className="text-xs font-mono font-bold tracking-widest text-[#0070f3] uppercase bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
            Digital Showroom
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-4xl"
        >
          <h2 className="text-5xl md:text-8xl font-black tracking-tight text-gradient mb-6 leading-none">
            Built For Real <br />
            <span className="text-gradient-purple">Businesses.</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-lg max-w-xl mx-auto leading-relaxed">
            Scroll to explore live, high-performance web applications built for real clients, inside a interactive 3D digital showroom.
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 flex flex-col items-center gap-2">
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Scroll Down</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-[#0070f3] to-transparent animate-pulse" />
        </div>
      </div>

      {/* Loop Projects */}
      <div className="flex flex-col">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className={`relative min-h-screen w-full flex items-center py-24 z-20 border-t border-white/5 ${
              idx % 2 === 0 ? "bg-[#070707]" : "bg-[#050505]"
            }`}
          >
            <div className="max-w-7xl mx-auto w-full px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column: 3D Mockup Device */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[400px] lg:min-h-[500px]">
                <motion.div
                  style={{
                    perspective: 1200,
                    transformStyle: "preserve-3d",
                    rotateY: mousePos.x * 0.4,
                    rotateX: -mousePos.y * 0.4,
                  }}
                  className="relative w-full max-w-[500px] sm:max-w-[600px] aspect-[16/10] bg-neutral-900 rounded-t-2xl border border-white/10 p-2 shadow-2xl transition-all duration-300"
                >
                  {/* Laptop Screen Content: Plays actual video demo */}
                  <div className="relative w-full h-[92%] rounded-lg overflow-hidden bg-[#0d0d0d] border border-white/5">
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover pointer-events-none"
                    />
                  </div>

                  {/* Hinge bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-4 bg-neutral-800 rounded-b-xl border-t border-white/20 shadow-lg flex items-center justify-center">
                    <span className="w-16 h-1 bg-black rounded-full" />
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Content Details */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                <div className="glassmorphism-premium border border-white/10 rounded-2xl p-6 shadow-xl relative">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
                    Project Showroom 0{idx + 1}
                  </span>
                  <h3 className="text-3xl font-extrabold text-white mb-1">{project.client}</h3>
                  <span className="text-xs text-[#0070f3] font-semibold uppercase">{project.industry}</span>
                  
                  <p className="text-xs text-neutral-300 leading-relaxed mt-4 mb-6">
                    <strong>Goal:</strong> {project.goal}
                  </p>

                  <div className="space-y-3 pb-6 border-b border-white/5">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                      Highlighted Features
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {project.highlights.slice(0, 4).map((hl) => (
                        <div key={hl} className="flex items-center gap-1.5 text-xs text-neutral-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0070f3]" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Performance Ratios */}
                  <div className="flex gap-2 pt-6">
                    <PerformanceRing label="Perf" val={project.performance.perf} />
                    <PerformanceRing label="SEO" val={project.performance.seo} />
                    <PerformanceRing label="A11y" val={project.performance.a11y} />
                  </div>
                </div>

                {/* Storytelling details */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-neutral-900/60 border border-white/5">
                    <span className="text-[9px] font-mono text-[#0070f3] uppercase block mb-1">The Challenge</span>
                    <p className="text-xs text-neutral-300 leading-normal">{project.story.challenge}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-neutral-900/60 border border-white/5">
                    <span className="text-[9px] font-mono text-[#0070f3] uppercase block mb-1">Our Solution & Impact</span>
                    <p className="text-xs text-neutral-300 leading-normal">{project.story.solution}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Link
                    href={`/work/${project.id === "oldtown" ? "cafe" : project.id === "cafe" ? "cafe" : "salon"}`}
                    className="px-6 py-3 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors duration-200"
                  >
                    View Case Study
                  </Link>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center gap-1 text-xs text-neutral-400 hover:text-white transition-colors font-mono"
                  >
                    Live Store <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Showroom End: Premium CTA */}
      <div className="relative min-h-[80vh] w-full flex items-center justify-center z-20 border-t border-white/5 bg-[#050505]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-tr from-[#0070f3]/10 to-[#8b5cf6]/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h3 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
              Your Business <br />
              Could Be Next.
            </h3>
            <p className="text-[#a0a0a0] text-sm md:text-base max-w-md mx-auto leading-relaxed">
              Every business deserves a bespoke web architecture that customers remember and search engines love.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-colors text-xs uppercase tracking-wider cursor-pointer"
              >
                Start Your Project
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-4 bg-[#111111] hover:bg-[#181818] border border-white/10 text-white font-semibold rounded-full transition-colors text-xs uppercase tracking-wider cursor-pointer"
              >
                Let's Talk
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
