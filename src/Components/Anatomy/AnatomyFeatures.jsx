
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Box,
  Image,
  Stethoscope,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Box,
    title: "Interactive 3D Eye Explorer",
    description: "Rotate, zoom and explore anatomical structures in a 3D environment.",
    href: "/anatomy/explorer",
    color: "#52d9ff",
  },
  {
    icon: Image,
    title: "Visual Anatomy Atlas",
    description: "Study labelled illustrations, anatomical sections and histology.",
    href: "/anatomy/atlas",
    color: "#ad9aff",
  },
  {
    icon: Stethoscope,
    title: "Clinical Anatomy",
    description: "Connect anatomical structures with clinical conditions and findings.",
    href: "/anatomy/clinical",
    color: "#5ce4b1",
  },
  {
    icon: ClipboardCheck,
    title: "Anatomy Assessment",
    description: "Test your knowledge with interactive questions and image-based quizzes.",
    href: "/anatomy/assessment",
    color: "#ffc879",
  },
];

export default function AnatomyFeatures() {
  return (
    <section className="border-t border-white/10 bg-[#091321] px-5 py-24 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-[1400px]">

        <div className="max-w-3xl ">
          <p className="text-xs font-bold tracking-[3px] text-cyan-300">
            LEARN BEYOND THE CHAPTERS
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
            Explore Anatomy Interactively
          </h2>

          <p className="mt-4 leading-7 text-slate-400">
            Go beyond traditional textbooks with interactive exploration,
            visual resources and clinical learning.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -7 }}
              >

                <Link
                  href={feature.href}
                  className="group block h-full rounded-2xl border border-white/10 bg-gradient-to-br from-[#14243a] to-[#0b1727] p-7 transition hover:border-cyan-300/40"
                >

                  <div className="flex justify-between">

                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{
                        color: feature.color,
                        backgroundColor: `${feature.color}15`,
                      }}
                    >
                      <Icon size={25} />
                    </div>

                    <ArrowRight
                      size={19}
                      className="text-slate-500 transition group-hover:translate-x-2 group-hover:text-cyan-300"
                    />

                  </div>

                  <h3 className="mt-8 text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-4 min-h-[80px] text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <span className="text-sm font-semibold text-cyan-300">
                      Explore feature
                    </span>
                  </div>

                </Link>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
