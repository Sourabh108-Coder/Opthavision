
import Link from "next/link";
import {
  BookOpen,
  Target,
  Eye,
  Layers,
  Droplets,
  Activity,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const objectives = [
  "Understand the gross anatomy and functions of the cornea.",
  "Identify the five classical corneal layers.",
  "Understand corneal transparency and nutrition.",
  "Learn the anatomy and functions of the sclera.",
  "Understand the limbus and its clinical importance.",
  "Recognize common corneal and scleral disorders.",
];

const sections = [
  {
    number: "01",
    title: "Introduction to the Cornea",
    icon: Eye,
    content:
      "The cornea is the transparent, avascular anterior part of the fibrous coat of the eyeball. It allows light to enter the eye and provides most of the eye's refractive power.",
    points: [
      "It forms approximately the anterior one-sixth of the fibrous coat.",
      "It is normally transparent and avascular.",
      "It is highly sensitive because of its rich sensory nerve supply.",
      "It has a major role in focusing light onto the retina.",
      "Its central thickness is approximately 520–550 micrometres in many adults, with individual variation.",
    ],
  },
  {
    number: "02",
    title: "Layers of the Cornea",
    icon: Layers,
    content:
      "The cornea is traditionally described as having five main layers. From anterior to posterior, these layers have different structures and functions.",
    points: [
      "Epithelium – outer protective layer; regenerates rapidly.",
      "Bowman's layer – acellular layer beneath the epithelium.",
      "Stroma – thickest layer, made mainly of regularly arranged collagen lamellae.",
      "Descemet's membrane – basement membrane of the corneal endothelium.",
      "Endothelium – single layer of cells that maintains corneal hydration through barrier and pump functions.",
      "Pre-Descemet's layer (Dua's layer) has also been described, but its status as a distinct anatomical layer remains debated.",
    ],
  },
  {
    number: "03",
    title: "Corneal Transparency and Nutrition",
    icon: Droplets,
    content:
      "Corneal transparency is essential for clear vision. It depends on the regular arrangement of stromal collagen, controlled hydration and the absence of blood vessels in the normal central cornea.",
    points: [
      "The tear film supplies oxygen and nutrients to the anterior cornea.",
      "Aqueous humour supplies nutrients to the posterior cornea.",
      "The limbal circulation contributes to the peripheral cornea.",
      "The endothelial pump helps maintain the correct level of corneal hydration.",
      "Disruption of corneal transparency can reduce visual acuity.",
    ],
  },
  {
    number: "04",
    title: "Corneal Nerve Supply",
    icon: Activity,
    content:
      "The cornea is one of the most densely innervated tissues in the body. Its sensory supply comes mainly from the ophthalmic division of the trigeminal nerve.",
    points: [
      "Sensory fibres travel through the long ciliary nerves and associated pathways.",
      "The nerves form a dense network within the cornea.",
      "Corneal sensation helps trigger protective blinking and tearing.",
      "Corneal nerve injury can reduce sensation and delay epithelial healing.",
    ],
  },
  {
    number: "05",
    title: "Introduction to the Sclera",
    icon: Eye,
    content:
      "The sclera is the tough, opaque, white posterior portion of the fibrous coat of the eyeball. It maintains the shape of the globe and protects its internal contents.",
    points: [
      "It forms approximately the posterior five-sixths of the fibrous coat.",
      "It is composed mainly of dense irregular connective tissue and collagen.",
      "It provides attachment for the extraocular muscles.",
      "It is relatively avascular compared with many other ocular tissues.",
      "The optic nerve exits through the posterior sclera at the lamina cribrosa.",
    ],
  },
  {
    number: "06",
    title: "Layers and Blood Supply of the Sclera",
    icon: Layers,
    content:
      "The sclera is made of connective tissue and is commonly described in three anatomical regions. Its vascular supply is mainly associated with the episcleral and surrounding vascular networks.",
    points: [
      "Episclera – superficial vascular connective tissue.",
      "Scleral stroma (substantia propria) – thick collagen-rich middle layer.",
      "Lamina fusca – thin, pigmented inner layer adjacent to the choroid.",
      "The anterior sclera receives contributions from anterior ciliary vessels.",
      "Posterior scleral blood supply comes from surrounding posterior ciliary vascular networks.",
    ],
  },
  {
    number: "07",
    title: "Limbus and Corneoscleral Junction",
    icon: Activity,
    content:
      "The limbus is the transitional region between the cornea and sclera. It is important for corneal epithelial renewal and contains structures involved in aqueous humour drainage.",
    points: [
      "The limbus forms the junction between transparent cornea and opaque sclera.",
      "Limbal stem cells help maintain and renew the corneal epithelium.",
      "The trabecular meshwork is located in the iridocorneal angle near the limbus.",
      "The canal of Schlemm drains aqueous humour from the anterior chamber angle.",
      "Limbal damage can lead to persistent corneal epithelial problems.",
    ],
  },
];

const clinicalPoints = [
  {
    title: "Keratitis",
    description:
      "Inflammation of the cornea, often caused by infection or injury. It can produce pain, redness, photophobia and blurred vision.",
  },
  {
    title: "Corneal Ulcer",
    description:
      "An epithelial defect with underlying stromal inflammation or tissue loss. It may threaten vision and requires prompt assessment.",
  },
  {
    title: "Keratoconus",
    description:
      "A progressive corneal disorder in which the cornea becomes thinner and protrudes into a cone-like shape, causing irregular astigmatism.",
  },
  {
    title: "Scleritis",
    description:
      "A painful inflammatory condition involving the sclera. It can be associated with systemic autoimmune diseases.",
  },
  {
    title: "Corneal Edema",
    description:
      "Swelling of the cornea due to excess hydration, often associated with endothelial dysfunction or surgical injury.",
  },
  {
    title: "Limbal Stem Cell Deficiency",
    description:
      "A condition in which limbal stem cells are lost or dysfunctional, affecting normal corneal epithelial maintenance.",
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

export default function CorneaScleraPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8">
      {/* Chapter Header */}
      <header className="rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-cyan-400/[0.10] to-[#0b1727] p-6 sm:p-10">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <Eye size={17} />
          <span>OCULAR ANATOMY</span>
          <span className="text-slate-600">/</span>
          <span>CHAPTER 04</span>
        </div>

        <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Cornea and Sclera
        </h1>

        <p className="max-w-3xl leading-7 text-slate-400">
          Study the transparent cornea and protective sclera, including
          their layers, functions, nutrition, nerve supply and clinical
          importance.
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
            Understanding the Cornea and Sclera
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
          <li>• The cornea is the transparent anterior part of the fibrous coat.</li>
          <li>• The five classical corneal layers are epithelium, Bowman's layer, stroma, Descemet's membrane and endothelium.</li>
          <li>• Corneal transparency depends on regular collagen arrangement and controlled hydration.</li>
          <li>• The sclera forms the tough, opaque posterior part of the fibrous coat.</li>
          <li>• The limbus connects the cornea and sclera and contains important structures for corneal renewal and aqueous drainage.</li>
        </ul>
      </section>

      {/* Chapter Navigation */}
      <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
        <Link
          href="/anatomy/eyeball"
          className="flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 transition hover:border-cyan-400/30 hover:bg-white/[0.03]"
        >
          <ArrowLeft size={18} className="text-cyan-400" />
          <div>
            <p className="text-xs text-slate-500">Previous Chapter</p>
            <p className="text-sm font-semibold text-white">
              Anatomy of the Eyeball
            </p>
          </div>
        </Link>

        <Link
          href="/anatomy/anterior-segment"
          className="flex items-center justify-end gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] px-5 py-4 transition hover:bg-cyan-400/10"
        >
          <div className="text-right">
            <p className="text-xs text-slate-500">Next Chapter</p>
            <p className="text-sm font-semibold text-white">
              Anterior Chamber, Iris and Ciliary Body
            </p>
          </div>
          <ArrowRight size={18} className="text-cyan-400" />
        </Link>
      </div>
    </main>
  );
}
