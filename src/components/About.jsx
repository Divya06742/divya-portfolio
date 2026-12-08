
"use client";

import { motion } from "motion/react";
import {
  GraduationCap,
  Code2,
  Lightbulb,
  Palette,
  MapPin,
  CalendarDays,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Development",
    description: "Building web and mobile applications.",
    color: "#29A9E8",
  },
  {
    icon: Palette,
    title: "Creative Design",
    description: "Creating meaningful and intuitive interfaces.",
    color: "#FF4FA3",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description: "Exploring technologies and solving problems.",
    color: "#29A9E8",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#29A9E8] text-sm tracking-[0.3em] font-semibold">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            About <span className="gradient-text">Me.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 mt-14 items-start">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold mb-6">
              Passionate about technology.
              <span className="text-[#29A9E8]"> Driven by creativity.</span>
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I'm Divya Sahu, a third-year Computer Science and
              Engineering student at Swami Vivekananda Institute
              of Engineering and Technology.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              I have a strong interest in full-stack development,
              backend engineering, mobile application development,
              and emerging technologies. I enjoy transforming
              ideas into functional digital solutions.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              Beyond coding, I have experience in graphic design
              and creative branding. I enjoy combining technical
              knowledge with visual creativity to create engaging
              user experiences.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="bg-[#111111] border border-white/10 rounded-xl p-5 hover:border-[#29A9E8]/50 transition-all"
                  >
                    <Icon size={25} style={{ color: item.color }} />

                    <h4 className="text-white font-semibold mt-4">
                      {item.title}
                    </h4>

                    <p className="text-gray-500 text-sm mt-2 leading-6">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#111111] border border-white/10 rounded-2xl p-7 md:p-9"
          >
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap
                size={30}
                className="text-[#29A9E8]"
              />
              <h3 className="text-2xl font-semibold">
                Education
              </h3>
            </div>

            <div className="border-l-2 border-[#29A9E8] pl-6 relative">
              <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-[#FF4FA3]" />

              <p className="text-[#29A9E8] text-sm mb-3">
                AUGUST 2024 — PRESENT
              </p>

              <h4 className="text-white text-xl font-semibold">
                Bachelor of Technology
              </h4>

              <p className="text-gray-400 mt-2">
                Computer Science and Engineering
              </p>

              <p className="text-gray-500 text-sm mt-4 leading-6">
                Swami Vivekananda Institute of Engineering
                and Technology
              </p>

              <div className="mt-7 inline-flex items-center gap-2 bg-[#29A9E8]/10 border border-[#29A9E8]/20 rounded-lg px-4 py-3">
                <span className="text-gray-400 text-sm">
                  Current CGPA
                </span>

                <span className="text-[#29A9E8] font-bold text-xl">
                  8.04
                </span>
              </div>
            </div>

            <div className="border-t border-white/10 mt-10 pt-7 space-y-4">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-[#FF4FA3]" />
                Rajpura, Punjab, India
              </div>

              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <CalendarDays size={18} className="text-[#29A9E8]" />
                Third Year Student
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
