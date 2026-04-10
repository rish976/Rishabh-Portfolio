const contacts = [
  {
    label: "Email",
    value: "rishabhjha244@gmail.com",
    href: "mailto:rishabhjha244@gmail.com",
    note: "Best for project discussions",
  },
  {
    label: "Phone",
    value: "+91 8368241515",
    href: "tel:+918368241515",
    note: "Mon - Sat, 10:00 AM to 7:00 PM",
  },
];

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="noise relative overflow-hidden px-4 pb-20 pt-16 text-[#f0ede8] sm:px-6 lg:px-12 lg:pb-28 "
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div
          className="absolute -left-20 bottom-0 h-72 w-72 rounded-full blur-[120px]"
          style={{ background: "rgba(123,97,255,0.12)" }}
        />
        <div
          className="absolute -right-16 top-10 h-64 w-64 rounded-full blur-[120px]"
          style={{ background: "rgba(198,241,53,0.1)" }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-300 rounded-3xl border border-white/8 bg-[#111118]/90 p-6 backdrop-blur-xl sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#c6f135]/25 bg-[#c6f135]/10 px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.24em] text-[#c6f135]">
              <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[#c6f135]" />
              Contact
            </p>

            <h2 className="font-syne text-[clamp(1.9rem,5vw,3.5rem)] font-extrabold leading-[0.98] tracking-tight">
              Have an idea?
              <span className="text-[#c6f135]"> Let us build it together.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#a4a4b3] sm:text-base">
              Reach out for new projects, redesigns, or product consultations. I
              usually reply within 24 hours.
            </p>
          </div>

          <div className="grid gap-4">
            {contacts.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group rounded-2xl border border-white/10 bg-[#0d0d14] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c6f135]/35 hover:shadow-[0_0_32px_rgba(198,241,53,0.1)] sm:p-5"
              >
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#7f7f8f]">
                  {item.label}
                </p>
                <p className="mt-2 break-all font-syne text-lg font-bold tracking-tight text-[#f0ede8] sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-2 text-xs text-[#8f8f9d]">{item.note}</p>
                <p className="mt-4 text-[0.68rem] uppercase tracking-[0.18em] text-[#c6f135] transition-transform duration-300 group-hover:translate-x-1">
                  Click to connect {"->"}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
