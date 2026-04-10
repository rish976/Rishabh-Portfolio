import Link from "next/link";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/8 bg-[#0a0a0f]/60 px-4 py-4 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          href="#"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-[#f0ede8] no-underline font-syne"
        >
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-[#c6f135] shadow-[0_0_12px_#c6f135]" />
          Rishabh Jha
        </Link>

        <ul className="flex list-none items-center gap-4 md:gap-10">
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
    </nav>
  );
};

export default Navbar;
