
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ClipboardCheck,
  UserRound,
  Eye,
  Syringe,
  Scissors,
  CircleDot,
  Droplets,
  Waves,
  Microscope,
  ShieldCheck,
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
    title: "Preoperative Preparation and Patient Positioning",
    subtitle: "Preparing the patient, eye, and operating environment",
    icon: ClipboardCheck,
    sections: [
      {
        heading: "Preoperative assessment",
        text: "A systematic preoperative assessment helps identify ocular and systemic factors that may influence cataract surgery. The surgical plan should be based on the patient's examination, investigations, and individual clinical needs.",
        bullets: [
          "Confirm patient identity and the operative eye.",
          "Review the ocular history and relevant systemic conditions.",
          "Assess the cataract, cornea, anterior chamber, pupil, and zonules.",
          "Review biometry and the planned intraocular lens.",
          "Identify potential surgical difficulties and complications.",
        ],
      },
      {
        heading: "Patient and operating-room preparation",
        text: "Before surgery, the patient and operating environment are prepared according to institutional protocols. Clear communication between the surgeon, nursing team, and anaesthesia team is essential.",
        bullets: [
          "Complete the surgical safety checklist.",
          "Confirm availability of the required instruments and equipment.",
          "Ensure appropriate patient monitoring.",
          "Position the patient comfortably in the supine position.",
          "Arrange the microscope and operating table for adequate access.",
        ],
      },
      {
        heading: "Patient positioning",
        text: "Correct positioning provides comfortable access to the operative eye and helps maintain a stable surgical field.",
        bullets: [
          "Position the head comfortably and securely.",
          "Align the operative eye with the microscope.",
          "Avoid excessive head rotation or neck extension.",
          "Confirm that the patient can remain comfortable during surgery.",
        ],
      },
    ],
    keyPoint:
      "Correct patient identification, operative-eye verification, and positioning are essential parts of surgical safety.",
  },
  {
    title: "Anaesthesia and Surgical Draping",
    subtitle: "Establishing patient comfort and a sterile surgical field",
    icon: Syringe,
    sections: [
      {
        heading: "Anaesthesia in phacoemulsification",
        text: "The anaesthetic technique is selected according to the patient, surgeon, and clinical circumstances. Common approaches include topical, intracameral, and regional anaesthesia.",
        bullets: [
          "Topical anaesthesia uses local anaesthetic drops.",
          "Intracameral anaesthesia may be used as an adjunct.",
          "Sub-Tenon's anaesthesia provides regional anaesthesia.",
          "Peribulbar or retrobulbar techniques may be considered in selected cases.",
          "General anaesthesia is reserved for selected clinical situations.",
        ],
      },
      {
        heading: "Preparation of the operative area",
        text: "The periocular area and ocular surface are prepared using an appropriate antiseptic protocol. The aim is to reduce microbial contamination and establish a clean operative field.",
        bullets: [
          "Perform antiseptic preparation according to local protocol.",
          "Allow the antiseptic adequate contact time.",
          "Avoid contamination of prepared areas.",
          "Maintain appropriate sterile technique throughout the procedure.",
        ],
      },
      {
        heading: "Draping and lid separation",
        text: "Sterile drapes isolate the operative eye. A lid speculum is used to maintain eyelid separation and provide access to the surgical field.",
        bullets: [
          "Apply sterile ophthalmic draping.",
          "Ensure the eyelashes are isolated from the operative field.",
          "Insert an appropriate lid speculum.",
          "Confirm that the speculum does not create excessive pressure.",
          "Maintain visibility and access to the cornea.",
        ],
      },
    ],
    keyPoint:
      "The choice of anaesthesia is individualized. Antisepsis, sterile draping, and appropriate lid separation help maintain a safe operative field.",
  },
  {
    title: "Incision Creation",
    subtitle: "Creating the main and side-port entries",
    icon: Scissors,
    sections: [
      {
        heading: "Purpose of the incisions",
        text: "Small corneal or limbal incisions provide access for the phacoemulsification handpiece and auxiliary instruments. Their architecture influences instrument movement, fluid leakage, and wound integrity.",
        bullets: [
          "The main incision provides access for the phaco handpiece.",
          "Side-port incisions allow access for auxiliary instruments.",
          "Incision architecture is selected according to the surgical technique.",
          "The surgeon considers corneal anatomy and instrument requirements.",
        ],
      },
      {
        heading: "Main incision",
        text: "The main incision is commonly created with a keratome. It is designed to accommodate the phaco handpiece while maintaining appropriate wound architecture.",
        bullets: [
          "A keratome is commonly used to create the main incision.",
          "The incision may be clear corneal or limbal.",
          "The tunnel architecture should support wound apposition.",
          "The incision size must be appropriate for the instruments being used.",
        ],
      },
      {
        heading: "Side-port incision",
        text: "A side-port incision provides access for instruments such as the chopper, capsulorhexis forceps, and irrigation or aspiration instruments.",
        bullets: [
          "A side-port blade is commonly used.",
          "The location should permit safe instrument access.",
          "The incision should allow controlled instrument movement.",
          "Wound integrity should be assessed during surgery.",
        ],
      },
    ],
    keyPoint:
      "The main incision accommodates the phaco handpiece, while side-port incisions provide access for auxiliary instruments.",
  },
  {
    title: "Continuous Curvilinear Capsulorhexis (CCC)",
    subtitle: "Creating a controlled opening in the anterior capsule",
    icon: CircleDot,
    sections: [
      {
        heading: "Purpose of capsulorhexis",
        text: "Continuous curvilinear capsulorhexis creates a continuous circular opening in the anterior lens capsule. It provides access to the lens nucleus and cortex while preserving a capsular opening suitable for subsequent lens removal and IOL implantation.",
        bullets: [
          "Provides access to the crystalline lens.",
          "Creates a continuous capsular edge.",
          "Supports capsular bag stability.",
          "Facilitates in-the-bag IOL implantation.",
        ],
      },
      {
        heading: "Instruments used",
        text: "Capsulorhexis can be initiated and completed using appropriate capsular instruments.",
        bullets: [
          "Cystotome: used to initiate the capsular flap.",
          "Capsulorhexis forceps: used to grasp and control the capsule.",
          "Ophthalmic viscosurgical device: helps maintain the anterior chamber and protect intraocular structures.",
        ],
      },
      {
        heading: "Important considerations",
        text: "Capsulorhexis requires continuous visualization and control of the capsular flap. Its size, shape, and centration influence subsequent surgical steps.",
        bullets: [
          "Maintain visualization of the capsular edge.",
          "Control the direction of the capsular tear.",
          "Avoid an uncontrolled radial extension.",
          "Aim for an appropriately sized and centered opening.",
          "Consider the planned IOL and capsular support.",
        ],
      },
    ],
    keyPoint:
      "A continuous, appropriately sized capsulorhexis supports controlled lens removal and stable in-the-bag IOL positioning.",
  },
  {
    title: "Hydrodissection and Hydrodelineation",
    subtitle: "Separating the lens using fluid waves",
    icon: Droplets,
    sections: [
      {
        heading: "Hydrodissection",
        text: "Hydrodissection involves introducing fluid between the lens capsule and the cortical material. This helps separate the lens contents from the capsular bag.",
        bullets: [
          "A cannula is used to introduce fluid.",
          "Fluid passes between the capsule and lens cortex.",
          "A fluid wave may be observed passing around the lens.",
          "Lens mobility can be assessed when clinically appropriate.",
        ],
      },
      {
        heading: "Hydrodelineation",
        text: "Hydrodelineation separates the endonucleus from the surrounding epinuclear layer. It creates distinct nuclear and epinuclear components.",
        bullets: [
          "Fluid is introduced within the lens substance.",
          "The endonucleus is separated from the epinucleus.",
          "A visible separation may produce a characteristic golden ring.",
          "The resulting layers may facilitate nucleus management.",
        ],
      },
      {
        heading: "Clinical considerations",
        text: "Fluid injection must be controlled and adapted to the lens and capsular anatomy. Particular care is required in situations where capsular or zonular integrity may be compromised.",
        bullets: [
          "Understand the difference between the two procedures.",
          "Use controlled fluid delivery.",
          "Consider the risk of capsular block.",
          "Assess lens and capsular behavior.",
          "Follow the surgeon's established technique and clinical judgment.",
        ],
      },
    ],
    keyPoint:
      "Hydrodissection separates cortex from the capsule; hydrodelineation separates the endonucleus from the epinucleus.",
  },
  {
    title: "Phacoemulsification and Nucleus Removal",
    subtitle: "Fragmenting and removing the lens nucleus",
    icon: Waves,
    sections: [
      {
        heading: "Phacoemulsification principle",
        text: "Phacoemulsification uses ultrasonic energy delivered through a phaco tip to fragment the lens nucleus. The fragments are aspirated through the handpiece while irrigation helps maintain the anterior chamber.",
        bullets: [
          "The phaco handpiece delivers ultrasonic energy.",
          "The phaco tip interacts with the lens nucleus.",
          "Aspiration removes lens fragments.",
          "Irrigation maintains fluid replacement and chamber stability.",
        ],
      },
      {
        heading: "Nucleus management",
        text: "Different nucleus-management strategies may be used depending on cataract density, surgical equipment, and surgeon preference.",
        bullets: [
          "Divide-and-conquer.",
          "Stop-and-chop.",
          "Direct chop.",
          "Other modified fragmentation techniques.",
        ],
      },
      {
        heading: "Role of the chopper",
        text: "A chopper is an auxiliary instrument used to manipulate and divide the nucleus. It works in coordination with the phaco tip during nucleus fragmentation.",
        bullets: [
          "Helps engage and stabilize nuclear material.",
          "Assists in dividing the nucleus into smaller fragments.",
          "Supports controlled fragment manipulation.",
          "Technique varies with the selected nucleus-management method.",
        ],
      },
      {
        heading: "Important considerations",
        text: "The surgeon balances ultrasound energy, aspiration, and irrigation to manage the nucleus while protecting surrounding ocular structures.",
        bullets: [
          "Maintain visualization of the phaco tip.",
          "Monitor anterior chamber stability.",
          "Use an appropriate energy and fluidics strategy.",
          "Avoid unnecessary stress on the capsule and zonules.",
          "Adapt the technique to nucleus density and surgical conditions.",
        ],
      },
    ],
    keyPoint:
      "Phacoemulsification combines ultrasonic energy, aspiration, and irrigation to fragment and remove the lens nucleus.",
  },
  {
    title: "Cortical Aspiration and IOL Implantation",
    subtitle: "Removing residual cortex and placing the intraocular lens",
    icon: Microscope,
    sections: [
      {
        heading: "Cortical aspiration",
        text: "After nucleus removal, residual cortical material is removed using an irrigation and aspiration system. This helps clear the capsular bag before IOL implantation.",
        bullets: [
          "An I/A handpiece is commonly used.",
          "Irrigation helps maintain the anterior chamber.",
          "Aspiration removes residual cortical material.",
          "Care is required near the posterior capsule and zonules.",
        ],
      },
      {
        heading: "Capsular bag preparation",
        text: "The capsular bag is assessed and prepared for IOL implantation. An ophthalmic viscosurgical device is commonly used to maintain space and protect intraocular structures.",
        bullets: [
          "Assess the capsular bag and available support.",
          "Confirm that residual lens material has been addressed.",
          "Use an appropriate OVD according to the surgical plan.",
          "Select the intended IOL and delivery system.",
        ],
      },
      {
        heading: "IOL implantation",
        text: "The intraocular lens is introduced into the eye using an appropriate implantation technique. A foldable IOL is commonly delivered through an injector system.",
        bullets: [
          "Confirm the IOL model and power.",
          "Inspect the IOL and injector system.",
          "Use the appropriate cartridge and injector.",
          "Position the IOL according to the intended fixation.",
          "Assess centration and stability.",
        ],
      },
      {
        heading: "Removal of OVD",
        text: "Residual ophthalmic viscosurgical device is removed using an appropriate aspiration technique. The surgeon also evaluates the anterior chamber and IOL position.",
        bullets: [
          "Remove residual OVD as appropriate.",
          "Assess IOL centration.",
          "Check the capsular bag and anterior chamber.",
          "Consider the importance of postoperative intraocular pressure.",
        ],
      },
    ],
    keyPoint:
      "Cortical aspiration clears residual lens material, while IOL implantation restores the optical function of the operated eye.",
  },
  {
    title: "Wound Closure and Postoperative Assessment",
    subtitle: "Ensuring wound integrity and completing the procedure",
    icon: ShieldCheck,
    sections: [
      {
        heading: "Wound assessment",
        text: "At the completion of surgery, the main and side-port incisions are assessed for integrity. The surgeon evaluates wound apposition and checks for leakage using an appropriate method.",
        bullets: [
          "Assess the main incision.",
          "Assess all side-port incisions.",
          "Check wound apposition and stability.",
          "Evaluate for wound leakage.",
          "Suture placement may be required in selected cases.",
        ],
      },
      {
        heading: "Anterior chamber and IOL assessment",
        text: "The anterior chamber and implanted IOL are evaluated before the procedure is completed.",
        bullets: [
          "Assess anterior chamber depth and stability.",
          "Confirm IOL position and centration.",
          "Check for visible retained material.",
          "Assess the operative eye for relevant complications.",
        ],
      },
      {
        heading: "Postoperative care",
        text: "Postoperative management is individualized according to the patient's condition, surgical findings, and institutional protocol.",
        bullets: [
          "Prescribe postoperative medication according to the treatment plan.",
          "Provide instructions about eye protection and activity.",
          "Explain warning symptoms that require urgent review.",
          "Arrange appropriate postoperative follow-up.",
          "Document the procedure and any complications.",
        ],
      },
      {
        heading: "Warning symptoms",
        text: "Patients should receive clear instructions about symptoms that require prompt medical assessment.",
        bullets: [
          "Significant or increasing ocular pain.",
          "Sudden reduction in vision.",
          "Increasing redness or discharge.",
          "New flashes, floaters, or a curtain-like visual defect.",
          "Any other symptom identified in the postoperative instructions.",
        ],
      },
    ],
    keyPoint:
      "Before completing surgery, assess wound integrity, anterior chamber stability, IOL position, and the patient's postoperative care plan.",
  },
];

const questions = [
  {
    question: "What is an important first step before cataract surgery?",
    options: [
      "IOL implantation",
      "Confirming patient identity and operative eye",
      "Cortical aspiration",
      "Wound hydration",
    ],
    answer: 1,
    explanation:
      "Patient identity and operative-eye verification are fundamental surgical safety checks.",
  },
  {
    question: "Which instrument is commonly used to create the main incision?",
    options: ["Chopper", "Cystotome", "Keratome", "Sinskey hook"],
    answer: 2,
    explanation:
      "A keratome is commonly used to create the main corneal incision.",
  },
  {
    question: "What is the purpose of continuous curvilinear capsulorhexis?",
    options: [
      "To remove the corneal epithelium",
      "To create an opening in the anterior lens capsule",
      "To implant the IOL",
      "To close the incision",
    ],
    answer: 1,
    explanation:
      "CCC creates a continuous opening in the anterior capsule for subsequent lens removal and IOL implantation.",
  },
  {
    question: "Hydrodissection separates which structures?",
    options: [
      "Cornea and iris",
      "Cortex and lens capsule",
      "Iris and ciliary body",
      "IOL and posterior capsule",
    ],
    answer: 1,
    explanation:
      "Hydrodissection helps separate the lens cortex from the surrounding capsule.",
  },
  {
    question: "Which instrument delivers ultrasonic energy during phacoemulsification?",
    options: [
      "I/A handpiece",
      "Phaco handpiece",
      "Capsulorhexis forceps",
      "IOL injector",
    ],
    answer: 1,
    explanation:
      "The phaco handpiece delivers ultrasonic energy through its tip.",
  },
  {
    question: "What is the primary purpose of cortical aspiration?",
    options: [
      "To remove residual cortical material",
      "To create the main incision",
      "To perform capsulorhexis",
      "To position the microscope",
    ],
    answer: 0,
    explanation:
      "The irrigation and aspiration system is used to remove residual cortical material after nucleus removal.",
  },
  {
    question: "Which device is commonly used to deliver a foldable IOL?",
    options: [
      "Keratome",
      "Chopper",
      "IOL injector",
      "Cystotome",
    ],
    answer: 2,
    explanation:
      "An IOL injector and compatible cartridge are commonly used to introduce a foldable IOL.",
  },
  {
    question: "What should be assessed before completing surgery?",
    options: [
      "Only the microscope position",
      "Only the patient's head position",
      "Wound integrity, IOL position, and anterior chamber",
      "Only the side-port incision",
    ],
    answer: 2,
    explanation:
      "The final assessment includes wound integrity, anterior chamber status, and IOL position.",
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

export default function PhacoSurgicalStepsContent() {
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
            <span>Surgical Steps</span>
          </div>

          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
            <Eye className="h-8 w-8 text-cyan-300" />
          </div>

          <h1 className="mb-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Surgical Steps in{" "}
            <span className="text-cyan-300">Phacoemulsification</span>
          </h1>

          <p className="max-w-3xl text-base leading-8 text-slate-400">
            Explore the sequence of modern cataract surgery, from preoperative
            preparation and incision creation to nucleus removal, IOL
            implantation, and postoperative assessment.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
              8 Lessons
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
              8 Quiz Questions
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
              Beginner to Advanced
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
              "Understand the sequence of phacoemulsification surgery.",
              "Identify the purpose of each major surgical step.",
              "Understand the instruments used at different stages.",
              "Explain the principles of nucleus removal and IOL implantation.",
              "Recognize important intraoperative safety considerations.",
              "Understand final wound assessment and postoperative care.",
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

        {/* Surgical workflow */}
        <section className="mb-12">
          <SectionHeading number="02">
            Overview of the Surgical Sequence
          </SectionHeading>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ClipboardCheck,
                title: "Preparation",
                text: "Assessment, positioning and anaesthesia",
              },
              {
                icon: Scissors,
                title: "Access",
                text: "Incisions and capsulorhexis",
              },
              {
                icon: Waves,
                title: "Lens Removal",
                text: "Hydroprocedures and phacoemulsification",
              },
              {
                icon: Eye,
                title: "Completion",
                text: "Cortical aspiration, IOL and wound assessment",
              },
            ].map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative rounded-2xl border border-white/10 bg-[#0b1525] p-5"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Step 0{index + 1}
                  </span>
                  <h3 className="mb-2 font-bold text-white">{step.title}</h3>
                  <p className="text-sm leading-6 text-slate-400">
                    {step.text}
                  </p>
                  {index !== 3 && (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-cyan-400 lg:block" />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Lessons */}
        <section className="mb-14">
          <SectionHeading number="03">
            Surgical Steps: Detailed Lessons
          </SectionHeading>

          <p className="mb-6 text-sm leading-7 text-slate-400">
            Expand each lesson to explore its principles, instruments, and
            important clinical considerations.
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

                            {section.bullets && (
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
                            )}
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
            Test your understanding of the surgical sequence with these
            multiple-choice questions.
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
            Phacoemulsification is a sequence of coordinated surgical steps.
            Each stage prepares the eye for the next, and the surgeon adapts
            the approach according to the patient's anatomy and intraoperative
            findings.
          </p>

          <div className="space-y-3">
            {[
              "Preoperative assessment and patient preparation establish surgical safety.",
              "Anaesthesia and draping provide patient comfort and a sterile field.",
              "Incisions and capsulorhexis establish access to the lens.",
              "Hydroprocedures facilitate separation of lens structures.",
              "Phacoemulsification fragments and removes the nucleus.",
              "Cortical aspiration clears residual lens material.",
              "IOL implantation restores the optical element of the eye.",
              "Final assessment checks wound integrity and IOL position.",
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
            <strong className="text-amber-200">Educational note: </strong>
            This chapter is intended for learning and revision. Surgical
            techniques, instrument settings, and clinical decisions require
            appropriate training, supervision, and adherence to institutional
            protocols and device instructions.
          </p>
        </div>

        {/* Chapter navigation */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/phaco/instruments"
            className="group flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 transition hover:border-cyan-400/40 hover:bg-white/[0.03]"
          >
            <ArrowRight className="h-5 w-5 rotate-180 text-cyan-300" />
            <div>
              <span className="block text-xs text-slate-500">
                Previous Chapter
              </span>
              <span className="font-semibold text-white">
                Surgical Instruments
              </span>
            </div>
          </Link>

          <Link
            href="/phaco/complications"
            className="group flex items-center justify-end gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.06] px-5 py-4 transition hover:bg-cyan-400/10"
          >
            <div className="text-right">
              <span className="block text-xs text-cyan-400">
                Next Chapter
              </span>
              <span className="font-semibold text-white">
                Complications
              </span>
            </div>
            <ArrowRight className="h-5 w-5 text-cyan-300 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  );
}
