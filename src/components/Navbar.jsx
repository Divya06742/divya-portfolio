
"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
  { name: "Creative", href: "#creative" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
      <nav className="container h-[76px] flex items-center justify-between">

        <a href="#home" className="text-2xl font-bold tracking-tight">
          DIVYA<span className="text-[#29A9E8]">.</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400 hover:text-[#29A9E8] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-full bg-[#29A9E8] text-black font-semibold text-sm hover:bg-[#FF4FA3] transition-all"
        >
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="lg:hidden text-white"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-[#111111] border-t border-white/10 p-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-[#29A9E8]"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
