"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 right-0 z-40 px-4 md:px-8 flex justify-center"
    >
      <nav className="glassmorphism-premium rounded-full px-6 py-3 flex items-center justify-between w-full max-w-5xl premium-border">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0070f3] to-[#8b5cf6] flex items-center justify-center font-bold text-sm tracking-wider text-white shadow-[0_0_15px_rgba(0,112,243,0.3)] group-hover:scale-105 transition-transform duration-300">
            A
          </span>
          <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-white via-white to-[#a0a0a0] bg-clip-text text-transparent">
            Atelier Digital
          </span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#a0a0a0]">
          <Link href="/" className="hover:text-white transition-colors duration-200">
            Home
          </Link>
          <button
            onClick={() => scrollToSection("work")}
            className="hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Featured Work
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("process")}
            className="hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Process
          </button>
          <button
            onClick={() => scrollToSection("tech")}
            className="hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Stack
          </button>
        </div>

        {/* Start CTA */}
        <button
          onClick={() => scrollToSection("contact")}
          className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-xs font-semibold text-white rounded-full group bg-gradient-to-br from-[#0070f3] to-[#8b5cf6] group-hover:from-[#0070f3] group-hover:to-[#8b5cf6] hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-800 transition-all duration-300 cursor-pointer"
        >
          <span className="relative px-4 py-1.5 transition-all ease-in duration-75 bg-[#050505] rounded-full group-hover:bg-opacity-0">
            Start Your Project
          </span>
        </button>
      </nav>
    </motion.header>
  );
}
