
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
  "Understand the general anatomy and shape of the eyeball.",
  "Identify the three coats of the eyeball.",
  "Understand the anterior and posterior segments.",
  "Identify the major internal structures of the eye.",
  "Understand how the structures work together for vision.",
];

const sections = [
  {
    number: "01",
    title: "Introduction to the Eyeball",
    icon: Eye,
    content:
      "The eyeball (globe) is a nearly spherical sensory organ located within the orbit. It receives light and converts it into electrical signals that travel to the brain through the optic nerve.",
    points: [
      "The adult eyeball is approximately 24 mm in anteroposterior diameter, although this varies between individuals.",
      "The anterior surface is covered by the transparent cornea.",
      "The posterior part is associated with the optic nerve.",
      "The eyeball is surrounded by protective orbital tissues.",
    ],
  },
  {
    number: "02",
    title: "Three Coats of the Eyeball",
    icon: Layers,
    content:
      "The wall of the eyeball is traditionally described as three concentric coats. Each coat has specialized structures and functions.",
    points: [
      "Fibrous coat – consists of the cornea and sclera.",
      "Vascular coat (uvea) – consists of the iris, ciliary body and choroid.",
      "Nervous coat – consists of the retina.",
      "These coats protect, nourish and support the visual function of the eye.",
    ],
  },
  {
    number: "03",
    title: "Fibrous Coat",
    icon: CircleDot,
    content:
      "The fibrous coat is the tough outer layer of the eyeball. It maintains the shape of the globe and provides protection.",
    points: [
      "Cornea – transparent anterior one-sixth of the fibrous coat; allows light to enter and provides most of the eye's refractive power.",
      "Sclera – opaque posterior five-sixths; provides structural support and attachment for extraocular muscles.",
      "The corneoscleral junction is called the limbus.",
      "The cornea is avascular and receives nutrients from surrounding sources and the tear film.",
    ],
  },
  {
    number: "04",
    title: "Vascular Coat (Uvea)",
    icon: Activity,
    content:
      "The uvea is the middle vascular layer of the eyeball. It provides nourishment and helps regulate the amount of light entering the eye and the focusing of the lens.",
    points: [
      "Iris – controls pupil size and regulates the amount of light entering the eye.",
      "Ciliary body – produces aqueous humour and helps control accommodation.",
      "Choroid – a vascular, pigmented layer that supplies the outer retina.",
    ],
  },
  {
    number: "05",
    title: "Nervous Coat (Retina)",
    icon: Layers,
    content:
      "The retina is the innermost light-sensitive layer of the eyeball. It contains photoreceptors that convert light into electrical signals.",
    points: [
      "Rods are important for dim-light and peripheral vision.",
      "Cones are responsible for colour vision and high visual acuity.",
      "The macula is responsible for central vision.",
      "The fovea provides the highest visual acuity.",
      "The optic disc is the point where the optic nerve exits the eye and has no photoreceptors.",
    ],
  },
  {
    number: "06",
    title: "Anterior and Posterior Segments",
    icon: CircleDot,
    content:
      "For clinical and anatomical study, the inside of the eyeball is divided into anterior and posterior segments. These spaces contain structures and fluids essential for normal eye function.",
    points: [
      "The anterior segment broadly includes structures from the cornea through the lens, including the anterior and posterior chambers.",
      "The anterior chamber lies between the cornea and iris.",
      "The posterior chamber is a narrow space behind the iris and in front of the lens and ciliary body.",
      "The posterior segment lies behind the lens and contains the vitreous body, retina and associated structures.",
    ],
  },
  {
    number: "07",
    title: "Internal Contents of the Eyeball",
    icon: Eye,
    content:
      "The eyeball contains transparent refractive media that allow light to pass through and reach the retina.",
    points: [
      "Aqueous humour – clear fluid in the anterior and posterior chambers; helps maintain intraocular pressure.",
      "Lens – transparent, flexible structure that focuses light onto the retina.",
      "Vitreous body – transparent gel filling the space behind the lens and helping maintain the shape of the eyeball.",
      "Together, these structures help transmit and focus light.",
    ],
  },
];

const clinicalPoints = [
  {
    title: "Cataract",
    description:
      "Clouding of the crystalline lens, which can cause blurred vision, glare and reduced visual acuity.",
  },
  {
    title: "Glaucoma",
    description:
      "A group of diseases characterized by progressive optic neuropathy, often associated with elevated intraocular pressure.",
  },
  {
    title: "Retinal Detachment",
    description:
      "Separation of the neurosensory retina from the underlying retinal pigment epithelium. It can cause flashes, floaters or a curtain-like shadow in vision.",
  },
  {
    title: "Keratitis",
    description:
      "Inflammation of the cornea that may cause pain, redness, light sensitivity and blurred vision.",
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

export default function EyeballPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8">
      {/* Chapter Header */}
      <header className="rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-cyan-400/[0.10] to-[#0b1727] p-6 sm:p-10">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <Eye size={17} />
          <span>OCULAR ANATOMY</span>
          <span className="text-slate-600">/</span>
          <span>CHAPTER 03</span>
        </div>

        <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Anatomy of the Eyeball
        </h1>

        <p className="max-w-3xl leading-7 text-slate-400">
          Explore the structure of the human eyeball, including its three
          coats, internal contents, anterior and posterior segments, and
          their role in vision.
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
            Understanding the Human Eyeball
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
          <li>• The eyeball is a nearly spherical sensory organ.</li>
          <li>• Its wall consists of fibrous, vascular and nervous coats.</li>
          <li>• The cornea and sclera form the fibrous coat.</li>
          <li>• The iris, ciliary body and choroid form the uvea.</li>
          <li>• The retina converts light into electrical signals.</li>
          <li>• Aqueous humour, lens and vitreous body support the optical function of the eye.</li>
        </ul>
      </section>

      {/* Chapter Navigation */}
      <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
        <Link
          href="/anatomy/orbit-adnexa"
          className="flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 transition hover:border-cyan-400/30 hover:bg-white/[0.03]"
        >
          <ArrowLeft size={18} className="text-cyan-400" />
          <div>
            <p className="text-xs text-slate-500">Previous Chapter</p>
            <p className="text-sm font-semibold text-white">
              Orbit and Ocular Adnexa
            </p>
          </div>
        </Link>

        <Link
          href="/anatomy/cornea-sclera"
          className="flex items-center justify-end gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] px-5 py-4 transition hover:bg-cyan-400/10"
        >
          <div className="text-right">
            <p className="text-xs text-slate-500">Next Chapter</p>
            <p className="text-sm font-semibold text-white">
              Cornea and Sclera
            </p>
          </div>
          <ArrowRight size={18} className="text-cyan-400" />
        </Link>
      </div>
    </main>
  );
}
