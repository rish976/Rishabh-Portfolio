import Image from "next/image";

const projects = [
	{
		title: "Global Cargo Shipping Website",
		category: "Health & Wellness",
		summary:
			"Modern logistics platform designed for seamless cargo booking, shipment tracking, and global freight management.",
		image: "/cargo-img.jpeg",
		figmaLink:
			"https://www.figma.com/design/DPV2q4yNzROijbgWJzFDiZ/Rishabh-Project?node-id=1942-2&t=Ncmj087hDlbP6IYe-1",
	},
	{
		title: "Interior Design Mobile Application",
		category: "SaaS Experience",
		summary:
			"A modern mobile app that helps users discover, visualize, and transform interior spaces with ease.",
		image: "/app-design-img.jpeg",
		figmaLink:
			"https://www.figma.com/design/HkkepEqa75IMotMYYqlXfo/Rishabh-jha-Assignment?node-id=504-116&t=0ZNVpgmSB0Qd9pTN-1",
	},
	{
		title: "Legal Docs Stamping, Signature & Court Verification website design",
		category: "SaaS Experience",
		summary:
			"A secure LegalTech platform for digital stamping, eSignatures, and court verification with a seamless user experience.",
		image: "/e-stamp-img.jpeg",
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
									<p className="mt-2 text-sm leading-relaxed text-[#a4a4b3] sm:text-[0.82rem]">
										{project.summary}
									</p>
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
					<div className="group overflow-hidden rounded-3xl border border-white/8 bg-[#111118]/90 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#c6f135]/35 hover:shadow-[0_0_45px_rgba(198,241,53,0.12)]">
						<div className="relative h-52 overflow-hidden sm:h-56">
							<Image
								src="/shoes-poster.jpeg"
								alt="poster"
								fill
								unoptimized
								sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
								className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
							/>
							<div className="absolute inset-0 bg-linear-to-t from-[#0a0a0f]/90 via-[#0a0a0f]/25 to-transparent" />
							<p className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0a0a0f]/55 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-[#c6f135]">
								Media Post
							</p>
						</div>

						<div className="space-y-4 p-5 sm:p-6">
							<div>
								<h3 className="font-syne text-xl font-extrabold tracking-tight">
									Photoshop Design For Social Media Post
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-[#a4a4b3] sm:text-[0.82rem]">
									A bold promotional banner highlighting new arrivals with an
									eye-catching 40% discount offer to boost engagement and sales.
								</p>
							</div>
						</div>
					</div>
				</div>

				<div className="grid gap-6 md:grid-cols-2 mt-8">
					<div className="relative h-52 overflow-hidden sm:h-72 rounded-3xl">
						<Image
							src="/burger.jpeg"
							alt="poster"
							fill
							unoptimized
							sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
							className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
						/>
						<div className="absolute inset-0 bg-linear-to-t from-[#0a0a0f]/90 via-[#0a0a0f]/25 to-transparent" />
						<p className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0a0a0f]/55 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-[#c6f135]">
							Media Post
						</p>
					</div>
					<div className="relative h-52 overflow-hidden sm:h-72 rounded-3xl">
						<Image
							src="/stak-byte-img.jpeg"
							alt="poster"
							fill
							unoptimized
							sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
							className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
						/>
						<div className="absolute inset-0 bg-linear-to-t from-[#0a0a0f]/90 via-[#0a0a0f]/25 to-transparent" />
						<p className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0a0a0f]/55 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-[#c6f135]">
							Logo
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default WorkSection;
