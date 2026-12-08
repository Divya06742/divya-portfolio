
"use client";

import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  Palette,
  Image as ImageIcon,
  Megaphone,
  Layers,
  Users,
  CalendarDays,
} from "lucide-react";

const responsibilities = [
  {
  icon: ImageIcon,
  title: "Social Media Design",
  description:
    "Designed and managed 100+ creative Instagram posts to strengthen brand visibility and audience engagement.",
},
  {
    icon: Megaphone,
    title: "Creative Campaigns",
    description:
      "Created promotional graphics, event posters and campaign visuals for digital platforms.",
  },
  {
    icon: Layers,
    title: "Brand Identity",
    description:
      "Developed visually consistent designs using typography, layouts and color theory.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Collaborated with content creators to plan creative campaigns and engaging social media content.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">

      <div className="absolute left-0 top-20 w-72 h-72 bg-[#FF4FA3]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#29A9E8] text-sm tracking-[0.3em] font-semibold">
            MY JOURNEY
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Experience <span className="gradient-text"> & Growth.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl leading-7 mt-5">
            My journey combines creative experience, technical
            learning and collaboration to build meaningful digital work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 bg-[#111111] border border-white/10 rounded-2xl p-7 md:p-10 hover:border-[#29A9E8]/40 transition-colors"
        >

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">

            <div className="flex items-start gap-4">
              <div className="p-4 rounded-xl bg-[#29A9E8]/10">
                <BriefcaseBusiness
                  size={28}
                  className="text-[#29A9E8]"
                />
              </div>

              <div>
                <p className="text-[#29A9E8] text-xs tracking-widest font-semibold">
                  PROFESSIONAL EXPERIENCE
                </p>

                <h3 className="text-2xl font-bold text-white mt-2">
                  Graphic Designer
                </h3>

                <p className="text-gray-400 mt-2">
                  Swami Vivekananda Institute of Engineering & Technology
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  Rajpura, Punjab
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[#FF4FA3] text-sm bg-[#FF4FA3]/10 px-4 py-2 rounded-full w-fit">
              <CalendarDays size={16} />
              Aug 2024 – Present
            </div>

          </div>

          <div className="border-t border-white/10 mt-9 pt-8">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">

              {responsibilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex gap-4"
                  >
                    <div className="shrink-0 w-11 h-11 rounded-lg bg-[#191919] flex items-center justify-center">
                      <Icon size={21} className="text-[#29A9E8]" />
                    </div>

                    <div>
                      <h4 className="text-white font-semibold">
                        {item.title}
                      </h4>

                      <p className="text-gray-500 text-sm leading-6 mt-2">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}

            </div>
          </div>

          <div className="mt-9 pt-7 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-3xl font-bold text-[#29A9E8]">
                100+
              </p>

              <p className="text-gray-500 text-sm mt-1">
                Creative Instagram Posts Designed
              </p>
            </div>

            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Palette size={18} className="text-[#FF4FA3]" />
              Canva · Adobe Photoshop
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
