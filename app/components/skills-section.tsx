const SkillSection = () => {
  const skills = [
    "Figma (Advanced)",
    "Canva & Inkscape",
    "Prototyping",
    "Balsamiq Cloud",
    "Html & CSS",
    "Javascript (Learning)",
  ];

  const displaySkills = [...skills, ...skills];

  return (
    <div className="marquee-container relative z-10 border-t border-b border-neutral-800 py-3 overflow-hidden bg-[#0d0d0d]">
      <div
        className="flex gap-12 whitespace-nowrap marquee-content"
        style={{
          animation: "marquee 50s linear infinite",
          width: "max-content",
        }}
      >
        {displaySkills.map((item) => (
          <span
            key={item}
            className="flex items-center gap-12 font-mono text-base text-neutral-300 uppercase tracking-widest"
          >
            {item}
            <span className="text-shadow-lime-800">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillSection;
