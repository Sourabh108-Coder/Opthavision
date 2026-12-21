
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  BookOpen,
  ChevronRight,
  Microscope,
  RotateCcw,
} from "lucide-react";

const structures = [
  {
    id: "cornea",
    name: "Cornea",
    category: "Anterior Segment",
    position: { left: "13%", top: "48%" },
    description:
      "The transparent, avascular anterior surface of the eye. It provides most of the eye's refractive power.",
    function: [
      "Refracts incoming light.",
      "Protects the internal structures of the eye.",
      "Maintains a smooth optical surface.",
    ],
    clinical:
      "During phacoemulsification, clear corneal incisions are commonly created to provide surgical access to the anterior chamber.",
  },
  {
    id: "iris",
    name: "Iris",
    category: "Anterior Segment",
    position: { left: "27%", top: "49%" },
    description:
      "The pigmented diaphragm behind the cornea that controls the size of the pupil.",
    function: [
      "Regulates the amount of light entering the eye.",
      "Forms the pupil.",
      "Separates the anterior and posterior chambers.",
    ],
    clinical:
      "Small pupils may make cataract surgery challenging and can require pupil expansion techniques.",
  },
  {
    id: "pupil",
    name: "Pupil",
    category: "Anterior Segment",
    position: { left: "34%", top: "49%" },
    description:
      "The central opening of the iris through which light enters the eye.",
    function: [
      "Allows light to enter the eye.",
      "Changes diameter in response to light and accommodation.",
    ],
    clinical:
      "Adequate pupillary dilation is important for visualization of the lens and safe cataract surgery.",
  },
  {
    id: "lens",
    name: "Crystalline Lens",
    category: "Anterior Segment",
    position: { left: "43%", top: "49%" },
    description:
      "A transparent, biconvex structure located behind the iris and pupil.",
    function: [
      "Focuses light onto the retina.",
      "Changes shape during accommodation.",
      "Contributes to the eye's refractive power.",
    ],
    clinical:
      "Cataract is the opacification of the crystalline lens. Phacoemulsification removes the cataractous lens and replaces it with an intraocular lens.",
  },
  {
    id: "ciliary",
    name: "Ciliary Body",
    category: "Anterior Segment",
    position: { left: "36%", top: "24%" },
    description:
      "A ring-shaped structure containing the ciliary muscle and ciliary processes.",
    function: [
      "Produces aqueous humor.",
      "Controls accommodation through the ciliary muscle.",
      "Provides attachment for zonular fibers.",
    ],
    clinical:
      "The ciliary body and zonules are important for understanding lens support and complications involving zonular weakness.",
  },
  {
    id: "vitreous",
    name: "Vitreous Body",
    category: "Posterior Segment",
    position: { left: "64%", top: "49%" },
    description:
      "A transparent, gel-like substance filling the posterior segment behind the crystalline lens.",
    function: [
      "Maintains the shape of the eyeball.",
      "Provides structural support to the retina.",
      "Transmits light toward the retina.",
    ],
    clinical:
      "Vitreous prolapse into the anterior chamber can occur following posterior capsule rupture during cataract surgery.",
  },
  {
    id: "retina",
    name: "Retina",
    category: "Posterior Segment",
    position: { left: "80%", top: "31%" },
    description:
      "The light-sensitive neural tissue lining the inner posterior wall of the eye.",
    function: [
      "Detects incoming light.",
      "Converts light into electrical signals.",
      "Transmits visual information through the optic nerve.",
    ],
    clinical:
      "Retinal status is important when assessing visual potential before cataract surgery.",
  },
  {
    id: "optic",
    name: "Optic Nerve",
    category: "Posterior Segment",
    position: { left: "91%", top: "50%" },
    description:
      "The nerve connecting the retina to the brain.",
    function: [
      "Carries visual signals to the brain.",
      "Contains the axons of retinal ganglion cells.",
    ],
    clinical:
      "Optic nerve disease, including glaucoma, can limit visual recovery even after technically successful cataract surgery.",
  },
];

export default function VisualLearningPage() {
  const [selected, setSelected] = useState("cornea");

  const activeStructure = structures.find(
    (structure) => structure.id === selected
  );

  const anterior = structures.filter(
    (structure) => structure.category === "Anterior Segment"
  );

  const posterior = structures.filter(
    (structure) => structure.category === "Posterior Segment"
  );

  return (
    <main className="min-h-screen bg-[#050b16] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.07] blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-blue-600/[0.06] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">

        {/* Header */}
        <Link
          href="/phaco"
          className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-300"
        >
          <ArrowLeft size={17} />
          Back to Phaco Course
        </Link>

        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            <Eye size={17} />
            Visual Learning Centre
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Interactive Eye Anatomy
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-400">
            Explore the anatomical structures of the human eye.
            Select a structure to understand its function, location,
            and clinical relevance in ophthalmology and cataract surgery.
          </p>
        </div>

        {/* Learning stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <Eye className="mb-3 text-cyan-400" size={22} />
            <p className="text-2xl font-bold">08</p>
            <p className="mt-1 text-sm text-slate-400">Anatomical structures</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <Microscope className="mb-3 text-cyan-400" size={22} />
            <p className="text-2xl font-bold">02</p>
            <p className="mt-1 text-sm text-slate-400">Major segments</p>
          </div>

          <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:col-span-1">
            <BookOpen className="mb-3 text-cyan-400" size={22} />
            <p className="text-2xl font-bold">Clinical</p>
            <p className="mt-1 text-sm text-slate-400">Surgical correlations</p>
          </div>
        </div>

        {/* Interactive anatomy */}
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1424]/90">

          <div className="flex flex-col gap-2 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold">Explore the Eye</h2>
              <p className="mt-1 text-sm text-slate-400">
                Select any highlighted point to explore its anatomy.
              </p>
            </div>

            <button
              onClick={() => setSelected("cornea")}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <RotateCcw size={15} />
              Reset selection
            </button>
          </div>

          {/* Diagram */}
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#07101e] px-3 py-10 sm:min-h-[440px] sm:px-8">

            <div className="relative w-full max-w-4xl">

              <svg
                viewBox="0 0 800 420"
                className="h-auto w-full"
                role="img"
                aria-label="Simplified cross-sectional diagram of the human eye"
              >
                <defs>
                  <linearGradient id="eyeFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#163c58" />
                    <stop offset="100%" stopColor="#0b2035" />
                  </linearGradient>

                  <linearGradient id="corneaFill" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#0891b2" stopOpacity="0.12" />
                  </linearGradient>
                </defs>

                {/* Main eyeball */}
                <path
                  d="M 160 210 C 160 90 270 45 430 45 C 590 45 690 105 700 210 C 690 315 590 375 430 375 C 270 375 160 330 160 210 Z"
                  fill="url(#eyeFill)"
                  stroke="#38bdf8"
                  strokeWidth="5"
                />

                {/* Cornea */}
                <path
                  d="M 160 110 C 65 115 55 305 160 310 C 145 265 145 155 160 110 Z"
                  fill="url(#corneaFill)"
                  stroke="#67e8f9"
                  strokeWidth="4"
                />

                {/* Iris */}
                <path
                  d="M 218 125 Q 245 210 218 295"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="12"
                  strokeLinecap="round"
                />

                {/* Pupil */}
                <path
                  d="M 238 160 Q 255 210 238 260"
                  fill="none"
                  stroke="#020617"
                  strokeWidth="12"
                  strokeLinecap="round"
                />

                {/* Lens */}
                <ellipse
                  cx="310"
                  cy="210"
                  rx="42"
                  ry="75"
                  fill="#dbeafe"
                  fillOpacity="0.2"
                  stroke="#bae6fd"
                  strokeWidth="4"
                />

                {/* Ciliary body */}
                <path
                  d="M 260 105 Q 280 80 295 115 M 260 315 Q 280 340 295 305"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="9"
                  strokeLinecap="round"
                />

                {/* Vitreous */}
                <path
                  d="M 370 100 Q 530 65 640 150 L 650 270 Q 530 355 370 320 Z"
                  fill="#38bdf8"
                  fillOpacity="0.07"
                  stroke="#38bdf8"
                  strokeOpacity="0.25"
                  strokeWidth="2"
                />

                {/* Retina */}
                <path
                  d="M 665 125 Q 730 210 665 295"
                  fill="none"
                  stroke="#f472b6"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Optic nerve */}
                <path
                  d="M 685 180 Q 760 175 800 150 L 800 270 Q 750 245 685 240 Z"
                  fill="#fbbf24"
                  fillOpacity="0.3"
                  stroke="#fbbf24"
                  strokeWidth="3"
                />

                {/* Zonules */}
                <path d="M 275 130 L 340 105 M 275 290 L 340 315" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 5" />
              </svg>

              {/* Interactive points */}
              {structures.map((structure) => (
                <button
                  key={structure.id}
                  onClick={() => setSelected(structure.id)}
                  aria-label={`Explore ${structure.name}`}
                  aria-pressed={selected === structure.id}
                  title={structure.name}
                  style={{
                    left: structure.position.left,
                    top: structure.position.top,
                  }}
                  className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition duration-200 sm:h-9 sm:w-9 ${
                    selected === structure.id
                      ? "scale-125 border-white bg-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.8)]"
                      : "border-cyan-300 bg-cyan-500/30 hover:scale-125 hover:bg-cyan-400"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-white" />
                </button>
              ))}

            </div>

            <div className="absolute bottom-3 right-4 text-xs text-slate-500">
              Simplified educational illustration
            </div>
          </div>

          {/* Selection and details */}
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

            {/* Structure list */}
            <div className="border-b border-white/10 p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
                Anatomical Structures
              </h3>

              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Anterior Segment
              </p>

              <div className="mb-6 space-y-2">
                {anterior.map((structure) => (
                  <button
                    key={structure.id}
                    onClick={() => setSelected(structure.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition ${
                      selected === structure.id
                        ? "border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                        : "border border-transparent bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]"
                    }`}
                  >
                    {structure.name}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Posterior Segment
              </p>

              <div className="space-y-2">
                {posterior.map((structure) => (
                  <button
                    key={structure.id}
                    onClick={() => setSelected(structure.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition ${
                      selected === structure.id
                        ? "border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                        : "border border-transparent bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]"
                    }`}
                  >
                    {structure.name}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
            </div>

            {/* Details panel */}
            <div className="p-6 sm:p-8">
              <div className="mb-5 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                {activeStructure.category}
              </div>

              <h3 className="text-2xl font-bold sm:text-3xl">
                {activeStructure.name}
              </h3>

              <p className="mt-4 leading-8 text-slate-400">
                {activeStructure.description}
              </p>

              <div className="mt-8">
                <h4 className="mb-4 font-semibold text-white">
                  Functions
                </h4>

                <ul className="space-y-3">
                  {activeStructure.function.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-cyan-300">
                  <Microscope size={17} />
                  Clinical & Surgical Relevance
                </div>

                <p className="text-sm leading-7 text-slate-300">
                  {activeStructure.clinical}
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Footer navigation */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold">Continue your learning</h3>
            <p className="mt-1 text-sm text-slate-400">
              Explore more educational resources in the Phaco course.
            </p>
          </div>

          <Link
            href="/phaco"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Return to Phaco Course
            <ChevronRight size={17} />
          </Link>
        </div>

      </div>
    </main>
  );
}
