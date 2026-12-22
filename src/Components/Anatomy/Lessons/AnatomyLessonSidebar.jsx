
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Eye,
  BookOpen,
  ChevronRight,
  ScanEye,
  Orbit,
  CircleDot,
  Layers,
  Aperture,
  Circle,
  Activity,
  Network,
  Droplets,
} from "lucide-react";

const chapters = [
  { number: "01", title: "01. Introduction to Ocular Anatomy", href: "/anatomy/introduction", icon: Eye },
  { number: "02", title: "02. Orbit and Ocular Adnexa", href: "/anatomy/orbit-adnexa", icon: Orbit },
  { number: "03", title: "03. Anatomy of the Eyeball", href: "/anatomy/eyeball", icon: CircleDot },
  { number: "04", title: "04. Cornea and Sclera", href: "/anatomy/cornea-sclera", icon: ScanEye },
  { number: "05", title: "05. Anterior Chamber, Iris and Ciliary Body", href: "/anatomy/anterior-segment", icon: Aperture },
  { number: "06", title: "06. Lens and Zonular Apparatus", href: "/anatomy/lens", icon: Circle },
  { number: "07", title: "07. Vitreous and Retina", href: "/anatomy/vitreous-retina", icon: Layers },
  { number: "08", title: "08. Choroid and Uveal Tract", href: "/anatomy/choroid-uveal-tract", icon: Activity },
  { number: "09", title: "09. Optic Nerve and Visual Pathway", href: "/anatomy/optic-nerve", icon: Network },
  { number: "10", title: "10. Ocular Blood Supply and Innervation", href: "/anatomy/blood-supply", icon: Droplets },
];

export default function AnatomyLessonSidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-fit lg:h-screen rounded-2xl border border-white/10 bg-[#0b1727] p-4 lg:sticky lg:top-6">
      <Link
        href="/anatomy"
        className="mb-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-cyan-400/30"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
          <Eye size={21} />
        </div>

        <div>
          <p className="text-sm font-bold text-white">
            Anatomy Learning Path
          </p>
        </div>
      </Link>

      <nav className="space-y-1">
        {chapters.map((chapter) => {
          const active = pathname === chapter.href;
          const Icon = chapter.icon;

          return (
            <Link
              key={chapter.number}
              href={chapter.href}
              className={`group flex items-center gap-3 rounded-xl border px-3 py-3 transition ${
                active
                  ? "border-cyan-400/20 bg-cyan-400/10"
                  : "border-transparent hover:bg-white/[0.04]"
              }`}
            >
              <Icon
                size={17}
                className={`shrink-0 ${
                  active
                    ? "text-cyan-300"
                    : "text-slate-500 group-hover:text-cyan-300"
                }`}
              />

              {/* <span
                className={`text-xs font-bold ${
                  active ? "text-cyan-300" : "text-slate-600"
                }`}
              >
                {chapter.number}
              </span> */}

              <span
                className={`flex-1 text-sm leading-5 ${
                  active
                    ? " text-cyan-200"
                    : "text-slate-400 group-hover:text-white"
                }`}
              >
                {chapter.title}
              </span>

              {active && (
                <ChevronRight
                  size={16}
                  className="shrink-0 text-cyan-300"
                />
              )}
            </Link>
          );
        })}
      </nav>

       <div className="mx-5 mb-6 rounded-xl border border-cyan-300/10 bg-cyan-400/[0.05] p-4 mt-3">
        <p className="text-xs font-semibold text-cyan-300">
          LEARNING TIP
        </p>

        <p className="mt-2 text-xs leading-6 text-slate-400">
          Understand the anatomy carefully
        </p>
      </div>

    </aside>
  );
}
