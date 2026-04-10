import Image from "next/image";

const projects = [
  {
    title: "PulseFit Mobile App",
    category: "Health & Wellness",
    summary:
      "Mobile experience focused on habit streaks, workout plans, and progress loops built for high daily retention.",
    tags: ["Mobile UX", "Interaction", "Prototype"],
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1600&q=80",
    figmaLink:
      "https://www.figma.com/design/DPV2q4yNzROijbgWJzFDiZ/Rishabh-Project?node-id=518-97&p=f&t=WfUcRZU4SAZWSZ2H-0",
  },
  {
    title: "CreatorHub Platform",
    category: "SaaS Experience",
    summary:
      "A creator operations platform that merges campaign tracking, payouts, and audience reports into a clean workspace.",
    tags: ["Web App", "SaaS UX"],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    figmaLink:
      "https://www.figma.com/design/HkkepEqa75IMotMYYqlXfo/Rishabh-jha-Assignment?node-id=80-62&p=f&t=NJngzxX9rM3IvHwy-0",
  },
];

const WorkSection = () => {
  return (
    <section
      id="work"
      className="noise relative overflow-hidden px-4 py-20 text-[#f0ede8] sm:px-6 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div
          className="absolute -left-12 top-20 h-64 w-64 rounded-full blur-[120px]"
          style={{ background: "rgba(123,97,255,0.12)" }}
        />
        <div
          className="absolute -right-16 bottom-8 h-72 w-72 rounded-full blur-[120px]"
          style={{ background: "rgba(198,241,53,0.09)" }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-300">
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#7b61ff]/35 bg-[#7b61ff]/12 px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.24em] text-[#c7bcff]">
              <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[#c6f135]" />
              Selected work
            </p>
            <h2 className="font-syne text-[clamp(2rem,5.8vw,4.1rem)] font-extrabold leading-[0.95] tracking-tight">
              Projects that turn ideas
              <span className="text-[#c6f135]"> into measurable outcomes.</span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Click any card to open the full project file in Figma. Each case
            focuses on clear UX decisions, strong visual systems, and business
            impact.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.figmaLink}
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden rounded-3xl border border-white/8 bg-[#111118]/90 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#c6f135]/35 hover:shadow-[0_0_45px_rgba(198,241,53,0.12)]"
            >
              <div className="relative h-52 overflow-hidden sm:h-56">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0f]/90 via-[#0a0a0f]/25 to-transparent" />
                <p className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0a0a0f]/55 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-[#c6f135]">
                  {project.category}
                </p>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div>
                  <h3 className="font-syne text-xl font-extrabold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#a4a4b3] sm:text-[0.82rem]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/12 bg-[#0d0d14] px-3 py-1 text-[0.64rem] uppercase tracking-[0.15em] text-[#d7d2ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-[0.68rem] uppercase tracking-[0.18em] text-[#6b6b7a]">
                    Open in Figma
                  </span>
                  <span className="font-syne text-sm font-bold text-[#c6f135] transition-transform duration-300 group-hover:translate-x-1">
                    View file {"->"}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
