"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  Play,
  Sparkles,
  ScanEye,
  Layers3,
  GraduationCap,
} from "lucide-react";

export default function Hero() {
  const features = [
    { icon: ScanEye, text: "Interactive 3D anatomy" },
    { icon: Layers3, text: "Visual surgical concepts" },
    { icon: GraduationCap, text: "Clinical learning" },
  ];

  return (
    <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 lg:px-12">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center md:text-left"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2">
          <Sparkles size={15} className="text-cyan-300" />
          <span className="text-xs font-semibold tracking-wider text-cyan-200">
            THE FUTURE OF OPHTHALMOLOGY EDUCATION
          </span>
        </div>

        <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
          Understand the
          <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Human Eye.
          </span>
          Visualize Surgery.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400 md:mx-0 lg:text-lg">
          Experience ophthalmology through interactive 3D anatomy,
          visual surgical concepts and immersive clinical learning.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
          <a
            href="#modules"
            className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-bold text-[#06111d] transition hover:bg-cyan-300"
          >
            Explore Modules <ArrowRight size={18} />
          </a>

          <a
            href="#about"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-7 py-4"
          >
            <Play size={16} className="text-cyan-300" />
            Discover Platform
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-5 md:justify-start">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.text} className="flex items-center gap-2 text-xs text-slate-400">
                <Icon size={16} className="text-cyan-300" />
                {item.text}
              </div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative mx-auto w-full max-w-[580px]"
      >
        <div className="absolute inset-10 rounded-full bg-cyan-400/10 blur-[90px]" />

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[8%] rounded-full border border-dashed border-cyan-300/20"
        />

        <motion.img
          src="https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-beautiful-blue-eye-with-long-eyelashes-and-detailed-iris-closeup-png-image_19253322.webp" 
          alt="Human eye anatomical visualization"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 w-full object-contain drop-shadow-[0_0_35px_rgba(34,211,238,0.2)]"
        />
      </motion.div>
    </section>
  );
}