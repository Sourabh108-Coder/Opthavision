
"use client";

import { motion } from "motion/react";
import {
  Eye,
  Globe,
  ArrowUpRight,
  Heart,
  ArrowUp,
} from "lucide-react";

// Custom social icons
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM8.09 18.5H5.1V9h2.99v9.5ZM6.6 7.7a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm11.9 10.8h-2.98v-4.62c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.78 1.2-1.78 2.43v4.7H9.23V9h2.86v1.3h.04c.4-.75 1.37-1.54 2.82-1.54 3.02 0 3.58 1.99 3.58 4.57v5.17Z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.28-2.62 5.22-5.11 5.5.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "LinkedIn",
    description: "Connect professionally",
    href: "https://www.linkedin.com/in/sourabh-kumar-407079267",
    icon: LinkedInIcon,
    color: "#0A66C2",
  },
  {
    name: "GitHub",
    description: "Explore my projects",
    href: "https://github.com/Sourabh108-Coder",
    icon: GithubIcon,
    color: "#ffffff",
  },
  {
    name: "Portfolio",
    description: "Explore my work",
    href: "https://thesourabh.pythonanywhere.com/",
    icon: Globe,
    color: "#38bdf8",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050b16]">

      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* BRAND */}
          <div>
            <a href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10">
                <Eye size={27} className="text-cyan-300" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  OphthaVision<span className="text-cyan-400">.</span>
                </h2>
                <p className="text-[9px] tracking-[3px] text-slate-500">
                  LEARN BEYOND VISION
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              Making ophthalmology easier to understand through
              interactive 3D anatomy, surgical visualization
              and modern digital learning.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-400/[0.06] px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs text-slate-300">
                Explore. Learn. Visualize.
              </span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[2px] text-white">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {[
                ["Home", "/"],
                ["Explore Modules", "#modules"],
                ["Features", "#features"],
                ["About", "#about"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="w-fit text-sm text-slate-400 transition hover:translate-x-1 hover:text-cyan-300"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* SOCIAL LINKS */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[2px] text-white">
              Connect With Me
            </h3>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Follow my work, explore my projects and connect with me.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {socialLinks.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 transition hover:border-cyan-300/30 hover:bg-cyan-400/[0.05]"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06]"
                        style={{ color: item.color }}
                      >
                        <Icon />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-white">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-slate-500 transition group-hover:text-cyan-300"
                    />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="my-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} OphthaVision. All rights reserved.
          </p>

          <p className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500">
            Designed and developed with
            <Heart size={13} className="fill-red-400 text-red-400" />
            by
            <a
              href="https://github.com/Sourabh108-Coder"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cyan-300 text-sm hover:text-cyan-200"
            >
              Sourabh Kumar
            </a>
          </p>

          <a
            href="#"
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-300"
          >
            Back to top
            <ArrowUp size={14} />
          </a>

        </div>
      </div>
    </footer>
  );
}
