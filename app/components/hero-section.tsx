"use client";

import { useDownloadFile } from "../lib/utils";

export default function HeroSection() {
  const { download } = useDownloadFile();

  return (
    <div className="noise min-h-screen bg-[#0a0a0f] text-[#f0ede8] font-dm relative overflow-x-hidden">
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 px-4 sm:px-6 lg:px-12 md:pt-28 md:pb-16 lg:pt-32 overflow-hidden">
        {/* Background grid */}
        <div className="hero-grid absolute inset-0 z-0 pointer-events-none" />

        {/* Glow blobs */}
        <div
          className="blob1-anim absolute -top-20 -right-20 h-64 w-64 sm:-top-24 sm:-right-24 sm:h-80 sm:w-80 lg:h-124 lg:w-124 rounded-full pointer-events-none z-0"
          style={{
            background: "rgba(123,97,255,0.12)",
            filter: "blur(100px)",
          }}
        />
        <div
          className="blob2-anim absolute -bottom-10 left-0 h-52 w-52 sm:bottom-0 sm:left-10 sm:h-72 sm:w-72 lg:left-24 lg:h-88 lg:w-88 rounded-full pointer-events-none z-0"
          style={{
            background: "rgba(198,241,53,0.07)",
            filter: "blur(100px)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto grid w-full max-w-300 grid-cols-1 items-start gap-12 xl:grid-cols-2 xl:items-center xl:gap-16">
          {/* ── LEFT ── */}
          <div className="flex flex-col gap-6 sm:gap-7">
            {/* Badge */}
            <div
              className="anim-slide-down inline-flex items-center gap-2 w-fit
                              bg-[#c6f135]/8 border border-[#c6f135]/20 text-[#c6f135]
                              rounded-full px-4 py-1.5 text-[0.7rem] uppercase tracking-widest"
            >
              <span className="pulse-dot w-1.5 h-1.5 bg-[#c6f135] rounded-full inline-block" />
              Available for work
            </div>

            {/* Title */}
            <h1
              className="anim-slide-up-1 font-syne font-extrabold leading-none tracking-tight"
              style={{
                fontSize: "clamp(3rem, 10vw, 5.5rem)",
              }}
            >
              Crafting
              <br />
              <em className="font-bold tracking-wide ">digital</em>
              <br />
              <span className="text-[#c6f135]">experiences.</span>
            </h1>

            {/* Description */}
            <p className="anim-slide-up-2 max-w-2xl text-[0.98rem] leading-relaxed text-gray-400 sm:text-[1.05rem]">
              UI/UX designer obsessed with turning complex problems into
              elegant, human-centered interfaces. I design with purpose — and
              pixel-perfect precision.
            </p>

            {/* CTAs */}
            <div className="anim-slide-up-3 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
              <button
                type="button"
                onClick={() =>
                  download("/rishabh-jha-resume.pdf", "rishabh-jha-resume.pdf")
                }
                className="cursor-pointer inline-flex items-center gap-2 bg-[#c6f135] text-[#0a0a0f] px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-syne font-bold text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(198,241,53,0.3)] group"
              >
                View My Resume
              </button>
            </div>

            {/* Stats */}
            <div className="anim-slide-up-4 grid grid-cols-2 gap-x-6 gap-y-5 pt-6 border-t border-white/[0.07] sm:grid-cols-3 sm:gap-8">
              {[
                { value: "10+", label: "Projects shipped" },
                { value: "6m", label: "of experience" },
                { value: "98%", label: "Client satisfaction" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="font-syne font-extrabold text-[2rem] leading-none tracking-tight">
                    {value}
                  </div>
                  <div className="text-[0.78rem] text-gray-400 mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT ── */}
          <div className="anim-fade-right relative mx-auto w-full max-w-136 xl:max-w-none">
            {/* Floating top-right card */}
            <div
              className="fc1-anim absolute -top-3 -right-3 z-10 sm:-top-5 sm:-right-5
                              bg-[#111118]/90 border border-white/[0.07] rounded-2xl
                              px-3 py-2.5 sm:px-4 sm:py-3 backdrop-blur-xl"
            >
              <div className="text-[0.7rem] text-[#6b6b7a] mb-1">
                Project score
              </div>
              <div className="font-syne font-extrabold text-[1.1rem]">
                9.8 / 10
              </div>
              <div
                className="bar-anim flex items-end gap-1 mt-2"
                style={{ height: 24 }}
              >
                {[40, 70, 55, 90, 60].map((h, i) => (
                  <span
                    key={h}
                    className="w-1.5 rounded-sm inline-block"
                    style={{
                      height: `${h}%`,
                      background: i === 3 ? "#c6f135" : "#7b61ff",
                      opacity: i === 3 ? 0.9 : 0.6,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Floating bottom-left card */}
            <div
              className="fc2-anim absolute -bottom-3 -left-3 z-10 sm:-bottom-4 sm:-left-4
                              bg-[#111118]/90 border border-white/[0.07] rounded-2xl
                              px-3 py-2.5 sm:px-4 sm:py-3 backdrop-blur-xl"
            >
              <div className="text-[0.7rem] text-[#6b6b7a] mb-2">Team</div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[
                    { bg: "#7b61ff", color: "#fff", label: "A" },
                    { bg: "#c6f135", color: "#0a0a0f", label: "B" },
                    { bg: "#3b3b55", color: "#fff", label: "C" },
                  ].map(({ bg, color, label }, i) => (
                    <div
                      key={label}
                      className="w-7 h-7 rounded-full border-2 border-[#111118] flex items-center justify-center text-[10px] font-bold"
                      style={{
                        background: bg,
                        color,
                        marginLeft: i === 0 ? 0 : -8,
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
                <span className="text-[0.72rem] text-[#6b6b7a]">+3 collab</span>
              </div>
            </div>

            {/* Main card */}
            <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111118] sm:rounded-3xl">
              {/* Traffic lights */}
              <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3 sm:px-5 sm:py-4">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="text-[0.7rem] text-[#6b6b7a] ml-2 tracking-wide">
                  Design System — Figma
                </span>
              </div>

              <div className="flex flex-col gap-4 p-4 sm:p-6">
                {/* Fake canvas */}
                <div
                  className="relative h-42.5 overflow-hidden rounded-xl border border-white/5 sm:h-50"
                  style={{ background: "#0d0d14" }}
                >
                  {/* Labels */}
                  <span className="absolute top-3 left-3 text-[9px] bg-[#7b61ff] text-white px-1.5 py-0.5 rounded">
                    Component
                  </span>
                  <span className="absolute top-3 right-10 text-[9px] bg-[#c6f135]/15 border border-[#c6f135]/30 text-[#c6f135] px-1.5 py-0.5 rounded">
                    Layout
                  </span>

                  {/* Frame 1 */}
                  <div
                    className="absolute rounded-lg border border-[#7b61ff]/60"
                    style={{ width: 120, height: 70, top: 30, left: 30 }}
                  />
                  {/* Frame 2 */}
                  <div
                    className="absolute rounded-lg border border-[#c6f135]/50"
                    style={{ width: 80, height: 90, top: 20, right: 50 }}
                  />
                  {/* Frame 3 */}
                  <div
                    className="absolute rounded-lg border border-[#c6f135]/30"
                    style={{ width: 60, height: 40, bottom: 30, left: 80 }}
                  />

                  {/* Corner dots */}
                  {[
                    { top: 29, left: 29 },
                    { top: 30, left: 148 },
                    { top: 99, left: 30 },
                    { top: 98, left: 150 },
                  ].map((pos) => (
                    <div
                      key={pos.left}
                      className="dc-dot-anim absolute w-2 h-2 rounded-full bg-[#7b61ff] border-2 border-[#0a0a0f]"
                      style={{ top: pos.top, left: pos.left }}
                    />
                  ))}

                  {/* Lines */}
                  <div
                    className="absolute"
                    style={{
                      width: 120,
                      height: 1,
                      background: "rgba(123,97,255,0.25)",
                      top: 65,
                      left: 30,
                    }}
                  />
                  <div
                    className="absolute"
                    style={{
                      width: 1,
                      height: 70,
                      background: "rgba(123,97,255,0.25)",
                      top: 30,
                      left: 30,
                    }}
                  />

                  {/* Cursor */}
                  <div
                    className="cursor-anim absolute"
                    style={{ bottom: 50, right: 80 }}
                  ></div>
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-syne font-bold text-sm">
                      Fintech Mobile App
                    </div>
                    <div className="text-xs text-[#6b6b7a] mt-0.5">
                      iOS · Android · 2024
                    </div>
                  </div>
                  <div className="flex gap-1.5 flex-wrap justify-end">
                    {["UX Research", "Prototyping"].map((tag) => (
                      <span
                        key={tag}
                        className="text-[0.7rem] px-2.5 py-1 rounded-full border border-white/[0.07] text-[#6b6b7a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
