
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

import {
  Monitor,
  Settings,
  Waves,
  Droplets,
  Footprints,
  Cpu,
  Activity,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Info,
  Award,
  Eye,
  ChevronDown,
  RotateCcw,
} from "lucide-react";

const objectives = [
  "Understand the purpose of a phacoemulsification machine.",
  "Identify the major components of the machine.",
  "Understand the function of the phaco handpiece and tip.",
  "Learn the basic irrigation and aspiration systems.",
  "Understand the role of the foot pedal.",
  "Recognize how the machine coordinates energy and fluidics.",
];

const lessons = [
  {
    title: "Introduction to the Phaco Machine",
    subtitle: "Understanding the purpose of the phacoemulsification platform",
    icon: Monitor,
    image: "/images/phaco/phaco-machine.webp",
    imageAlt: "Modern phacoemulsification machine",
    imageCaption:
      "Educational image of a modern phacoemulsification machine. Machine designs vary between manufacturers.",
    content: [
      {
        heading: "What is a Phaco Machine?",
        text: "A phacoemulsification machine is an advanced ophthalmic surgical system designed to support cataract removal using ultrasonic energy and controlled fluid management.",
      },
      {
        heading: "A Complete Surgical System",
        text: "Unlike a simple surgical instrument, the phaco machine is a complete system. It combines electronic controls, an ultrasonic handpiece, irrigation, aspiration, and other supporting components.",
      },
      {
        heading: "Why is the Machine Important?",
        points: [
          "Provides ultrasonic energy through a specialized handpiece.",
          "Supports irrigation and aspiration systems.",
          "Allows the surgeon to control selected machine functions.",
          "Provides information through its electronic display.",
          "Coordinates multiple systems during cataract surgery.",
        ],
      },
    ],
    keyPoint:
      "A phaco machine is an integrated ophthalmic surgical platform that coordinates energy delivery, fluidics, and surgeon controls.",
  },
  {
    title: "Main Components of the Phaco Machine",
    subtitle: "Explore the major parts and their functions",
    icon: Settings,
    content: [
      {
        heading: "Machine Console",
        text: "The central control unit of the phaco machine. It contains the electronic systems, user interface, and controls used to manage the different functions of the platform.",
      },
      {
        heading: "Phaco Handpiece",
        text: "A specialized instrument that converts electrical energy into mechanical ultrasonic vibration at its tip.",
      },
      {
        heading: "Irrigation System",
        text: "Provides fluid to the eye and contributes to maintaining the anterior chamber during surgery.",
      },
      {
        heading: "Aspiration System",
        text: "Removes fluid and lens material through the aspiration pathway and transfers it towards the collection system.",
      },
      {
        heading: "Foot Pedal",
        text: "Allows the surgeon to control selected machine functions during surgery. Its operation depends on the platform and configuration.",
      },
      {
        heading: "Electronic Control System",
        text: "Coordinates the machine's functions and displays information about its operating status.",
      },
    ],
    keyPoint:
      "The console coordinates the machine's functions, while the handpiece, irrigation, and aspiration systems perform their respective roles.",
  },
  {
    title: "Phaco Handpiece and Tip",
    subtitle: "Understanding the instrument responsible for ultrasonic energy",
    icon: Waves,
    image: "/images/phaco/phaco-handpiece-tip.webp",
    imageAlt: "Phacoemulsification handpiece and tip",
    imageCaption:
      "Educational image of a phaco handpiece. The design varies between surgical platforms.",
    content: [
      {
        heading: "What is the Phaco Handpiece?",
        text: "The phaco handpiece is one of the most important components of the phacoemulsification system. It contains a transducer that converts electrical energy into mechanical ultrasonic vibrations.",
      },
      {
        heading: "How Does It Work?",
        text: "The console supplies electrical energy to the handpiece. The transducer converts this energy into mechanical vibration, which is transmitted to the phaco tip. The vibrating tip interacts with cataractous lens material, helping fragment it into smaller pieces.",
      },
      {
        heading: "Main Parts of the Handpiece",
        points: [
          "Ultrasonic transducer: Converts electrical energy into mechanical vibrations.",
          "Phaco tip: The terminal component that vibrates ultrasonically and interacts with lens material.",
          "Sleeve: Surrounds the phaco tip and provides an irrigation pathway.",
          "Connecting cable: Connects the handpiece to the machine console and carries electrical signals.",
        ],
      },
      {
        heading: "Energy Transfer",
        points: [
          "Electrical energy is supplied by the console.",
          "The transducer converts energy into mechanical vibration.",
          "The phaco tip transmits ultrasonic vibration to interact with lens material.",
        ],
      },
    ],
    keyPoint:
      "The transducer generates mechanical vibrations, and the phaco tip transmits those vibrations to interact with lens material.",
  },
  {
    title: "Irrigation and Aspiration System",
    subtitle: "Understanding how fluid enters and leaves the eye",
    icon: Droplets,
    image: "/images/phaco/irrigation-aspiration.webp",
    imageAlt: "Phaco irrigation and aspiration system",
    imageCaption:
      "Educational illustration of the irrigation and aspiration systems.",
    content: [
      {
        heading: "Introduction to Fluidics",
        text: "Fluidics is an essential part of phacoemulsification. The irrigation and aspiration systems work together to support anterior chamber stability and remove lens material.",
      },
      {
        heading: "Irrigation",
        text: "Irrigation delivers fluid into the eye and helps maintain anterior chamber stability during surgery.",
      },
      {
        heading: "Aspiration",
        text: "Aspiration removes fluid and fragmented lens material from the eye through the aspiration pathway.",
      },
      {
        heading: "Fluid Collection",
        text: "The collection system receives aspirated material through the machine's collection pathway.",
      },
      {
        heading: "Understanding the Fluid Pathway",
        points: [
          "The irrigation pathway supplies fluid to the eye.",
          "The anterior chamber is the surgical working environment.",
          "The aspiration pathway carries fluid and lens material away from the surgical area.",
          "The machine coordinates these functions as part of its fluidics system.",
        ],
      },
    ],
    keyPoint:
      "Irrigation supplies fluid to the eye, while aspiration removes fluid and lens material. Their coordinated operation contributes to chamber stability.",
  },
  {
    title: "Foot Pedal and Machine Controls",
    subtitle: "Understanding how the surgeon interacts with the machine",
    icon: Footprints,
    image: "/images/phaco/phaco-machine-foot-pedal.webp",
    imageAlt: "Phacoemulsification machine foot pedal",
    imageCaption:
      "Educational image of a surgical foot pedal. Control design varies between platforms.",
    content: [
      {
        heading: "What is the Foot Pedal?",
        text: "The foot pedal is an important control interface in phacoemulsification. It allows the surgeon to operate selected machine functions without removing their hands from the surgical instruments.",
      },
      {
        heading: "Foot Control",
        text: "The pedal allows hands-free control of selected machine functions.",
      },
      {
        heading: "Surgeon Interaction",
        text: "It allows the surgeon to interact with configured machine functions while maintaining manual control of the instruments.",
      },
      {
        heading: "Platform Dependence",
        text: "Pedal design, movement, programming, and function vary between phacoemulsification platforms.",
      },
      {
        heading: "Important Consideration",
        text: "The specific pedal configuration must be learned from the relevant machine's official documentation and supervised training.",
      },
    ],
    keyPoint:
      "The foot pedal provides surgeon control of selected machine functions, but its design and operation depend on the machine platform.",
  },
  {
    title: "How Do All Components Work Together?",
    subtitle: "Connecting the machine's energy, fluidics, and control systems",
    icon: Cpu,
    content: [
      {
        heading: "An Integrated System",
        text: "A phaco machine is not simply a collection of independent instruments. Its components form an integrated system that coordinates ultrasonic energy, irrigation, aspiration, and surgeon controls.",
      },
      {
        heading: "Machine Console",
        text: "Provides the central electronic control and user interface.",
      },
      {
        heading: "Handpiece",
        text: "Converts electrical energy into mechanical ultrasonic vibration.",
      },
      {
        heading: "Irrigation and Aspiration",
        text: "Irrigation supplies fluid and contributes to anterior chamber stability. Aspiration removes fluid and lens material through the aspiration pathway.",
      },
      {
        heading: "Foot Pedal",
        text: "Provides surgeon control of configured machine functions.",
      },
      {
        heading: "Energy System and Fluidics System",
        points: [
          "Energy system: Generates and delivers ultrasonic mechanical vibrations through the phaco handpiece.",
          "Fluidics system: Manages irrigation, aspiration, and fluid movement.",
          "These systems have different functions but work together as part of the complete phacoemulsification platform.",
        ],
      },
    ],
    keyPoint:
      "The energy system and fluidics system have different functions, but they work together as part of the complete phacoemulsification platform.",
  },
];

const questions = [
  {
    question: "What is the main function of the machine console?",
    options: [
      "Examine the retina",
      "Control and coordinate machine functions",
      "Replace the natural lens",
      "Measure visual acuity",
    ],
    answer: 1,
    explanation:
      "The console contains the user interface and electronic systems that coordinate machine functions.",
  },
  {
    question: "What does the phaco handpiece produce?",
    options: [
      "Light",
      "Magnetic images",
      "Ultrasonic vibrations",
      "Laser pulses",
    ],
    answer: 2,
    explanation:
      "The phaco handpiece converts electrical energy into mechanical ultrasonic vibration.",
  },
  {
    question: "What is the main purpose of irrigation?",
    options: [
      "Deliver fluid into the eye",
      "Measure eye pressure",
      "Examine the optic nerve",
      "Calculate IOL power",
    ],
    answer: 0,
    explanation:
      "Irrigation supplies fluid and contributes to maintaining anterior chamber stability.",
  },
  {
    question: "What is the function of aspiration?",
    options: [
      "Illuminate the eye",
      "Remove fluid and lens material",
      "Measure corneal thickness",
      "Focus light onto the retina",
    ],
    answer: 1,
    explanation:
      "Aspiration removes fluid and lens material through the aspiration pathway.",
  },
];

function ConceptBox({ children }) {
  return (
    <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.06] p-5">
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

export default function PhacoMachineContent() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [expandedLessons, setExpandedLessons] = useState(
    lessons.map((_, index) => index === 0)
  );

  const score = questions.reduce(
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

        {/* CHAPTER HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold tracking-wider text-cyan-300">
              PHACO LEARNING MODULE
            </span>
            <span className="text-xs text-slate-500">
              Chapter 02 · 6 Lessons
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Understanding the{" "}
            <span className="text-cyan-400">Phaco Machine</span>
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400 md:text-base">
            Explore the components of the phacoemulsification machine,
            including the console, handpiece, irrigation, aspiration,
            and foot pedal.
          </p>

          <div className="mt-6 flex flex-wrap gap-5 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <BookOpen size={15} className="text-cyan-400" />
              6 Lessons
            </span>
            <span className="flex items-center gap-2">
              <Activity size={15} className="text-cyan-400" />
              Beginner Level
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-cyan-400" />
              Interactive Quiz
            </span>
          </div>
        </motion.div>

        {/* LEARNING OBJECTIVES */}
        <section className="mb-10 rounded-2xl border border-white/10 bg-[#0a1626] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <BookOpen className="text-cyan-400" size={20} />
            Learning Objectives
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {objectives.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 text-sm leading-6 text-slate-400"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-cyan-400"
                />
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* MACHINE OVERVIEW DIAGRAM */}
        <section className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">
              Basic Machine Overview
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              A simplified view of the main systems.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0a1626] p-5 sm:p-7">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] p-4 text-center">
                <Monitor className="mx-auto mb-2 text-cyan-300" size={25} />
                <h3 className="text-sm font-bold text-white">
                  Machine Console
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Control and coordination
                </p>
              </div>

              <div className="rounded-xl border border-purple-400/20 bg-purple-400/[0.06] p-4 text-center">
                <Waves className="mx-auto mb-2 text-purple-300" size={25} />
                <h3 className="text-sm font-bold text-white">
                  Phaco Handpiece
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Ultrasonic vibration
                </p>
              </div>

              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4 text-center">
                <Droplets className="mx-auto mb-2 text-emerald-300" size={25} />
                <h3 className="text-sm font-bold text-white">
                  Fluidics System
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Irrigation and aspiration
                </p>
              </div>
            </div>

            <div className="my-4 flex justify-center">
              <ArrowRight className="rotate-90 text-cyan-400" size={22} />
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
              <Footprints className="mx-auto mb-2 text-cyan-300" size={25} />
              <h3 className="text-sm font-bold text-white">
                Surgeon Controls
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Foot pedal and configured machine controls
              </p>
            </div>

            <p className="mt-5 text-center text-xs leading-6 text-slate-500">
              Simplified educational overview. Actual system architecture
              and connections vary between manufacturers.
            </p>
          </div>
        </section>

        {/* SIX LESSONS */}
        <section className="mb-14">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">
              Chapter Lessons
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Explore all six lessons in the Phaco Machine chapter.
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
                      {lesson.image && (
                        <div className="mb-7 overflow-hidden rounded-2xl border border-white/10 bg-[#101e30]">
                          <img
                            src={lesson.image}
                            alt={lesson.imageAlt}
                            className=" w-full object-contain"
                          />
                          <div className="border-t border-white/10 p-4">
                            <p className="text-xs leading-6 text-slate-500">
                              {lesson.imageCaption}
                            </p>
                          </div>
                        </div>
                      )}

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

        {/* INTERACTIVE QUIZ */}
        <section
          id="machine-quiz"
          className="mb-12 scroll-mt-8 rounded-2xl border border-cyan-400/20 bg-[#0a1626] p-5 sm:p-8"
        >
          <div className="mb-7">
            <span className="text-[10px] font-bold tracking-widest text-cyan-400">
              TEST YOUR KNOWLEDGE
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Phaco Machine Quiz
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Answer these four questions to check your understanding.
            </p>
          </div>

          <div className="space-y-7">
            {questions.map((question, index) => (
              <div
                key={question.question}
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
                        key={option}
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
              disabled={Object.keys(answers).length !== questions.length}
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
                {score}/{questions.length}
              </p>

              <p className="text-sm text-slate-400">
                {score === questions.length
                  ? "Excellent! You answered every question correctly."
                  : "Review the explanations and try again."}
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

        {/* CHAPTER SUMMARY */}
        <section className="mb-10 rounded-2xl border border-white/10 bg-[#0a1626] p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-bold text-white">
            Chapter Summary
          </h2>

          <p className="text-sm leading-7 text-slate-400">
            The phacoemulsification machine is an integrated ophthalmic
            surgical platform. Its console coordinates the machine's
            electronic functions, while the handpiece delivers ultrasonic
            vibration. Irrigation supplies fluid, aspiration removes fluid
            and lens material, and the foot pedal provides control of
            selected machine functions. Together, these systems support
            cataract surgery.
          </p>

          <div className="mt-5 rounded-xl border border-yellow-400/20 bg-yellow-400/[0.05] p-4">
            <p className="text-xs font-bold text-yellow-300">
              EDUCATIONAL NOTE
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              This chapter explains general machine concepts and does not
              provide instructions for operating surgical equipment.
              Machine-specific functions and configurations must be
              learned through manufacturer documentation and supervised
              surgical training.
            </p>
          </div>
        </section>

        {/* CHAPTER NAVIGATION */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <Link
            href="/phaco/introduction"
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/30"
          >
            <ArrowLeft size={18} className="text-cyan-400" />
            <div>
              <p className="text-[10px] text-slate-500">
                PREVIOUS CHAPTER
              </p>
              <p className="text-sm font-semibold text-white">
                Introduction to Phaco
              </p>
            </div>
          </Link>

          <Link
            href="/phaco/fluidics"
            className="flex items-center justify-end gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4 transition hover:bg-cyan-400/10"
          >
            <div className="text-right">
              <p className="text-[10px] text-slate-500">
                NEXT CHAPTER
              </p>
              <p className="text-sm font-semibold text-cyan-300">
                Phaco Fluidics
              </p>
            </div>
            <ArrowRight size={18} className="text-cyan-400" />
          </Link>
        </div>
      </div>
    </main>
  );
}
