"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 md:px-8 border-t border-white/5 bg-[#050505] w-full">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#0070f3] to-[#8b5cf6] flex items-center justify-center font-bold text-[10px] text-white">
            A
          </span>
          <span className="font-semibold text-sm tracking-tight text-white">
            Atelier Digital
          </span>
        </div>

        {/* copyright */}
        <p className="text-[11px] text-neutral-500 font-mono">
          &copy; {currentYear} Atelier Digital. All rights reserved. Designed to look expensive.
        </p>

        {/* Quick Links */}
        <div className="flex items-center gap-6 text-[11px] text-neutral-500 font-mono">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
