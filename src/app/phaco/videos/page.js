
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  PlayCircle,
  Search,
  Clock,
  BookOpen,
  Video,
  ChevronRight,
  CirclePlay,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

const videoCategories = [
  "All Videos",
  "Preoperative",
  "Incisions",
  "Capsulorhexis",
  "Nucleus Management",
  "IOL Implantation",
];

const videoLessons = [
  {
    id: 1,
    title: "Introduction to Phacoemulsification",
    category: "Preoperative",
    duration: "Coming soon",
    level: "Beginner",
    description:
      "Understand the basic principles of phacoemulsification, its purpose, and the overall surgical workflow.",
    objectives: [
      "Understand the principle of ultrasonic lens fragmentation.",
      "Identify the major stages of phacoemulsification.",
      "Understand the role of the phaco machine.",
    ],
    keyPoints: [
      "Phacoemulsification uses ultrasonic energy to fragment the nucleus.",
      "The fragmented lens material is aspirated from the eye.",
      "An intraocular lens is implanted after removal of the cataract.",
    ],
  },
  {
    id: 2,
    title: "Preoperative Preparation and Patient Positioning",
    category: "Preoperative",
    duration: "Coming soon",
    level: "Beginner",
    description:
      "Explore patient preparation, surgical positioning, microscope alignment, and the operating room setup.",
    objectives: [
      "Understand basic patient preparation.",
      "Recognize the importance of positioning.",
      "Review the surgical field and microscope setup.",
    ],
    keyPoints: [
      "Patient comfort and stability are important.",
      "Proper microscope alignment supports visualization.",
      "A systematic preoperative checklist helps reduce avoidable errors.",
    ],
  },
  {
    id: 3,
    title: "Clear Corneal Incision",
    category: "Incisions",
    duration: "Coming soon",
    level: "Intermediate",
    description:
      "Learn the principles of creating a clear corneal incision and understand its importance in cataract surgery.",
    objectives: [
      "Understand the architecture of a clear corneal incision.",
      "Identify the role of the main and side-port incisions.",
      "Recognize features of a well-constructed incision.",
    ],
    keyPoints: [
      "Incision architecture contributes to wound stability.",
      "The incision should provide adequate instrument access.",
      "Wound integrity should be assessed at the end of surgery.",
    ],
  },
  {
    id: 4,
    title: "Continuous Curvilinear Capsulorhexis",
    category: "Capsulorhexis",
    duration: "Coming soon",
    level: "Intermediate",
    description:
      "Explore the purpose, principles, and importance of continuous curvilinear capsulorhexis.",
    objectives: [
      "Understand the purpose of capsulorhexis.",
      "Recognize the features of an appropriately sized opening.",
      "Understand its relationship with IOL positioning.",
    ],
    keyPoints: [
      "Capsulorhexis provides access to the lens nucleus.",
      "A continuous curvilinear edge is important for capsular integrity.",
      "The capsulorhexis influences effective IOL positioning.",
    ],
  },
  {
    id: 5,
    title: "Hydrodissection and Hydrodelineation",
    category: "Nucleus Management",
    duration: "Coming soon",
    level: "Intermediate",
    description:
      "Understand the purpose of fluid waves and the separation of lens structures during cataract surgery.",
    objectives: [
      "Differentiate hydrodissection from hydrodelineation.",
      "Understand the role of fluid movement.",
      "Recognize relevant safety considerations.",
    ],
    keyPoints: [
      "Hydrodissection separates the cortex from the capsule.",
      "Hydrodelineation separates the endonucleus from the epinucleus.",
      "Fluid dynamics and capsular behavior require careful observation.",
    ],
  },
  {
    id: 6,
    title: "Nucleus Fragmentation Techniques",
    category: "Nucleus Management",
    duration: "Coming soon",
    level: "Advanced",
    description:
      "Explore common nucleus management concepts and the principles behind different fragmentation approaches.",
    objectives: [
      "Understand the purpose of nucleus fragmentation.",
      "Recognize different nucleus management approaches.",
      "Understand the importance of chamber stability and energy use.",
    ],
    keyPoints: [
      "Nucleus density influences the surgical approach.",
      "Efficient fragmentation can reduce unnecessary manipulation.",
      "Fluidics, energy delivery, and instrument control work together.",
    ],
  },
  {
    id: 7,
    title: "Cortical Aspiration",
    category: "Nucleus Management",
    duration: "Coming soon",
    level: "Intermediate",
    description:
      "Learn the principles of removing residual cortical material using irrigation and aspiration.",
    objectives: [
      "Understand the purpose of cortical cleanup.",
      "Identify the role of irrigation and aspiration.",
      "Recognize the importance of capsular protection.",
    ],
    keyPoints: [
      "Residual cortex is removed after nucleus management.",
      "The capsular bag should be protected during aspiration.",
      "The posterior capsule requires careful attention.",
    ],
  },
  {
    id: 8,
    title: "Intraocular Lens Implantation",
    category: "IOL Implantation",
    duration: "Coming soon",
    level: "Intermediate",
    description:
      "Understand the principles of IOL insertion, positioning, and final assessment.",
    objectives: [
      "Understand the purpose of IOL implantation.",
      "Recognize the importance of capsular bag support.",
      "Review the final assessment of IOL position.",
    ],
    keyPoints: [
      "The IOL replaces the optical function of the removed crystalline lens.",
      "Capsular support influences IOL placement.",
      "The final position and stability of the IOL should be assessed.",
    ],
  },
];

export default function PhacoVideosPage() {
  const [activeCategory, setActiveCategory] = useState("All Videos");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(videoLessons[0]);

  const filteredVideos = useMemo(() => {
    return videoLessons.filter((video) => {
      const matchesCategory =
        activeCategory === "All Videos" ||
        video.category === activeCategory;

      const matchesSearch =
        video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.description.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  function chooseCategory(category) {
    setActiveCategory(category);
    setSelectedVideo(null);
  }

  function chooseVideo(video) {
    setSelectedVideo(video);
  }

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
            <Video size={17} />
            Surgical Video Library
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Surgical Concept Videos
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-400">
            Learn the principles of cataract surgery through an organized
            collection of surgical demonstrations, procedural explanations,
            and focused learning points.
          </p>
        </div>

        {/* Overview cards */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <PlayCircle className="mb-3 text-cyan-400" size={23} />
            <p className="text-2xl font-bold">{videoLessons.length}</p>
            <p className="mt-1 text-sm text-slate-400">Learning topics</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <BookOpen className="mb-3 text-cyan-400" size={23} />
            <p className="text-2xl font-bold">6</p>
            <p className="mt-1 text-sm text-slate-400">Surgical categories</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <GraduationCap className="mb-3 text-cyan-400" size={23} />
            <p className="text-2xl font-bold">3 Levels</p>
            <p className="mt-1 text-sm text-slate-400">Beginner to advanced</p>
          </div>
        </div>

        {/* Main content */}
        <div className="grid gap-7 lg:grid-cols-[1.4fr_0.8fr]">

          {/* Video player and details */}
          <section className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0b1424]">

            <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-[#102c43] via-[#081525] to-[#050b16]">

              <div className="absolute inset-0 opacity-20">
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/40" />
                <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30" />
                <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20" />
              </div>

              <div className="relative z-10 px-5 text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10">
                  <PlayCircle size={42} className="text-cyan-300" />
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Video Learning Area
                </p>

                <h2 className="text-xl font-bold sm:text-2xl">
                  {selectedVideo
                    ? selectedVideo.title
                    : "Select a surgical topic"}
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
                  {selectedVideo
                    ? "This lesson is prepared for video integration. Add your approved educational video source when it is ready."
                    : "Choose a lesson from the library to view its description and learning objectives."}
                </p>

                <span className="mt-5 inline-flex rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-300">
                  Video source not added yet
                </span>
              </div>
            </div>

            {selectedVideo && (
              <div className="p-6 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                    {selectedVideo.category}
                  </span>

                  <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-300">
                    {selectedVideo.level}
                  </span>

                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock size={13} />
                    {selectedVideo.duration}
                  </span>
                </div>

                <h2 className="text-2xl font-bold">
                  {selectedVideo.title}
                </h2>

                <p className="mt-4 leading-8 text-slate-400">
                  {selectedVideo.description}
                </p>

                <div className="mt-8">
                  <h3 className="mb-4 font-semibold">
                    Learning Objectives
                  </h3>

                  <ul className="space-y-3">
                    {selectedVideo.objectives.map((objective, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
                  <div className="mb-4 flex items-center gap-2 font-semibold text-cyan-300">
                    <Lightbulb size={18} />
                    Key Learning Points
                  </div>

                  <ul className="space-y-3">
                    {selectedVideo.keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className="text-sm leading-7 text-slate-300"
                      >
                        {index + 1}. {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>

          {/* Video library */}
          <aside className="min-w-0 rounded-3xl border border-white/10 bg-[#0b1424] p-5 sm:p-6">

            <div className="mb-5">
              <h2 className="text-xl font-bold">Video Library</h2>
              <p className="mt-1 text-sm text-slate-400">
                Browse surgical learning topics.
              </p>
            </div>

            {/* Search */}
            <div className="relative mb-5">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search surgical topics..."
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
              />
            </div>

            {/* Categories */}
            <div className="mb-6 flex flex-wrap gap-2">
              {videoCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => chooseCategory(category)}
                  className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                    activeCategory === category
                      ? "bg-cyan-400 text-slate-950"
                      : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/30 hover:text-cyan-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Video list */}
            <div className="space-y-3">
              {filteredVideos.length > 0 ? (
                filteredVideos.map((video) => (
                  <button
                    key={video.id}
                    onClick={() => chooseVideo(video)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      selectedVideo?.id === video.id
                        ? "border-cyan-400/40 bg-cyan-400/[0.08]"
                        : "border-white/[0.07] bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        selectedVideo?.id === video.id
                          ? "bg-cyan-400/15 text-cyan-300"
                          : "bg-white/[0.06] text-slate-400"
                      }`}>
                        <CirclePlay size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold leading-6 text-white">
                          {video.title}
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          {video.category} · {video.level}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-xs text-amber-300">
                            Video pending
                          </span>

                          <ChevronRight
                            size={15}
                            className="text-slate-500"
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center">
                  <Search className="mx-auto mb-3 text-slate-500" size={25} />
                  <p className="font-medium text-slate-300">
                    No topics found
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Try another search or category.
                  </p>
                </div>
              )}
            </div>

            <p className="mt-5 text-center text-xs text-slate-500">
              Showing {filteredVideos.length} of {videoLessons.length} topics
            </p>
          </aside>
        </div>

        {/* Footer */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold">Continue your learning</h3>
            <p className="mt-1 text-sm text-slate-400">
              Explore interactive ocular anatomy next.
            </p>
          </div>

          <Link
            href="/phaco/visual-learning"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Explore Eye Anatomy
            <ChevronRight size={17} />
          </Link>
        </div>

      </div>
    </main>
  );
}
