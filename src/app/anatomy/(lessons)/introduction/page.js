
"use client";

import Link from "next/link";
import {
  BookOpen,
  Target,
  Eye,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const objectives = [
  "Understand the basic anatomy and organization of the human eye.",
  "Identify the major anatomical regions of the eyeball.",
  "Understand the three coats (tunics) of the eyeball.",
  "Recognize the relationship between ocular structures and vision.",
  "Understand the importance of ocular anatomy in clinical practice.",
];

const sections = [
  {
    title: "1. Introduction to the Eye",
    content:
      "The eye is a specialized sensory organ responsible for vision. It receives light from the environment and converts it into electrical signals that are interpreted by the brain. The eye works together with the visual pathways and the brain to produce the sense of sight.",
  },
  {
    title: "2. General Organization of the Eye",
    content:
      "The eyeball is approximately spherical and lies within the bony orbit. Its major structures include the cornea, iris, pupil, lens, vitreous body, retina and optic nerve. These structures work together to focus light, detect visual information and transmit signals to the brain.",
  },
  {
    title: "3. Anatomical Regions of the Eye",
    content:
      "For learning purposes, the eye can be divided into the anterior segment and posterior segment. The anterior segment includes structures such as the cornea, anterior chamber, iris, ciliary body and lens. The posterior segment includes the vitreous body, retina, choroid and optic nerve head.",
  },
  {
    title: "4. Three Coats of the Eyeball",
    content:
      "The wall of the eyeball is organized into three main coats: the fibrous coat, vascular coat and nervous coat. Each coat has specialized structures and functions that help protect the eye, nourish its tissues and support vision.",
  },
];

const coats = [
  {
    name: "Fibrous Coat",
    structures: "Cornea and Sclera",
    function: "Provides protection, maintains the shape of the eyeball and helps focus incoming light.",
  },
  {
    name: "Vascular Coat (Uvea)",
    structures: "Choroid, Ciliary Body and Iris",
    function: "Provides blood supply, produces aqueous humour and regulates the amount of light entering the eye.",
  },
  {
    name: "Nervous Coat",
    structures: "Retina",
    function: "Contains photoreceptors and converts light into electrical signals for visual processing.",
  },
];

export default function IntroductionPage() {
  return (
    <div className="space-y-7">

      {/* Chapter Header */}
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#12243a] to-[#091321] p-6 sm:p-8">
        <div className="text-xs font-bold tracking-[2px] text-cyan-400">
          ANATOMY MODULE / CHAPTER 01
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Introduction to Ocular Anatomy
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          Begin your study of the human eye by understanding its
          general organization, major anatomical regions and
          structural layers.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-400">
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            Chapter 01
          </span>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            Basic Anatomy
          </span>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            Beginner Level
          </span>
        </div>
      </section>

      {/* Learning Objectives */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1727] p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
            <Target size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">
              Learning Objectives
            </h2>
            <p className="text-xs text-slate-500">
              What you will learn in this chapter
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {objectives.map((objective, index) => (
            <div key={index} className="flex items-start gap-3">
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-cyan-400"
              />
              <p className="text-sm leading-6 text-slate-300">
                {objective}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1727] p-6 sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <Eye className="text-cyan-300" size={21} />
          <h2 className="text-xl font-bold text-white">
            Understanding the Human Eye
          </h2>
        </div>

        <p className="text-sm leading-8 text-slate-300">
          The human eye is a complex sensory organ that enables us
          to perceive light, shapes, colours and movement. It acts
          like an optical system, focusing light onto the retina.
          Specialized retinal cells convert light into electrical
          signals, which travel through the optic nerve to the brain.
        </p>

        <p className="mt-4 text-sm leading-8 text-slate-300">
          Understanding ocular anatomy is essential for studying
          ophthalmology. Knowledge of the normal structure of the
          eye helps us understand diseases, clinical examination,
          diagnostic procedures and ophthalmic surgeries.
        </p>
      </section>

      {/* General Organization */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1727] p-6 sm:p-7">
        <h2 className="text-xl font-bold text-white">
          General Organization of the Eye
        </h2>

        <p className="mt-4 text-sm leading-8 text-slate-300">
          The eyeball is located within the bony orbit. It is
          approximately spherical, with a transparent anterior
          surface called the cornea and a posterior connection
          to the optic nerve.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/[0.05] p-5">
            <h3 className="font-semibold text-cyan-300">
              Anterior Segment
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              Includes the cornea, anterior chamber, iris,
              ciliary body and lens.
            </p>
          </div>

          <div className="rounded-xl border border-violet-400/15 bg-violet-400/[0.05] p-5">
            <h3 className="font-semibold text-violet-300">
              Posterior Segment
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              Includes the vitreous body, retina, choroid
              and optic nerve head.
            </p>
          </div>
        </div>
      </section>

      {/* Three Coats */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1727] p-6 sm:p-7">
        <h2 className="text-xl font-bold text-white">
          Three Coats of the Eyeball
        </h2>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          The wall of the eyeball consists of three major
          anatomical layers, also known as tunics.
        </p>

        <div className="mt-6 space-y-4">
          {coats.map((coat, index) => (
            <div
              key={coat.name}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-300">
                  0{index + 1}
                </span>
                <h3 className="font-semibold text-white">
                  {coat.name}
                </h3>
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Main Structures
              </p>
              <p className="mt-2 text-sm text-slate-300">
                {coat.structures}
              </p>

              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Main Function
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                {coat.function}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Clinical Importance */}
      <section className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-6">
        <div className="flex items-center gap-3">
          <Lightbulb size={21} className="text-cyan-300" />
          <h2 className="text-lg font-bold text-cyan-200">
            Clinical Importance
          </h2>
        </div>

        <p className="mt-4 text-sm leading-8 text-slate-300">
          Ocular anatomy forms the foundation of clinical
          ophthalmology. For example, understanding the cornea
          helps in evaluating corneal disease and performing
          corneal surgery. Understanding the lens is essential
          for cataract surgery, while retinal anatomy is important
          in diagnosing and treating retinal disorders.
        </p>
      </section>

      {/* Key Points */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1727] p-6">
        <h2 className="text-xl font-bold text-white">
          Chapter Summary
        </h2>

        <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
          <li>• The eye is a specialized sensory organ responsible for vision.</li>
          <li>• The eyeball is located within the bony orbit.</li>
          <li>• The eye can be studied in terms of anterior and posterior segments.</li>
          <li>• Its wall consists of fibrous, vascular and nervous coats.</li>
          <li>• The retina converts light into electrical signals.</li>
          <li>• The optic nerve carries visual information towards the brain.</li>
        </ul>
      </section>

      {/* Chapter Navigation */}
      <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/anatomy"
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 transition hover:bg-white/5"
        >
          <ArrowLeft size={16} />
          Anatomy Overview
        </Link>

        <Link
          href="/anatomy/orbit-adnexa"
          className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#050b16] transition hover:bg-cyan-300"
        >
          Next Chapter
          <ArrowRight size={16} />
        </Link>
      </div>

    </div>
  );
}
