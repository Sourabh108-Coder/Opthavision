
import Link from "next/link";
import {
  BookOpen,
  Target,
  Eye,
  Layers,
  CircleDot,
  Activity,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const objectives = [
  "Understand the gross anatomy of the crystalline lens.",
  "Identify the capsule, epithelium, cortex and nucleus.",
  "Understand the lens fibres and their arrangement.",
  "Learn about the zonular apparatus and its attachments.",
  "Understand accommodation and its mechanism.",
  "Recognize common lens disorders and their clinical importance.",
];

const sections = [
  {
    number: "01",
    title: "Introduction to the Crystalline Lens",
    icon: Eye,
    content:
      "The crystalline lens is a transparent, biconvex structure located behind the iris and pupil and in front of the vitreous body. It helps focus light onto the retina and changes its shape during accommodation.",
    points: [
      "It is avascular and transparent.",
      "It is suspended by zonular fibres attached to the ciliary body.",
      "Its shape is more curved posteriorly than anteriorly.",
      "The lens contributes approximately 15–20 dioptres of refractive power in the relaxed adult eye.",
      "It continues to grow throughout life as new lens fibres are added.",
    ],
  },
  {
    number: "02",
    title: "Lens Capsule",
    icon: Layers,
    content:
      "The lens capsule is a transparent, elastic basement membrane that surrounds the crystalline lens. It is important for maintaining lens shape and supporting the lens during accommodation and surgery.",
    points: [
      "It surrounds the entire lens.",
      "The anterior capsule is generally thicker than the posterior capsule.",
      "The capsule is elastic and helps the lens return towards its relaxed shape.",
      "It is an important anatomical structure during cataract surgery.",
      "A continuous curvilinear capsulorhexis creates a controlled opening in the anterior capsule during phacoemulsification.",
    ],
  },
  {
    number: "03",
    title: "Lens Epithelium and Lens Fibres",
    icon: Activity,
    content:
      "The lens epithelium is a single layer of cells located beneath the anterior capsule. These cells divide and differentiate into new lens fibres, which form the bulk of the lens.",
    points: [
      "The lens epithelium is present beneath the anterior capsule.",
      "There is no normal lens epithelium beneath the posterior capsule.",
      "New lens fibres are formed mainly near the equatorial region.",
      "Mature lens fibres lose their nuclei and most cellular organelles.",
      "The regular arrangement of lens fibres helps maintain transparency.",
    ],
  },
  {
    number: "04",
    title: "Lens Cortex and Nucleus",
    icon: CircleDot,
    content:
      "The lens is commonly divided into an outer cortex and a central nucleus. These regions differ in the age and compactness of their lens fibres.",
    points: [
      "The cortex consists of more recently formed, relatively softer lens fibres.",
      "The nucleus contains older, more compact lens fibres.",
      "The embryonic nucleus forms during early development.",
      "The fetal nucleus develops before birth.",
      "The adult and juvenile nuclear regions are added during later growth.",
      "Nuclear sclerosis increases with age and contributes to age-related changes in lens function.",
    ],
  },
  {
    number: "05",
    title: "Zonular Apparatus",
    icon: Layers,
    content:
      "The zonular apparatus consists of fine fibres that suspend the lens from the ciliary body. These fibres transmit forces that change lens shape during accommodation.",
    points: [
      "Zonular fibres extend between the ciliary body and the lens capsule.",
      "They attach around the equatorial region of the lens.",
      "They help maintain the position of the lens.",
      "Their tension changes during accommodation.",
      "Zonular weakness or damage can cause lens subluxation or dislocation.",
    ],
  },
  {
    number: "06",
    title: "Accommodation",
    icon: Eye,
    content:
      "Accommodation is the process by which the eye changes its focusing power to see near objects clearly. It occurs through changes in the curvature of the crystalline lens.",
    points: [
      "For distance vision, the ciliary muscle is relaxed and zonular tension is relatively high.",
      "For near vision, the ciliary muscle contracts.",
      "Ciliary muscle contraction reduces tension on the zonular fibres.",
      "The elastic lens becomes more rounded and increases its refractive power.",
      "Accommodation is associated with convergence and pupillary constriction during the near response.",
    ],
  },
  {
    number: "07",
    title: "Lens Nutrition and Transparency",
    icon: Activity,
    content:
      "The lens has no blood vessels. It receives nutrients mainly from the aqueous humour and maintains transparency through specialized cellular organization and metabolic processes.",
    points: [
      "The aqueous humour supplies glucose and other nutrients.",
      "The lens contains high concentrations of crystallin proteins.",
      "Lens fibres are arranged in an orderly manner.",
      "Specialized membrane pumps help maintain ionic balance and hydration.",
      "Oxidative damage and protein changes can contribute to cataract formation.",
    ],
  },
];

const clinicalPoints = [
  {
    title: "Cataract",
    description:
      "Opacification of the crystalline lens that can cause blurred vision, glare and reduced visual acuity. Phacoemulsification is a commonly used surgical treatment.",
  },
  {
    title: "Presbyopia",
    description:
      "An age-related reduction in accommodation, mainly due to progressive changes in lens stiffness and other age-related changes in the accommodative system.",
  },
  {
    title: "Ectopia Lentis",
    description:
      "Abnormal displacement of the lens due to zonular weakness or damage. It may be associated with conditions such as Marfan syndrome.",
  },
  {
    title: "Posterior Capsular Opacification",
    description:
      "A common complication after cataract surgery caused by proliferation and migration of residual lens epithelial cells behind the intraocular lens.",
  },
  {
    title: "Lens Subluxation",
    description:
      "Partial displacement of the lens from its normal position, commonly associated with zonular weakness.",
  },
  {
    title: "Congenital Cataract",
    description:
      "Lens opacity present at birth or developing during early childhood. It may interfere with normal visual development.",
  },
];

function SectionCard({ section }) {
  const Icon = section.icon;

  return (
    <section className="rounded-2xl border border-white/10 bg-[#0b1727] p-6 sm:p-8">
      <div className="mb-5 flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
          <Icon size={21} />
        </div>

        <div>
          <p className="mb-1 text-xs font-bold tracking-widest text-cyan-400">
            TOPIC {section.number}
          </p>
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            {section.title}
          </h2>
        </div>
      </div>

      <p className="mb-5 leading-7 text-slate-400">
        {section.content}
      </p>

      <ul className="space-y-3">
        {section.points.map((point, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-sm leading-6 text-slate-300"
          >
            <CheckCircle2
              size={17}
              className="mt-1 shrink-0 text-cyan-400"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function LensPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8">
      {/* Chapter Header */}
      <header className="rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-cyan-400/[0.10] to-[#0b1727] p-6 sm:p-10">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <Eye size={17} />
          <span>OCULAR ANATOMY</span>
          <span className="text-slate-600">/</span>
          <span>CHAPTER 06</span>
        </div>

        <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Lens and Zonular Apparatus
        </h1>

        <p className="max-w-3xl leading-7 text-slate-400">
          Explore the crystalline lens, its capsule and internal structure,
          the zonular apparatus, accommodation and clinical relevance to
          cataract surgery.
        </p>

        <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-400">
          <span className="flex items-center gap-2">
            <BookOpen size={16} className="text-cyan-400" />
            7 Topics
          </span>
          <span className="flex items-center gap-2">
            <Target size={16} className="text-cyan-400" />
            Learning Chapter
          </span>
        </div>
      </header>

      {/* Learning Objectives */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1727] p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
            <Target size={20} />
          </div>

          <h2 className="text-xl font-bold text-white">
            Learning Objectives
          </h2>
        </div>

        <p className="mb-5 text-sm leading-6 text-slate-400">
          After completing this chapter, you should be able to:
        </p>

        <ul className="space-y-3">
          {objectives.map((objective, index) => (
            <li
              key={index}
              className="flex items-start gap-3 text-sm leading-6 text-slate-300"
            >
              <CheckCircle2
                size={17}
                className="mt-1 shrink-0 text-cyan-400"
              />
              {objective}
            </li>
          ))}
        </ul>
      </section>

      {/* Chapter Topics */}
      <div className="space-y-5">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-400">
            Chapter Content
          </p>
          <h2 className="text-2xl font-bold text-white">
            Understanding the Crystalline Lens
          </h2>
        </div>

        {sections.map((section) => (
          <SectionCard key={section.number} section={section} />
        ))}
      </div>

      {/* Clinical Importance */}
      <section className="rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.04] p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
            <Lightbulb size={20} />
          </div>

          <h2 className="text-xl font-bold text-white">
            Clinical Importance
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {clinicalPoints.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-[#0b1727] p-5"
            >
              <h3 className="mb-2 font-bold text-cyan-300">
                {item.title}
              </h3>

              <p className="text-sm leading-6 text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter Summary */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1727] p-6 sm:p-8">
        <h2 className="mb-4 text-xl font-bold text-white">
          Chapter Summary
        </h2>

        <ul className="space-y-3 text-sm leading-6 text-slate-400">
          <li>• The crystalline lens is a transparent, biconvex structure behind the iris.</li>
          <li>• Its main components include the capsule, epithelium, cortex and nucleus.</li>
          <li>• Zonular fibres suspend the lens from the ciliary body.</li>
          <li>• Accommodation changes lens curvature to focus on near objects.</li>
          <li>• The lens receives nutrients mainly from aqueous humour.</li>
          <li>• Cataract is an opacity of the crystalline lens and is commonly treated by phacoemulsification.</li>
        </ul>
      </section>

      {/* Chapter Navigation */}
      <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
        <Link
          href="/anatomy/anterior-segment"
          className="flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 transition hover:border-cyan-400/30 hover:bg-white/[0.03]"
        >
          <ArrowLeft size={18} className="text-cyan-400" />
          <div>
            <p className="text-xs text-slate-500">Previous Chapter</p>
            <p className="text-sm font-semibold text-white">
              Anterior Chamber, Iris and Ciliary Body
            </p>
          </div>
        </Link>

        <Link
          href="/anatomy/vitreous-retina"
          className="flex items-center justify-end gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] px-5 py-4 transition hover:bg-cyan-400/10"
        >
          <div className="text-right">
            <p className="text-xs text-slate-500">Next Chapter</p>
            <p className="text-sm font-semibold text-white">
              Vitreous and Retina
            </p>
          </div>
          <ArrowRight size={18} className="text-cyan-400" />
        </Link>
      </div>
    </main>
  );
}
