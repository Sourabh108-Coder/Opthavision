
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "Introduction to Ocular Anatomy",
    description: "An overview of the human eye and its major anatomical divisions.",
    href: "/anatomy/introduction",
  },
  {
    number: "02",
    title: "Orbit and Ocular Adnexa",
    description: "Explore the orbit, eyelids, conjunctiva, lacrimal apparatus and muscles.",
    href: "/anatomy/orbit",
  },
  {
    number: "03",
    title: "Anatomy of the Eyeball",
    description: "Understand the three coats, chambers and internal structures.",
    href: "/anatomy/eyeball",
  },
  {
    number: "04",
    title: "Cornea and Sclera",
    description: "Study corneal layers, scleral anatomy and the limbus.",
    href: "/anatomy/cornea-sclera",
  },
  {
    number: "05",
    title: "Anterior Chamber, Iris and Ciliary Body",
    description: "Explore the anterior segment, angle anatomy and aqueous pathway.",
    href: "/anatomy/anterior-segment",
  },
  {
    number: "06",
    title: "Lens and Zonular Apparatus",
    description: "Understand lens structure, zonules and accommodation.",
    href: "/anatomy/lens",
  },
  {
    number: "07",
    title: "Vitreous and Retina",
    description: "Learn the retinal layers, macula, fovea and vitreous anatomy.",
    href: "/anatomy/retina-vitreous",
  },
  {
    number: "08",
    title: "Choroid and Uveal Tract",
    description: "Study the uveal structures and choroidal circulation.",
    href: "/anatomy/uveal-tract",
  },
  {
    number: "09",
    title: "Optic Nerve and Visual Pathway",
    description: "Follow the visual pathway from the retina to the visual cortex.",
    href: "/anatomy/visual-pathway",
  },
  {
    number: "10",
    title: "Ocular Blood Supply and Innervation",
    description: "Explore ocular vessels, cranial nerves and autonomic innervation.",
    href: "/anatomy/blood-supply-innervation",
  },
];

export default function AnatomyChapters() {
  return (
    <section id="chapters" className="px-5 py-24 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-[1400px]">

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <p className="text-xs font-bold tracking-[3px] text-cyan-300">
              STRUCTURED LEARNING
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
              Explore the Chapters
            </h2>

            <p className="mt-4 max-w-xl text-slate-400">
              Progress through carefully organized lessons covering
              the complete anatomy of the human eye.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-cyan-300">
            <BookOpen size={18} />
            10 Learning Chapters
          </div>

        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {chapters.map((chapter, index) => (

            <motion.div
              key={chapter.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.08 }}
              whileHover={{ y: -6 }}
            >

              <Link
                href={chapter.href}
                className="group block h-full rounded-2xl border border-white/10 bg-gradient-to-br from-[#14243a] to-[#0b1727] p-7 transition hover:border-cyan-300/40"
              >

                <div className="flex items-center justify-between">

                  <span className="text-sm font-bold tracking-widest text-cyan-300">
                    CHAPTER {chapter.number}
                  </span>

                  <ArrowRight
                    size={19}
                    className="text-slate-500 transition group-hover:translate-x-2 group-hover:text-cyan-300"
                  />

                </div>

                <h3 className="mt-8 text-xl font-bold leading-snug">
                  {chapter.title}
                </h3>

                <p className="mt-4 min-h-[72px] text-sm leading-7 text-slate-400">
                  {chapter.description}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <span className="text-sm font-semibold text-cyan-300">
                    Explore chapter →
                  </span>
                </div>

              </Link>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}
