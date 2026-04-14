"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/8 bg-[#0a0a0f]/60 p-4 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          href="#"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-[#f0ede8] no-underline font-syne"
        >
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-[#c6f135] shadow-[0_0_12px_#c6f135]" />
          Rishabh Jha
        </Link>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#f0ede8] transition-colors duration-200 hover:border-[#c6f135] hover:text-[#c6f135] md:hidden"
        >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                isMenuOpen ? "translate-y-1.75 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1.75 block h-0.5 w-5 bg-current transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-3.5 block h-0.5 w-5 bg-current transition-all duration-300 ${
                isMenuOpen ? "-translate-y-1.75 -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        <ul className="hidden list-none items-center gap-4 md:flex md:gap-10">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="nav-link text-xs uppercase tracking-widest text-gray-300 no-underline transition-colors duration-200 hover:text-[#f0ede8]"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#contact"
              className="rounded-full bg-[#c6f135] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#0a0a0f] no-underline transition-all duration-200 hover:-translate-y-px hover:shadow-[0_0_20px_rgba(198,241,53,0.35)] md:px-5"
            >
              Hire me
            </Link>
          </li>
        </ul>
      </div>

      <button
        type="button"
        aria-label="Close menu"
        className={`fixed inset-0 z-40 bg-black/45 transition-opacity duration-300 md:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <aside
        className={`fixed right-0 top-0 z-50 h-screen w-[78%] max-w-[320px] border-l border-white/10 bg-[#0a0a0f] px-6 pb-8 pt-24 shadow-2xl transition-transform duration-300 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setIsMenuOpen(false)}
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#f0ede8] transition-colors duration-200 hover:border-[#c6f135] hover:text-[#c6f135]"
        >
          <span className="relative block h-4 w-4">
            <span className="absolute left-0 top-1/2 block h-0.5 w-4 -translate-y-1/2 rotate-45 bg-current" />
            <span className="absolute left-0 top-1/2 block h-0.5 w-4 -translate-y-1/2 -rotate-45 bg-current" />
          </span>
        </button>

        <ul className="flex list-none flex-col gap-6">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm uppercase tracking-widest text-gray-300 no-underline transition-colors duration-200 hover:text-[#f0ede8]"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex w-fit rounded-full bg-[#c6f135] px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#0a0a0f] no-underline transition-all duration-200 hover:-translate-y-px hover:shadow-[0_0_20px_rgba(198,241,53,0.35)]"
            >
              Hire me
            </Link>
          </li>
        </ul>
      </aside>
    </nav>
  );
};

export default Navbar;
