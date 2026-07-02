import Link from "next/link";

const highlights = [
	{
		value: "1+",
		label: "Years building interfaces",
	},
	{
		value: "10+",
		label: "Design explorations shipped",
	},
	{
		value: "6",
		label: "Products improved end-to-end",
	},
];

const skillPillars = [
	{
		title: "UI Direction",
		description:
			"Visual systems, interaction language, and polished execution.",
	},
	{
		title: "UX Strategy",
		description:
			"Research-backed decisions that remove friction at every step.",
	},
	{
		title: "Design Systems",
		description:
			"Reusable components and tokens that keep teams shipping fast.",
	},
	{
		title: "Prototyping",
		description:
			"Clickable flows to validate ideas before engineering handoff.",
	},
	// {
	// 	title: "Logos and Banners Designing",
	// 	description:
	// 		"Banner Flyers company profile wireframing logo desiging social media post designing",
	// },
];

const AboutSection = () => {
	return (
		<section
			id="about"
			className="noise relative overflow-hidden px-4 py-20 text-[#f0ede8] sm:px-6 lg:px-12 lg:py-28"
		>
			<div className="pointer-events-none absolute inset-0 z-0">
				<div className="hero-grid absolute inset-0 opacity-80" />
				<div
					className="absolute -left-24 top-16 h-64 w-64 rounded-full blur-[110px]"
					style={{ background: "rgba(123,97,255,0.12)" }}
				/>
				<div
					className="absolute -right-20 bottom-10 h-72 w-72 rounded-full blur-[120px]"
					style={{ background: "rgba(198,241,53,0.09)" }}
				/>
			</div>

			<div className="relative z-10 mx-auto max-w-300">
				<div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
					<div className="max-w-3xl">
						<p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#c6f135]/25 bg-[#c6f135]/10 px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.26em] text-[#c6f135]">
							<span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[#c6f135]" />
							About me
						</p>
						<h2 className="font-syne text-[clamp(2rem,5.6vw,4.2rem)] font-extrabold leading-[0.95] tracking-tight">
							Design that feels
							<span className="text-[#c6f135]"> sharp, human, and useful.</span>
						</h2>
					</div>

					<p className="max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
						I am Rishabh, I have hands-on experience in the complete design
						process, from user research, wireframing, and prototyping to
						high-fidelity UI design and responsive layouts for web and mobile
						applications. My goal is to create designs that not only look great
						but also provide an excellent user experience. I am proficient in
						industry-standard design tools, including Figma, Canva, Photopea,
						and various other design platforms. Beyond UI/UX, I also design
						marketing banners, posters, pamphlets, company profiles,
						presentations, social media creatives, landing pages, dashboards,
						and branding materials.
					</p>
				</div>

				<div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
					<article className="rounded-3xl border border-white/8 bg-[#111118]/90 p-5 backdrop-blur-xl sm:p-7">
						<p className="text-xs uppercase tracking-[0.2em] text-[#6b6b7a]">
							My approach
						</p>
						<p className="mt-4 text-sm leading-relaxed text-[#d6d2cb] sm:text-[1rem]">
							Every project starts with constraints, not colors. I map user
							behavior, shape interaction patterns, and then push the visual
							craft until the experience feels effortless. The result is work
							that looks distinct, performs well, and makes complex products
							feel simple.
						</p>

						<div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
							{skillPillars.map((item) => (
								<div
									key={item.title}
									className="rounded-2xl border border-white/10 bg-[#0d0d14] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c6f135]/35 hover:shadow-[0_0_32px_rgba(198,241,53,0.08)]"
								>
									<h3 className="font-syne text-base font-bold tracking-tight">
										{item.title}
									</h3>
									<p className="mt-2 text-xs leading-relaxed text-[#8f8f9d] sm:text-[0.82rem]">
										{item.description}
									</p>
								</div>
							))}
						</div>
						<div className="mt-8 rounded-2xl border border-white/10 bg-[#0d0d14] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c6f135]/35 hover:shadow-[0_0_32px_rgba(198,241,53,0.08)]">
							<h3 className="font-syne text-base font-bold tracking-tight">
								Logos and Banners Designing
							</h3>
							<p className="mt-2 text-xs leading-relaxed text-[#8f8f9d] sm:text-[0.82rem]">
								Banner Flyers company profile wireframing logo desiging social
								media post designing.
							</p>
						</div>
					</article>

					<aside className="grid gap-6 sm:grid-cols-3 xl:grid-cols-1">
						<div className="rounded-3xl border border-white/8 bg-[#111118]/90 p-5 backdrop-blur-xl sm:col-span-2 xl:col-span-1">
							<p className="text-xs uppercase tracking-[0.2em] text-[#6b6b7a]">
								Snapshot
							</p>
							<div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3 xl:grid-cols-1">
								{highlights.map((item) => (
									<div
										key={item.label}
										className="border-b border-white/8 pb-4 last:border-0 last:pb-0"
									>
										<div className="font-syne text-4xl font-extrabold leading-none text-[#f0ede8]">
											{item.value}
										</div>
										<p className="mt-2 text-[0.78rem] tracking-wide text-[#8f8f9d]">
											{item.label}
										</p>
									</div>
								))}
							</div>
						</div>

						<div className="relative overflow-hidden rounded-3xl border border-white/8 bg-[#111118]/90 p-5 backdrop-blur-xl sm:col-span-1">
							<div
								className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-3xl"
								style={{ background: "rgba(123,97,255,0.22)" }}
							/>
							<p className="relative text-xs uppercase tracking-[0.2em] text-[#6b6b7a]">
								Currently
							</p>
							<h3 className="relative mt-4 font-syne text-xl font-extrabold leading-tight">
								Building conversion-focused product experiences.
							</h3>
							<p className="relative mt-3 text-xs leading-relaxed text-[#a8a8b4]">
								Open to collaborations in SaaS, fintech, and creator tools. From
								early concept to launch-ready flows.
							</p>
							<Link
								href="#contact"
								className="relative mt-6 inline-flex items-center justify-center rounded-full bg-[#c6f135] px-5 py-2.5 font-syne text-xs font-bold uppercase tracking-[0.14em] text-[#0a0a0f] transition-all duration-200 hover:-translate-y-px hover:shadow-[0_0_26px_rgba(198,241,53,0.4)]"
							>
								Let us build
							</Link>
						</div>
					</aside>
				</div>
			</div>
		</section>
	);
};

export default AboutSection;
