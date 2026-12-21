
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Box,
  Eye,
  Layers3,
} from "lucide-react";

export default function AnatomyHero() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-24 sm:px-8 lg:px-12 lg:pb-28 lg:pt-32">

      <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-cyan-500/[0.08] blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2 text-xs font-semibold tracking-wider text-cyan-300">
            <Eye size={15} />
            OPHTHALMIC ANATOMY
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Explore the Human Eye Through
            <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              3D Anatomy
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            Discover the fascinating structures of the human eye through
            interactive 3D exploration, detailed anatomical illustrations
            and clinically relevant learning.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">

            <Link
              href="/anatomy/explorer"
              className="inline-flex items-center gap-3 rounded-xl bg-cyan-400 px-6 py-4 font-bold text-[#06111e] transition hover:bg-cyan-300"
            >
              Explore 3D Eye
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/anatomy/introduction"
              className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-4 font-semibold text-white transition hover:border-cyan-300/40"
            >
              Start Learning
              <Layers3 size={19} />
            </Link>

          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 gap-5 border-t border-white/10 pt-7">

            <div>
              <p className="text-2xl font-bold text-cyan-300">10</p>
              <p className="mt-1 text-xs text-slate-500">Chapters</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-cyan-300">3D</p>
              <p className="mt-1 text-xs text-slate-500">Exploration</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-cyan-300">360°</p>
              <p className="mt-1 text-xs text-slate-500">Perspective</p>
            </div>

          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-cyan-400/[0.08] blur-[90px]" />

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#12243a] to-[#081321] p-5 shadow-2xl sm:p-8">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  ANATOMICAL PREVIEW
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Human Eye · Cross Section
                </p>
              </div>

              <Box className="text-cyan-300" size={23} />
            </div>

            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#07111f]">
              <div className="text-center">
                {/* <Eye size={100} strokeWidth={0.8} className="mx-auto text-cyan-300/80" /> */}
                <img src = "https://i.gifer.com/786g.gif" alt="Eye Preview" className="mx-auto h-80 w-80 rounded-full object-cover" />
                <p className="mt-4 text-sm text-slate-400">
                  Interactive 3D Explorer
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Coming in the next step
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
              <span>Ophthalmic Anatomy</span>
              <span className="text-cyan-300">Explore structures →</span>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
