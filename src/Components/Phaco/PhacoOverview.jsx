
"use client";

import { motion } from "motion/react";
import {
  Eye,
  Waves,
  Target,
  BookOpen,
  CheckCircle2,
  Microscope,
} from "lucide-react";

const concepts = [
  {
    icon: Eye,
    title: "What is Phacoemulsification?",
    description:
      "Phacoemulsification is a modern cataract surgery technique in which ultrasonic energy is used to break the cloudy natural lens into smaller fragments for removal.",
    color: "#52d9ff",
  },
  {
    icon: Waves,
    title: "Basic Principle",
    description:
      "The technique combines ultrasound energy, irrigation, and aspiration to remove the cataract while maintaining a controlled anterior chamber.",
    color: "#ad9aff",
  },
  {
    icon: Microscope,
    title: "Surgical Technology",
    description:
      "Modern phaco systems integrate ultrasound delivery and fluidics to support controlled lens removal.",
    color: "#5ce4b1",
  },
];

const objectives = [
  "Understand the basic concept of phacoemulsification.",
  "Identify the important components of a phaco machine.",
  "Understand the role of ultrasound and fluidics.",
  "Recognize the major stages of cataract surgery.",
  "Learn the terminology used in phaco surgery.",
];

export default function PhacoOverview() {
  return (
    <section
      id="phaco-overview"
      className="relative border-y border-white/10 bg-[#091321] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold tracking-[3px] text-cyan-300">
            UNDERSTANDING THE BASICS
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl">
            What is{" "}
            <span className="text-cyan-300">
              Phacoemulsification?
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400">
            Before exploring the surgical steps, understand the
            fundamental principles, technology, and concepts behind
            modern cataract surgery.
          </p>
        </motion.div>

        {/* MAIN INTRODUCTION */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#14243a] to-[#0b1727] p-7 sm:p-10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
              <Eye size={30} />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-white">
              The Basic Concept
            </h3>

            <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
              A cataract is the opacification of the natural crystalline
              lens of the eye, which can cause blurred vision and
              reduced visual quality.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
              Phacoemulsification is a surgical technique used to remove
              the cataract. It uses ultrasonic energy to fragment the
              cloudy lens, while irrigation and aspiration help remove
              the fragments.
            </p>

            <div className="mt-7 rounded-2xl border border-cyan-300/20 bg-cyan-400/[0.06] p-5">
              <p className="text-xs font-bold tracking-widest text-cyan-300">
                REMEMBER
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Phacoemulsification involves three important concepts:
                ultrasound energy, irrigation, and aspiration.
              </p>
            </div>
          </motion.div>

          {/* RIGHT CONCEPT CARDS */}
          <div className="space-y-5">
            {concepts.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="group rounded-2xl border border-white/10 bg-[#101e30] p-6 transition hover:border-cyan-300/30"
                >
                  <div className="flex items-start gap-5">

                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        color: item.color,
                        backgroundColor: `${item.color}15`,
                      }}
                    >
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {item.description}
                      </p>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* LEARNING OBJECTIVES */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#10233a] to-[#0b1727] p-7 sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-2">

            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <Target size={25} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Learning Objectives
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                By completing this learning module, you should be able
                to understand the essential concepts and terminology
                of phacoemulsification.
              </p>
            </div>

            <div className="space-y-4">
              {objectives.map((objective, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-cyan-300"
                  />

                  <p className="text-sm leading-7 text-slate-300">
                    {objective}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </motion.div>

        {/* BOTTOM NOTE */}
        <div className="mt-10 flex items-center justify-center gap-3 text-center">
          <BookOpen size={18} className="text-cyan-300" />
          <p className="text-xs text-slate-500">
            Build your understanding before exploring the surgical chapters.
          </p>
        </div>

      </div>
    </section>
  );
}
