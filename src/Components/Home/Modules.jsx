"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { modules } from "@/Data/modules";

export default function Modules() {
  return (
    <section
      id="modules"
      className="border-y border-white/10 bg-[#091321] px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px]">

        <p className="text-xs font-bold tracking-[3px] text-cyan-300">
          THE LEARNING CENTRE
        </p>

        <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
          Explore Ophthalmology
        </h2>

        <p className="mt-4 max-w-xl text-slate-400">
          Choose a topic and start your visual learning journey.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {modules.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.number}
                href={item.href}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -7 }}
                className="group rounded-2xl border border-white/10 bg-gradient-to-br from-[#14243a] to-[#0b1727] p-7 transition hover:border-cyan-300/40"
              >
                <div className="flex justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      color: item.color,
                      backgroundColor: `${item.color}15`,
                    }}
                  >
                    <Icon size={26} />
                  </div>

                  <span className="text-xs text-slate-600">
                    {item.number}
                  </span>
                </div>

                <p className="mt-8 text-xs uppercase tracking-wider text-slate-500">
                  {item.subtitle}
                </p>

                <h3 className="mt-2 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 min-h-[72px] text-sm leading-6 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-sm font-semibold text-cyan-300">
                    Explore module
                  </span>

                  <ArrowRight
                    size={18}
                    className="text-cyan-300 transition group-hover:translate-x-2"
                  />
                </div>
              </motion.a>
            );
          })}

        </div>
      </div>
    </section>
  );
}