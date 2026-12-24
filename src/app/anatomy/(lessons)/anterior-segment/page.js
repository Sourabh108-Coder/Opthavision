
import Link from "next/link";
import {
  BookOpen,
  Target,
  Eye,
  Droplets,
  CircleDot,
  Activity,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const objectives = [
  "Understand the anatomy of the anterior chamber.",
  "Identify the boundaries of the anterior and posterior chambers.",
  "Understand the structure and functions of the iris.",
  "Learn about the ciliary body and its components.",
  "Understand aqueous humour production and drainage.",
  "Recognize the clinical importance of the anterior segment.",
];

const sections = [
  {
    number: "01",
    title: "Introduction to the Anterior Segment",
    icon: Eye,
    content:
      "The anterior segment is the front portion of the eye. It includes the cornea, anterior chamber, iris, posterior chamber, ciliary body and lens. These structures help control light entry, maintain intraocular pressure and focus images.",
    points: [
      "The cornea forms the transparent anterior surface.",
      "The iris controls the size of the pupil.",
      "The ciliary body produces aqueous humour.",
      "The anterior segment plays an important role in maintaining normal intraocular pressure.",
    ],
  },
  {
    number: "02",
    title: "Anterior Chamber",
    icon: Droplets,
    content:
      "The anterior chamber is the space between the posterior surface of the cornea and the anterior surface of the iris. It contains aqueous humour, a clear fluid that helps nourish avascular structures.",
    points: [
      "Anterior boundary – posterior surface of the cornea.",
      "Posterior boundary – anterior surface of the iris.",
      "Centrally, the lens is visible through the pupil, but it does not form the posterior boundary of the anterior chamber.",
      "The peripheral region is called the anterior chamber angle.",
      "The chamber is normally filled with aqueous humour.",
    ],
  },
  {
    number: "03",
    title: "Posterior Chamber",
    icon: CircleDot,
    content:
      "The posterior chamber is a narrow space located behind the iris and in front of the lens and zonular apparatus. It communicates with the anterior chamber through the pupil.",
    points: [
      "Anterior boundary – posterior surface of the iris.",
      "Posterior boundary – anterior surface of the lens and zonular region.",
      "It contains aqueous humour.",
      "Aqueous humour normally flows from the posterior chamber through the pupil into the anterior chamber.",
      "Pupillary block can interfere with this flow and contribute to angle closure.",
    ],
  },
  {
    number: "04",
    title: "Iris and Pupil",
    icon: Eye,
    content:
      "The iris is the coloured, contractile diaphragm located in front of the lens. Its central opening is called the pupil, which regulates the amount of light entering the eye.",
    points: [
      "The iris contains a stroma with blood vessels and pigment cells.",
      "The sphincter pupillae muscle causes pupillary constriction (miosis).",
      "The dilator pupillae muscle causes pupillary dilation (mydriasis).",
      "The sphincter pupillae receives parasympathetic innervation.",
      "The dilator pupillae receives sympathetic innervation.",
      "Iris pigmentation contributes to eye colour.",
    ],
  },
  {
    number: "05",
    title: "Ciliary Body",
    icon: Activity,
    content:
      "The ciliary body is part of the uveal tract and is located between the iris and choroid. It produces aqueous humour and plays an important role in accommodation.",
    points: [
      "It consists of the pars plicata and pars plana.",
      "The pars plicata contains the ciliary processes.",
      "The ciliary processes produce aqueous humour.",
      "The ciliary muscle changes tension on the zonular fibres during accommodation.",
      "The ciliary body also contributes to the blood-aqueous barrier.",
    ],
  },
  {
    number: "06",
    title: "Aqueous Humour Production and Circulation",
    icon: Droplets,
    content:
      "Aqueous humour is a clear fluid produced mainly by the non-pigmented ciliary epithelium. It nourishes the cornea and lens and helps maintain the shape and pressure of the eye.",
    points: [
      "Aqueous humour is produced by the ciliary processes.",
      "It enters the posterior chamber first.",
      "It flows through the pupil into the anterior chamber.",
      "It normally exits mainly through the trabecular meshwork into Schlemm's canal and the episcleral venous system.",
      "A smaller amount drains through the uveoscleral pathway.",
      "A balance between production and drainage helps regulate intraocular pressure.",
    ],
  },
  {
    number: "07",
    title: "Anterior Chamber Angle",
    icon: CircleDot,
    content:
      "The anterior chamber angle is the junction between the peripheral cornea and the iris. It contains important structures responsible for conventional aqueous humour drainage.",
    points: [
      "Schwalbe's line marks the peripheral termination of Descemet's membrane.",
      "The trabecular meshwork is the main conventional drainage tissue.",
      "The scleral spur is an important anatomical landmark.",
      "The ciliary body band is visible on gonioscopy when the angle is sufficiently open.",
      "The iris root forms the most posterior part of the angle.",
      "Gonioscopy is used clinically to examine the anterior chamber angle.",
    ],
  },
];

const clinicalPoints = [
  {
    title: "Glaucoma",
    description:
      "A group of diseases involving progressive optic nerve damage. Intraocular pressure is an important modifiable risk factor in many forms of glaucoma.",
  },
  {
    title: "Acute Angle-Closure",
    description:
      "A sudden obstruction of aqueous humour drainage caused by closure of the anterior chamber angle. It can cause severe eye pain, redness, blurred vision and headache.",
  },
  {
    title: "Anterior Uveitis",
    description:
      "Inflammation involving the iris and ciliary body. Symptoms may include pain, redness, photophobia and blurred vision.",
  },
  {
    title: "Hyphema",
    description:
      "Blood in the anterior chamber, commonly following blunt ocular trauma. It requires prompt ophthalmic assessment.",
  },
  {
    title: "Posterior Synechiae",
    description:
      "Abnormal adhesions between the posterior iris and anterior lens capsule, often associated with inflammation.",
  },
  {
    title: "Ocular Hypertension",
    description:
      "Elevated intraocular pressure without detectable glaucomatous optic nerve damage or visual field loss.",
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

export default function AnteriorSegmentPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8">
      {/* Chapter Header */}
      <header className="rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-cyan-400/[0.10] to-[#0b1727] p-6 sm:p-10">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <Eye size={17} />
          <span>OCULAR ANATOMY</span>
          <span className="text-slate-600">/</span>
          <span>CHAPTER 05</span>
        </div>

        <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Anterior Chamber, Iris and Ciliary Body
        </h1>

        <p className="max-w-3xl leading-7 text-slate-400">
          Explore the anterior segment of the eye, including its chambers,
          iris, ciliary body, aqueous humour circulation and drainage
          structures.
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
            Understanding the Anterior Segment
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
          <li>• The anterior segment includes the cornea, chambers, iris, ciliary body and lens.</li>
          <li>• The anterior chamber lies between the cornea and iris.</li>
          <li>• The posterior chamber lies behind the iris and communicates with the anterior chamber through the pupil.</li>
          <li>• The iris controls the amount of light entering the eye.</li>
          <li>• The ciliary body produces aqueous humour and helps with accommodation.</li>
          <li>• Aqueous humour drains mainly through the trabecular meshwork and Schlemm's canal.</li>
          <li>• The anterior chamber angle is important in the assessment of glaucoma.</li>
        </ul>
      </section>

      {/* Chapter Navigation */}
      <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
        <Link
          href="/anatomy/cornea-sclera"
          className="flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 transition hover:border-cyan-400/30 hover:bg-white/[0.03]"
        >
          <ArrowLeft size={18} className="text-cyan-400" />
          <div>
            <p className="text-xs text-slate-500">Previous Chapter</p>
            <p className="text-sm font-semibold text-white">
              Cornea and Sclera
            </p>
          </div>
        </Link>

        <Link
          href="/anatomy/lens"
          className="flex items-center justify-end gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] px-5 py-4 transition hover:bg-cyan-400/10"
        >
          <div className="text-right">
            <p className="text-xs text-slate-500">Next Chapter</p>
            <p className="text-sm font-semibold text-white">
              Lens and Zonular Apparatus
            </p>
          </div>
          <ArrowRight size={18} className="text-cyan-400" />
        </Link>
      </div>
    </main>
  );
}
