
"use client";

import { motion } from "motion/react";
import {
  BookOpen,
  Microscope,
  Waves,
  Settings,
  Scissors,
  AlertTriangle,
  ArrowRight,
  Clock,
  GraduationCap,
} from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "Introduction to Phaco",
    subtitle: "FOUNDATION",
    description:
      "Understand cataracts, indications for surgery, basic principles, and the evolution of phacoemulsification.",
    topics: [
      "Cataract fundamentals",
      "Principles of phaco",
      "Surgical overview",
    ],
    icon: BookOpen,
    color: "#52d9ff",
    duration: "15 min",
    href: "/phaco/introduction",
  },
  {
    number: "02",
    title: "Phaco Machine & Technology",
    subtitle: "EQUIPMENT",
    description:
      "Explore the phaco machine, its components, handpiece, console, and ultrasound technology.",
    topics: [
      "Machine components",
      "Phaco handpiece",
      "Ultrasound technology",
    ],
    icon: Microscope,
    color: "#ad9aff",
    duration: "20 min",
    href: "/phaco/machine",
  },
  {
    number: "03",
    title: "Phaco Fluidics",
    subtitle: "CORE CONCEPTS",
    description:
      "Learn irrigation, aspiration, intraocular pressure, flow, vacuum, and anterior chamber stability.",
    topics: [
      "Irrigation and aspiration",
      "Flow and vacuum",
      "Fluid dynamics",
    ],
    icon: Waves,
    color: "#5ce4b1",
    duration: "25 min",
    href: "/phaco/fluidics",
  },
  {
    number: "04",
    title: "Surgical Instruments",
    subtitle: "INSTRUMENTATION",
    description:
      "Identify commonly used ophthalmic instruments and understand their educational and clinical roles.",
    topics: [
      "Phaco instruments",
      "Ophthalmic forceps",
      "Viscoelastic devices",
    ],
    icon: Settings,
    color: "#ffc879",
    duration: "20 min",
    href: "/phaco/instruments",
  },
  {
    number: "05",
    title: "Steps of Phaco Surgery",
    subtitle: "SURGICAL PROCEDURE",
    description:
      "Study the stages of cataract surgery through structured explanations, anatomical diagrams, and educational videos.",
    topics: [
      "Surgical stages",
      "Lens removal concepts",
      "Intraocular lens implantation",
    ],
    icon: Scissors,
    color: "#ff8eaa",
    duration: "35 min",
    href: "/phaco/surgical-steps",
    featured: true,
  },
  {
    number: "06",
    title: "Complications",
    subtitle: "CLINICAL LEARNING",
    description:
      "Understand potential intraoperative and postoperative complications, their recognition, and management principles.",
    topics: [
      "Intraoperative complications",
      "Postoperative complications",
      "Clinical case discussions",
    ],
    icon: AlertTriangle,
    color: "#ffad76",
    duration: "30 min",
    href: "/phaco/complications",
  },
];

export default function PhacoChapters() {
  return (
    <section
      id="phaco-chapters"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-bold tracking-[3px] text-cyan-300">
              YOUR LEARNING JOURNEY
            </p>

            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
              Explore Phaco <span className="text-cyan-300">Chapters</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Follow a structured learning pathway from fundamental
              concepts to surgical principles and clinical understanding.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4">
            <GraduationCap size={25} className="text-cyan-300" />

            <div>
              <p className="text-lg font-bold text-white">
                06 Chapters
              </p>
              <p className="text-xs text-slate-500">
                Structured learning pathway
              </p>
            </div>
          </div>
        </motion.div>

        {/* CHAPTER GRID */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {chapters.map((chapter, index) => {
            const Icon = chapter.icon;

            return (
              <motion.a
                key={chapter.number}
                href={chapter.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -7 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-gradient-to-br from-[#14243a] to-[#0b1727] p-7 transition ${
                  chapter.featured
                    ? "border-cyan-300/30"
                    : "border-white/10 hover:border-cyan-300/30"
                }`}
              >

                {/* TOP GLOW */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-[0.08] blur-3xl transition group-hover:opacity-20"
                  style={{ backgroundColor: chapter.color }}
                />

                {/* CARD HEADER */}
                <div className="relative flex items-center justify-between">

                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      color: chapter.color,
                      backgroundColor: `${chapter.color}15`,
                    }}
                  >
                    <Icon size={27} />
                  </div>

                  <div className="flex items-center gap-3">

                    {chapter.featured && (
                      <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[9px] font-bold tracking-wider text-cyan-300">
                        KEY CHAPTER
                      </span>
                    )}

                    <span className="text-sm font-bold text-slate-600">
                      {chapter.number}
                    </span>

                  </div>
                </div>

                {/* CARD CONTENT */}
                <div className="relative mt-8">

                  <p
                    className="text-[10px] font-bold tracking-[2px]"
                    style={{ color: chapter.color }}
                  >
                    {chapter.subtitle}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-cyan-300">
                    {chapter.title}
                  </h3>

                  <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-400">
                    {chapter.description}
                  </p>

                </div>

                {/* TOPICS */}
                <div className="relative mt-6 space-y-3 border-t border-white/10 pt-5">

                  {chapter.topics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-center gap-3"
                    >
                      <div
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: chapter.color }}
                      />

                      <span className="text-xs text-slate-400">
                        {topic}
                      </span>
                    </div>
                  ))}

                </div>

                {/* CARD FOOTER */}
                <div className="relative mt-auto flex items-center justify-between border-t border-white/10 pt-6 mt-7">

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={15} />
                    {chapter.duration}
                  </div>

                  <div className="flex items-center gap-2 text-sm font-bold text-cyan-300">
                    Explore
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-2"
                    />
                  </div>

                </div>

              </motion.a>
            );
          })}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-14 text-center">
          <p className="text-sm text-slate-500">
            Complete each chapter to build a stronger understanding of phacoemulsification.
          </p>
        </div>

      </div>
    </section>
  );
}
