import Link from "next/link";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
  },
  {
    label: "Twitter",
    href: "https://x.com",
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden text-[#f0ede8]">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className=" absolute inset-0 opacity-50" />
        <div
          className="absolute -left-20 -top-16 h-56 w-56 rounded-full blur-[120px]"
          style={{ background: "rgba(123,97,255,0.1)" }}
        />
        <div
          className="absolute -right-20 -bottom-16 h-56 w-56 rounded-full blur-[120px]"
          style={{ background: "rgba(198,241,53,0.09)" }}
        />
      </div>

      <div className="relative z-10 w-full border border-white/8 bg-[#111118]/90 px-5 py-6 backdrop-blur-xl sm:px-7 sm:py-7 lg:px-10 lg:py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between max-w-6xl mx-auto">
          <div>
            <p className="font-syne text-xl font-extrabold tracking-tight sm:text-2xl">
              Rishabh Jha
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#8f8f9d]">
              Developed by <span>me &</span>
              <Link
                href="https://amenx.me"
                target="_blank"
                className="text-[#c6f135] underline font-bold text-sm ml-2"
              >
                AmenX
              </Link>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/12 bg-[#0d0d14] px-4 py-2 text-[0.68rem] uppercase tracking-[0.17em] text-[#d7d2ff] transition-all duration-300 hover:-translate-y-px hover:border-[#c6f135]/35 hover:text-[#c6f135]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
