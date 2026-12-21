
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Activity,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Eye,
  Info,
  Lightbulb,
  Search,
  Stethoscope,
} from "lucide-react";

const cases = [
  {
    id: 1,
    title: "Routine Age-Related Cataract",
    category: "Cataract",
    level: "Beginner",
    presentation:
      "An older adult presents with gradually progressive, painless diminution of vision in both eyes. The patient reports difficulty reading and glare while driving at night.",
    history: [
      "Gradual onset of visual deterioration.",
      "Difficulty with near and distance activities.",
      "Glare and reduced contrast sensitivity.",
      "No history of recent ocular trauma.",
    ],
    examination: [
      "Reduced visual acuity.",
      "Lens opacity on slit-lamp examination.",
      "Anterior chamber assessment.",
      "Dilated fundus examination to assess posterior segment status.",
    ],
    question:
      "Which clinical findings are important when assessing this patient before cataract surgery?",
    options: [
      "Lens opacity alone",
      "Visual function, ocular examination, and retinal status",
      "Age alone",
      "Intraocular pressure alone",
    ],
    answer: 1,
    explanation:
      "Preoperative cataract assessment should include visual function, ocular history, slit-lamp examination, intraocular pressure, and posterior segment evaluation whenever possible. Lens opacity alone does not determine the entire surgical plan.",
    surgical: [
      "Assess visual needs and expected visual benefit.",
      "Evaluate corneal clarity and endothelial status.",
      "Assess pupil dilation and zonular integrity.",
      "Evaluate the posterior segment and discuss realistic visual expectations.",
    ],
    takeaways: [
      "Cataract surgery planning begins with a complete ocular assessment.",
      "Visual symptoms and functional impairment are important.",
      "Retinal and optic nerve disease may influence visual prognosis.",
    ],
  },
  {
    id: 2,
    title: "Small Pupil During Cataract Surgery",
    category: "Surgical Challenges",
    level: "Intermediate",
    presentation:
      "A patient scheduled for cataract surgery has limited pupillary dilation despite routine pharmacological preparation.",
    history: [
      "History of poor pupillary dilation.",
      "Possible medication-related or ocular causes.",
      "Potential history of previous intraocular surgery.",
    ],
    examination: [
      "Assess pupil diameter after dilation.",
      "Look for posterior synechiae.",
      "Assess iris configuration and behavior.",
      "Evaluate the cataract and anterior chamber.",
    ],
    question:
      "Why is a small pupil an important consideration during phacoemulsification?",
    options: [
      "It improves visualization of the lens",
      "It may limit visualization and access to the surgical field",
      "It eliminates the need for capsulorhexis",
      "It prevents all postoperative inflammation",
    ],
    answer: 1,
    explanation:
      "A small pupil can restrict visualization of the anterior lens capsule and peripheral structures. The surgeon may need additional pupil-management strategies depending on the clinical situation.",
    surgical: [
      "Identify the cause of inadequate dilation.",
      "Assess iris behavior and associated risk factors.",
      "Consider appropriate pupil expansion strategies.",
      "Avoid excessive iris manipulation.",
    ],
    takeaways: [
      "Pupil assessment is an essential part of preoperative planning.",
      "Poor dilation can increase surgical complexity.",
      "Maintaining adequate visualization is important for surgical safety.",
    ],
  },
  {
    id: 3,
    title: "Posterior Capsule Rupture",
    category: "Intraoperative Complications",
    level: "Advanced",
    presentation:
      "During cataract surgery, the posterior capsule is found to be disrupted, with possible vitreous prolapse into the anterior chamber.",
    history: [
      "Review preoperative risk factors.",
      "Consider cataract density and surgical complexity.",
      "Review any history of trauma or previous ocular surgery.",
    ],
    examination: [
      "Assess the extent of capsular disruption.",
      "Look for vitreous in the anterior chamber.",
      "Assess remaining capsular support.",
      "Evaluate the position of residual lens material.",
    ],
    question:
      "What is the main concern when posterior capsule rupture is associated with vitreous prolapse?",
    options: [
      "Increased corneal curvature",
      "Vitreous traction and associated retinal complications",
      "Improved capsular support",
      "Immediate restoration of accommodation",
    ],
    answer: 1,
    explanation:
      "Vitreous prolapse can create vitreoretinal traction and increase the risk of complications. Management requires recognition of the problem, appropriate vitreous management, and assessment of remaining capsular support. The exact response depends on the surgical circumstances and the surgeon's training.",
    surgical: [
      "Recognize the complication and avoid unnecessary instrument movement.",
      "Assess vitreous involvement and remaining lens material.",
      "Manage vitreous appropriately using established surgical protocols.",
      "Determine IOL placement based on remaining support.",
      "Assess the need for postoperative retinal evaluation and follow-up.",
    ],
    takeaways: [
      "Early recognition is essential.",
      "Vitreous traction should be avoided.",
      "IOL selection and placement depend on capsular support.",
      "The postoperative plan should account for associated complications.",
    ],
  },
  {
    id: 4,
    title: "Zonular Weakness",
    category: "Surgical Challenges",
    level: "Advanced",
    presentation:
      "A patient with cataract has signs suggesting reduced zonular support. The lens may show phacodonesis or decentration.",
    history: [
      "Previous ocular trauma.",
      "Possible pseudoexfoliation syndrome.",
      "History of previous intraocular surgery.",
      "Relevant systemic or ocular conditions.",
    ],
    examination: [
      "Assess lens stability.",
      "Look for phacodonesis.",
      "Evaluate the anterior chamber and pupil.",
      "Assess the extent of suspected zonular weakness.",
    ],
    question:
      "Which structure provides the suspensory support of the crystalline lens?",
    options: [
      "Corneal endothelium",
      "Zonular fibers",
      "Retinal pigment epithelium",
      "Optic nerve",
    ],
    answer: 1,
    explanation:
      "Zonular fibers connect the ciliary body region to the lens capsule and provide support to the crystalline lens. Weakness or loss of zonular support can make cataract surgery more complex.",
    surgical: [
      "Recognize signs of zonular weakness before surgery.",
      "Plan appropriate capsular support strategies.",
      "Minimize unnecessary stress on the zonules.",
      "Assess capsular bag stability during surgery.",
    ],
    takeaways: [
      "Zonules maintain lens stability.",
      "Pseudoexfoliation and trauma are important risk factors.",
      "Capsular support must be evaluated throughout surgery.",
    ],
  },
  {
    id: 5,
    title: "Dense Brunescent Cataract",
    category: "Cataract",
    level: "Advanced",
    presentation:
      "A patient presents with a dense brown nuclear cataract and significantly reduced visual acuity.",
    history: [
      "Long-standing progressive visual deterioration.",
      "Reduced ability to perform daily activities.",
      "Possible difficulty with fundus visualization.",
    ],
    examination: [
      "Assess the density and color of the nucleus.",
      "Evaluate corneal clarity and endothelial status.",
      "Assess the anterior chamber.",
      "Evaluate posterior segment status using appropriate methods when the fundus view is limited.",
    ],
    question:
      "Why does a dense nuclear cataract require careful surgical planning?",
    options: [
      "It always requires no ultrasound energy",
      "It may require greater energy and careful attention to surgical parameters",
      "It eliminates the need for cortical cleanup",
      "It guarantees better postoperative vision",
    ],
    answer: 1,
    explanation:
      "A dense nucleus can require greater mechanical and ultrasonic effort for fragmentation. Careful planning is important to minimize unnecessary energy delivery and protect ocular tissues.",
    surgical: [
      "Assess endothelial reserve and corneal condition.",
      "Evaluate the density and characteristics of the nucleus.",
      "Plan an appropriate nucleus management approach.",
      "Pay attention to energy delivery and anterior chamber stability.",
    ],
    takeaways: [
      "Nuclear density influences surgical complexity.",
      "Endothelial protection is important.",
      "Visual prognosis should be assessed independently of lens opacity.",
    ],
  },
];

const categories = [
  "All Cases",
  "Cataract",
  "Surgical Challenges",
  "Intraoperative Complications",
];

export default function ClinicalCasesPage() {
  const [selectedCase, setSelectedCase] = useState(cases[0]);
  const [activeCategory, setActiveCategory] = useState("All Cases");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [revealedSections, setRevealedSections] = useState({
    history: true,
    examination: true,
    surgical: false,
    takeaways: false,
  });

  const filteredCases = useMemo(() => {
    return cases.filter((item) => {
      const matchesCategory =
        activeCategory === "All Cases" ||
        item.category === activeCategory;

      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.presentation.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  function chooseCase(item) {
    setSelectedCase(item);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setRevealedSections({
      history: true,
      examination: true,
      surgical: false,
      takeaways: false,
    });
  }

  function toggleSection(section) {
    setRevealedSections((previous) => ({
      ...previous,
      [section]: !previous[section],
    }));
  }

  function resetCase() {
    setSelectedAnswer(null);
    setShowExplanation(false);
    setRevealedSections({
      history: true,
      examination: true,
      surgical: false,
      takeaways: false,
    });
  }

  const isCorrect = selectedAnswer === selectedCase.answer;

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
            <Stethoscope size={17} />
            Clinical Learning Centre
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Clinical Case Learning
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-400">
            Apply ophthalmic knowledge to clinical scenarios.
            Explore patient presentations, interpret examination findings,
            consider surgical challenges, and test your clinical reasoning.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <ClipboardList className="mb-3 text-cyan-400" size={23} />
            <p className="text-2xl font-bold">{cases.length}</p>
            <p className="mt-1 text-sm text-slate-400">Clinical cases</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <Brain className="mb-3 text-cyan-400" size={23} />
            <p className="text-2xl font-bold">3</p>
            <p className="mt-1 text-sm text-slate-400">Difficulty levels</p>
          </div>

          <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:col-span-1">
            <Activity className="mb-3 text-cyan-400" size={23} />
            <p className="text-2xl font-bold">Interactive</p>
            <p className="mt-1 text-sm text-slate-400">Clinical reasoning</p>
          </div>
        </div>

        <div className="grid gap-7 lg:grid-cols-[0.75fr_1.5fr]">

          {/* Case selector */}
          <aside className="h-fit min-w-0 rounded-3xl border border-white/10 bg-[#0b1424] p-5 sm:p-6">
            <h2 className="text-xl font-bold">Case Library</h2>
            <p className="mt-1 text-sm text-slate-400">
              Select a clinical scenario.
            </p>

            {/* Search */}
            <div className="relative mt-5">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search cases..."
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50"
              />
            </div>

            {/* Filters */}
            <div className="mt-5 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                    activeCategory === category
                      ? "bg-cyan-400 text-slate-950"
                      : "border border-white/10 bg-white/[0.03] text-slate-400 hover:text-cyan-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Cases */}
            <div className="mt-6 space-y-3">
              {filteredCases.length > 0 ? (
                filteredCases.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => chooseCase(item)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      selectedCase.id === item.id
                        ? "border-cyan-400/40 bg-cyan-400/[0.08]"
                        : "border-white/[0.07] bg-white/[0.025] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                        <Eye size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold leading-6">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.category}
                        </p>
                        <span className="mt-3 inline-flex rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] text-slate-400">
                          {item.level}
                        </span>
                      </div>

                      <ChevronRight size={16} className="mt-1 shrink-0 text-slate-500" />
                    </div>
                  </button>
                ))
              ) : (
                <p className="rounded-xl border border-white/10 p-5 text-center text-sm text-slate-400">
                  No cases found.
                </p>
              )}
            </div>

            <p className="mt-5 text-center text-xs text-slate-500">
              Showing {filteredCases.length} of {cases.length} cases
            </p>
          </aside>

          {/* Case details */}
          <section className="min-w-0 space-y-6">

            {/* Presentation */}
            <div className="rounded-3xl border border-white/10 bg-[#0b1424] p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                  Case {selectedCase.id}
                </span>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-400">
                  {selectedCase.level}
                </span>
                <span className="text-xs text-slate-500">
                  {selectedCase.category}
                </span>
              </div>

              <h2 className="text-2xl font-bold sm:text-3xl">
                {selectedCase.title}
              </h2>

              <div className="mt-7 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
                <div className="mb-3 flex items-center gap-2 font-semibold text-cyan-300">
                  <Stethoscope size={18} />
                  Patient Presentation
                </div>

                <p className="text-sm leading-8 text-slate-300">
                  {selectedCase.presentation}
                </p>
              </div>

              {/* History */}
              <div className="mt-7 overflow-hidden rounded-2xl border border-white/10">
                <button
                  onClick={() => toggleSection("history")}
                  className="flex w-full items-center justify-between bg-white/[0.03] p-5 text-left"
                >
                  <span className="flex items-center gap-3 font-semibold">
                    <ClipboardList size={18} className="text-cyan-400" />
                    Relevant History
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-400 transition ${
                      revealedSections.history ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {revealedSections.history && (
                  <ul className="space-y-3 p-5">
                    {selectedCase.history.map((item, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-6 text-slate-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Examination */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                <button
                  onClick={() => toggleSection("examination")}
                  className="flex w-full items-center justify-between bg-white/[0.03] p-5 text-left"
                >
                  <span className="flex items-center gap-3 font-semibold">
                    <Eye size={18} className="text-cyan-400" />
                    Clinical Examination
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-400 transition ${
                      revealedSections.examination ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {revealedSections.examination && (
                  <ul className="space-y-3 p-5">
                    {selectedCase.examination.map((item, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-6 text-slate-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Clinical question */}
            <div className="rounded-3xl border border-white/10 bg-[#0b1424] p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                <Brain size={18} />
                Test Your Clinical Reasoning
              </div>

              <h3 className="text-lg font-semibold leading-8">
                {selectedCase.question}
              </h3>

              <div className="mt-6 space-y-3">
                {selectedCase.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isAnswer = selectedCase.answer === index;

                  let optionStyle =
                    "border-white/10 bg-white/[0.03] hover:border-cyan-400/30";

                  if (showExplanation && isAnswer) {
                    optionStyle = "border-emerald-400/40 bg-emerald-400/10";
                  } else if (showExplanation && isSelected && !isAnswer) {
                    optionStyle = "border-red-400/40 bg-red-400/10";
                  } else if (isSelected) {
                    optionStyle = "border-cyan-400/50 bg-cyan-400/10";
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedAnswer(index);
                        setShowExplanation(false);
                      }}
                      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left text-sm transition ${optionStyle}`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-xs font-bold text-slate-300">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span className="flex-1 leading-6 text-slate-200">
                        {option}
                      </span>

                      {showExplanation && isAnswer && (
                        <CheckCircle2 size={19} className="text-emerald-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setShowExplanation(true)}
                  disabled={selectedAnswer === null}
                  className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Check Answer
                </button>

                <button
                  onClick={() => {
                    setSelectedAnswer(null);
                    setShowExplanation(false);
                  }}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 transition hover:bg-white/[0.05]"
                >
                  Reset
                </button>
              </div>

              {showExplanation && (
                <div className={`mt-6 rounded-2xl border p-5 ${
                  isCorrect
                    ? "border-emerald-400/30 bg-emerald-400/[0.06]"
                    : "border-amber-400/30 bg-amber-400/[0.06]"
                }`}>
                  <div className="mb-3 flex items-center gap-2 font-semibold">
                    {isCorrect ? (
                      <CheckCircle2 className="text-emerald-400" size={19} />
                    ) : (
                      <Lightbulb className="text-amber-400" size={19} />
                    )}
                    {isCorrect ? "Correct Answer" : "Review the Explanation"}
                  </div>

                  <p className="text-sm leading-7 text-slate-300">
                    {selectedCase.explanation}
                  </p>
                </div>
              )}
            </div>

            {/* Surgical considerations */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1424]">
              <button
                onClick={() => toggleSection("surgical")}
                className="flex w-full items-center justify-between p-6 text-left sm:p-8"
              >
                <span>
                  <span className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    <Activity size={16} />
                    Clinical Application
                  </span>
                  <span className="block text-xl font-bold">
                    Surgical Considerations
                  </span>
                  <span className="mt-2 block text-sm text-slate-400">
                    Review the important considerations for this case.
                  </span>
                </span>

                <ChevronDown
                  size={20}
                  className={`shrink-0 text-slate-400 transition ${
                    revealedSections.surgical ? "rotate-180" : ""
                  }`}
                />
              </button>

              {revealedSections.surgical && (
                <div className="border-t border-white/10 p-6 sm:p-8">
                  <ul className="space-y-4">
                    {selectedCase.surgical.map((item, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-7 text-slate-300">
                        <CheckCircle2 size={17} className="mt-1 shrink-0 text-cyan-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Takeaways */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1424]">
              <button
                onClick={() => toggleSection("takeaways")}
                className="flex w-full items-center justify-between p-6 text-left sm:p-8"
              >
                <span>
                  <span className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    <Lightbulb size={16} />
                    Revision
                  </span>
                  <span className="block text-xl font-bold">
                    Key Learning Points
                  </span>
                  <span className="mt-2 block text-sm text-slate-400">
                    Review the most important points from this case.
                  </span>
                </span>

                <ChevronDown
                  size={20}
                  className={`shrink-0 text-slate-400 transition ${
                    revealedSections.takeaways ? "rotate-180" : ""
                  }`}
                />
              </button>

              {revealedSections.takeaways && (
                <div className="border-t border-white/10 p-6 sm:p-8">
                  <ul className="space-y-4">
                    {selectedCase.takeaways.map((item, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-7 text-slate-300">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-bold text-cyan-300">
                          {index + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Reset */}
            <button
              onClick={resetCase}
              className="w-full rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 transition hover:border-cyan-400/30 hover:text-cyan-300"
            >
              Reset this case
            </button>

          </section>
        </div>

        {/* Footer */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold">Ready to test your knowledge?</h3>
            <p className="mt-1 text-sm text-slate-400">
              Continue to the comprehensive assessment centre.
            </p>
          </div>

          <Link
            href="/phaco/assessment"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Knowledge Assessment
            <ChevronRight size={17} />
          </Link>
        </div>

        {/* Educational note */}
        <div className="mt-10 flex gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] p-5">
            <Info className="h-5 w-5 shrink-0 text-amber-300" />
            <p className="text-sm leading-7 text-slate-400">
            <strong className="text-amber-200">Educational note: </strong>
            These are illustrative learning scenarios, not real patient records or patient-specific treatment 
            recommendations. Surgical considerations are deliberately high-level and should be taught alongside 
            supervised clinical training and current professional guidance.
            </p>
        </div>

      </div>
    </main>
  );
}
