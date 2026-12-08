
"use client";

import { motion } from "motion/react";
import {
  Code2,
  Monitor,
  Server,
  Smartphone,
  Database,
  Palette,
  Cpu,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["C", "C++", "Java", "Python", "JavaScript", "SQL"],
    color: "#29A9E8",
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
    color: "#29A9E8",
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "FastAPI", "REST APIs"],
    color: "#FF4FA3",
  },
  {
    title: "App Development",
    icon: Smartphone,
    skills: ["React Native", "Expo"],
    color: "#29A9E8",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "NeonDB", "ChromaDB"],
    color: "#FF4FA3",
  },
  {
    title: "AI Technologies",
    icon: Cpu,
    skills: ["Ollama", "Hugging Face"],
    color: "#29A9E8",
  },
  {
    title: "Design & Creativity",
    icon: Palette,
    skills: [
      "Figma",
      "Canva",
      "Adobe Photoshop",
      "UI/UX Design",
      "Graphic Design",
    ],
    color: "#FF4FA3",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-[#0D0D0D]">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#29A9E8] text-sm tracking-[0.3em] font-semibold">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Technical <span className="gradient-text">Skills.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            Technologies and tools I use to develop applications,
            solve problems, and create meaningful digital experiences.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">

          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="bg-[#111111] border border-white/10 rounded-2xl p-6 hover:border-[#29A9E8]/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-7">
                  <div
                    className="p-3 rounded-xl bg-white/5"
                    style={{ color: group.color }}
                  >
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm text-gray-300 bg-[#191919] border border-white/10 px-3 py-2 rounded-lg hover:border-[#FF4FA3]/50 hover:text-[#FF4FA3] transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
