
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  BookOpen,
  Microscope,
  Waves,
  Settings,
  Scissors,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";

const chapters = [
  {
    title: "Introduction to Phaco",
    icon: BookOpen,
    href: "/phaco/introduction",
    lessons: [
      "What is Phacoemulsification?",
      "History of Phaco",
      "Basic Principles",
      "Indications",
      "Advantages and Limitations",
    ],
  },
  {
    title: "Phaco Machine",
    icon: Microscope,
    href: "/phaco/machine",
    lessons: [
      "Introduction to the Phaco Machine",
      "Main Components of the Phaco Machine",
      "Phaco Handpiece and Tip",
      "Irrigation and Aspiration System",
      "Foot Pedal and Machine Controls",
      "How Do All Components Work Together?",
    ],
  },
  {
    title: "Phaco Fluidics",
    icon: Waves,
    href: "/phaco/fluidics",
    lessons: [
        "Introduction to Phaco Fluidics",
        "Irrigation System",
        "Aspiration System",
        "Flow Rate and Vacuum",
        "Intraocular Pressure and Chamber Stability",
        "Phaco Pumps and Fluidics Technology",
        "Fluidics During Phaco Surgery",
        "Clinical Applications and Fluidics Optimization",
    ],
  },
  {
    title: "Surgical Instruments",
    icon: Settings,
    href: "/phaco/instruments",
    lessons: [
      "Introduction to Ophthalmic Surgical Instruments",
      "Incision-Making Instruments",
      "Capsulorhexis Instruments",
      "Hydrodissection and Hydrodelineation Cannulas",
      "Nucleus Management Instruments",
      "Irrigation and Aspiration Instruments",
      "IOL Implantation Instruments",
      "Supporting Instruments and Accessories",
    ],
  },
  {
    title: "Surgical Steps",
    icon: Scissors,
    href: "/phaco/surgical-steps",
    lessons: [
      "Preoperative Preparation and Patient Positioning",
      "Anaesthesia and Surgical Draping",
      "Incision Creation",
      "Continuous Curvilinear Capsulorhexis (CCC)",
      "Hydrodissection and Hydrodelineation",
      "Phacoemulsification and Nucleus Removal",
      "Cortical Aspiration and IOL Implantation",
      "Wound Closure and Postoperative Assessment",
    ],
  },
  {
    title: "Complications",
    icon: AlertTriangle,
    href: "/phaco/complications",
    lessons: [
      "Classification of Phacoemulsification Complications",
      "Incision-Related Complications",
      "Capsulorhexis and Capsular Complications",
      "Hydrodissection and Nucleus-Management Complications",
      "Intraoperative Complications During Phacoemulsification",
      "Iris, Corneal, and Endothelial Complications",
      "Posterior Capsule Rupture and Vitreous Loss",
      "Postoperative Complications and Their Management",
    ],
  },
];

export default function LessonSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-white/10 bg-[#091321] lg:sticky lg:top-0 lg:h-screen lg:w-[285px] lg:overflow-y-auto lg:border-b-0 lg:border-r lg:border-white/10 lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden">

      <div className="p-5">
        <p className="mb-5 text-[10px] font-bold tracking-[2px] text-slate-500">
          PHACO LEARNING PATH
        </p>

        <div className="space-y-3">
          {chapters.map((chapter, index) => {
            const Icon = chapter.icon;

            const isActive = pathname === chapter.href;

            return (
              <div key={chapter.title}>

                <Link
                  href={chapter.href}
                  className={`flex items-center gap-3 rounded-xl p-3 transition ${
                    isActive
                      ? "border border-cyan-300/20 bg-cyan-400/10 text-cyan-300"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <Icon size={19} />

                  <span className="flex-1 text-xs font-semibold">
                    {String(index + 1).padStart(2, "0")}. {chapter.title}
                  </span>

                  <ChevronRight
                    size={15}
                    className={`transition ${
                      isActive ? "rotate-90" : ""
                    }`}
                  />
                </Link>

                {isActive && (
                  <div className="ml-7 mt-3 space-y-1 border-l border-cyan-300/20 pl-4">

                    {chapter.lessons.map((lesson, i) => (
                      <a
                        key={lesson}
                        href={`#lesson-${i + 1}`}
                        className="block rounded-lg px-3 py-2 text-[11px] text-slate-500 transition hover:bg-white/[0.04] hover:text-cyan-300"
                      >
                        {String(i + 1).padStart(2, "0")}. {lesson}
                      </a>
                    ))}

                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-5 mb-6 rounded-xl border border-cyan-300/10 bg-cyan-400/[0.05] p-4">
        <p className="text-xs font-semibold text-cyan-300">
          LEARNING TIP
        </p>

        <p className="mt-2 text-xs leading-6 text-slate-400">
          Understand the anatomy and underlying principles before
          studying surgical techniques.
        </p>
      </div>

    </aside>
  );
}
