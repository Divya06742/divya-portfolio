
"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  HeartPulse,
  Globe,
  Layers3,
  Smartphone,
  Server,
  Database,
  BrainCircuit,
  Code2,
  CalendarCheck,
  Image as ImageIcon,
  Building2,
} from "lucide-react";

const motherCareStack = [
  "React Native",
  "Expo",
  "FastAPI",
  "PostgreSQL",
  "ChromaDB",
  "Ollama",
];

const guestHouseStack = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
];

function ProjectTag({ children }) {
  return (
    <span className="text-xs sm:text-sm text-gray-300 bg-[#191919] border border-white/10 px-3 py-2 rounded-lg">
      {children}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">

      <div className="absolute top-20 right-0 w-80 h-80 bg-[#29A9E8]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#29A9E8] text-sm tracking-[0.3em] font-semibold">
            MY WORK
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Featured <span className="gradient-text">Projects.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            A selection of projects where I explore technology,
            solve practical problems, and turn ideas into
            functional digital experiences.
          </p>
        </motion.div>

        {/* MotherCare featured project */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 bg-[#111111] border border-white/10 rounded-3xl overflow-hidden hover:border-[#29A9E8]/40 transition-colors"
        >

          <div className="grid lg:grid-cols-2">

            <div className="w-full overflow-hidden rounded-xl">
              <img
                src="/projects/mothercare-showcase.png"
                alt="MotherCare mobile application showcase"
                className="w-full h-auto object-cover rounded-xl"
              />
            </div>

            {/* Project details */}
            <div className="p-7 md:p-10 flex flex-col justify-center">

              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="text-[#29A9E8] text-sm font-semibold tracking-widest">
                  01 / FEATURED
                </span>

                <span className="bg-[#FF4FA3]/10 text-[#FF4FA3] text-xs px-3 py-1 rounded-full">
                  Healthcare
                </span>

                <span className="bg-[#29A9E8]/10 text-[#29A9E8] border border-[#29A9E8]/30 text-xs px-3 py-1 rounded-full">
                  Technical Lead
                </span>
              </div>


              <h3 className="text-3xl md:text-4xl font-bold text-white">
                MotherCare
              </h3>

              <p className="text-[#29A9E8] mt-2 font-medium">
                Maternal Health & Pregnancy Companion
              </p>

              <p className="text-gray-400 text-sm leading-6">
                As the Technical Lead in a collaborative team project,
                I designed the overall system architecture and led
                the AI integration using Ollama and ChromaDB.
                I contributed to connecting AI capabilities with
                the application's maternal healthcare features.
              </p>

              <div className="mt-5 p-4 rounded-xl bg-[#191919] border border-white/10">
                <p className="text-[#29A9E8] text-sm font-semibold mb-2">
                  My Role & Contribution
                </p>
                <p className="text-gray-400 text-sm leading-6">
                  Technical Lead — responsible for driving the
                  technical development of the application and
                  contributing to its implementation.
                </p>
              </div>

              <h4 className="text-white font-semibold mt-8 mb-4">
                Technologies Used
              </h4>

              <div className="flex flex-wrap gap-2">
                {motherCareStack.map((item) => (
                  <ProjectTag key={item}>{item}</ProjectTag>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">

                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Smartphone size={18} className="text-[#29A9E8]" />
                  Web + Mobile
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Layers3 size={18} className="text-[#FF4FA3]" />
                  Microservices
                </div>

              </div>

            </div>
          </div>


          {/* System Architecture */}
          <div className="border-t border-white/10 p-7 md:p-10">

            <div className="mb-7">
              <h4 className="text-xl font-semibold text-white mb-2">
                System Architecture
              </h4>
              <p className="text-gray-500 text-sm">
                A distributed architecture connecting the mobile client,
                core backend, AI service, cloud database, and local AI infrastructure.
              </p>
            </div>

            {/* Client */}
            <div className="bg-[#191919] border border-[#29A9E8]/30 rounded-xl p-5 mb-5">
              <div className="flex items-center gap-3 mb-3">
                <Smartphone className="text-[#29A9E8]" size={24} />
                <h5 className="text-white font-semibold">Client Layer</h5>
              </div>
              <p className="text-gray-300 text-sm font-medium">
                React Native + Expo
              </p>
              <p className="text-gray-500 text-sm mt-2">
                TypeScript · Expo Router · AsyncStorage
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Web + Mobile (Expo Go)
              </p>
            </div>

            <div className="flex justify-center mb-5">
              <ArrowUpRight className="text-[#29A9E8] rotate-45" size={24} />
            </div>

            {/* Backend Services */}
            <div className="grid md:grid-cols-2 gap-4">

              <div className="bg-[#191919] border border-white/10 rounded-xl p-5">
                <Server className="text-[#29A9E8]" size={25} />
                <h5 className="text-white font-semibold mt-4">
                  Core Backend API
                </h5>
                <p className="text-[#29A9E8] text-xs mt-1">Port 8000</p>
                <ul className="text-gray-400 text-sm mt-4 space-y-2">
                  <li>FastAPI + SQLAlchemy</li>
                  <li>JWT Authentication</li>
                  <li>CRUD Operations</li>
                  <li>PostgreSQL Integration</li>
                </ul>
              </div>

              <div className="bg-[#191919] border border-[#FF4FA3]/30 rounded-xl p-5">
                <BrainCircuit className="text-[#FF4FA3]" size={25} />
                <h5 className="text-white font-semibold mt-4">
                  AI Service API
                </h5>
                <p className="text-[#FF4FA3] text-xs mt-1">Port 8001</p>
                <ul className="text-gray-400 text-sm mt-4 space-y-2">
                  <li>FastAPI + ChromaDB</li>
                  <li>Sentence Transformers</li>
                  <li>Ollama (Llama 3.2:1b)</li>
                  <li>RAG Pipeline</li>
                  <li>2,375+ Medical Document Chunks</li>
                </ul>
              </div>

            </div>

            {/* Infrastructure */}
            <div className="grid md:grid-cols-2 gap-4 mt-4">

              <div className="bg-[#191919] border border-white/10 rounded-xl p-5">
                <Database className="text-[#29A9E8]" size={25} />
                <h5 className="text-white font-semibold mt-4">
                  Cloud Database
                </h5>
                <p className="text-gray-400 text-sm mt-2">
                  PostgreSQL · Neon DB
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Users, profiles, appointments, medicines,
                  mood logs, community and SOS
                </p>
              </div>

              <div className="bg-[#191919] border border-white/10 rounded-xl p-5">
                <Layers3 className="text-[#FF4FA3]" size={25} />
                <h5 className="text-white font-semibold mt-4">
                  Local AI Infrastructure
                </h5>
                <p className="text-gray-400 text-sm mt-2">
                  ChromaDB · Ollama
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Ollama Server · Port 11434
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  16 WHO / ACOG PDF Documents
                </p>
              </div>

            </div>

          </div>


          {/* Features */}
          <div className="border-t border-white/10 p-7 md:p-10">

            <h4 className="text-xl font-semibold text-white mb-5">
              Key Features
            </h4>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Pregnancy tracking",
                "AI-powered health guidance",
                "Maternal healthcare information",
                "PCOS awareness",
                "Emergency support",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-gray-400 text-sm"
                >
                  <span className="w-2 h-2 bg-[#29A9E8] rounded-full" />
                  {feature}
                </div>
              ))}
            </div>

          </div>
        </motion.div>

        {/* Guest House project */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 bg-[#111111] border border-white/10 rounded-3xl overflow-hidden hover:border-[#FF4FA3]/40 transition-colors"
        >

          <div className="grid lg:grid-cols-2">


            {/* Shree Ram Cottage Website Preview */}
            <div className="min-h-[380px] bg-[#EDE5D8] p-5 md:p-7 flex items-center justify-center">

              <div className="w-full max-w-lg bg-[#FAF7F1] rounded-xl overflow-hidden shadow-2xl">

                {/* Browser bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-[#DED4C5]">
                  <span className="w-2 h-2 rounded-full bg-[#B58B65]" />
                  <span className="w-2 h-2 rounded-full bg-[#D4B896]" />
                  <span className="w-2 h-2 rounded-full bg-[#8C765E]" />
                  <span className="text-[#8B7A68] text-xs ml-2">
                    Shree Ram Cottage
                  </span>
                </div>

                {/* Website navigation */}
                <div className="flex justify-between items-center px-5 py-4">
                  <div>
                    <p className="text-[#594431] font-serif text-lg font-bold">
                      Shree Ram Cottage
                    </p>
                    <p className="text-[#9B856D] text-[9px] tracking-[0.2em]">
                      COMFORT • HOSPITALITY
                    </p>
                  </div>

                  <span className="text-[#765B40] text-xs border border-[#C6AF94] px-3 py-2 rounded">
                    EXPLORE
                  </span>
                </div>

                {/* Hero area */}
                <div className="mx-4 bg-[#D8C5AC] rounded-lg min-h-[190px] flex flex-col justify-center items-center text-center p-6">
                  <p className="text-[#765B40] text-[10px] tracking-[0.3em]">
                    WELCOME TO
                  </p>

                  <h4 className="text-[#493725] font-serif text-3xl mt-3">
                    Shree Ram
                  </h4>

                  <h4 className="text-[#493725] font-serif text-3xl italic">
                    Cottage
                  </h4>

                  <div className="w-12 h-px bg-[#9B7956] my-4" />

                  <p className="text-[#765B40] text-xs">
                    Your Stay, Your Comfort.
                  </p>
                </div>

                {/* Feature highlights */}
                <div className="grid grid-cols-3 gap-3 p-5 text-center">
                  <div>
                    <Building2 className="mx-auto text-[#92704E]" size={22} />
                    <p className="text-[#6F5942] text-[10px] mt-2">Stay</p>
                  </div>

                  <div>
                    <ImageIcon className="mx-auto text-[#92704E]" size={22} />
                    <p className="text-[#6F5942] text-[10px] mt-2">Gallery</p>
                  </div>

                  <div>
                    <CalendarCheck className="mx-auto text-[#92704E]" size={22} />
                    <p className="text-[#6F5942] text-[10px] mt-2">Booking</p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <div className="bg-[#70563D] text-[#FAF7F1] text-center py-3 rounded text-xs tracking-widest">
                    DISCOVER YOUR STAY
                  </div>
                </div>

              </div>
            </div>


            {/* Website details */}
            <div className="p-7 md:p-10 flex flex-col justify-center">

              <p className="text-[#FF4FA3] text-sm tracking-widest font-semibold">
                02 / WEB DEVELOPMENT
              </p>

              <h3 className="text-3xl font-bold text-white mt-5">
                Shree Ram Cottage
              </h3>

              <p className="text-gray-400 leading-7 mt-5">
                A responsive website developed for Shree Ram Cottage,
                designed to showcase accommodation, present property
                details, and provide visitors with an easy way to
                explore rooms and make booking enquiries.
              </p>

              <h4 className="text-white font-semibold mt-7 mb-4">
                Technologies Used
              </h4>

              <div className="flex flex-wrap gap-2">
                {guestHouseStack.map((item) => (
                  <ProjectTag key={item}>{item}</ProjectTag>
                ))}
              </div>

              <h4 className="text-white font-semibold mt-7 mb-4">
                Website Features
              </h4>

              <div className="grid grid-cols-2 gap-3 text-sm text-gray-400">
                {[
                  "Home page",
                  "About Us",
                  "Rooms & Accommodation",
                  "Image Gallery",
                  "Contact Page",
                  "Booking Functionality",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Globe size={15} className="text-[#29A9E8]" />
                    {feature}
                  </div>
                ))}
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
