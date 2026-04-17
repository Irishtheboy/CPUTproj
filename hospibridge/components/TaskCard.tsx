import Link from "next/link";
import { Task } from "@/lib/types";
import clsx from "clsx";

// Custom SVG icons — no generic lucide
function ScenarioIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 3.5A1.5 1.5 0 013.5 2h9A1.5 1.5 0 0114 3.5v7a1.5 1.5 0 01-1.5 1.5H9l-3 2v-2H3.5A1.5 1.5 0 012 10.5v-7z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M5 6h6M5 8.5h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}

function QuizIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M6.5 6.5C6.5 5.672 7.172 5 8 5s1.5.672 1.5 1.5c0 .667-.5 1.167-1 1.5S8 8.5 8 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="8" cy="11" r="0.75" fill="currentColor"/>
    </svg>
  );
}

function SimIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 13V8.5M6 13V6M9 13V9.5M12 13V4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M3 5.5L6 4l3 2 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const typeConfig: Record<string, { icon: React.ReactNode; label: string; iconColor: string; iconBg: string }> = {
  scenario:   { icon: <ScenarioIcon />, label: "Scenario",   iconColor: "text-[#1a3a7c]", iconBg: "bg-[#f0f4fb]" },
  quiz:       { icon: <QuizIcon />,     label: "Quiz",       iconColor: "text-[#8f520d]", iconBg: "bg-[#fdf8f0]" },
  simulation: { icon: <SimIcon />,      label: "Simulation", iconColor: "text-[#4a1a7c]", iconBg: "bg-[#f7f0fb]" },
};

const diffConfig: Record<string, { label: string; dot: string; text: string; bg: string; border: string }> = {
  easy:   { label: "Easy",   dot: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50",  border: "border-emerald-200" },
  medium: { label: "Medium", dot: "bg-amber-500",   text: "text-amber-700",   bg: "bg-amber-50",    border: "border-amber-200"   },
  hard:   { label: "Hard",   dot: "bg-red-500",     text: "text-red-700",     bg: "bg-red-50",      border: "border-red-200"     },
};

const timeMap: Record<string, string> = {
  quiz: "5–10 min",
  scenario: "10–15 min",
  simulation: "15–20 min",
};

interface TaskCardProps {
  task: Task;
  completed?: boolean;
}

export default function TaskCard({ task, completed }: TaskCardProps) {
  const type = typeConfig[task.type] ?? typeConfig.scenario;
  const diff = diffConfig[task.difficulty] ?? diffConfig.easy;

  return (
    <div
      className={clsx(
        "group relative bg-white rounded-2xl border flex flex-col overflow-hidden transition-all duration-200",
        completed
          ? "border-[#e2e6ed] opacity-75"
          : "border-[#e2e6ed] hover:border-[#c8d0db] hover:shadow-[0_8px_32px_-8px_rgba(13,20,32,0.12)] hover:-translate-y-0.5"
      )}
    >
      {/* Completed ribbon */}
      {completed && (
        <div className="absolute top-3 right-3 z-10">
          <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
              <path d="M1.5 4.5L3.5 6.5L7.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Done
          </div>
        </div>
      )}

      <div className="p-5 flex flex-col gap-3.5 flex-1">
        {/* Type + difficulty row */}
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${type.iconBg} ${type.iconColor}`}>
            {type.icon}
            <span className="text-[11px] font-semibold">{type.label}</span>
          </div>
          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${diff.bg} ${diff.border} ${diff.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${diff.dot}`} />
            {diff.label}
          </span>
        </div>

        {/* Title + desc */}
        <div className="flex-1">
          <h3 className="font-bold text-[#0d1420] text-[13.5px] leading-snug mb-1.5 tracking-tight">
            {task.title}
          </h3>
          <p className="text-[12px] text-[#5f6b7c] line-clamp-3 leading-relaxed">
            {task.description}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#f0f2f5]">
          <div className="flex items-center gap-1.5 text-[11px] text-[#8e9aaa]">
            {/* Clock icon */}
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
                  ? "bg-[#f0f2f5] text-[#5f6b7c] hover:bg-[#e2e6ed]"
                  : "bg-[#0d1420] text-white hover:bg-[#1a2232] shadow-sm"
              )}
            >
              {completed ? "View Result" : "Start Task"}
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
