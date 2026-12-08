
import {
  ArrowUp,
  Heart,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Creative", href: "#creative" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/10">

      <div className="container py-10">

        <div className="flex flex-col md:flex-row justify-between gap-8">

          <div>
            <a
              href="#home"
              className="text-2xl font-bold text-white"
            >
              DIVYA<span className="text-[#29A9E8]">.</span>
            </a>

            <p className="text-gray-500 text-sm mt-4 max-w-sm leading-6">
              Full-Stack Developer passionate about building
              digital experiences through technology and creativity.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              Quick Links
            </h4>

            <div className="flex flex-wrap gap-x-5 gap-y-3 max-w-md">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-500 text-sm hover:text-[#29A9E8] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              Connect
            </h4>

            <div className="flex gap-3">
              <a
                href="https://github.com/Divya06742"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-[#191919] border border-white/10 text-white hover:border-[#29A9E8] hover:text-[#29A9E8] transition-all"
              >
                <Code2 size={20} />
              </a>

              <a
                href="https://linkedin.com/in/divya-sahu-86b522329"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-[#191919] border border-white/10 text-white hover:border-[#29A9E8] hover:text-[#29A9E8] transition-all"
              >
                <BriefcaseBusiness size={20} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 mt-10 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-gray-600 text-xs text-center">
          © 2026 Divya Sahu. All rights reserved.
          </p>

          <p className="text-gray-600 text-xs flex items-center gap-1">
            Designed & Developed with
            <Heart size={13} className="text-[#FF4FA3] fill-[#FF4FA3]" />
            by Divya
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="text-gray-400 hover:text-[#29A9E8] transition-colors"
          >
            <ArrowUp size={20} />
          </a>

        </div>

      </div>
    </footer>
  );
}
