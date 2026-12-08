
"use client";

import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
  Terminal,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#29A9E8]/10 blur-[140px] rounded-full glow-animation" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF4FA3]/10 blur-[130px] rounded-full glow-animation" />
      </div>

      <div className="container relative z-10 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 border border-[#29A9E8]/30 bg-[#29A9E8]/5 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-[#FF4FA3] rounded-full animate-pulse" />
            <span className="text-xs tracking-widest text-[#29A9E8]">
              COMPUTER SCIENCE STUDENT
            </span>
          </div>

          <p className="text-gray-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Divya
            <span className="text-[#29A9E8]"> Sahu.</span>
          </h1>

          <h2 className="text-2xl sm:text-3xl font-semibold mt-5">
            <span className="gradient-text">
              Full-Stack Developer
            </span>
          </h2>

          <p className="text-gray-400 leading-8 mt-7 max-w-xl text-base sm:text-lg">
            I build modern web and mobile applications,
            develop backend solutions, and create meaningful
            digital experiences through technology and creativity.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="flex items-center gap-2 bg-[#29A9E8] text-black font-semibold px-6 py-4 rounded-lg hover:bg-[#FF4FA3] transition-all"
            >
              Explore My Work <ArrowUpRight size={19} />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 border border-white/20 text-white px-6 py-4 rounded-lg hover:border-[#FF4FA3] hover:text-[#FF4FA3] transition-all"
            >
              Let's Connect
            </a>
          </div>

          <div className="flex flex-wrap gap-6 mt-12 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Code2 size={17} className="text-[#29A9E8]" />
              Development
            </span>

            <span className="flex items-center gap-2">
              <Sparkles size={17} className="text-[#FF4FA3]" />
              Creative Design
            </span>
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex items-center justify-center min-h-[400px]"
        >
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#29A9E8]/20" />

          <div className="absolute w-60 h-60 sm:w-80 sm:h-80 rounded-full border border-[#FF4FA3]/20" />

          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#29A9E8]/5 blur-3xl" />

          <div className="relative z-10 w-full max-w-sm bg-[#111111]/90 border border-white/10 rounded-2xl p-6 shadow-2xl blue-glow float-animation">

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FF4FA3]" />
                <span className="w-3 h-3 rounded-full bg-[#29A9E8]" />
                <span className="w-3 h-3 rounded-full bg-gray-500" />
              </div>

              <Terminal size={19} className="text-[#29A9E8]" />
            </div>

            <div className="mt-6 font-mono text-sm leading-8">
              <p className="text-gray-500">
                // Developer Profile
              </p>

              <p>
                <span className="text-[#FF4FA3]">const</span>{" "}
                <span className="text-[#29A9E8]">developer</span> = {"{"}
              </p>

              <p className="pl-5">
                name: <span className="text-green-400">"Divya"</span>,
              </p>

              <p className="pl-5">
                role: <span className="text-green-400">"Full-Stack"</span>,
              </p>

              <p className="pl-5">
                passion: <span className="text-green-400">"Building"</span>,
              </p>

              <p className="pl-5">
                mindset: <span className="text-green-400">"Always Learning"</span>
              </p>

              <p>{"};"}</p>

              <p className="mt-5 text-[#29A9E8]">
                {"// Let's build something great."}
              </p>
            </div>

            <div className="mt-6 flex justify-between items-center">
              <span className="text-xs text-gray-500">
                SYSTEM STATUS
              </span>

              <span className="text-xs text-[#FF4FA3] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF4FA3] animate-pulse" />
                READY TO CREATE
              </span>
            </div>
          </div>

          <div className="absolute top-8 right-4 sm:right-0 bg-[#191919] border border-[#FF4FA3]/30 p-4 rounded-xl rose-glow">
            <Sparkles className="text-[#FF4FA3]" size={23} />
          </div>

          <div className="absolute bottom-8 left-0 bg-[#191919] border border-[#29A9E8]/30 p-4 rounded-xl blue-glow">
            <Code2 className="text-[#29A9E8]" size={23} />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-gray-500 hover:text-[#29A9E8] transition-colors"
      >
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
