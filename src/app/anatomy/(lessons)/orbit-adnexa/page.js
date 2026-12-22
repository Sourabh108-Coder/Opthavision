
import Link from "next/link";
import {
  BookOpen,
  Target,
  Orbit,
  Eye,
  Shield,
  Activity,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const objectives = [
  "Understand the anatomy and boundaries of the bony orbit.",
  "Identify the bones forming the orbit.",
  "Learn about the extraocular muscles and their functions.",
  "Understand the eyelids, conjunctiva, lacrimal apparatus and orbital fat.",
  "Recognize the clinical importance of orbital anatomy.",
];

const sections = [
  {
    number: "01",
    title: "Introduction to the Orbit",
    icon: Orbit,
    content:
      "The orbit is a paired, cone-shaped bony cavity in the skull that contains and protects the eyeball and its associated structures. Each orbit also contains extraocular muscles, nerves, blood vessels, connective tissue, orbital fat and the lacrimal gland.",
    points: [
      "The orbit has a broad anterior opening and a narrow posterior apex.",
      "It protects the eyeball from external injury.",
      "It provides attachment and passage for important muscles, nerves and blood vessels.",
    ],
  },
  {
    number: "02",
    title: "Bones of the Orbit",
    icon: Shield,
    content:
      "Each orbit is formed by seven bones. Together, they create the roof, floor, medial wall and lateral wall of the orbital cavity.",
    points: [
      "Frontal bone – forms most of the orbital roof.",
      "Sphenoid bone – contributes to the posterior orbit.",
      "Zygomatic bone – forms much of the lateral wall.",
      "Maxilla – forms much of the orbital floor.",
      "Ethmoid bone – forms much of the medial wall.",
      "Lacrimal bone – contributes to the anterior medial wall.",
      "Palatine bone – contributes a small part of the orbital floor.",
    ],
  },
  {
    number: "03",
    title: "Extraocular Muscles",
    icon: Activity,
    content:
      "The extraocular muscles control the movements of the eyeball. There are six muscles responsible for moving the eye in different directions.",
    points: [
      "Medial rectus – moves the eye inward (adduction).",
      "Lateral rectus – moves the eye outward (abduction).",
      "Superior rectus – primarily elevates the eye.",
      "Inferior rectus – primarily depresses the eye.",
      "Superior oblique – primarily intorts the eye.",
      "Inferior oblique – primarily extorts the eye.",
    ],
  },
  {
    number: "04",
    title: "Eyelids and Eyelashes",
    icon: Eye,
    content:
      "The upper and lower eyelids protect the anterior surface of the eye. They spread the tear film during blinking and help prevent foreign particles from entering the eye.",
    points: [
      "The eyelids contain skin, connective tissue, muscles and tarsal plates.",
      "Meibomian glands are located within the tarsal plates.",
      "The eyelashes help protect the eye from dust and small particles.",
      "The orbicularis oculi muscle closes the eyelids.",
      "The levator palpebrae superioris elevates the upper eyelid.",
    ],
  },
  {
    number: "05",
    title: "Conjunctiva",
    icon: Shield,
    content:
      "The conjunctiva is a thin, transparent mucous membrane covering the inner surface of the eyelids and the anterior part of the sclera. It helps protect and lubricate the ocular surface.",
    points: [
      "Palpebral conjunctiva – lines the inner surface of the eyelids.",
      "Bulbar conjunctiva – covers the anterior sclera.",
      "Fornix – the fold where palpebral and bulbar conjunctiva meet.",
      "The conjunctiva does not cover the cornea.",
    ],
  },
  {
    number: "06",
    title: "Lacrimal Apparatus",
    icon: Activity,
    content:
      "The lacrimal apparatus is responsible for producing, distributing and draining tears. Tears keep the ocular surface moist, provide lubrication and help protect the eye from infection.",
    points: [
      "The lacrimal gland produces the aqueous component of tears.",
      "Tears spread across the eye during blinking.",
      "They drain through the upper and lower puncta.",
      "Tears pass through the canaliculi into the lacrimal sac.",
      "The nasolacrimal duct carries tears into the inferior nasal meatus.",
    ],
  },
  {
    number: "07",
    title: "Orbital Fat and Supporting Structures",
    icon: Orbit,
    content:
      "Orbital fat fills spaces around the eyeball and its associated structures. It acts as a protective cushion and allows smooth movement of the eyeball within the orbit.",
    points: [
      "Orbital fat surrounds and supports the eyeball.",
      "The orbital septum acts as an anterior barrier between the eyelids and orbit.",
      "Tenon's capsule (fascia bulbi) surrounds the eyeball and allows it to move smoothly.",
      "The suspensory ligament of Lockwood helps support the eyeball.",
    ],
  },
];

const clinicalPoints = [
  {
    title: "Orbital Fracture",
    description:
      "A break in one of the orbital walls, commonly involving the thin orbital floor. It may cause double vision, restricted eye movement or enophthalmos.",
  },
  {
    title: "Orbital Cellulitis",
    description:
      "A potentially serious infection involving orbital tissues. It can cause eyelid swelling, pain, fever and restricted eye movements.",
  },
  {
    title: "Ptosis",
    description:
      "Drooping of the upper eyelid, which may occur due to problems involving the levator muscle, its aponeurosis or its nerve supply.",
  },
  {
    title: "Dacryocystitis",
    description:
      "Inflammation or infection of the lacrimal sac, often associated with obstruction of the nasolacrimal drainage pathway.",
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
          <li key={index} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-cyan-400" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function OrbitAdnexaPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8">
      {/* Chapter Header */}
      <header className="rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-cyan-400/[0.10] to-[#0b1727] p-6 sm:p-10">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <Orbit size={17} />
          <span>OCULAR ANATOMY</span>
          <span className="text-slate-600">/</span>
          <span>CHAPTER 02</span>
        </div>

        <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Orbit and Ocular Adnexa
        </h1>

        <p className="max-w-3xl leading-7 text-slate-400">
          Explore the bony orbit and the supporting structures of the eye,
          including extraocular muscles, eyelids, conjunctiva and lacrimal
          apparatus.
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
            <li key={index} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
              <CheckCircle2 size={17} className="mt-1 shrink-0 text-cyan-400" />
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
            Understanding the Orbit and Adnexa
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
            <div key={item.title} className="rounded-xl border border-white/10 bg-[#0b1727] p-5">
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
          <li>• The orbit is a bony cavity that protects the eyeball and supports associated structures.</li>
          <li>• Seven bones form each orbit.</li>
          <li>• Six extraocular muscles control eye movements.</li>
          <li>• Eyelids and conjunctiva protect the ocular surface.</li>
          <li>• The lacrimal apparatus produces and drains tears.</li>
          <li>• Orbital fat and supporting tissues cushion and stabilize the eyeball.</li>
        </ul>
      </section>

      {/* Chapter Navigation */}
      <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
        <Link
          href="/anatomy/introduction"
          className="flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 transition hover:border-cyan-400/30 hover:bg-white/[0.03]"
        >
          <ArrowLeft size={18} className="text-cyan-400" />
          <div>
            <p className="text-xs text-slate-500">Previous Chapter</p>
            <p className="text-sm font-semibold text-white">
              Introduction to Ocular Anatomy
            </p>
          </div>
        </Link>

        <Link
          href="/anatomy/eyeball"
          className="flex items-center justify-end gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] px-5 py-4 transition hover:bg-cyan-400/10"
        >
          <div className="text-right">
            <p className="text-xs text-slate-500">Next Chapter</p>
            <p className="text-sm font-semibold text-white">
              Anatomy of the Eyeball
            </p>
          </div>
          <ArrowRight size={18} className="text-cyan-400" />
        </Link>
      </div>
    </main>
  );
}
