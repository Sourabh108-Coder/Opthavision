
"use client";

import { motion } from "motion/react";
import {
  Eye,
  Brain,
  Microscope,
  Activity,
} from "lucide-react";

const topics = [
  {
    icon: Eye,
    title: "Ocular Structures",
    description:
      "Understand the anatomy of the eyeball, cornea, lens, iris and other essential structures.",
    color: "#52d9ff",
  },
  {
    icon: Brain,
    title: "Visual Pathway",
    description:
      "Explore how visual information travels from the retina to the visual cortex.",
    color: "#ad9aff",
  },
  {
    icon: Microscope,
    title: "Microanatomy",
    description:
      "Study the microscopic architecture and layers of important ocular tissues.",
    color: "#5ce4b1",
  },
  {
    icon: Activity,
    title: "Clinical Correlation",
    description:
      "Connect anatomical knowledge with common ophthalmic conditions and clinical findings.",
    color: "#ffc879",
  },
];

export default function AnatomyOverview() {
  return (
    <section className="border-y border-white/10 bg-[#091321] px-5 py-20 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-[1400px]">

        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[3px] text-cyan-300">
            UNDERSTANDING THE HUMAN EYE
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
            Discover Every Structure
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            Build a strong foundation in ophthalmic anatomy through
            structured lessons, detailed illustrations and clinical
            explanations.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {topics.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#14243a] to-[#0b1727] p-7"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{
                    color: item.color,
                    backgroundColor: `${item.color}15`,
                  }}
                >
                  <Icon size={25} />
                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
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
