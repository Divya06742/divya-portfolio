
"use client";

import { motion } from "motion/react";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
  Sparkles,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "divy210034@gmail.com",
    href: "mailto:divy210034@gmail.com",
    color: "#29A9E8",
  },
  {
    icon: Code2,
    label: "GitHub",
    value: "Explore my repositories",
    href: "https://github.com/Divya06742",
    color: "#FFFFFF",
  },
  {
    icon: BriefcaseBusiness,
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://linkedin.com/in/divya-sahu-86b522329",
    color: "#29A9E8",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">

      {/* Background effects */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#29A9E8]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF4FA3]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-[#29A9E8] text-sm tracking-[0.3em] font-semibold">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-5">
            Let's Build Something
            <br />
            <span className="gradient-text">Meaningful Together.</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto leading-7 mt-6">
            Have a project idea, collaboration opportunity,
            or just want to connect? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mt-16">

          {/* Contact introduction */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#111111] border border-white/10 rounded-2xl p-8 md:p-10"
          >

            <div className="w-14 h-14 rounded-xl bg-[#29A9E8]/10 flex items-center justify-center">
              <Send size={27} className="text-[#29A9E8]" />
            </div>

            <h3 className="text-2xl font-bold mt-8">
              Let's start a conversation.
            </h3>

            <p className="text-gray-400 leading-7 mt-4">
              I'm interested in software development opportunities,
              collaborative projects, and connecting with people
              who are passionate about technology and innovation.
            </p>

            <a
              href="mailto:divy210034@gmail.com?subject=Portfolio%20Inquiry"
              className="inline-flex items-center gap-3 mt-8 px-6 py-4 rounded-lg bg-[#29A9E8] text-black font-semibold hover:bg-[#FF4FA3] transition-all"
            >
              Send Me an Email
              <ArrowUpRight size={19} />
            </a>

            <div className="border-t border-white/10 mt-10 pt-7">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin size={19} className="text-[#FF4FA3]" />
                Rajpura, Punjab, India
              </div>

              <div className="flex items-center gap-3 text-gray-400 text-sm mt-5">
                <Sparkles size={19} className="text-[#29A9E8]" />
                Open to learning and collaboration
              </div>
            </div>

          </motion.div>

          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >

            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Email" ? undefined : "_blank"}
                  rel={item.label === "Email" ? undefined : "noreferrer"}
                  whileHover={{ x: 7 }}
                  className="flex items-center justify-between gap-4 bg-[#111111] border border-white/10 rounded-xl p-6 hover:border-[#29A9E8]/50 transition-colors"
                >

                  <div className="flex items-center gap-5">

                    <div
                      className="w-12 h-12 rounded-xl bg-[#191919] flex items-center justify-center"
                      style={{ color: item.color }}
                    >
                      <Icon size={24} />
                    </div>

                    <div>
                      <h4 className="text-white font-semibold">
                        {item.label}
                      </h4>

                      <p className="text-gray-500 text-sm mt-1">
                        {item.value}
                      </p>
                    </div>

                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-[#29A9E8] shrink-0"
                  />

                </motion.a>
              );
            })}

            <div className="flex-1 min-h-[100px] bg-gradient-to-r from-[#29A9E8]/10 to-[#FF4FA3]/10 border border-white/10 rounded-xl p-6 flex items-center">
              <p className="text-gray-300 text-sm leading-7">
                "Great things are built when creativity meets
                technology and curiosity meets action."
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
