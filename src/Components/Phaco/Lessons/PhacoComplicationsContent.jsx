
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ShieldAlert,
  Eye,
  Activity,
  Droplets,
  CircleAlert,
  Microscope,
  HeartPulse,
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
    title: "Classification of Phacoemulsification Complications",
    subtitle: "Understanding when and how complications occur",
    icon: Activity,
    sections: [
      {
        heading: "What are surgical complications?",
        text: "Complications are unintended events that may occur before, during, or after cataract surgery. Their impact ranges from minor, temporary problems to conditions that may threaten vision.",
        bullets: [
          "Some complications occur during the operation.",
          "Others become apparent in the early postoperative period.",
          "Late complications may develop weeks, months, or years later.",
          "Early recognition and appropriate management are important for visual outcomes.",
        ],
      },
      {
        heading: "Classification according to timing",
        text: "A useful approach is to classify complications according to the stage at which they occur.",
        bullets: [
          "Preoperative: problems identified during assessment or surgical planning.",
          "Intraoperative: complications occurring during the surgical procedure.",
          "Early postoperative: problems developing shortly after surgery.",
          "Late postoperative: problems developing after the initial recovery period.",
        ],
      },
      {
        heading: "Classification according to anatomical structures",
        text: "Complications can also be grouped according to the structures involved.",
        bullets: [
          "Corneal and endothelial complications.",
          "Iris and pupil-related complications.",
          "Capsular and zonular complications.",
          "Vitreous-related complications.",
          "Retinal and posterior-segment complications.",
          "IOL-related complications.",
        ],
      },
      {
        heading: "Risk factors",
        text: "Certain ocular and systemic factors can increase surgical complexity. Identifying these factors before surgery allows appropriate planning.",
        bullets: [
          "Dense or advanced cataract.",
          "Small pupil or poor dilation.",
          "Weak zonular support.",
          "Corneal endothelial compromise.",
          "Previous ocular surgery or trauma.",
          "Unexpected intraoperative anatomical difficulties.",
        ],
      },
    ],
    keyPoint:
      "Complications can be classified by timing and anatomical structure. Identifying risk factors before surgery helps anticipate potential difficulties.",
  },
  {
    title: "Incision-Related Complications",
    subtitle: "Problems associated with corneal and side-port wounds",
    icon: Eye,
    sections: [
      {
        heading: "Wound leakage",
        text: "Wound leakage may occur when the incision does not maintain adequate apposition. This can affect anterior chamber stability and increase the risk of postoperative complications.",
        bullets: [
          "Inadequate wound architecture.",
          "Excessive wound manipulation.",
          "Incision enlargement or tissue damage.",
          "Poor wound apposition.",
          "Potential postoperative hypotony.",
        ],
      },
      {
        heading: "Burn-related wound damage",
        text: "Excessive heat generation at the incision during phacoemulsification can damage corneal tissue. This is commonly referred to as a wound burn.",
        bullets: [
          "May be associated with excessive heat generation.",
          "Can result in corneal tissue damage.",
          "May produce wound distortion or impaired healing.",
          "Can affect wound integrity.",
        ],
      },
      {
        heading: "Other incision problems",
        text: "Incision-related difficulties may also arise from poor construction or repeated instrument movement.",
        bullets: [
          "Irregular or poorly constructed incision.",
          "Instrument-related trauma.",
          "Corneal edema near the incision.",
          "Difficulty maintaining a stable anterior chamber.",
        ],
      },
      {
        heading: "Recognition and prevention",
        text: "Careful incision construction and regular assessment of wound integrity are important throughout the procedure.",
        bullets: [
          "Use appropriate instruments and incision dimensions.",
          "Avoid unnecessary wound distortion.",
          "Monitor the incision during instrument movement.",
          "Assess wound integrity at the end of surgery.",
          "Manage leakage according to its severity and clinical context.",
        ],
      },
    ],
    keyPoint:
      "A well-constructed incision supports chamber stability and wound integrity. Wound leakage and wound burns require prompt recognition.",
  },
  {
    title: "Capsulorhexis and Capsular Complications",
    subtitle: "Recognizing capsular tears and loss of capsular support",
    icon: CircleAlert,
    sections: [
      {
        heading: "Radial extension of capsulorhexis",
        text: "A radial extension occurs when the capsular tear moves outward beyond the intended circular opening. This can compromise capsular integrity and influence subsequent surgical steps.",
        bullets: [
          "May occur during capsulorhexis creation.",
          "Can extend toward the equator of the lens capsule.",
          "May reduce the available capsular support.",
          "Can complicate nucleus removal and IOL positioning.",
        ],
      },
      {
        heading: "Anterior capsule tears",
        text: "Unintended tearing of the anterior capsule can affect the continuity and shape of the capsular opening.",
        bullets: [
          "May compromise the intended capsulorhexis configuration.",
          "Can complicate subsequent lens manipulation.",
          "May influence the choice of IOL fixation.",
        ],
      },
      {
        heading: "Zonular dialysis",
        text: "Zonular dialysis refers to disruption of the zonular fibers supporting the lens capsule. It may be associated with pre-existing weakness or surgical manipulation.",
        bullets: [
          "May produce abnormal lens or capsular movement.",
          "Can reduce capsular bag stability.",
          "May be associated with vitreous disturbance.",
          "Can influence the choice of capsular support devices and IOL placement.",
        ],
      },
      {
        heading: "Posterior capsule involvement",
        text: "The posterior capsule is an important structure during cataract surgery. Damage to it may result in vitreous disturbance and alter the surgical plan.",
        bullets: [
          "May occur during nucleus or cortical removal.",
          "Can result in vitreous prolapse.",
          "May affect the planned IOL position.",
          "Requires careful assessment of remaining capsular support.",
        ],
      },
    ],
    keyPoint:
      "Capsular integrity and zonular support are central to safe lens removal and appropriate IOL fixation.",
  },
  {
    title: "Hydrodissection and Nucleus-Management Complications",
    subtitle: "Complications related to fluid injection and nucleus manipulation",
    icon: Droplets,
    sections: [
      {
        heading: "Capsular block syndrome",
        text: "Capsular block can occur when fluid becomes trapped within the capsular bag, potentially producing increased pressure and posterior displacement of the lens-iris diaphragm.",
        bullets: [
          "May occur during hydroprocedures.",
          "Can result from fluid accumulation within the capsular bag.",
          "May produce posterior displacement of the lens complex.",
          "Requires recognition and an appropriate response.",
        ],
      },
      {
        heading: "Posterior capsule stress",
        text: "Excessive or poorly controlled manipulation during fluid procedures and nucleus removal can place stress on the posterior capsule.",
        bullets: [
          "Excessive fluid pressure.",
          "Uncontrolled nucleus movement.",
          "Instrument contact with the capsule.",
          "Poor visualization during manipulation.",
        ],
      },
      {
        heading: "Nucleus drop",
        text: "A dropped nucleus occurs when nuclear material moves into the vitreous cavity. It is a serious complication that may require vitreoretinal surgical management.",
        bullets: [
          "May follow posterior capsule rupture.",
          "Can occur during nucleus manipulation.",
          "May be associated with vitreous disturbance.",
          "Requires assessment and appropriate specialist management.",
        ],
      },
      {
        heading: "Retained lens fragments",
        text: "Lens material may remain in the anterior segment or, in some cases, migrate into the posterior segment. The location and amount of retained material influence its clinical significance.",
        bullets: [
          "May cause postoperative inflammation.",
          "Can contribute to corneal edema.",
          "May be associated with elevated intraocular pressure.",
          "Posteriorly retained fragments may require vitreoretinal assessment.",
        ],
      },
    ],
    keyPoint:
      "Controlled fluid procedures and careful nucleus manipulation are important for protecting the capsule and preventing posterior displacement of lens material.",
  },
  {
    title: "Intraoperative Complications During Phacoemulsification",
    subtitle: "Complications arising during nucleus fragmentation and aspiration",
    icon: Microscope,
    sections: [
      {
        heading: "Surge-related and equipment-related difficulties",
        text: "The phacoemulsification stage involves coordination of ultrasound energy, aspiration, irrigation, and instrument movement. Difficulties in any of these areas can affect surgical safety.",
        bullets: [
          "Poor visualization.",
          "Unexpected changes in anterior chamber stability.",
          "Inappropriate instrument movement.",
          "Equipment malfunction or fluidics problems.",
        ],
      },
      {
        heading: "Phaco tip-related problems",
        text: "The phaco tip operates close to delicate intraocular structures. Unintended contact or excessive energy may cause tissue damage.",
        bullets: [
          "Unintended contact with the posterior capsule.",
          "Iris or other intraocular tissue injury.",
          "Excessive ultrasound-related tissue effects.",
          "Thermal damage near the incision.",
        ],
      },
      {
        heading: "Iris-related events",
        text: "Iris movement or trauma can occur during intraocular instrument manipulation and changes in fluid dynamics.",
        bullets: [
          "Iris prolapse through an incision.",
          "Iris trauma from instruments.",
          "Iris billowing or instability.",
          "Pupil distortion.",
        ],
      },
      {
        heading: "Recognizing an unexpected event",
        text: "When an unexpected event occurs, the surgeon must recognize the problem, reassess the anatomy, and adapt the surgical plan. The appropriate response depends on the specific complication.",
        bullets: [
          "Maintain awareness of intraocular anatomy.",
          "Identify the affected structure.",
          "Avoid escalating tissue damage.",
          "Reassess the remaining capsular and zonular support.",
          "Seek appropriate assistance when required.",
        ],
      },
    ],
    keyPoint:
      "Phacoemulsification requires coordination of energy, fluidics, visualization, and instrument movement. A change in any of these can signal a developing complication.",
  },
  {
    title: "Iris, Corneal, and Endothelial Complications",
    subtitle: "Understanding anterior segment tissue injury",
    icon: Eye,
    sections: [
      {
        heading: "Iris trauma",
        text: "Iris trauma may occur through direct instrument contact, iris prolapse, or unstable fluid dynamics.",
        bullets: [
          "Iris tears.",
          "Iris bleeding or hyphema.",
          "Pupil distortion.",
          "Postoperative inflammation.",
          "Irregular pupil configuration.",
        ],
      },
      {
        heading: "Corneal edema",
        text: "Corneal edema may develop when endothelial function is impaired. It can be transient or persistent depending on the degree of endothelial injury and the patient's baseline condition.",
        bullets: [
          "May result from endothelial cell injury.",
          "Can reduce corneal transparency.",
          "May cause blurred vision.",
          "Severity and duration vary.",
        ],
      },
      {
        heading: "Endothelial cell damage",
        text: "The corneal endothelium maintains corneal deturgescence and transparency. Surgical trauma can reduce endothelial cell function or density.",
        bullets: [
          "May be associated with ultrasound energy.",
          "Can result from instrument or lens-fragment contact.",
          "May be influenced by pre-existing endothelial disease.",
          "Severe damage can lead to persistent corneal edema.",
        ],
      },
      {
        heading: "Prevention principles",
        text: "Protecting the cornea and iris involves careful surgical planning and appropriate intraoperative technique.",
        bullets: [
          "Assess endothelial health before surgery.",
          "Use appropriate OVD strategies.",
          "Maintain adequate visualization.",
          "Minimize unnecessary intraocular trauma.",
          "Use suitable fluidics and energy settings according to the surgical plan.",
        ],
      },
    ],
    keyPoint:
      "The corneal endothelium and iris are vulnerable anterior segment structures. Their protection is important for postoperative clarity and visual function.",
  },
  {
    title: "Posterior Capsule Rupture and Vitreous Loss",
    subtitle: "Recognizing and understanding a major intraoperative complication",
    icon: ShieldAlert,
    sections: [
      {
        heading: "Posterior capsule rupture",
        text: "Posterior capsule rupture is a significant complication in cataract surgery. It may occur during phacoemulsification, irrigation and aspiration, or other intraocular manipulation.",
        bullets: [
          "May occur during nucleus removal.",
          "May occur during cortical aspiration.",
          "Can result in vitreous prolapse.",
          "May affect the intended IOL position.",
        ],
      },
      {
        heading: "Clinical recognition",
        text: "Recognition depends on the surgical view and changes in intraocular structures or instrument behavior. The appearance may vary depending on the circumstances.",
        bullets: [
          "Unexpected change in anterior chamber behavior.",
          "Visible capsular defect.",
          "Vitreous strands in the anterior chamber.",
          "Unexpected movement or displacement of lens material.",
          "Loss of normal capsular support.",
        ],
      },
      {
        heading: "Vitreous prolapse",
        text: "When the posterior capsule is disrupted, vitreous may move into the anterior chamber or toward the surgical wounds. Vitreous can interfere with safe instrument movement and requires appropriate management.",
        bullets: [
          "May follow posterior capsule rupture.",
          "Can extend toward the anterior chamber.",
          "May become involved with instruments or incisions.",
          "Can increase the risk of postoperative complications.",
        ],
      },
      {
        heading: "Principles of management",
        text: "Management is guided by the extent of the rupture, vitreous involvement, remaining capsular support, and the surgeon's training. The aim is to avoid further traction and address vitreous involvement safely.",
        bullets: [
          "Recognize the complication promptly.",
          "Avoid unnecessary instrument movement and vitreous traction.",
          "Assess the extent of capsular damage.",
          "Manage vitreous involvement using appropriate surgical techniques.",
          "Evaluate remaining support before selecting IOL fixation.",
          "Arrange vitreoretinal assistance when indicated.",
        ],
      },
      {
        heading: "IOL planning after capsule rupture",
        text: "The appropriate IOL position depends on the remaining capsular support and the clinical circumstances.",
        bullets: [
          "In-the-bag placement may not be possible.",
          "Sulcus placement may be considered when suitable support remains.",
          "Alternative fixation strategies may be required.",
          "The final choice depends on anatomy and surgical judgment.",
        ],
      },
    ],
    keyPoint:
      "Posterior capsule rupture can lead to vitreous prolapse and changes in IOL planning. Prompt recognition and careful management are essential.",
  },
  {
    title: "Postoperative Complications and Their Management",
    subtitle: "Recognizing complications after cataract surgery",
    icon: HeartPulse,
    sections: [
      {
        heading: "Early postoperative complications",
        text: "Some complications become apparent in the hours or days following surgery. Their presentation and severity vary.",
        bullets: [
          "Corneal edema.",
          "Raised intraocular pressure.",
          "Anterior chamber inflammation.",
          "Wound leakage.",
          "Hyphema.",
          "Retained lens material.",
          "Endophthalmitis.",
        ],
      },
      {
        heading: "Late postoperative complications",
        text: "Other complications may appear after the initial recovery period and can affect visual quality or ocular health.",
        bullets: [
          "Posterior capsule opacification.",
          "Cystoid macular edema.",
          "IOL decentration or dislocation.",
          "Retinal detachment.",
          "Persistent corneal decompensation.",
          "Chronic inflammation.",
        ],
      },
      {
        heading: "Endophthalmitis",
        text: "Endophthalmitis is a serious intraocular infection that can threaten vision. It requires urgent ophthalmic assessment.",
        bullets: [
          "Increasing ocular pain.",
          "Significant redness.",
          "Reduced or worsening vision.",
          "Hypopyon may be present.",
          "Urgent specialist evaluation is essential.",
        ],
      },
      {
        heading: "Posterior capsule opacification",
        text: "Posterior capsule opacification is a common late complication in which residual lens epithelial cells contribute to opacification of the posterior capsule.",
        bullets: [
          "May cause gradual reduction in visual clarity.",
          "Can produce glare or blurred vision.",
          "Is commonly managed with Nd:YAG laser capsulotomy when indicated.",
        ],
      },
      {
        heading: "Postoperative follow-up",
        text: "Follow-up allows assessment of visual recovery and detection of complications. The schedule and investigations depend on the patient's clinical condition and local protocol.",
        bullets: [
          "Assess visual acuity.",
          "Evaluate the cornea and anterior chamber.",
          "Measure intraocular pressure when indicated.",
          "Assess IOL position.",
          "Examine the posterior segment when clinically appropriate.",
          "Provide clear instructions about urgent warning symptoms.",
        ],
      },
    ],
    keyPoint:
      "Postoperative monitoring is essential because complications may occur immediately after surgery or develop much later.",
  },
];

const questions = [
  {
    question: "Which classification is based on when a complication occurs?",
    options: [
      "Anterior and posterior",
      "Preoperative, intraoperative, and postoperative",
      "Mild and severe only",
      "Corneal and retinal only",
    ],
    answer: 1,
    explanation:
      "Complications can be classified according to whether they occur before, during, or after surgery.",
  },
  {
    question: "What is a wound burn associated with?",
    options: [
      "Excessive heat generation near the incision",
      "IOL decentration",
      "Posterior capsule opacification",
      "Retinal detachment",
    ],
    answer: 0,
    explanation:
      "A wound burn is thermal damage to tissue near the incision.",
  },
  {
    question: "What does zonular dialysis involve?",
    options: [
      "Corneal endothelial loss",
      "Disruption of zonular fibers",
      "Iris inflammation",
      "Retinal bleeding",
    ],
    answer: 1,
    explanation:
      "Zonular dialysis is disruption of the fibers that support the lens capsule.",
  },
  {
    question: "Hydrodissection-related capsular block involves:",
    options: [
      "Fluid trapped within the capsular bag",
      "Fluid leaking from the conjunctiva",
      "IOL movement in the sulcus",
      "Corneal epithelial damage",
    ],
    answer: 0,
    explanation:
      "Capsular block can occur when fluid accumulates within the capsular bag.",
  },
  {
    question: "Which structure is especially important for maintaining corneal transparency?",
    options: [
      "Iris",
      "Zonules",
      "Corneal endothelium",
      "Lens nucleus",
    ],
    answer: 2,
    explanation:
      "The corneal endothelium helps maintain corneal deturgescence and transparency.",
  },
  {
    question: "Posterior capsule rupture may lead to:",
    options: [
      "Vitreous prolapse",
      "Improved capsular support",
      "Increased pupil size only",
      "Corneal epithelial regeneration",
    ],
    answer: 0,
    explanation:
      "A posterior capsule defect may allow vitreous to prolapse into the anterior segment.",
  },
  {
    question: "Which is a possible late postoperative complication?",
    options: [
      "Capsulorhexis initiation",
      "Posterior capsule opacification",
      "Main incision creation",
      "Hydrodissection",
    ],
    answer: 1,
    explanation:
      "Posterior capsule opacification can develop after cataract surgery and may affect visual clarity.",
  },
  {
    question: "Which postoperative presentation requires urgent assessment?",
    options: [
      "Mild expected transient discomfort",
      "Stable vision",
      "Increasing pain with worsening vision and redness",
      "Routine improvement in vision",
    ],
    answer: 2,
    explanation:
      "Increasing pain, redness, and worsening vision can indicate a serious complication such as endophthalmitis.",
  },
];

function SectionHeading({ number, children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-sm font-bold text-cyan-300">
        {number}
      </span>
      <h3 className="text-lg font-bold text-white sm:text-xl">{children}</h3>
    </div>
  );
}

export default function PhacoComplicationsContent() {
  const [expandedLessons, setExpandedLessons] = useState(
    lessons.map((_, index) => index === 0)
  );
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const toggleLesson = (index) => {
    setExpandedLessons((previous) =>
      previous.map((isOpen, i) => (i === index ? !isOpen : isOpen))
    );
  };

  const selectAnswer = (questionIndex, optionIndex) => {
    if (submitted) return;
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: optionIndex,
    }));
  };

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#050b16] px-4 py-10 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Chapter header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            <span>Phacoemulsification Course</span>
            <span className="text-slate-600">/</span>
            <span>Complications</span>
          </div>

          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10">
            <AlertTriangle className="h-8 w-8 text-amber-300" />
          </div>

          <h1 className="mb-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Complications in{" "}
            <span className="text-cyan-300">Phacoemulsification</span>
          </h1>

          <p className="max-w-3xl text-base leading-8 text-slate-400">
            Understand the complications that may occur before, during, and
            after cataract surgery. Explore their causes, clinical features,
            risk factors, and general principles of management.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
              8 Lessons
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
              8 Quiz Questions
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
              Clinical Learning
            </span>
          </div>
        </motion.div>

        {/* Learning objectives */}
        <section className="mb-10 rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-cyan-500/[0.09] to-blue-500/[0.03] p-6 sm:p-8">
          <SectionHeading number="01">
            Learning Objectives
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Classify complications according to their timing.",
              "Identify common incision and capsular complications.",
              "Understand complications during nucleus management.",
              "Recognize iris, corneal, and endothelial injuries.",
              "Understand posterior capsule rupture and vitreous loss.",
              "Identify important early and late postoperative complications.",
            ].map((objective, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <p className="text-sm leading-6 text-slate-300">
                  {objective}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Overview */}
        <section className="mb-12">
          <SectionHeading number="02">
            Overview of Complications
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: ClipboardIcon,
                title: "Preoperative",
                text: "Risk factors and problems identified before surgery.",
              },
              {
                icon: Microscope,
                title: "Intraoperative",
                text: "Complications arising during the surgical procedure.",
              },
              {
                icon: HeartPulse,
                title: "Postoperative",
                text: "Early and late complications after surgery.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0b1525] p-5"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-bold text-white">{item.title}</h3>
                  <p className="text-sm leading-6 text-slate-400">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Lessons */}
        <section className="mb-14">
          <SectionHeading number="03">
            Complications: Detailed Lessons
          </SectionHeading>

          <p className="mb-6 text-sm leading-7 text-slate-400">
            Expand each lesson to explore the complications, their clinical
            significance, and important recognition principles.
          </p>

          <div className="space-y-4">
            {lessons.map((lesson, index) => {
              const Icon = lesson.icon;
              const isOpen = expandedLessons[index];

              return (
                <motion.article
                  key={lesson.title}
                  id={`lesson-${index + 1}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  className="scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1525]"
                >
                  <button
                    type="button"
                    onClick={() => toggleLesson(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-white/[0.03] sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1 text-xs font-bold uppercase tracking-widest text-cyan-400">
                        Lesson {String(index + 1).padStart(2, "0")}
                      </div>
                      <h3 className="font-bold text-white sm:text-lg">
                        {lesson.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {lesson.subtitle}
                      </p>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="border-t border-white/10 px-5 py-6 sm:px-7"
                    >
                      <div className="space-y-8">
                        {lesson.sections.map((section, sectionIndex) => (
                          <div key={section.heading}>
                            <h4 className="mb-3 flex items-center gap-2 font-bold text-cyan-200">
                              <span className="text-xs text-cyan-500">
                                {String(sectionIndex + 1).padStart(2, "0")}
                              </span>
                              {section.heading}
                            </h4>

                            <p className="mb-4 text-sm leading-7 text-slate-300">
                              {section.text}
                            </p>

                            <ul className="space-y-3">
                              {section.bullets.map((bullet, bulletIndex) => (
                                <li
                                  key={bulletIndex}
                                  className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                                  {bullet}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] p-5">
                        <div className="mb-2 flex items-center gap-2 text-sm font-bold text-cyan-300">
                          <Lightbulb className="h-4 w-4" />
                          Key Concept
                        </div>
                        <p className="text-sm leading-7 text-slate-300">
                          {lesson.keyPoint}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Quiz */}
        <section className="mb-12 rounded-3xl border border-white/10 bg-[#0b1525] p-5 sm:p-8">
          <SectionHeading number="04">
            Knowledge Check
          </SectionHeading>

          <p className="mb-7 text-sm leading-7 text-slate-400">
            Test your understanding of common phacoemulsification complications.
          </p>

          <div className="space-y-7">
            {questions.map((question, questionIndex) => {
              const selected = answers[questionIndex];
              const isCorrect = selected === question.answer;

              return (
                <div
                  key={questionIndex}
                  className="border-b border-white/10 pb-7 last:border-0"
                >
                  <h4 className="mb-4 font-semibold leading-7 text-white">
                    <span className="mr-2 text-cyan-400">
                      Q{questionIndex + 1}.
                    </span>
                    {question.question}
                  </h4>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {question.options.map((option, optionIndex) => {
                      const isSelected = selected === optionIndex;
                      const isAnswer = question.answer === optionIndex;

                      let optionStyle =
                        "border-white/10 bg-white/[0.02] text-slate-300 hover:border-cyan-400/40";

                      if (!submitted && isSelected) {
                        optionStyle =
                          "border-cyan-400 bg-cyan-400/10 text-cyan-200";
                      }

                      if (submitted && isAnswer) {
                        optionStyle =
                          "border-emerald-400/50 bg-emerald-400/10 text-emerald-200";
                      } else if (submitted && isSelected && !isCorrect) {
                        optionStyle =
                          "border-red-400/50 bg-red-400/10 text-red-200";
                      }

                      return (
                        <button
                          key={optionIndex}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            selectAnswer(questionIndex, optionIndex)
                          }
                          className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${optionStyle} disabled:cursor-default`}
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 text-xs font-bold">
                            {String.fromCharCode(65 + optionIndex)}
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-4 rounded-xl bg-white/[0.04] p-4">
                      <div
                        className={`mb-2 flex items-center gap-2 text-sm font-bold ${
                          isCorrect ? "text-emerald-300" : "text-amber-300"
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Info className="h-4 w-4" />
                        )}
                        {isCorrect ? "Correct answer" : "Review this answer"}
                      </div>
                      <p className="text-sm leading-6 text-slate-400">
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              disabled={Object.keys(answers).length !== questions.length}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-4 font-bold text-[#06111e] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              <CheckCircle2 className="h-5 w-5" />
              Submit Answers
            </button>
          ) : (
            <div className="mt-7 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.06] p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-cyan-300">
                    <Award className="h-6 w-6" />
                    <span className="font-bold">Quiz Completed</span>
                  </div>
                  <p className="text-2xl font-black text-white">
                    {score} / {questions.length}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {Math.round((score / questions.length) * 100)}% correct
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetQuiz}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  Try Again
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Summary */}
        <section className="mb-10 rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-cyan-500/[0.08] to-transparent p-6 sm:p-8">
          <SectionHeading number="05">
            Chapter Summary
          </SectionHeading>

          <p className="mb-5 text-sm leading-7 text-slate-300">
            Complications of phacoemulsification can occur at any stage of
            cataract surgery. Their recognition requires knowledge of ocular
            anatomy, surgical technique, and postoperative assessment.
          </p>

          <div className="space-y-3">
            {[
              "Classify complications by timing and anatomical structure.",
              "Assess incision integrity and recognize wound problems.",
              "Understand capsular tears and zonular dialysis.",
              "Recognize complications related to hydroprocedures and nucleus management.",
              "Understand iris, corneal, and endothelial injuries.",
              "Recognize posterior capsule rupture and vitreous prolapse.",
              "Monitor for early and late postoperative complications.",
              "Arrange appropriate assessment and management when complications occur.",
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-300" />
                <p className="text-sm leading-6 text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Educational note */}
        <div className="mb-10 flex gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] p-5">
          <Info className="h-5 w-5 shrink-0 text-amber-300" />
          <p className="text-sm leading-7 text-slate-400">
            <strong className="text-amber-200">Clinical note: </strong>
            This chapter is for educational purposes and is not a substitute
            for supervised surgical training or clinical protocols. Management
            of an actual complication must be individualized by an appropriately
            trained ophthalmic surgeon.
          </p>
        </div>

        {/* Final chapter navigation */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/phaco/surgical-steps"
            className="group flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 transition hover:border-cyan-400/40 hover:bg-white/[0.03]"
          >
            <ArrowRight className="h-5 w-5 rotate-180 text-cyan-300" />
            <div>
              <span className="block text-xs text-slate-500">
                Previous Chapter
              </span>
              <span className="font-semibold text-white">
                Surgical Steps
              </span>
            </div>
          </Link>

          <Link
            href="/phaco"
            className="group flex items-center justify-end gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.06] px-5 py-4 transition hover:bg-cyan-400/10"
          >
            <div className="text-right">
              <span className="block text-xs text-cyan-400">
                Course Completed
              </span>
              <span className="font-semibold text-white">
                Back to Phaco Course
              </span>
            </div>
            <ArrowRight className="h-5 w-5 text-cyan-300 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  );
}

// Small icon helper for the preoperative overview card.
function ClipboardIcon(props) {
  return <BookOpen {...props} />;
}
