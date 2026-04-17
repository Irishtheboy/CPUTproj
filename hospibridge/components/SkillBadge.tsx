// Refined skill badges — slate-based with single accent color per index
const palette = [
  { bg: "bg-[#fdf8f0]", border: "border-[#f5d99f]", text: "text-[#8f520d]" },
  { bg: "bg-[#f0f7f4]", border: "border-[#b8ddd0]", text: "text-[#1a5c45]" },
  { bg: "bg-[#f0f4fb]", border: "border-[#b8cdf5]", text: "text-[#1a3a7c]" },
  { bg: "bg-[#f7f0fb]", border: "border-[#d4b8f5]", text: "text-[#4a1a7c]" },
  { bg: "bg-[#f0f8fb]", border: "border-[#b8ddf5]", text: "text-[#1a4a6c]" },
  { bg: "bg-[#fbf0f4]", border: "border-[#f5b8cc]", text: "text-[#7c1a3a]" },
];

export default function SkillBadge({ skill, index = 0 }: { skill: string; index?: number }) {
  const c = palette[index % palette.length];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${c.bg} ${c.border} ${c.text} tracking-tight`}
    >
      <span className={`w-1 h-1 rounded-full flex-shrink-0 ${c.text.replace("text-", "bg-")}`} />
      {skill}
    </span>
  );
}
