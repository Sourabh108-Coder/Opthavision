
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  Waves,
  Eye,
  Microscope,
  Info,
  Award,
  ChevronDown,
  Activity,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";

// LEARNING OBJECTIVES
const objectives = [
  "Define phacoemulsification.",
  "Understand cataract and crystalline lens anatomy.",
  "Learn the history of phaco surgery.",
  "Understand ultrasound, irrigation and aspiration.",
  "Identify the indications for cataract surgery.",
  "Understand advantages and limitations.",
];

// HISTORY
const history = [
  {
    year: "Before modern phaco",
    title: "Traditional Cataract Surgery",
    description:
      "Early cataract procedures included couching, intracapsular cataract extraction and extracapsular cataract extraction. These techniques evolved as surgical understanding and instrumentation improved.",
  },
  {
    year: "1967",
    title: "Introduction of Phacoemulsification",
    description:
      "Charles D. Kelman introduced phacoemulsification. His technique used ultrasonic energy to fragment the cataractous lens, allowing its removal through a smaller incision.",
  },
  {
    year: "Later developments",
    title: "Improvement in Phaco Technology",
    description:
      "Improvements in ultrasound delivery, aspiration systems, irrigation, fluidics and surgical instruments increased the control and efficiency of cataract surgery.",
  },
  {
    year: "Modern era",
    title: "Modern Phacoemulsification",
    description:
      "Modern machines use advanced fluidics, energy modulation and improved surgical platforms to support cataract surgery.",
  },
];

// BASIC PRINCIPLES
const principles = [
  {
    title: "Ultrasound",
    description:
      "The phaco handpiece generates ultrasonic vibrations at its tip. These vibrations help fragment the cataractous lens into smaller pieces.",
    icon: Waves,
    color: "#52d9ff",
  },
  {
    title: "Irrigation",
    description:
      "Irrigation supplies fluid to the anterior chamber, helps maintain chamber depth and contributes to intraocular fluid balance.",
    icon: Eye,
    color: "#5ce4b1",
  },
  {
    title: "Aspiration",
    description:
      "Aspiration removes fluid and fragmented lens material through the aspiration pathway.",
    icon: Microscope,
    color: "#ad9aff",
  },
];

// INDICATIONS
const indications = [
  {
    title: "Visually Significant Cataract",
    description:
      "Cataract causing visual impairment that affects daily activities and quality of life.",
  },
  {
    title: "Glare and Reduced Contrast",
    description:
      "Cataract causing troublesome glare, reduced contrast sensitivity or difficulty with functional vision.",
  },
  {
    title: "Posterior Segment Assessment",
    description:
      "Cataract preventing adequate examination or treatment of important posterior segment conditions.",
  },
  {
    title: "Lens-Related Complications",
    description:
      "Certain cataracts associated with clinically significant lens-related complications.",
  },
];

// ADVANTAGES
const advantages = [
  "Small-incision surgical approach.",
  "Usually less surgically induced astigmatism than larger-incision techniques.",
  "Often faster visual rehabilitation in uncomplicated cases.",
  "Established and widely used surgical technology.",
  "Allows intraocular lens implantation in the same procedure in typical cases.",
];

// LIMITATIONS
const limitations = [
  "Requires specialized surgical equipment.",
  "Requires significant surgical training and experience.",
  "Ultrasound energy can injure the corneal endothelium.",
  "Complex or very dense cataracts may require modified techniques.",
  "Potential complications include capsular rupture and zonular damage.",
];

// IMPORTANT TERMINOLOGY
const terms = [
  ["Cataract", "Opacification of the natural crystalline lens."],
  ["Nucleus", "The central, relatively compact part of the crystalline lens."],
  ["Cortex", "The peripheral lens material surrounding the nucleus."],
  ["Capsule", "The transparent basement membrane surrounding the lens."],
  ["Phacoemulsification", "Cataract extraction using ultrasonic energy."],
  ["IOL", "Intraocular lens implanted to replace the optical function of the natural lens."],
  ["Irrigation", "Controlled delivery of fluid into the eye."],
  ["Aspiration", "Controlled removal of fluid and lens material."],
];

// QUIZ QUESTIONS
const questions = [
  {
    question: "Who introduced phacoemulsification?",
    options: [
      "Harold Ridley",
      "Charles D. Kelman",
      "Albrecht von Graefe",
      "Sir William Osler",
    ],
    answer: 1,
    explanation:
      "Charles D. Kelman introduced phacoemulsification in 1967.",
  },
  {
    question: "What is the main function of ultrasound?",
    options: [
      "Measure eye pressure",
      "Examine the retina",
      "Fragment the cataractous lens",
      "Implant the IOL",
    ],
    answer: 2,
    explanation:
      "Ultrasound produces vibrations that help fragment the cataractous lens.",
  },
  {
    question: "What is the role of irrigation?",
    options: [
      "Maintain the anterior chamber and supply fluid",
      "Measure corneal thickness",
      "Replace the natural lens",
      "Examine the optic nerve",
    ],
    answer: 0,
    explanation:
      "Irrigation provides fluid and contributes to anterior chamber stability.",
  },
  {
    question: "What does IOL stand for?",
    options: [
      "Internal Optical Layer",
      "Intraocular Lens",
      "Intraoperative Light",
      "Internal Ocular Ligament",
    ],
    answer: 1,
    explanation: "IOL stands for intraocular lens.",
  },
];

// REUSABLE SECTION HEADING
function SectionHeading({ number, title, description }) {
  return (
    <div className="mb-7">
      <p className="text-xs font-bold tracking-[3px] text-cyan-300">
        LESSON {number}
      </p>

      <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-8 text-slate-400">
        {description}
      </p>
    </div>
  );
}

// REUSABLE CONTENT CARD
function ContentCard({ title, children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-white/10 bg-[#101e30] p-5 ${className}`}
    >
      <h3 className="font-bold text-cyan-300">{title}</h3>
      <div className="mt-3 text-sm leading-7 text-slate-400">
        {children}
      </div>
    </div>
  );
}

// MAIN COMPONENT
export default function IntroductionContent() {
  const [expandedLesson, setExpandedLesson] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.filter(
    (question, index) => answers[index] === question.answer
  ).length;

  const toggleLesson = (index) => {
    setExpandedLesson((current) => (current === index ? -1 : index));
  };

  return (
    <article className="mx-auto max-w-[1050px] px-5 py-10 sm:px-8 lg:px-12">

      {/* CHAPTER INTRO */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-2 text-[10px] font-bold tracking-wider text-cyan-300">
          CHAPTER 01
        </span>

        <h1 className="mt-7 text-3xl font-bold leading-tight text-white sm:text-5xl">
          Introduction to{" "}
          <span className="text-cyan-300">Phacoemulsification</span>
        </h1>

        <p className="mt-6 text-sm leading-8 text-slate-400 sm:text-base">
          Cataract surgery is one of the most commonly performed
          operations in ophthalmology. Phacoemulsification is a
          widely used technique for removing the opacified natural
          crystalline lens using ultrasonic technology.
        </p>

        <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
          In this chapter, you will learn what phacoemulsification
          means, how it developed, its basic principles, when it
          is indicated and its advantages and limitations.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {[
            "5 Lessons",
            "Beginner Level",
            "Interactive Quiz",
          ].map((item) => (
            <span
              key={item}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-400"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      {/* LEARNING OBJECTIVES */}
      <section className="mt-16">
        <div className="flex items-center gap-3">
          <GraduationCap className="text-cyan-300" size={24} />

          <h2 className="text-2xl font-bold text-white">
            Learning Objectives
          </h2>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {objectives.map((item) => (
            <div
              key={item}
              className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4"
            >
              <CheckCircle2
                className="mt-1 shrink-0 text-cyan-300"
                size={18}
              />

              <p className="text-sm leading-7 text-slate-300">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PHACO OVERVIEW */}
      <section className="mt-16">
        <div className="flex items-center gap-3">
          <Activity className="text-cyan-300" size={23} />

          <h2 className="text-2xl font-bold text-white">
            Phacoemulsification at a Glance
          </h2>
        </div>

        <p className="mt-4 text-sm leading-8 text-slate-400">
          Phacoemulsification combines ultrasonic energy with
          controlled irrigation and aspiration to remove the
          cataractous lens through a small surgical incision.
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-[#101e30] p-5 text-center"
              >
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{
                    color: item.color,
                    backgroundColor: `${item.color}15`,
                  }}
                >
                  <Icon size={24} />
                </div>

                <p className="mt-4 text-xs tracking-widest text-slate-500">
                  STEP 0{index + 1}
                </p>

                <h3
                  className="mt-2 font-bold"
                  style={{ color: item.color }}
                >
                  {item.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* EXPANDABLE LESSONS */}
      <section className="mt-20">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[3px] text-cyan-300">
            CHAPTER CONTENT
          </p>

          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Explore the Lessons
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            Open each lesson to explore its concepts and important
            learning points.
          </p>
        </div>

        <div className="space-y-4">

          {/* LESSON 1 */}
          <div
            id="lesson-1"
            className="scroll-mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1727]"
          >
            <button
              type="button"
              onClick={() => toggleLesson(0)}
              aria-expanded={expandedLesson === 0}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/[0.03] sm:p-6"
            >
              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  LESSON 01
                </p>
                <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                  What is Phacoemulsification?
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  Cataract, lens anatomy and the concept of phaco surgery
                </p>
              </div>

              <ChevronDown
                className={`shrink-0 text-cyan-300 transition-transform duration-300 ${
                  expandedLesson === 0 ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expandedLesson === 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/10 p-5 sm:p-7">

                    <SectionHeading
                      number="01"
                      title="Understanding Cataract"
                      description="Understand cataract formation, lens anatomy and the concept of ultrasonic cataract extraction."
                    />

                    <p className="text-sm leading-8 text-slate-400">
                      The crystalline lens is a transparent, biconvex
                      structure located behind the iris. Its main
                      function is to focus light onto the retina.
                      It also changes shape during accommodation to
                      help the eye focus at different distances.
                    </p>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      A cataract develops when the natural lens loses
                      its transparency. Changes in lens proteins and
                      lens structure cause light scattering and
                      reduced optical clarity. Patients may
                      experience blurred vision, glare, reduced
                      contrast and difficulty with everyday activities.
                    </p>

                    <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#101e30]">
                      <img
                        src="/images/phaco/educational-illustartion-of-phaco.webp"
                        alt="Educational phacoemulsification illustration"
                        className="w-full object-contain"
                      />

                      <p className="border-t border-white/10 p-4 text-xs text-slate-500">
                        Educational illustration of phacoemulsification.
                      </p>
                    </div>

                    <h3 className="mt-10 text-xl font-bold text-white">
                      How Does Phacoemulsification Work?
                    </h3>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      Phacoemulsification uses a specialized handpiece
                      that produces ultrasonic vibration. This energy
                      helps fragment the cataractous lens into smaller
                      pieces, which are subsequently removed through
                      an aspiration system.
                    </p>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      After cataract removal, an artificial
                      intraocular lens (IOL) is commonly implanted
                      to restore the optical focusing function of
                      the natural lens.
                    </p>

                    <h3 className="mt-10 text-xl font-bold text-white">
                      Anatomy of the Crystalline Lens
                    </h3>

                    <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#101e30]">
                      <img
                        src="/images/phaco/crystalline-lens-anatomy.webp"
                        alt="Crystalline lens anatomy"
                        className="w-full rounded-2xl object-contain"
                      />
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <ContentCard title="Lens Capsule">
                        Transparent elastic basement membrane
                        surrounding the lens.
                      </ContentCard>

                      <ContentCard title="Lens Cortex">
                        Peripheral lens fibres surrounding the nucleus.
                      </ContentCard>

                      <ContentCard title="Lens Nucleus">
                        The central portion of the crystalline lens.
                      </ContentCard>

                      <ContentCard title="Zonules">
                        Fibres connecting the lens capsule to the
                        ciliary body.
                      </ContentCard>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* LESSON 2 */}
          <div
            id="lesson-2"
            className="scroll-mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1727]"
          >
            <button
              type="button"
              onClick={() => toggleLesson(1)}
              aria-expanded={expandedLesson === 1}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/[0.03] sm:p-6"
            >
              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  LESSON 02
                </p>
                <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                  History of Phaco
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  Evolution of cataract surgery and phaco technology
                </p>
              </div>

              <ChevronDown
                className={`shrink-0 text-cyan-300 transition-transform duration-300 ${
                  expandedLesson === 1 ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expandedLesson === 1 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/10 p-5 sm:p-7">
                    <SectionHeading
                      number="02"
                      title="History of Phacoemulsification"
                      description="Explore the important historical developments that transformed cataract surgery."
                    />

                    <p className="text-sm leading-8 text-slate-400">
                      Cataract surgery has evolved from traditional
                      techniques involving larger incisions to modern
                      approaches using advanced surgical equipment.
                      The introduction of ultrasonic technology was
                      an important milestone.
                    </p>

                    <div className="mt-9 space-y-6">
                      {history.map((item, index) => (
                        <div key={item.title} className="relative flex gap-5">
                          <div className="flex flex-col items-center">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-400/10 text-xs font-bold text-cyan-300">
                              0{index + 1}
                            </div>

                            {index !== history.length - 1 && (
                              <div className="mt-2 min-h-16 w-px flex-1 bg-cyan-300/20" />
                            )}
                          </div>

                          <div className="flex-1 rounded-xl border border-white/10 bg-[#101e30] p-5">
                            <p className="text-xs font-bold text-cyan-300">
                              {item.year}
                            </p>

                            <h3 className="mt-2 font-bold text-white">
                              {item.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-400">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 rounded-xl border border-cyan-300/20 bg-cyan-400/[0.05] p-5">
                      <Lightbulb className="text-cyan-300" size={22} />

                      <h4 className="mt-3 font-bold text-white">
                        Remember
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        Charles D. Kelman introduced phacoemulsification
                        in 1967.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* LESSON 3 */}
          <div
            id="lesson-3"
            className="scroll-mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1727]"
          >
            <button
              type="button"
              onClick={() => toggleLesson(2)}
              aria-expanded={expandedLesson === 2}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/[0.03] sm:p-6"
            >
              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  LESSON 03
                </p>
                <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                  Basic Principles
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  Ultrasound, irrigation, aspiration and fluidics
                </p>
              </div>

              <ChevronDown
                className={`shrink-0 text-cyan-300 transition-transform duration-300 ${
                  expandedLesson === 2 ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expandedLesson === 2 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/10 p-5 sm:p-7">
                    <SectionHeading
                      number="03"
                      title="Basic Principles of Phacoemulsification"
                      description="Learn the three fundamental components of the phacoemulsification system."
                    />

                    <p className="text-sm leading-8 text-slate-400">
                      Phacoemulsification combines ultrasonic energy
                      and controlled fluid management. Ultrasound,
                      irrigation and aspiration work together during
                      cataract extraction.
                    </p>

                    <div className="mt-8 space-y-5">
                      {principles.map((item, index) => {
                        const Icon = item.icon;

                        return (
                          <div
                            key={item.title}
                            className="rounded-2xl border border-white/10 bg-[#101e30] p-6"
                          >
                            <div className="flex items-center gap-4">
                              <div
                                className="flex h-12 w-12 items-center justify-center rounded-xl"
                                style={{
                                  color: item.color,
                                  backgroundColor: `${item.color}15`,
                                }}
                              >
                                <Icon size={24} />
                              </div>

                              <div>
                                <p className="text-[10px] tracking-widest text-slate-500">
                                  PRINCIPLE 0{index + 1}
                                </p>

                                <h3
                                  className="mt-1 font-bold"
                                  style={{ color: item.color }}
                                >
                                  {item.title}
                                </h3>
                              </div>
                            </div>

                            <p className="mt-5 text-sm leading-8 text-slate-400">
                              {item.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <h3 className="mt-12 text-xl font-bold text-white">
                      Introduction to Fluidics
                    </h3>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      Fluidics describes the movement and management
                      of fluid within the surgical system and the eye.
                      Irrigation and aspiration must be appropriately
                      balanced to help maintain anterior chamber stability.
                    </p>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      Important concepts include flow rate, vacuum,
                      aspiration pressure and anterior chamber stability.
                      We will study these topics in detail in the
                      Fluidics chapter.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* LESSON 4 */}
          <div
            id="lesson-4"
            className="scroll-mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1727]"
          >
            <button
              type="button"
              onClick={() => toggleLesson(3)}
              aria-expanded={expandedLesson === 3}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/[0.03] sm:p-6"
            >
              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  LESSON 04
                </p>
                <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                  Indications
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  When cataract surgery may be considered
                </p>
              </div>

              <ChevronDown
                className={`shrink-0 text-cyan-300 transition-transform duration-300 ${
                  expandedLesson === 3 ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expandedLesson === 3 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/10 p-5 sm:p-7">
                    <SectionHeading
                      number="04"
                      title="Indications for Cataract Surgery"
                      description="Understand the clinical situations in which cataract surgery may be considered."
                    />

                    <p className="text-sm leading-8 text-slate-400">
                      The decision to perform cataract surgery depends
                      on visual symptoms, clinical examination, patient
                      needs and the impact of cataract on daily activities.
                      The presence of lens opacity alone does not
                      automatically mean that surgery is required.
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      {indications.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-xl border border-white/10 bg-[#101e30] p-5"
                        >
                          <h3 className="font-bold text-cyan-300">
                            {item.title}
                          </h3>

                          <p className="mt-3 text-sm leading-7 text-slate-400">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    <h3 className="mt-10 text-xl font-bold text-white">
                      Preoperative Assessment
                    </h3>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      Preoperative assessment includes evaluation of
                      the anterior segment, cornea, pupil, lens,
                      intraocular pressure and posterior segment
                      when visible.
                    </p>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      Biometry and intraocular lens calculations are
                      also important parts of surgical planning.
                      Associated ocular conditions and patient
                      expectations must be considered.
                    </p>

                    <div className="mt-8 rounded-xl border border-cyan-300/20 bg-cyan-400/[0.05] p-5">
                      <Info className="text-cyan-300" size={21} />

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        The choice and timing of surgery require
                        individualized assessment by an ophthalmologist.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* LESSON 5 */}
          <div
            id="lesson-5"
            className="scroll-mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1727]"
          >
            <button
              type="button"
              onClick={() => toggleLesson(4)}
              aria-expanded={expandedLesson === 4}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/[0.03] sm:p-6"
            >
              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  LESSON 05
                </p>
                <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                  Advantages and Limitations
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  Benefits, challenges and possible complications
                </p>
              </div>

              <ChevronDown
                className={`shrink-0 text-cyan-300 transition-transform duration-300 ${
                  expandedLesson === 4 ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expandedLesson === 4 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/10 p-5 sm:p-7">
                    <SectionHeading
                      number="05"
                      title="Advantages and Limitations"
                      description="Explore the benefits and challenges of phacoemulsification."
                    />

                    <div className="grid gap-5 md:grid-cols-2">

                      {/* ADVANTAGES */}
                      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-6">
                        <h3 className="text-xl font-bold text-emerald-300">
                          Advantages
                        </h3>

                        <div className="mt-6 space-y-4">
                          {advantages.map((item) => (
                            <div key={item} className="flex gap-3">
                              <CheckCircle2
                                className="mt-1 shrink-0 text-emerald-300"
                                size={18}
                              />

                              <p className="text-sm leading-7 text-slate-300">
                                {item}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* LIMITATIONS */}
                      <div className="rounded-2xl border border-orange-400/20 bg-orange-400/[0.04] p-6">
                        <h3 className="text-xl font-bold text-orange-300">
                          Limitations
                        </h3>

                        <div className="mt-6 space-y-4">
                          {limitations.map((item) => (
                            <div key={item} className="flex gap-3">
                              <Info
                                className="mt-1 shrink-0 text-orange-300"
                                size={18}
                              />

                              <p className="text-sm leading-7 text-slate-300">
                                {item}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <h3 className="mt-12 text-xl font-bold text-white">
                      Possible Complications
                    </h3>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      Possible complications include posterior capsule
                      rupture, zonular dialysis, corneal endothelial
                      injury, retained lens fragments, infection and
                      postoperative inflammation. Their likelihood
                      and consequences vary with the patient and
                      surgical circumstances.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* IMPORTANT TERMINOLOGY */}
      <section className="mt-24">
        <div className="flex items-center gap-3">
          <BookOpen className="text-cyan-300" size={23} />

          <h2 className="text-2xl font-bold text-white">
            Important Terminology
          </h2>
        </div>

        <div className="mt-7 overflow-hidden rounded-2xl border border-white/10">
          {terms.map(([term, meaning], index) => (
            <div
              key={term}
              className={`grid gap-2 p-5 sm:grid-cols-[180px_1fr] ${
                index !== terms.length - 1
                  ? "border-b border-white/10"
                  : ""
              }`}
            >
              <p className="text-sm font-bold text-cyan-300">
                {term}
              </p>

              <p className="text-sm leading-7 text-slate-400">
                {meaning}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CHAPTER QUIZ */}
      <section className="mt-24">
        <div className="flex items-center gap-3">
          <Award className="text-cyan-300" size={24} />

          <div>
            <p className="text-xs font-bold tracking-widest text-cyan-300">
              TEST YOUR KNOWLEDGE
            </p>

            <h2 className="mt-1 text-2xl font-bold text-white">
              Chapter Quiz
            </h2>
          </div>
        </div>

        <div className="mt-8 space-y-7">
          {questions.map((question, index) => (
            <div
              key={question.question}
              className="rounded-2xl border border-white/10 bg-[#101e30] p-5"
            >
              <p className="text-xs font-bold text-cyan-300">
                QUESTION {index + 1}
              </p>

              <h3 className="mt-3 font-semibold leading-7 text-white">
                {question.question}
              </h3>

              <div className="mt-5 space-y-3">
                {question.options.map((option, optionIndex) => {
                  const selected = answers[index] === optionIndex;
                  const correct = question.answer === optionIndex;

                  let style =
                    "border-white/10 bg-white/[0.02] text-slate-300";

                  if (selected) {
                    style =
                      "border-cyan-300/40 bg-cyan-400/10 text-cyan-200";
                  }

                  if (submitted && correct) {
                    style =
                      "border-emerald-400/40 bg-emerald-400/10 text-emerald-300";
                  } else if (submitted && selected) {
                    style =
                      "border-red-400/40 bg-red-400/10 text-red-300";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [index]: optionIndex,
                        }))
                      }
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${style}`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-xs">
                        {String.fromCharCode(65 + optionIndex)}
                      </span>

                      {option}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="mt-4 text-xs leading-6 text-slate-400">
                  {question.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        {!submitted ? (
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length !== questions.length}
            className="mt-7 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-[#06111d] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit Answers
          </button>
        ) : (
          <div className="mt-7 rounded-xl border border-cyan-300/20 bg-cyan-400/[0.06] p-6">
            <h3 className="text-xl font-bold text-white">
              Your Score: {score}/{questions.length}
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              {score === questions.length
                ? "Excellent! All answers are correct."
                : "Review the explanations and try again."}
            </p>

            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="mt-5 text-sm font-semibold text-cyan-300"
            >
              Try Again
            </button>
          </div>
        )}
      </section>

      {/* CHAPTER SUMMARY */}
      <section className="mt-20 rounded-2xl border border-cyan-300/20 bg-cyan-400/[0.05] p-6 sm:p-8">
        <Lightbulb className="text-cyan-300" size={24} />

        <h2 className="mt-4 text-xl font-bold text-white">
          Chapter Summary
        </h2>

        <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
          <li>
            • Phacoemulsification uses ultrasonic energy to fragment
            the cataractous lens.
          </li>

          <li>
            • Charles D. Kelman introduced phacoemulsification in 1967.
          </li>

          <li>
            • Ultrasound, irrigation and aspiration are fundamental
            components.
          </li>

          <li>
            • Cataract surgery is considered according to symptoms
            and clinical assessment.
          </li>

          <li>
            • Phacoemulsification has advantages, limitations and
            potential complications.
          </li>
        </ul>
      </section>

      {/* EDUCATIONAL DISCLAIMER */}
      <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.025] p-5">
        <Info size={19} className="text-slate-500" />

        <p className="mt-3 text-xs leading-7 text-slate-500">
          Educational content only. This material does not replace
          supervised surgical training or clinical judgment.
          Medical content should be reviewed by a qualified
          ophthalmologist before publication.
        </p>
      </div>

      {/* CHAPTER NAVIGATION */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
        <Link
          href="/phaco"
          className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 transition hover:border-cyan-300/30 hover:text-cyan-300"
        >
          <ArrowLeft size={17} />
          Course Home
        </Link>

        <Link
          href="/phaco/machine"
          className="flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-[#06111d] transition hover:bg-cyan-300"
        >
          Next Chapter
          <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}
