
"use client";

import { motion } from "motion/react";
import {
  Palette,
  Image,
  PenTool,
  Layout,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const categories = [
  {
    number: "01",
    title: "Social Media Design",
    subtitle: "Instagram Posts & Digital Creatives",
    icon: Image,
    color: "#29A9E8",
    background: "from-[#29A9E8]/20 to-transparent",
  },
  {
    number: "02",
    title: "Branding & Identity",
    subtitle: "Visual Identity & Promotional Design",
    icon: Sparkles,
    color: "#FF4FA3",
    background: "from-[#FF4FA3]/20 to-transparent",
  },
  {
    number: "03",
    title: "Typography & Layout",
    subtitle: "Visual Communication & Composition",
    icon: Layout,
    color: "#29A9E8",
    background: "from-[#29A9E8]/20 to-transparent",
  },
  {
    number: "04",
    title: "UI/UX Concepts",
    subtitle: "Interface Design & User Experience",
    icon: PenTool,
    color: "#FF4FA3",
    background: "from-[#FF4FA3]/20 to-transparent",
  },
];

export default function CreativeWork() {
  return (
    <section id="creative" className="section-padding bg-[#0D0D0D] relative overflow-hidden">

      <div className="absolute right-0 top-10 w-80 h-80 bg-[#29A9E8]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#FF4FA3] text-sm tracking-[0.3em] font-semibold">
            BEYOND CODE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Creative <span className="gradient-text">Showcase.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl leading-7 mt-5">
            Creativity is another part of my approach to technology.
            I enjoy exploring visual design, branding and user
            experiences alongside software development.
          </p>
        </motion.div>

        {/* Creative introduction */}
        <div className="grid lg:grid-cols-3 gap-5 mt-12">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 bg-[#111111] border border-white/10 rounded-2xl p-7 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-xl bg-[#FF4FA3]/10 flex items-center justify-center">
                <Palette size={29} className="text-[#FF4FA3]" />
              </div>

              <h3 className="text-2xl font-bold mt-7">
                Creativity meets technology.
              </h3>

              <p className="text-gray-500 text-sm leading-7 mt-4">
                From social media creatives to digital interfaces,
                I enjoy transforming ideas into visually engaging
                experiences.
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-4xl font-bold text-[#29A9E8]">
                100+
              </p>

              <p className="text-gray-500 text-sm mt-2">
                Designs created
              </p>
            </div>
          </motion.div>

          {/* Creative categories */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">

            {categories.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="relative overflow-hidden bg-[#111111] border border-white/10 rounded-2xl p-6 min-h-[190px] hover:border-[#FF4FA3]/40 transition-all duration-300 group"
                >

                  <div className={`absolute inset-0 bg-gradient-to-br ${item.background} opacity-40 group-hover:opacity-100 transition-opacity`} />

                  <div className="relative z-10 flex justify-between items-start">

                    <div
                      className="w-12 h-12 rounded-xl bg-[#191919] flex items-center justify-center"
                      style={{ color: item.color }}
                    >
                      <Icon size={24} />
                    </div>

                    <span className="text-gray-600 font-mono text-sm">
                      / {item.number}
                    </span>

                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="text-white font-semibold text-lg">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 text-sm mt-2">
                      {item.subtitle}
                    </p>
                  </div>

                  <div
                    className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: item.color }}
                  >
                    <ArrowUpRight size={20} />
                  </div>

                </motion.div>
              );
            })}

          </div>
        </div>

        <div className="mt-8 p-6 rounded-xl border border-[#29A9E8]/20 bg-[#29A9E8]/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

          <div>
            <h3 className="text-white font-semibold">
              Design tools I work with
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Figma · Canva · Adobe Photoshop
            </p>
          </div>

          <div className="flex items-center gap-2 text-[#29A9E8] text-sm">
            <Sparkles size={18} />
            Design with purpose
          </div>

        </div>

      </div>
    </section>
  );
}
