
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  RotateCcw,
  Target,
  XCircle,
} from "lucide-react";

const questions = [
  {
    id: 1,
    topic: "Introduction",
    difficulty: "Beginner",
    question: "What is the basic principle of phacoemulsification?",
    options: [
      "Laser removal of the entire eyeball",
      "Ultrasonic fragmentation and aspiration of the crystalline lens",
      "Mechanical removal of the cornea",
      "Retinal photocoagulation",
    ],
    answer: 1,
    explanation:
      "Phacoemulsification uses ultrasonic energy to fragment the cataractous lens nucleus. The fragmented material is then aspirated, allowing an intraocular lens to be implanted.",
  },
  {
    id: 2,
    topic: "Phaco Machine",
    difficulty: "Beginner",
    question: "Which component of the phaco machine generates ultrasonic vibrations?",
    options: [
      "Foot pedal",
      "Phaco handpiece transducer",
      "Irrigation bottle",
      "Operating microscope",
    ],
    answer: 1,
    explanation:
      "The transducer within the phaco handpiece converts electrical energy into mechanical ultrasonic vibrations that are transmitted to the phaco tip.",
  },
  {
    id: 3,
    topic: "Fluidics",
    difficulty: "Intermediate",
    question: "What is the primary purpose of irrigation during phacoemulsification?",
    options: [
      "To increase lens opacity",
      "To maintain the anterior chamber and replace fluid",
      "To produce capsular fibrosis",
      "To increase intraocular inflammation",
    ],
    answer: 1,
    explanation:
      "Irrigation supplies fluid to the eye, helping maintain the anterior chamber and replace fluid removed through aspiration. Fluidics settings and system behavior influence chamber stability.",
  },
  {
    id: 4,
    topic: "Fluidics",
    difficulty: "Intermediate",
    question: "What does aspiration refer to in phacoemulsification?",
    options: [
      "Delivery of ultrasonic energy",
      "Removal of fluid and lens material through the aspiration pathway",
      "Formation of the corneal incision",
      "Pupillary dilation",
    ],
    answer: 1,
    explanation:
      "Aspiration removes fluid and lens material through the aspiration pathway. It works together with irrigation to maintain fluid balance within the anterior chamber.",
  },
  {
    id: 5,
    topic: "Instruments",
    difficulty: "Beginner",
    question: "Which instrument is commonly used to create a clear corneal incision?",
    options: [
      "Keratome",
      "Capsulorhexis forceps",
      "Irrigation cannula",
      "Sinskey hook",
    ],
    answer: 0,
    explanation:
      "A keratome is commonly used to create the main clear corneal incision. The incision provides access for surgical instruments during cataract surgery.",
  },
  {
    id: 6,
    topic: "Instruments",
    difficulty: "Intermediate",
    question: "Which instrument is commonly used to initiate or complete a continuous curvilinear capsulorhexis?",
    options: [
      "Keratome",
      "Capsulorhexis forceps",
      "IOL injector",
      "Vitrector",
    ],
    answer: 1,
    explanation:
      "Capsulorhexis forceps are commonly used to grasp and control the anterior capsule flap during continuous curvilinear capsulorhexis.",
  },
  {
    id: 7,
    topic: "Surgical Steps",
    difficulty: "Beginner",
    question: "What is the purpose of hydrodissection?",
    options: [
      "To separate the cortex from the capsule using fluid",
      "To implant the intraocular lens",
      "To remove the corneal epithelium",
      "To close the retinal breaks",
    ],
    answer: 0,
    explanation:
      "Hydrodissection uses fluid to separate the lens cortex from the capsule. It is distinct from hydrodelineation, which separates the endonucleus from the epinucleus.",
  },
  {
    id: 8,
    topic: "Surgical Steps",
    difficulty: "Intermediate",
    question: "What is the purpose of continuous curvilinear capsulorhexis?",
    options: [
      "To create an opening in the anterior lens capsule",
      "To remove the retina",
      "To create a scleral buckle",
      "To remove the corneal endothelium",
    ],
    answer: 0,
    explanation:
      "Continuous curvilinear capsulorhexis creates a controlled circular opening in the anterior capsule, providing access to the lens and supporting appropriate IOL positioning when capsular support is adequate.",
  },
  {
    id: 9,
    topic: "Complications",
    difficulty: "Advanced",
    question: "What is an important concern when posterior capsule rupture is associated with vitreous prolapse?",
    options: [
      "Vitreoretinal traction",
      "Improved zonular support",
      "Increased accommodation",
      "Improved corneal transparency",
    ],
    answer: 0,
    explanation:
      "Vitreous prolapse can produce vitreoretinal traction and increase the risk of associated complications. Recognition and appropriate management are important.",
  },
  {
    id: 10,
    topic: "Complications",
    difficulty: "Intermediate",
    question: "Which structure provides suspensory support to the crystalline lens?",
    options: [
      "Corneal epithelium",
      "Zonular fibers",
      "Retinal pigment epithelium",
      "Optic nerve",
    ],
    answer: 1,
    explanation:
      "Zonular fibers connect the lens capsule to the ciliary body region and provide suspensory support to the crystalline lens.",
  },
  {
    id: 11,
    topic: "Phaco Machine",
    difficulty: "Intermediate",
    question: "What is the role of the phaco foot pedal?",
    options: [
      "To control selected surgical machine functions",
      "To measure corneal thickness",
      "To illuminate the retina independently",
      "To calculate IOL power",
    ],
    answer: 0,
    explanation:
      "The foot pedal allows the surgeon to control programmed machine functions such as irrigation, aspiration, and phaco energy according to the selected platform and settings.",
  },
  {
    id: 12,
    topic: "Complications",
    difficulty: "Advanced",
    question: "Which condition may make cataract surgery more challenging because of reduced zonular support?",
    options: [
      "Pseudoexfoliation syndrome",
      "Simple refractive error",
      "Presbyopia alone",
      "Mild conjunctival pigmentation",
    ],
    answer: 0,
    explanation:
      "Pseudoexfoliation syndrome can be associated with zonular weakness and poor pupillary dilation, increasing the complexity of cataract surgery.",
  },
];

const topics = [
  "All Topics",
  "Introduction",
  "Phaco Machine",
  "Fluidics",
  "Instruments",
  "Surgical Steps",
  "Complications",
];

const QUESTION_COUNTS = [5, 10, 12];

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

export default function PhacoAssessmentPage() {
  const [screen, setScreen] = useState("setup");
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [questionCount, setQuestionCount] = useState(10);
  const [timedMode, setTimedMode] = useState(true);
  const [instantFeedback, setInstantFeedback] = useState(false);

  const [testQuestions, setTestQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);

  const [timeLeft, setTimeLeft] = useState(600);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const availableQuestions = useMemo(() => {
    if (selectedTopic === "All Topics") return questions;

    return questions.filter((item) => item.topic === selectedTopic);
  }, [selectedTopic]);

  const currentQuestion = testQuestions[currentIndex];

  const correctCount = testQuestions.reduce((total, question) => {
    return total + (answers[question.id] === question.answer ? 1 : 0);
  }, 0);

  const answeredCount = testQuestions.filter(
    (question) => answers[question.id] !== undefined
  ).length;

  const percentage = testQuestions.length
    ? Math.round((correctCount / testQuestions.length) * 100)
    : 0;

  const remainingCount = testQuestions.length - answeredCount;

  function startAssessment() {
    const shuffled = [...availableQuestions].sort(
      () => Math.random() - 0.5
    );

    const selectedQuestions = shuffled.slice(
      0,
      Math.min(questionCount, shuffled.length)
    );

    setTestQuestions(selectedQuestions);
    setAnswers({});
    setMarked([]);
    setCurrentIndex(0);
    setShowFeedback(false);
    setSubmitted(false);
    setElapsedTime(0);

    const duration = selectedQuestions.length * 60;
    setTimeLeft(duration);

    setScreen("quiz");
  }

  function submitAssessment() {
    setSubmitted(true);
    setShowFeedback(false);
    setScreen("results");
  }

  useEffect(() => {
    if (screen !== "quiz" || !timedMode || submitted) return;

    if (timeLeft <= 0) {
      submitAssessment();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, timedMode, submitted, timeLeft]);

  useEffect(() => {
    if (screen !== "quiz" || submitted) return;

    const timer = setInterval(() => {
      setElapsedTime((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, submitted]);

  useEffect(() => {
    if (screen === "quiz" && timedMode && timeLeft === 0 && !submitted) {
      submitAssessment();
    }
  }, [screen, timedMode, timeLeft, submitted]);

  function selectAnswer(optionIndex) {
    if (showFeedback) return;

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: optionIndex,
    }));

    if (instantFeedback) {
      setShowFeedback(true);
    }
  }

  function toggleMark() {
    setMarked((previous) =>
      previous.includes(currentQuestion.id)
        ? previous.filter((id) => id !== currentQuestion.id)
        : [...previous, currentQuestion.id]
    );
  }

  function nextQuestion() {
    setShowFeedback(false);
    setCurrentIndex((previous) =>
      Math.min(previous + 1, testQuestions.length - 1)
    );
  }

  function previousQuestion() {
    setShowFeedback(false);
    setCurrentIndex((previous) => Math.max(previous - 1, 0));
  }

  function restartAssessment() {
    setScreen("setup");
    setAnswers({});
    setMarked([]);
    setTestQuestions([]);
    setCurrentIndex(0);
    setShowFeedback(false);
    setSubmitted(false);
    setElapsedTime(0);
  }

  if (screen === "setup") {
    return (
      <main className="min-h-screen bg-[#050b16] text-white">
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute -top-40 left-1/4 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.07] blur-[130px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
          <Link
            href="/phaco"
            className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-300"
          >
            <ArrowLeft size={17} />
            Back to Phaco Course
          </Link>

          <div className="mb-10">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              <GraduationCap size={18} />
              Assessment Centre
            </div>

            <h1 className="text-3xl font-bold sm:text-5xl">
              Test Your Knowledge
            </h1>

            <p className="mt-5 max-w-2xl leading-8 text-slate-400">
              Assess your understanding of phacoemulsification through
              structured multiple-choice questions with explanations
              and performance feedback.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <BookOpen className="mb-3 text-cyan-400" size={23} />
              <p className="text-2xl font-bold">{questions.length}</p>
              <p className="mt-1 text-sm text-slate-400">
                Available questions
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <Target className="mb-3 text-cyan-400" size={23} />
              <p className="text-2xl font-bold">{topics.length - 1}</p>
              <p className="mt-1 text-sm text-slate-400">
                Learning topics
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <Clock className="mb-3 text-cyan-400" size={23} />
              <p className="text-2xl font-bold">60 sec</p>
              <p className="mt-1 text-sm text-slate-400">
                Per question in timed mode
              </p>
            </div>
          </div>

          <section className="mt-8 rounded-3xl border border-white/10 bg-[#0b1424] p-6 sm:p-9">
            <h2 className="text-2xl font-bold">Configure Your Assessment</h2>
            <p className="mt-2 text-sm text-slate-400">
              Choose the topics and test conditions before starting.
            </p>

            <div className="mt-8">
              <label className="mb-3 block text-sm font-semibold text-slate-200">
                Select Topic
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {topics.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-xl border p-4 text-left text-sm transition ${
                      selectedTopic === topic
                        ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300"
                        : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20"
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {availableQuestions.length} questions available for this topic.
              </p>
            </div>

            <div className="mt-8">
              <label className="mb-3 block text-sm font-semibold text-slate-200">
                Number of Questions
              </label>

              <div className="flex flex-wrap gap-3">
                {QUESTION_COUNTS.map((count) => {
                  const disabled = count > availableQuestions.length;

                  return (
                    <button
                      key={count}
                      disabled={disabled}
                      onClick={() => setQuestionCount(count)}
                      className={`rounded-xl border px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-30 ${
                        questionCount === count
                          ? "border-cyan-400 bg-cyan-400 text-slate-950"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      {count} Questions
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => setTimedMode((previous) => !previous)}
                className={`rounded-2xl border p-5 text-left transition ${
                  timedMode
                    ? "border-cyan-400/40 bg-cyan-400/[0.07]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Timed Assessment</span>
                  <span className={`h-5 w-9 rounded-full p-1 ${
                    timedMode ? "bg-cyan-400" : "bg-slate-600"
                  }`}>
                    <span className={`block h-3 w-3 rounded-full bg-white transition ${
                      timedMode ? "translate-x-4" : ""
                    }`} />
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {timedMode
                    ? "One minute per question. The test submits automatically when time runs out."
                    : "Take your time and complete the assessment without a countdown."}
                </p>
              </button>

              <button
                onClick={() => setInstantFeedback((previous) => !previous)}
                className={`rounded-2xl border p-5 text-left transition ${
                  instantFeedback
                    ? "border-cyan-400/40 bg-cyan-400/[0.07]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Instant Feedback</span>
                  <span className={`h-5 w-9 rounded-full p-1 ${
                    instantFeedback ? "bg-cyan-400" : "bg-slate-600"
                  }`}>
                    <span className={`block h-3 w-3 rounded-full bg-white transition ${
                      instantFeedback ? "translate-x-4" : ""
                    }`} />
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {instantFeedback
                    ? "Reveal the correct answer and explanation after each selection."
                    : "Review answers and explanations after submitting the assessment."}
                </p>
              </button>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="font-semibold">Assessment Summary</h3>

              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-500">Topic</p>
                  <p className="mt-1 font-medium">{selectedTopic}</p>
                </div>

                <div>
                  <p className="text-slate-500">Questions</p>
                  <p className="mt-1 font-medium">
                    {Math.min(questionCount, availableQuestions.length)}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Mode</p>
                  <p className="mt-1 font-medium">
                    {timedMode ? "Timed" : "Untimed"}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Feedback</p>
                  <p className="mt-1 font-medium">
                    {instantFeedback ? "Instant" : "At the end"}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={startAssessment}
              disabled={availableQuestions.length === 0}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-40"
            >
              Start Assessment
              <ChevronRight size={19} />
            </button>
          </section>
        </div>
      </main>
    );
  }

  if (screen === "results") {
    return (
      <main className="min-h-screen bg-[#050b16] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10">
              <Award size={38} className="text-cyan-300" />
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Assessment Completed
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Your Results
            </h1>

            <p className="mt-3 text-slate-400">
              Review your performance and explanations below.
            </p>
          </div>

          <section className="rounded-3xl border border-white/10 bg-[#0b1424] p-6 sm:p-9">
            <div className="text-center">
              <p className="text-sm text-slate-400">Your Score</p>
              <p className="mt-2 text-6xl font-bold text-cyan-300">
                {percentage}%
              </p>
              <p className="mt-3 text-sm text-slate-400">
                {correctCount} correct out of {testQuestions.length} questions
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl bg-white/[0.04] p-4 text-center">
                <CheckCircle2 className="mx-auto mb-2 text-emerald-400" />
                <p className="text-2xl font-bold">{correctCount}</p>
                <p className="text-xs text-slate-500">Correct</p>
              </div>

              <div className="rounded-2xl bg-white/[0.04] p-4 text-center">
                <XCircle className="mx-auto mb-2 text-red-400" />
                <p className="text-2xl font-bold">
                  {answeredCount - correctCount}
                </p>
                <p className="text-xs text-slate-500">Incorrect</p>
              </div>

              <div className="rounded-2xl bg-white/[0.04] p-4 text-center">
                <Clock className="mx-auto mb-2 text-cyan-400" />
                <p className="text-2xl font-bold">
                  {formatTime(elapsedTime)}
                </p>
                <p className="text-xs text-slate-500">Time used</p>
              </div>

              <div className="rounded-2xl bg-white/[0.04] p-4 text-center">
                <BookOpen className="mx-auto mb-2 text-amber-400" />
                <p className="text-2xl font-bold">{remainingCount}</p>
                <p className="text-xs text-slate-500">Unanswered</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-400">Performance</span>
                <span className="font-semibold text-cyan-300">
                  {percentage}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-cyan-400 transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
              <h3 className="font-semibold text-cyan-300">
                Performance Summary
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                {percentage >= 80
                  ? "Excellent performance! You have demonstrated a strong understanding of these topics. Continue revising the explanations to reinforce your knowledge."
                  : percentage >= 60
                  ? "Good effort! Review the questions you answered incorrectly and revisit the related learning chapters."
                  : "This assessment highlights areas that need further revision. Revisit the relevant phaco lessons and try the assessment again."}
              </p>
            </div>
          </section>

          {/* Answer review */}
          <section className="mt-8 rounded-3xl border border-white/10 bg-[#0b1424] p-6 sm:p-8">
            <h2 className="text-xl font-bold">Answer Review</h2>
            <p className="mt-2 text-sm text-slate-400">
              Review each question and its explanation.
            </p>

            <div className="mt-6 space-y-4">
              {testQuestions.map((question, index) => {
                const userAnswer = answers[question.id];
                const correct = userAnswer === question.answer;

                return (
                  <div
                    key={question.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-cyan-400">
                        QUESTION {index + 1} · {question.topic}
                      </span>

                      {correct ? (
                        <span className="flex items-center gap-1 text-xs text-emerald-400">
                          <CheckCircle2 size={14} />
                          Correct
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-red-400">
                          <XCircle size={14} />
                          {userAnswer === undefined ? "Unanswered" : "Incorrect"}
                        </span>
                      )}
                    </div>

                    <h3 className="font-semibold leading-7">
                      {question.question}
                    </h3>

                    <p className="mt-4 text-sm text-slate-400">
                      Your answer:{" "}
                      <span className="text-slate-200">
                        {userAnswer === undefined
                          ? "Not answered"
                          : question.options[userAnswer]}
                      </span>
                    </p>

                    <p className="mt-2 text-sm text-emerald-300">
                      Correct answer: {question.options[question.answer]}
                    </p>

                    <p className="mt-4 rounded-xl bg-white/[0.04] p-4 text-sm leading-7 text-slate-400">
                      {question.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button
              onClick={restartAssessment}
              className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              <RotateCcw size={18} />
              Take Another Assessment
            </button>

            <Link
              href="/phaco"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-4 font-semibold text-slate-300 transition hover:bg-white/[0.05]"
            >
              Return to Phaco Course
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050b16] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Quiz header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={restartAssessment}
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300"
          >
            <ArrowLeft size={17} />
            Exit Assessment
          </button>

          {timedMode && (
            <div className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold ${
              timeLeft <= 60
                ? "border-red-400/40 bg-red-400/10 text-red-300"
                : "border-cyan-400/20 bg-cyan-400/[0.06] text-cyan-300"
            }`}>
              <Clock size={17} />
              {formatTime(timeLeft)}
            </div>
          )}
        </div>

        {/* Progress */}
        <div className="rounded-2xl border border-white/10 bg-[#0b1424] p-5 sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Knowledge Assessment
              </p>
              <h1 className="mt-2 text-xl font-bold">
                Question {currentIndex + 1} of {testQuestions.length}
              </h1>
            </div>

            <p className="text-sm text-slate-400">
              {answeredCount} answered
            </p>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-cyan-400 transition-all"
              style={{
                width: `${((currentIndex + 1) / testQuestions.length) * 100}%`,
              }}
            />
          </div>

          {/* Question navigation */}
          <div className="mt-5 flex flex-wrap gap-2">
            {testQuestions.map((question, index) => (
              <button
                key={question.id}
                onClick={() => {
                  setCurrentIndex(index);
                  setShowFeedback(false);
                }}
                title={`Question ${index + 1}`}
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition ${
                  currentIndex === index
                    ? "bg-cyan-400 text-slate-950"
                    : answers[question.id] !== undefined
                    ? "bg-emerald-400/15 text-emerald-300"
                    : marked.includes(question.id)
                    ? "bg-amber-400/15 text-amber-300"
                    : "bg-white/[0.06] text-slate-400"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Question */}
        <section className="mt-6 rounded-3xl border border-white/10 bg-[#0b1424] p-6 sm:p-9">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              {currentQuestion.topic}
            </span>

            <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-400">
              {currentQuestion.difficulty}
            </span>

            {marked.includes(currentQuestion.id) && (
              <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs text-amber-300">
                Marked for review
              </span>
            )}
          </div>

          <h2 className="text-xl font-bold leading-8 sm:text-2xl">
            {currentQuestion.question}
          </h2>

          <div className="mt-8 space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = answers[currentQuestion.id] === index;
              const isCorrect = currentQuestion.answer === index;

              let style =
                "border-white/10 bg-white/[0.025] hover:border-cyan-400/40";

              if (showFeedback && isCorrect) {
                style = "border-emerald-400/40 bg-emerald-400/10";
              } else if (
                showFeedback &&
                isSelected &&
                !isCorrect
              ) {
                style = "border-red-400/40 bg-red-400/10";
              } else if (isSelected) {
                style = "border-cyan-400/50 bg-cyan-400/[0.08]";
              }

              return (
                <button
                  key={index}
                  onClick={() => selectAnswer(index)}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition sm:p-5 ${style}`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-sm font-bold text-slate-300">
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span className="flex-1 text-sm leading-7 text-slate-200">
                    {option}
                  </span>

                  {showFeedback && isCorrect && (
                    <CheckCircle2 size={19} className="text-emerald-400" />
                  )}
                </button>
              );
            })}
          </div>

          {showFeedback && (
            <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
              <div className="mb-3 flex items-center gap-2 font-semibold text-cyan-300">
                <BookOpen size={18} />
                Explanation
              </div>

              <p className="text-sm leading-7 text-slate-300">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={toggleMark}
              className="rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-400 transition hover:text-amber-300"
            >
              {marked.includes(currentQuestion.id)
                ? "Remove Review Mark"
                : "Mark for Review"}
            </button>

            {instantFeedback && !showFeedback && answers[currentQuestion.id] !== undefined && (
              <button
                onClick={() => setShowFeedback(true)}
                className="rounded-xl border border-cyan-400/30 px-4 py-3 text-sm text-cyan-300"
              >
                Show Explanation
              </button>
            )}
          </div>
        </section>

        {/* Navigation */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={previousQuestion}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 transition hover:bg-white/[0.05] disabled:opacity-30"
          >
            <ChevronLeft size={17} />
            Previous
          </button>

          {currentIndex < testQuestions.length - 1 ? (
            <button
              onClick={nextQuestion}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              Next Question
              <ChevronRight size={17} />
            </button>
          ) : (
            <button
              onClick={submitAssessment}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300"
            >
              Submit Assessment
              <CheckCircle2 size={17} />
            </button>
          )}
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-500">
          You can navigate between questions before submitting.
          Unanswered questions will be counted as unanswered.
        </p>
      </div>
    </main>
  );
}
