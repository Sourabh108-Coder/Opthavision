
"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  PlayCircle,
  Microscope,
  Sparkles,
} from "lucide-react";

export default function PhacoHero() {
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-20 sm:px-8 lg:px-12 lg:pb-32 lg:pt-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.08] blur-[130px]" />

      <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2">
            <Sparkles size={15} className="text-cyan-300" />
            <span className="text-xs font-semibold tracking-wider text-cyan-300">
              OPHTHALMIC SURGICAL LEARNING
            </span>
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            Master the Art of
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Phaco Surgery
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            Explore phacoemulsification through structured lessons,
            interactive illustrations, surgical concepts, and
            step-by-step educational explanations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#phaco-chapters"
              className="group inline-flex items-center gap-3 rounded-xl bg-cyan-400 px-7 py-4 font-bold text-[#06111d] transition hover:bg-cyan-300"
            >
              Start Learning
              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="#phaco-overview"
              className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 font-semibold text-white transition hover:border-cyan-300/40"
            >
              <BookOpen size={19} className="text-cyan-300" />
              Explore Course
            </a>

          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >

          <div className="absolute -inset-5 rounded-[40px] bg-cyan-400/[0.06] blur-3xl" />

          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#152a42] to-[#091321] p-4 shadow-2xl sm:p-6">

            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                  <Microscope size={22} />
                </div>

                <div>
                  <p className="font-semibold text-white">
                    Phacoemulsification
                  </p>
                  <p className="text-xs text-slate-500">
                    Surgical Learning Visual
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold text-emerald-300">
                LEARNING MODE
              </span>
            </div>

            {/* IMAGE AREA */}
            <div className="relative mt-5 flex  items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#07111e]">

              <img
                src="https://thumbs.dreamstime.com/b/detailed-medical-illustration-depicting-cross-sectional-view-human-eye-phacoemulsification-cataract-surgery-434294376.jpg?w=992"
                alt="Educational illustration of cataract surgery"
                className="h-full w-full object-contain opacity-85"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#050b16]/80 via-transparent to-transparent" />

            </div>

            {/* BOTTOM INFO */}
            <div className="mt-5 grid grid-cols-2 gap-3">

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <BookOpen size={20} className="text-cyan-300" />
                <p className="mt-3 text-sm font-semibold text-white">
                  Structured Lessons
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Learn concept by concept
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <PlayCircle size={20} className="text-purple-300" />
                <p className="mt-3 text-sm font-semibold text-white">
                  Visual Learning
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Understand with diagrams
                </p>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
