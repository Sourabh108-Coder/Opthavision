
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Box,
  PlayCircle,
  Brain,
  ClipboardCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Visual Anatomy Learning",
    description:
      "Understand ocular anatomy and surgical structures through clear medical illustrations and interactive visual learning.",
    icon: Box,
    color: "#52d9ff",
    tag: "VISUAL LEARNING",
    href: "/phaco/visual-learning",
  },
  {
    number: "02",
    title: "Surgical Concept Videos",
    description:
      "Explore educational surgical videos and understand the principles behind different stages of cataract surgery.",
    icon: PlayCircle,
    color: "#ad9aff",
    tag: "VIDEO LEARNING",
    href: "/phaco/videos",
  },
  {
    number: "03",
    title: "Clinical Case Learning",
    description:
      "Develop clinical understanding through structured case discussions, important concepts, and clinical scenarios.",
    icon: Brain,
    color: "#5ce4b1",
    tag: "CASE BASED",
    href: "/phaco/cases",
  },
  {
    number: "04",
    title: "Knowledge Assessment",
    description:
      "Test your understanding with topic-wise quizzes, explanations, and revision questions.",
    icon: ClipboardCheck,
    color: "#ffc879",
    tag: "SELF ASSESSMENT",
    href: "/phaco/assessment",
  },
];

export default function PhacoFeatures() {
  return (
    <section
      id="phaco-features"
      className="relative overflow-hidden border-y border-white/10 bg-[#091321] px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2">
            <Sparkles size={15} className="text-cyan-300" />

            <span className="text-[10px] font-bold tracking-[2px] text-cyan-300">
              THE OPHTHAVISION EXPERIENCE
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
            Learn Beyond
            <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Traditional Learning
            </span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-400 sm:text-base">
            Explore a visual and structured approach to understanding
            phacoemulsification, combining medical illustrations,
            educational content, and interactive assessments.
          </p>
        </motion.div>

        {/* FEATURE CARDS */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.6,
                }}
                whileHover={{ y: -8 }}
                className="h-full"
              >
                <Link
                  href={feature.href}
                  aria-label={`Explore ${feature.title}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#14243a] to-[#0b1727] p-7 transition hover:border-cyan-300/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >

                  {/* GLOW */}
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-[0.08] blur-3xl transition group-hover:opacity-20"
                    style={{ backgroundColor: feature.color }}
                  />

                  {/* TOP */}
                  <div className="relative flex items-center justify-between">

                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl"
                      style={{
                        color: feature.color,
                        backgroundColor: `${feature.color}15`,
                      }}
                    >
                      <Icon size={27} />
                    </div>

                    <span className="text-xs font-bold text-slate-600">
                      {feature.number}
                    </span>

                  </div>

                  {/* CONTENT */}
                  <div className="relative mt-9 flex-1">

                    <p
                      className="text-[9px] font-bold tracking-[2px]"
                      style={{ color: feature.color }}
                    >
                      {feature.tag}
                    </p>

                    <h3 className="mt-3 text-xl font-bold leading-snug text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-5 min-h-[112px] text-sm leading-7 text-slate-400">
                      {feature.description}
                    </p>

                  </div>

                  {/* BOTTOM */}
                  <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-5">

                    <span className="text-xs font-semibold text-slate-500">
                      EXPLORE FEATURE
                    </span>

                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition group-hover:border-cyan-300/30 group-hover:bg-cyan-300/10"
                    >
                      <ArrowUpRight
                        size={17}
                        className="text-slate-400 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan-300"
                      />
                    </div>

                  </div>

                </Link>
              </motion.div>
            );
          })}

        </div>

        {/* BOTTOM BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-[#10283b] via-[#102238] to-[#111b32] p-8 sm:p-10"
        >

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-cyan-400/[0.08] blur-[100px]" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            <div>
              <p className="text-xs font-bold tracking-[3px] text-cyan-300">
                START YOUR JOURNEY
              </p>

              <h3 className="mt-4 max-w-2xl text-2xl font-bold sm:text-3xl">
                Build Your Understanding of Phaco Surgery
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                Explore the chapters and strengthen your understanding
                through structured ophthalmic education.
              </p>
            </div>

            <a
              href="#phaco-chapters"
              className="group flex shrink-0 items-center justify-center gap-3 rounded-xl bg-cyan-400 px-7 py-4 text-sm font-bold text-[#06111d] transition hover:bg-cyan-300"
            >
              Explore Chapters

              <ArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
