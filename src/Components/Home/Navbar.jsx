"use client";

import { useState } from "react";
import { Eye, Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["Explore", "#modules"],
    ["Features", "#features"],
    ["About", "#about"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050b16]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">

        <a href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10">
            <Eye size={25} className="text-cyan-300" />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              OphthaVision<span className="text-cyan-400">.</span>
            </h1>
            <p className="text-[9px] tracking-[3px] text-slate-500">
              LEARN BEYOND VISION
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm text-slate-400 transition hover:text-cyan-300"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#modules"
          className="hidden items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-[#06111d] lg:flex"
        >
          Start Learning <ArrowRight size={16} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="rounded-lg border border-white/10 p-2 lg:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#081321] p-5 lg:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-white/5"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}