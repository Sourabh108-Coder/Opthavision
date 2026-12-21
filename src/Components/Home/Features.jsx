"use client";

import { Eye, Microscope, BookOpen } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Eye,
    title: "Interactive Anatomy",
    description: "Explore anatomical structures with 3D models and labels.",
  },
  {
    icon: Microscope,
    title: "Surgical Visualization",
    description: "Understand surgical concepts through educational animations.",
  },
  {
    icon: BookOpen,
    title: "Clinical Knowledge",
    description: "Learn through clinical cases, revision notes and quizzes.",
  },
];

export default function Features() {
  return (
    <section id="features" className="px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[3px] text-cyan-300">
            A NEW WAY TO LEARN
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
            Beyond traditional learning.
          </h2>

          <p className="mt-5 text-slate-400">
            Turn complex ophthalmology concepts into understandable visual experiences.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                  <Icon size={25} />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}