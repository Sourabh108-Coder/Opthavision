
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

import {
  Scissors,
  Microscope,
  Eye,
  Syringe,
  Target,
  Waves,
  Droplets,
  Crosshair,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  RotateCcw,
  Award,
  Info,
} from "lucide-react";

const lessons = [
  {
    title: "Introduction to Ophthalmic Surgical Instruments",
    subtitle: "Understanding the instruments used in cataract surgery",
    icon: Microscope,
    content: [
      {
        heading: "What Are Ophthalmic Surgical Instruments?",
        text: "Ophthalmic surgical instruments are specialized instruments designed for delicate procedures involving the eye. They are manufactured to allow precise manipulation of small ocular structures while minimizing unnecessary tissue trauma.",
      },
      {
        heading: "Characteristics of Ophthalmic Instruments",
        points: [
          "Fine and delicate working tips.",
          "High precision and controlled movements.",
          "Ergonomic design for microsurgical handling.",
          "Materials suitable for sterilization and repeated use, where applicable.",
          "Different designs for specific surgical tasks.",
        ],
      },
      {
        heading: "Main Categories",
        points: [
          "Incision-making instruments.",
          "Capsulorhexis instruments.",
          "Hydrodissection cannulas.",
          "Nucleus manipulation instruments.",
          "Irrigation and aspiration instruments.",
          "IOL implantation instruments.",
          "Supporting instruments and accessories.",
        ],
      },
      {
        heading: "Instrument Selection",
        text: "Instrument selection depends on the surgical technique, surgeon preference, ocular anatomy, cataract characteristics and the specific task being performed.",
      },
    ],
    keyPoint:
      "Each ophthalmic instrument has a specific function. Understanding its design and purpose is essential before learning its use during surgery.",
  },
  {
    title: "Incision-Making Instruments",
    subtitle: "Instruments used to create surgical entry wounds",
    icon: Scissors,
    content: [
      {
        heading: "What Are Incision-Making Instruments?",
        text: "Incision-making instruments are used to create the main and auxiliary corneal or limbal incisions required for cataract surgery.",
      },
      {
        heading: "Keratomes",
        text: "A keratome is a specialized ophthalmic blade used to create the main surgical incision. Keratomes are available in different widths and designs according to the intended incision.",
        points: [
          "Straight keratomes.",
          "Angled keratomes.",
          "Different blade widths for different incision requirements.",
        ],
      },
      {
        heading: "Side-Port Blades",
        text: "Side-port blades are used to create smaller auxiliary incisions. These incisions provide access for instruments such as choppers, manipulators and other surgical tools.",
      },
      {
        heading: "Other Incision Instruments",
        points: [
          "Crescent blades may be used in selected wound construction techniques.",
          "MVR blades are used for certain small-gauge incisions and surgical applications.",
          "Blade selection depends on the planned incision and surgical approach.",
        ],
      },
      {
        heading: "Important Considerations",
        points: [
          "Incision architecture influences wound construction.",
          "The incision should be appropriate for the instrument and IOL delivery system.",
          "Wound integrity should be assessed at the end of surgery.",
        ],
      },
    ],
    keyPoint:
      "The keratome is commonly used for the main incision, while a side-port blade is used for smaller auxiliary incisions.",
  },
  {
    title: "Capsulorhexis Instruments",
    subtitle: "Instruments used to create the anterior capsular opening",
    icon: Target,
    content: [
      {
        heading: "What Is Capsulorhexis?",
        text: "Continuous curvilinear capsulorhexis (CCC) is the creation of a continuous circular opening in the anterior lens capsule. It provides access to the lens and is important for subsequent nucleus removal and IOL positioning.",
      },
      {
        heading: "Cystotome",
        text: "A cystotome is a fine instrument used to initiate and guide the opening in the anterior lens capsule. It may be fashioned from a needle or supplied as a dedicated instrument.",
      },
      {
        heading: "Capsulorhexis Forceps",
        text: "Capsulorhexis forceps are designed to grasp and control the capsular flap during creation of the continuous curvilinear opening.",
        points: [
          "Utrata-type forceps.",
          "Other dedicated capsulorhexis forceps designs.",
          "Different tip and handle configurations are available.",
        ],
      },
      {
        heading: "Important Design Features",
        points: [
          "Fine, delicate tips.",
          "Controlled grasping of the capsule.",
          "Good visibility through the surgical microscope.",
          "Ergonomic handling for precise movements.",
        ],
      },
      {
        heading: "Clinical Importance",
        text: "A well-constructed capsulorhexis helps provide access to the lens and supports appropriate IOL placement within the capsular bag in routine cases.",
      },
    ],
    keyPoint:
      "A cystotome can initiate the capsular opening, while capsulorhexis forceps provide controlled grasping and tearing of the capsule.",
  },
  {
    title: "Hydrodissection and Hydrodelineation Cannulas",
    subtitle: "Cannulas used for fluid-assisted separation of lens structures",
    icon: Syringe,
    content: [
      {
        heading: "What Is a Hydrodissection Cannula?",
        text: "A hydrodissection cannula is attached to a syringe containing an appropriate ophthalmic irrigating solution. It is used to introduce fluid beneath the anterior lens capsule to help separate the lens cortex and capsule.",
      },
      {
        heading: "Hydrodissection",
        text: "Hydrodissection uses fluid to separate the lens cortex and capsule. Fluid is introduced beneath the anterior capsule, allowing a fluid wave to pass around the lens in appropriate cases.",
      },
      {
        heading: "Hydrodelineation",
        text: "Hydrodelineation involves introducing fluid within the lens substance to separate the central nucleus from the surrounding epinuclear layer.",
      },
      {
        heading: "Cannula Design",
        points: [
          "Fine metal or other suitable cannula construction.",
          "Curved or angled tips in different designs.",
          "Different tip configurations for access beneath the capsule.",
          "Compatible connection to a syringe.",
        ],
      },
      {
        heading: "Important Considerations",
        points: [
          "The cannula tip should be positioned appropriately.",
          "Fluid injection must be controlled.",
          "The surgeon should monitor the anterior chamber and lens response.",
          "Technique must be adapted to the cataract and ocular anatomy.",
        ],
      },
    ],
    keyPoint:
      "Hydrodissection separates the cortex from the capsule, while hydrodelineation separates the nucleus from the surrounding epinuclear layer.",
  },
  {
    title: "Nucleus Management Instruments",
    subtitle: "Instruments used to manipulate and fragment the lens nucleus",
    icon: Crosshair,
    content: [
      {
        heading: "What Is Nucleus Management?",
        text: "Nucleus management includes the techniques and instruments used to divide, rotate, stabilize and manipulate the lens nucleus during phacoemulsification.",
      },
      {
        heading: "Phacoemulsification Handpiece and Tip",
        text: "The phaco handpiece delivers ultrasonic energy through its tip. The tip assists in fragmenting the nucleus, while aspiration removes fluid and lens material through the aspiration pathway.",
      },
      {
        heading: "Choppers",
        text: "Choppers are used to assist with nucleus manipulation and division. Their designs vary according to the intended technique.",
        points: [
          "Horizontal choppers.",
          "Vertical choppers.",
          "Other specialized nucleus manipulation designs.",
        ],
      },
      {
        heading: "Nucleus Manipulators",
        text: "Manipulators help reposition or stabilize lens material during selected surgical maneuvers.",
      },
      {
        heading: "Nucleus Management Techniques",
        points: [
          "Divide-and-conquer.",
          "Stop-and-chop.",
          "Phaco chop.",
          "Other nucleus disassembly approaches.",
        ],
      },
      {
        heading: "Important Considerations",
        text: "Instrument choice and nucleus management strategy depend on nuclear density, capsular support, zonular status, pupil size, surgical platform and surgeon experience.",
      },
    ],
    keyPoint:
      "The phaco tip delivers ultrasonic energy, while choppers and manipulators assist with nucleus division and control.",
  },
  {
    title: "Irrigation and Aspiration Instruments",
    subtitle: "Instruments used to remove cortex and maintain fluid exchange",
    icon: Droplets,
    content: [
      {
        heading: "What Is an I/A Instrument?",
        text: "An irrigation and aspiration instrument is used to remove residual lens cortex and other material after nucleus removal. Irrigation supplies fluid while aspiration removes fluid and material.",
      },
      {
        heading: "Irrigation Cannula",
        text: "An irrigation cannula delivers fluid into the eye. Irrigation helps maintain the anterior chamber and replaces fluid removed during aspiration.",
      },
      {
        heading: "Aspiration Cannula",
        text: "An aspiration cannula removes residual cortical material and fluid through the aspiration pathway.",
      },
      {
        heading: "Bimanual I/A",
        text: "Bimanual irrigation and aspiration uses separate instruments for irrigation and aspiration. This allows the two functions to be performed through separate incisions.",
      },
      {
        heading: "Coaxial I/A",
        text: "Coaxial irrigation and aspiration combines irrigation and aspiration pathways within a single instrument, commonly used for cortical cleanup.",
      },
      {
        heading: "Important Considerations",
        points: [
          "Appropriate positioning of the instrument.",
          "Controlled aspiration.",
          "Awareness of the posterior capsule.",
          "Maintaining chamber stability.",
          "Avoiding unnecessary stress on the zonules.",
        ],
      },
    ],
    keyPoint:
      "I/A instruments remove residual cortex and fluid. Coaxial and bimanual systems differ in how irrigation and aspiration are delivered.",
  },
  {
    title: "IOL Implantation Instruments",
    subtitle: "Instruments used to insert and position the intraocular lens",
    icon: Eye,
    content: [
      {
        heading: "What Is an IOL?",
        text: "An intraocular lens (IOL) is an artificial lens implanted to replace the optical function of the natural crystalline lens after cataract extraction.",
      },
      {
        heading: "IOL Insertion Forceps",
        text: "IOL forceps are used to handle and implant certain intraocular lenses. Their design depends on the lens type and implantation technique.",
      },
      {
        heading: "IOL Injector Systems",
        text: "An IOL injector system is designed to deliver a foldable intraocular lens through an appropriate incision. It generally consists of an injector body and a compatible cartridge.",
      },
      {
        heading: "Cartridges",
        text: "The cartridge holds and guides the foldable IOL during delivery through the injector system. Cartridge design and compatibility depend on the IOL and injector.",
      },
      {
        heading: "IOL Manipulators",
        text: "IOL manipulators help position or adjust the implanted lens within the capsular bag when required.",
      },
      {
        heading: "Important Considerations",
        points: [
          "Confirm IOL model and power before implantation.",
          "Check compatibility between the IOL and injector system.",
          "Follow the manufacturer's loading and implantation instructions.",
          "Assess IOL position after implantation.",
        ],
      },
    ],
    keyPoint:
      "IOL forceps and injector systems are used for lens delivery, while manipulators may assist with positioning.",
  },
  {
    title: "Supporting Instruments and Accessories",
    subtitle: "Additional instruments used throughout cataract surgery",
    icon: BookOpen,
    content: [
      {
        heading: "Speculum",
        text: "An eyelid speculum keeps the eyelids separated and provides surgical exposure during the procedure.",
      },
      {
        heading: "Fixation Forceps",
        text: "Fixation forceps help stabilize the globe or provide tissue control during selected surgical maneuvers.",
      },
      {
        heading: "Manipulators and Spatulas",
        text: "Ophthalmic manipulators and spatulas are used for delicate positioning and manipulation of intraocular structures or lens material.",
      },
      {
        heading: "Sinskey Hook",
        text: "A Sinskey hook is a fine instrument commonly used to manipulate and position an intraocular lens, including adjustment of its haptics when appropriate.",
      },
      {
        heading: "Other Accessories",
        points: [
          "Syringes and cannulas.",
          "Ophthalmic viscoelastic delivery cannulas.",
          "Instrument trays and sterilization containers.",
          "Appropriate irrigation and aspiration tubing.",
          "Surgical drapes and other sterile accessories.",
        ],
      },
      {
        heading: "Instrument Care",
        points: [
          "Inspect instruments before use.",
          "Handle delicate tips carefully.",
          "Follow validated cleaning and sterilization protocols.",
          "Store instruments in appropriate protective trays.",
          "Remove damaged instruments from clinical use.",
        ],
      },
    ],
    keyPoint:
      "Supporting instruments improve exposure, stabilization, manipulation and safe handling throughout cataract surgery.",
  },
];

const quizQuestions = [
  {
    question: "Which instrument is commonly used to create the main corneal incision?",
    options: ["Utrata forceps", "Keratome", "Sinskey hook", "Chopper"],
    answer: 1,
    explanation:
      "A keratome is a specialized blade commonly used to create the main incision in cataract surgery.",
  },
  {
    question: "Which instrument is commonly used to grasp the anterior capsule during CCC?",
    options: ["Capsulorhexis forceps", "IOL injector", "Speculum", "I/A cannula"],
    answer: 0,
    explanation:
      "Capsulorhexis forceps, such as Utrata-type forceps, are designed to grasp and control the capsular flap.",
  },
  {
    question: "What is the purpose of a hydrodissection cannula?",
    options: [
      "To implant the IOL",
      "To create the main incision",
      "To introduce fluid beneath the anterior capsule",
      "To divide the nucleus mechanically",
    ],
    answer: 2,
    explanation:
      "A hydrodissection cannula delivers fluid beneath the anterior capsule to help separate the cortex and capsule.",
  },
  {
    question: "Which instrument delivers ultrasonic energy to the lens?",
    options: ["Sinskey hook", "Phaco tip", "Speculum", "Utrata forceps"],
    answer: 1,
    explanation:
      "The phaco handpiece and tip deliver ultrasonic energy to help fragment the lens nucleus.",
  },
  {
    question: "What is the main role of a chopper?",
    options: [
      "Measure IOL power",
      "Maintain eyelid separation",
      "Assist with nucleus manipulation and division",
      "Create the side-port incision",
    ],
    answer: 2,
    explanation:
      "Choppers assist with nucleus manipulation and division during phacoemulsification.",
  },
  {
    question: "What does an I/A instrument remove?",
    options: [
      "Residual cortex and fluid",
      "The corneal epithelium",
      "The iris",
      "The optic nerve",
    ],
    answer: 0,
    explanation:
      "Irrigation and aspiration instruments remove residual cortex and fluid after nucleus removal.",
  },
  {
    question: "Which system is designed to deliver a foldable IOL?",
    options: ["Keratome", "Hydrodissection cannula", "IOL injector", "Chopper"],
    answer: 2,
    explanation:
      "An IOL injector and compatible cartridge are designed to deliver a foldable intraocular lens.",
  },
  {
    question: "What is the function of an eyelid speculum?",
    options: [
      "Fragment the nucleus",
      "Keep the eyelids separated",
      "Aspirate cortical material",
      "Position the IOL",
    ],
    answer: 1,
    explanation:
      "An eyelid speculum provides surgical exposure by keeping the eyelids separated.",
  },
];

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-sm font-bold text-cyan-300">
          {String(number).padStart(2, "0")}
        </span>

        <div>
          <h2 className="text-xl font-bold text-white md:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function ConceptBox({ children }) {
  return (
    <div className="my-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.06] p-5">
      <div className="mb-2 flex items-center gap-2 text-cyan-300">
        <Lightbulb size={17} />
        <span className="text-xs font-bold uppercase tracking-wider">
          Key Concept
        </span>
      </div>
      <p className="text-sm leading-7 text-slate-300">{children}</p>
    </div>
  );
}

export default function PhacoInstrumentsContent() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [expandedLessons, setExpandedLessons] = useState(
    lessons.map((_, index) => index === 0)
  );

  const score = quizQuestions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const toggleLesson = (index) => {
    setExpandedLessons((previous) =>
      previous.map((value, i) => (i === index ? !value : value))
    );
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#050b16] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold tracking-wider text-cyan-300">
              PHACO LEARNING MODULE
            </span>
            <span className="text-xs text-slate-500">
              Chapter 04 · 8 Lessons
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Surgical <span className="text-cyan-400">Instruments</span>
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400 md:text-base">
            Learn to identify the instruments used in cataract surgery,
            understand their design and functions, and explore how they
            contribute to different stages of phacoemulsification.
          </p>

          <div className="mt-6 flex flex-wrap gap-5 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <BookOpen size={15} className="text-cyan-400" />
              8 Lessons
            </span>
            <span className="flex items-center gap-2">
              <Microscope size={15} className="text-cyan-400" />
              Instrument Learning
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-cyan-400" />
              Knowledge Quiz
            </span>
          </div>
        </motion.div>

        {/* Learning Objectives */}
        <section className="mb-10 rounded-2xl border border-white/10 bg-[#0a1626] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <CheckCircle2 className="text-cyan-400" size={20} />
            Learning Objectives
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Identify the major instruments used in cataract surgery.",
              "Understand the design and function of incision-making instruments.",
              "Differentiate cystotomes and capsulorhexis forceps.",
              "Understand hydrodissection and hydrodelineation cannulas.",
              "Identify instruments used for nucleus management.",
              "Understand coaxial and bimanual I/A instruments.",
              "Identify instruments used for IOL implantation.",
              "Understand supporting instruments and instrument care.",
            ].map((objective, index) => (
              <div
                key={index}
                className="flex items-start gap-3 text-sm leading-6 text-slate-400"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-cyan-400"
                />
                {objective}
              </div>
            ))}
          </div>
        </section>

        {/* Instrument Workflow */}
        <section className="mb-12">
          <SectionHeading
            number={0}
            title="Instruments Across the Surgical Procedure"
            subtitle="A simplified educational overview of instrument groups"
          />

          <div className="rounded-2xl border border-white/10 bg-[#0a1626] p-5 sm:p-7">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Incision",
                  description: "Keratome and side-port blade",
                  icon: Scissors,
                },
                {
                  title: "Capsulorhexis",
                  description: "Cystotome and capsulorhexis forceps",
                  icon: Target,
                },
                {
                  title: "Lens Removal",
                  description: "Phaco tip, chopper and I/A",
                  icon: Waves,
                },
                {
                  title: "IOL Implantation",
                  description: "Injector, cartridge and manipulator",
                  icon: Eye,
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4 text-center"
                  >
                    <Icon
                      className="mx-auto mb-3 text-cyan-300"
                      size={27}
                    />
                    <p className="text-xs text-slate-500">
                      STAGE 0{index + 1}
                    </p>
                    <h3 className="mt-2 text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-center text-xs leading-6 text-slate-500">
              Simplified overview. Instrument selection and surgical
              sequence vary with technique, surgeon preference and
              clinical circumstances.
            </p>
          </div>
        </section>

        {/* Chapter Lessons */}
        <section className="mb-14">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">
              Chapter Lessons
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Explore all eight lessons in the Surgical Instruments chapter.
            </p>
          </div>

          <div className="space-y-4">
            {lessons.map((lesson, index) => {
              const Icon = lesson.icon;
              const isExpanded = expandedLessons[index];

              return (
                <motion.article
                  key={lesson.title}
                  id={`lesson-${index + 1}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35 }}
                  className="scroll-mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0a1626]"
                >
                  <button
                    type="button"
                    onClick={() => toggleLesson(index)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-white/[0.03] sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                      <Icon className="text-cyan-300" size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-[10px] font-bold tracking-widest text-cyan-400">
                        LESSON {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="text-sm font-bold text-white sm:text-base">
                        {lesson.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {lesson.subtitle}
                      </p>
                    </div>

                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-slate-400 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="border-t border-white/10 px-5 pb-6 pt-5 sm:px-6">
                      <div className="space-y-7">
                        {lesson.content.map((item) => (
                          <div key={item.heading}>
                            <h4 className="mb-2 text-sm font-bold text-cyan-200">
                              {item.heading}
                            </h4>

                            {item.text && (
                              <p className="text-sm leading-7 text-slate-400">
                                {item.text}
                              </p>
                            )}

                            {item.points && (
                              <ul className="mt-3 space-y-2">
                                {item.points.map((point, pointIndex) => (
                                  <li
                                    key={pointIndex}
                                    className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>

                      <ConceptBox>{lesson.keyPoint}</ConceptBox>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Quiz */}
        <section
          id="instruments-quiz"
          className="mb-12 scroll-mt-8 rounded-2xl border border-cyan-400/20 bg-[#0a1626] p-5 sm:p-8"
        >
          <div className="mb-7">
            <span className="text-[10px] font-bold tracking-widest text-cyan-400">
              TEST YOUR KNOWLEDGE
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Surgical Instruments Quiz
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Answer these eight questions to check your understanding.
            </p>
          </div>

          <div className="space-y-7">
            {quizQuestions.map((question, index) => (
              <div
                key={index}
                className="border-b border-white/10 pb-6 last:border-0"
              >
                <h3 className="mb-4 text-sm font-semibold leading-6 text-white">
                  <span className="mr-2 text-cyan-400">
                    Q{index + 1}.
                  </span>
                  {question.question}
                </h3>

                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => {
                    const isSelected = answers[index] === optionIndex;
                    const isCorrect = question.answer === optionIndex;

                    let optionStyle =
                      "border-white/10 bg-white/[0.02] text-slate-400 hover:border-cyan-400/30";

                    if (isSelected) {
                      optionStyle =
                        "border-cyan-400/40 bg-cyan-400/10 text-cyan-200";
                    }

                    if (submitted && isCorrect) {
                      optionStyle =
                        "border-green-400/30 bg-green-400/10 text-green-300";
                    } else if (submitted && isSelected && !isCorrect) {
                      optionStyle =
                        "border-red-400/30 bg-red-400/10 text-red-300";
                    }

                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((previous) => ({
                            ...previous,
                            [index]: optionIndex,
                          }))
                        }
                        className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-xs transition sm:text-sm ${optionStyle}`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-[10px]">
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        <span className="flex-1">{option}</span>

                        {submitted && isCorrect && (
                          <CheckCircle2 size={17} />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="mt-3 rounded-lg bg-white/[0.03] p-3 text-xs leading-6 text-slate-400">
                    <span className="font-bold text-cyan-300">
                      Explanation:{" "}
                    </span>
                    {question.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {!submitted ? (
            <button
              type="button"
              disabled={Object.keys(answers).length !== quizQuestions.length}
              onClick={() => setSubmitted(true)}
              className="mt-5 w-full rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-[#06111e] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Submit Answers
            </button>
          ) : (
            <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] p-5 text-center">
              <p className="text-xs font-bold tracking-widest text-cyan-300">
                YOUR RESULT
              </p>

              <p className="my-3 text-4xl font-extrabold text-white">
                {score}/{quizQuestions.length}
              </p>

              <p className="text-sm text-slate-400">
                {score === quizQuestions.length
                  ? "Excellent! You answered every question correctly."
                  : score >= 5
                    ? "Good work! Review the explanations to improve further."
                    : "Keep learning! Revisit the lessons and try again."}
              </p>

              <button
                type="button"
                onClick={resetQuiz}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 px-5 py-2.5 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400/10"
              >
                <RotateCcw size={15} />
                Try Again
              </button>
            </div>
          )}
        </section>

        {/* Summary */}
        <section className="mb-10 rounded-2xl border border-white/10 bg-[#0a1626] p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-bold text-white">
            Chapter Summary
          </h2>

          <p className="text-sm leading-7 text-slate-400">
            Ophthalmic surgical instruments are designed for precise
            manipulation of delicate ocular structures. Different
            instruments are used for incision creation, capsulorhexis,
            hydrodissection, nucleus management, irrigation and
            aspiration, and IOL implantation. Understanding their
            design, purpose and correct handling is an important
            foundation for learning cataract surgery.
          </p>

          <div className="mt-5 rounded-xl border border-yellow-400/20 bg-yellow-400/[0.05] p-4">
            <p className="text-xs font-bold text-yellow-300">
              EDUCATIONAL NOTE
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              This chapter is for educational purposes. Instrument
              handling and surgical techniques require supervised
              clinical training and must follow appropriate
              sterilization protocols and manufacturer instructions.
            </p>
          </div>
        </section>

        {/* Chapter Navigation */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <Link
            href="/phaco/fluidics"
            className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/30"
          >
            <ArrowRight
              size={18}
              className="rotate-180 text-cyan-400"
            />
            <div>
              <p className="text-[10px] text-slate-500">
                PREVIOUS CHAPTER
              </p>
              <p className="text-sm font-semibold text-white">
                Phaco Fluidics
              </p>
            </div>
          </Link>

          <Link
            href="/phaco/surgical-steps"
            className="group flex items-center justify-end gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4 transition hover:bg-cyan-400/10"
          >
            <div className="text-right">
              <p className="text-[10px] text-slate-500">
                NEXT CHAPTER
              </p>
              <p className="text-sm font-semibold text-cyan-300">
                Surgical Steps
              </p>
            </div>
            <ArrowRight
              size={18}
              className="text-cyan-400 transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </main>
  );
}
