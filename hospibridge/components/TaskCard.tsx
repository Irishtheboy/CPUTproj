import Link from "next/link";
import { Task } from "@/lib/types";
import clsx from "clsx";

const typeConfig: Record<string, { emoji: string; label: string; color: string; bg: string; border: string }> = {
  scenario:   { emoji: "🎭", label: "Scenario",   color: "text-[#1a2d6e]", bg: "bg-[#f0f4fb]", border: "border-[#b0bade]" },
  quiz:       { emoji: "📋", label: "Quiz",       color: "text-[#7a5f0c]", bg: "bg-[#fdfaf0]", border: "border-[#f5e49a]" },
  simulation: { emoji: "📊", label: "Simulation", color: "text-[#7c3aed]", bg: "bg-[#f5f3ff]", border: "border-[#ddd6fe]" },
};

const diffConfig: Record<string, { label: string; text: string; bg: string; border: string; dot: string }> = {
  easy:   { label: "Easy",   dot: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50",  border: "border-emerald-200" },
  medium: { label: "Medium", dot: "bg-amber-500",   text: "text-amber-700",   bg: "bg-amber-50",    border: "border-amber-200"   },
  hard:   { label: "Hard",   dot: "bg-red-500",     text: "text-red-700",     bg: "bg-red-50",      border: "border-red-200"     },
};

const timeMap: Record<string, string> = {
  quiz: "5–10 min",
  scenario: "10–15 min",
  simulation: "15–20 min",
};

// Guest mood per task type
const moodMap: Record<string, { emoji: string; label: string }> = {
  scenario:   { emoji: "😡", label: "Frustrated guest" },
  quiz:       { emoji: "📋", label: "Knowledge check" },
  simulation: { emoji: "😐", label: "Expectant client" },
};

interface TaskCardProps {
  task: Task;
  completed?: boolean;
}

export default function TaskCard({ task, completed }: TaskCardProps) {
  const type = typeConfig[task.type] ?? typeConfig.scenario;
  const diff = diffConfig[task.difficulty] ?? diffConfig.easy;
  const mood = moodMap[task.type] ?? moodMap.scenario;

  return (
    <div
      className={clsx(
        "group relative bg-[#fdfbf7] rounded-2xl border flex flex-col overflow-hidden transition-all duration-200",
        completed
          ? "border-[#e8e2d0] opacity-80"
          : "border-[#e8e2d0] hover:border-[#D4AF37]/40 hover:shadow-[0_8px_32px_-8px_rgba(212,175,55,0.15)] hover:-translate-y-1"
      )}
    >
      {/* Completed ribbon */}
      {completed && (
        <div className="absolute top-3 right-3 z-10">
          <div className="flex items-center gap-1 bg-[#fdfaf0] border border-[#D4AF37]/30 text-[#7a5f0c] text-[10px] font-bold px-2 py-0.5 rounded-full">
            ✅ Done
          </div>
        </div>
      )}

      <div className="p-5 flex flex-col gap-3.5 flex-1">
        {/* Type + difficulty row */}
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${type.bg} ${type.color} border ${type.border}`}>
            <span className="text-sm">{type.emoji}</span>
            <span className="text-[11px] font-semibold">{type.label}</span>
          </div>
          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${diff.bg} ${diff.border} ${diff.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${diff.dot}`} />
            {diff.label}
          </span>
        </div>

        {/* Guest mood indicator for scenarios */}
        {task.type === "scenario" && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-3 py-1.5">
            <span className="text-base">{mood.emoji}</span>
            <span className="text-[11px] text-red-600 font-medium">{mood.label}</span>
          </div>
        )}

        {/* Title + desc */}
        <div className="flex-1">
          <h3 className="font-bold text-[#0F172A] text-[13.5px] leading-snug mb-1.5 tracking-tight serif">
            {task.title}
          </h3>
          <p className="text-[12px] text-[#64748b] line-clamp-3 leading-relaxed">
            {task.description}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#e8e2d0]">
          <div className="flex items-center gap-1.5 text-[11px] text-[#94a3b8]">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1.1"/>
              <path d="M5.5 3v2.5l1.5 1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
            </svg>
            {timeMap[task.type] ?? "10–15 min"}
          </div>

          <Link href={`/tasks/${task.id}`}>
            <button
              className={clsx(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all",
                completed
                  ? "bg-[#FAF7F0] text-[#64748b] hover:bg-[#e8e2d0] border border-[#e8e2d0]"
                  : "bg-[#D4AF37] text-[#0F172A] hover:bg-[#b8941e] shadow-sm shadow-[#D4AF37]/20"
              )}
            >
              {completed ? "View Result" : "Start Scenario"}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5h6M5.5 2.5L8 5l-2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
