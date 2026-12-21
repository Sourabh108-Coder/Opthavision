
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

import {
  Waves,
  Droplets,
  Activity,
  Gauge,
  Settings,
  RefreshCw,
  ShieldCheck,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  BookOpen,
  Lightbulb,
  ChevronDown,
  RotateCcw,
} from "lucide-react";

const lessons = [
  {
    title: "Introduction to Phaco Fluidics",
    subtitle: "Understanding fluid movement inside the eye",
    icon: Waves,
    content: [
      {
        heading: "What is Phaco Fluidics?",
        text: "Phaco fluidics refers to the movement and control of fluid within the eye during phacoemulsification surgery. It involves the controlled inflow of irrigation fluid and the outflow of fluid through aspiration.",
      },
      {
        heading: "Why is Fluidics Important?",
        text: "Fluidics helps maintain the anterior chamber, supports safe removal of lens material, and contributes to the stability of the eye during surgery.",
      },
      {
        heading: "The Three Main Elements",
        points: [
          "Irrigation: Fluid enters the eye.",
          "Aspiration: Fluid and lens material are removed.",
          "Pressure balance: Helps maintain anterior chamber stability.",
        ],
      },
    ],
    keyPoint:
      "The main goal of phaco fluidics is to maintain a stable anterior chamber while efficiently removing lens material.",
  },
  {
    title: "Irrigation System",
    subtitle: "How fluid enters and maintains the anterior chamber",
    icon: Droplets,
    content: [
      {
        heading: "What is Irrigation?",
        text: "Irrigation is the controlled delivery of balanced salt solution or another appropriate ophthalmic irrigating solution into the anterior chamber during surgery.",
      },
      {
        heading: "Functions of Irrigation",
        points: [
          "Maintains the anterior chamber.",
          "Replaces fluid removed through aspiration.",
          "Helps maintain the working space inside the eye.",
          "Supports temperature management around the surgical area.",
        ],
      },
      {
        heading: "Irrigation Pathway",
        text: "Fluid travels from the irrigation source through the tubing and handpiece sleeve before entering the eye around the phaco tip.",
      },
      {
        heading: "Important Factors",
        points: [
          "Bottle or fluid-source height, when using gravity-based systems.",
          "Irrigation tubing and connections.",
          "Sleeve position and patency.",
          "System design and machine settings.",
        ],
      },
    ],
    keyPoint:
      "Irrigation provides the inflow needed to help maintain the anterior chamber during surgery.",
  },
  {
    title: "Aspiration System",
    subtitle: "Understanding fluid and lens-material removal",
    icon: Activity,
    content: [
      {
        heading: "What is Aspiration?",
        text: "Aspiration is the removal of fluid, lens fragments, and other material from the eye through the aspiration port of the phaco tip or irrigation-aspiration instrument.",
      },
      {
        heading: "How Aspiration Works",
        text: "The aspiration pump creates a pressure difference that draws fluid and material through the aspiration tubing into the collection system.",
      },
      {
        heading: "Main Components",
        points: [
          "Aspiration port.",
          "Aspiration tubing.",
          "Pump mechanism.",
          "Collection or waste system.",
        ],
      },
      {
        heading: "Important Considerations",
        points: [
          "Tubing resistance affects fluid movement.",
          "The aspiration port can become occluded by lens material.",
          "Occlusion and its release can influence chamber stability.",
          "Aspiration behavior depends on the pump system.",
        ],
      },
    ],
    keyPoint:
      "Aspiration removes fluid and lens material, while the irrigation system helps replace the fluid being removed.",
  },
  {
    title: "Flow Rate and Vacuum",
    subtitle: "Two important parameters of phaco fluidics",
    icon: Gauge,
    content: [
      {
        heading: "What is Flow Rate?",
        text: "Flow rate is the volume of fluid moving through the aspiration system over a given period of time. It is commonly expressed in millilitres per minute (mL/min).",
      },
      {
        heading: "What is Vacuum?",
        text: "Vacuum refers to the negative pressure generated in the aspiration pathway. It is commonly displayed in millimetres of mercury (mmHg).",
      },
      {
        heading: "Difference Between Flow and Vacuum",
        points: [
          "Flow rate describes how quickly fluid moves.",
          "Vacuum describes the negative pressure in the aspiration pathway.",
          "Flow is influenced by vacuum, tubing resistance, port size, and material being aspirated.",
          "The relationship varies with the pump design and operating conditions.",
        ],
      },
      {
        heading: "Why Do They Matter?",
        text: "Flow and vacuum influence how lens material is attracted and removed, as well as how fluid moves through the eye. Their settings must be selected according to the machine, surgical technique, and clinical situation.",
      },
    ],
    keyPoint:
      "Flow rate is a measure of fluid movement; vacuum is a measure of negative pressure.",
  },
  {
    title: "Fluidics Parameters and Their Relationship",
    subtitle: "How different settings influence fluid movement",
    icon: Settings,
    content: [
      {
        heading: "Important Fluidics Parameters",
        points: [
          "Flow rate: Volume of fluid moving per unit time.",
          "Vacuum: Negative pressure in the aspiration pathway.",
          "Irrigation pressure: Pressure available to deliver fluid into the eye.",
          "Tubing resistance: Resistance to fluid movement through the system.",
          "Occlusion: Blockage of the aspiration port by material.",
        ],
      },
      {
        heading: "How Parameters Interact",
        text: "Fluidics parameters do not work independently. For example, aspiration flow can be affected by vacuum, tubing resistance, port dimensions, and whether the aspiration port is partially or completely occluded.",
      },
      {
        heading: "Understanding Occlusion",
        text: "When lens material blocks the aspiration port, flow may decrease or stop while vacuum builds in the aspiration pathway. When the blockage clears, the sudden change in fluid movement can affect anterior chamber stability.",
      },
      {
        heading: "Clinical Learning Point",
        text: "Understanding how these parameters interact is more important than memorising isolated machine values.",
      },
    ],
    keyPoint:
      "Fluidics is a connected system: changing one parameter can influence the behavior of the others.",
  },
  {
    title: "Peristaltic vs Venturi Pump System",
    subtitle: "Understanding the two commonly used aspiration pump designs",
    icon: RefreshCw,
    content: [
      {
        heading: "Peristaltic Pump",
        text: "A peristaltic pump uses rotating rollers to compress aspiration tubing and move fluid through the system. Flow is generally controlled by pump speed, while vacuum develops as resistance or occlusion increases.",
      },
      {
        heading: "Venturi Pump",
        text: "A Venturi pump uses a pressure source and the Venturi effect to generate vacuum in the aspiration pathway. Aspiration is driven by the pressure difference between the eye and the aspiration system.",
      },
      {
        heading: "Key Differences",
        points: [
          "Peristaltic systems primarily generate flow through mechanical compression of tubing.",
          "Venturi systems generate vacuum using a pressure-driven mechanism.",
          "Their responses to occlusion and changes in resistance differ.",
          "Modern machines may offer different fluidics modes and control strategies.",
        ],
      },
      {
        heading: "Why Should We Understand Both?",
        text: "Knowing the pump design helps explain how the machine responds during aspiration, occlusion, and changes in fluid resistance.",
      },
    ],
    keyPoint:
      "Peristaltic pumps move fluid using tubing compression; Venturi systems use a pressure-driven mechanism to generate vacuum.",
  },
  {
    title: "Anterior Chamber Stability",
    subtitle: "Maintaining a stable working space during surgery",
    icon: ShieldCheck,
    content: [
      {
        heading: "What is Anterior Chamber Stability?",
        text: "Anterior chamber stability refers to maintaining an appropriate and reasonably consistent space and depth in the front part of the eye during surgery.",
      },
      {
        heading: "Why is it Important?",
        points: [
          "Provides adequate working space for surgical instruments.",
          "Helps protect intraocular structures.",
          "Supports controlled surgical maneuvers.",
          "Reduces sudden chamber fluctuations.",
        ],
      },
      {
        heading: "Factors Affecting Stability",
        points: [
          "Irrigation pressure and inflow.",
          "Aspiration flow and vacuum.",
          "Wound leakage.",
          "Occlusion and post-occlusion behavior.",
          "Instrument movement and surgical conditions.",
        ],
      },
      {
        heading: "Surge's Role",
        text: "A sudden change in fluid movement after an aspiration blockage clears may contribute to anterior chamber fluctuation, commonly discussed as post-occlusion surge. Modern machines use different design features and control strategies to help manage this behavior.",
      },
    ],
    keyPoint:
      "Anterior chamber stability depends on the balance between fluid entering the eye and fluid leaving it.",
  },
  {
    title: "Fluidics During Phacoemulsification",
    subtitle: "Putting all fluidics concepts together",
    icon: BookOpen,
    content: [
      {
        heading: "During Phacoemulsification",
        text: "The irrigation and aspiration systems operate together while ultrasound energy is used to fragment the lens. Irrigation replaces fluid, while aspiration removes fluid and lens material.",
      },
      {
        heading: "How the Systems Work Together",
        points: [
          "Irrigation fluid enters through the sleeve surrounding the phaco tip.",
          "Ultrasound energy helps fragment the lens nucleus.",
          "Aspiration removes fluid and lens fragments through the aspiration pathway.",
          "The fluidics system helps maintain the anterior chamber during these processes.",
        ],
      },
      {
        heading: "During Lens Removal",
        text: "The balance between inflow and outflow changes with aspiration, occlusion, and removal of lens material. The machine's fluidics design and selected settings influence how the system responds.",
      },
      {
        heading: "Final Learning Points",
        points: [
          "Understand the irrigation pathway.",
          "Understand the aspiration pathway.",
          "Know the difference between flow and vacuum.",
          "Understand the pump system being used.",
          "Recognise the importance of anterior chamber stability.",
        ],
      },
    ],
    keyPoint:
      "Successful phaco fluidics requires coordinated irrigation, aspiration, and pressure control throughout the procedure.",
  },
];

const quizQuestions = [
  {
    question: "What is the primary purpose of irrigation during phaco surgery?",
    options: [
      "To generate ultrasound energy",
      "To help maintain the anterior chamber",
      "To fragment the lens",
      "To measure intraocular pressure",
    ],
    answer: 1,
    explanation:
      "Irrigation supplies fluid to help maintain the anterior chamber while aspiration removes fluid and material.",
  },
  {
    question: "What does aspiration remove from the eye?",
    options: [
      "Only ultrasound energy",
      "Only irrigation fluid",
      "Fluid and lens material",
      "Only the IOL",
    ],
    answer: 2,
    explanation:
      "Aspiration removes fluid and lens material through the aspiration pathway.",
  },
  {
    question: "Flow rate is commonly measured in which unit?",
    options: ["mmHg", "mL/min", "Dioptres", "Watts"],
    answer: 1,
    explanation:
      "Flow rate describes volume per unit time and is commonly expressed in mL/min.",
  },
  {
    question: "What does vacuum represent in the aspiration pathway?",
    options: [
      "Positive irrigation pressure",
      "Negative pressure",
      "Ultrasound frequency",
      "Fluid temperature",
    ],
    answer: 1,
    explanation:
      "Vacuum refers to negative pressure generated in the aspiration pathway.",
  },
  {
    question: "How does a peristaltic pump move fluid?",
    options: [
      "By compressing aspiration tubing with rollers",
      "By using ultrasound",
      "By heating irrigation fluid",
      "By increasing the incision size",
    ],
    answer: 0,
    explanation:
      "A peristaltic pump uses rotating rollers to compress tubing and move fluid.",
  },
  {
    question: "Which event can contribute to post-occlusion surge?",
    options: [
      "The IOL unfolding",
      "An aspiration blockage suddenly clearing",
      "The microscope light changing",
      "The patient blinking",
    ],
    answer: 1,
    explanation:
      "When an aspiration blockage clears, the sudden change in fluid movement can affect chamber stability.",
  },
  {
    question: "Which two processes work together in phaco fluidics?",
    options: [
      "Irrigation and aspiration",
      "Refraction and accommodation",
      "Dilation and constriction",
      "Incision and suturing",
    ],
    answer: 0,
    explanation:
      "Irrigation provides inflow, while aspiration removes fluid and lens material.",
  },
  {
    question: "What is the main goal of phaco fluidics?",
    options: [
      "To eliminate all fluid from the eye",
      "To maintain chamber stability while removing lens material",
      "To increase ultrasound power continuously",
      "To prevent all lens movement",
    ],
    answer: 1,
    explanation:
      "The system aims to coordinate inflow and outflow to support chamber stability and effective lens removal.",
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

export default function PhacoFluidicsContent() {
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
              Chapter 03 · 8 Lessons
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Phaco <span className="text-cyan-400">Fluidics</span>
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400 md:text-base">
            Understand irrigation, aspiration, flow, vacuum, pump systems,
            and anterior chamber stability during phacoemulsification.
          </p>

          <div className="mt-6 flex flex-wrap gap-5 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <BookOpen size={15} className="text-cyan-400" />
              8 Lessons
            </span>
            <span className="flex items-center gap-2">
              <Activity size={15} className="text-cyan-400" />
              Interactive Learning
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
              "Understand the basic principles of phaco fluidics.",
              "Explain the irrigation and aspiration systems.",
              "Differentiate flow rate and vacuum.",
              "Understand important fluidics parameters.",
              "Compare peristaltic and Venturi pumps.",
              "Explain anterior chamber stability.",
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

        {/* Fluidics Flow Diagram */}
        <section className="mb-12">
          <SectionHeading
            number={0}
            title="Basic Fluidics Flow"
            subtitle="A simplified overview of fluid movement"
          />

          <div className="rounded-2xl border border-white/10 bg-[#0a1626] p-5 sm:p-7">
            <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] p-4 text-center">
                <Droplets className="mx-auto mb-2 text-cyan-300" size={25} />
                <h3 className="text-sm font-bold text-white">Irrigation</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Fluid enters
                </p>
              </div>

              <ArrowRight
                className="mx-auto hidden text-cyan-400 sm:block"
                size={22}
              />

              <ArrowDown
                className="mx-auto text-cyan-400 sm:hidden"
                size={22}
              />

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
                <Activity className="mx-auto mb-2 text-white" size={25} />
                <h3 className="text-sm font-bold text-white">
                  Anterior Chamber
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Fluid balance
                </p>
              </div>

              <ArrowRight
                className="mx-auto hidden text-cyan-400 sm:block"
                size={22}
              />

              <ArrowDown
                className="mx-auto text-cyan-400 sm:hidden"
                size={22}
              />

              <div className="rounded-xl border border-purple-400/20 bg-purple-400/[0.06] p-4 text-center">
                <Gauge className="mx-auto mb-2 text-purple-300" size={25} />
                <h3 className="text-sm font-bold text-white">Aspiration</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Fluid exits
                </p>
              </div>
            </div>

            <p className="mt-5 text-center text-xs leading-6 text-slate-500">
              Simplified educational diagram. Actual fluid pathways depend
              on the phaco machine and handpiece design.
            </p>
          </div>
        </section>

        {/* Eight Lessons */}
        <section className="mb-14">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">
              Chapter Lessons
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Explore all eight lessons in the Phaco Fluidics chapter.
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
                        {lesson.content.map((item, itemIndex) => (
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
          id="fluidics-quiz"
          className="mb-12 scroll-mt-8 rounded-2xl border border-cyan-400/20 bg-[#0a1626] p-5 sm:p-8"
        >
          <div className="mb-7">
            <span className="text-[10px] font-bold tracking-widest text-cyan-400">
              TEST YOUR KNOWLEDGE
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Phaco Fluidics Quiz
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Answer these 8 questions to check your understanding.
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
                    } else if (
                      submitted &&
                      isSelected &&
                      !isCorrect
                    ) {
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
            Phaco fluidics is the coordinated movement of fluid into and
            out of the eye during cataract surgery. Irrigation helps
            maintain the anterior chamber, while aspiration removes fluid
            and lens material. Understanding flow rate, vacuum, pump
            systems, and anterior chamber stability helps explain how the
            phaco machine behaves during surgery.
          </p>

          <div className="mt-5 rounded-xl border border-yellow-400/20 bg-yellow-400/[0.05] p-4">
            <p className="text-xs font-bold text-yellow-300">
              EDUCATIONAL NOTE
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              This chapter is for educational purposes. Actual machine
              settings, fluidics strategies, and surgical decisions must
              follow the specific machine instructions, institutional
              protocols, and supervised clinical training.
            </p>
          </div>
        </section>

        {/* Chapter Navigation */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <Link
            href="/phaco/machine"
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
                Phaco Machine
              </p>
            </div>
          </Link>

          <Link
            href="/phaco/instruments"
            className="group flex items-center justify-end gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4 transition hover:bg-cyan-400/10"
          >
            <div className="text-right">
              <p className="text-[10px] text-slate-500">
                NEXT CHAPTER
              </p>
              <p className="text-sm font-semibold text-cyan-300">
                Surgical Instruments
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
