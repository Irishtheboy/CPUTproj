"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { getUserSubmissions, getTasks } from "@/lib/firestore";
import { Submission, Task } from "@/lib/types";
import SkillBadge from "@/components/SkillBadge";

function getLevel(score: number) {
  if (score >= 80) return { label: "Expert",       color: "text-[#4a1a7c]", bg: "bg-[#f7f0fb] border-[#d4b8f5]" };
  if (score >= 60) return { label: "Advanced",     color: "text-[#1a3a7c]", bg: "bg-[#f0f4fb] border-[#b8cdf5]" };
  if (score >= 40) return { label: "Intermediate", color: "text-[#1a5c45]", bg: "bg-[#f0f7f4] border-[#b8ddd0]" };
  if (score >= 20) return { label: "Beginner",     color: "text-[#8f520d]", bg: "bg-[#fdf8f0] border-[#f5d99f]" };
  return               { label: "Newcomer",     color: "text-[#5f6b7c]", bg: "bg-[#f0f2f5] border-[#e2e6ed]" };
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 80 ? "bg-emerald-500" : score >= 60 ? "bg-[#d4891a]" : score >= 40 ? "bg-amber-400" : "bg-red-400";
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 bg-[#f0f2f5] rounded-full h-1.5">
        <div className={`h-1.5 rounded-full transition-all duration-500 ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-[12px] font-bold text-[#3d4a5c] w-12 text-right">{score}/100</span>
    </div>
  );
}

const typeIcons: Record<string, React.ReactNode> = {
  scenario: (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-[#1a3a7c]">
      <path d="M1.5 2.5A1.5 1.5 0 013 1h7a1.5 1.5 0 011.5 1.5v6A1.5 1.5 0 0110 10H7.5L5 12v-2H3A1.5 1.5 0 011.5 8.5v-6z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/>
    </svg>
  ),
  quiz: (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-[#8f520d]">
      <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1.1"/>
      <path d="M5 5.5C5 4.672 5.672 4 6.5 4S8 4.672 8 5.5c0 .667-.5 1.167-1 1.5S6.5 7.5 6.5 8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
      <circle cx="6.5" cy="9.5" r=".6" fill="currentColor"/>
    </svg>
  ),
  simulation: (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-[#4a1a7c]">
      <path d="M2 11V8M4.5 11V5.5M7 11V7M9.5 11V3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
    </svg>
  ),
};

const diffConfig: Record<string, { label: string; dot: string; text: string; bg: string; border: string }> = {
  easy:   { label: "Easy",   dot: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50",  border: "border-emerald-200" },
  medium: { label: "Medium", dot: "bg-amber-500",   text: "text-amber-700",   bg: "bg-amber-50",    border: "border-amber-200"   },
  hard:   { label: "Hard",   dot: "bg-red-500",     text: "text-red-700",     bg: "bg-red-50",      border: "border-red-200"     },
};

export default function ProfilePage() {
  const { userProfile, loading } = useAuth();
  const router = useRouter();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [tasks, setTasks] = useState<Map<string, Task>>(new Map());
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => { if (!loading && !userProfile) router.push("/auth/login"); }, [loading, userProfile, router]);

  useEffect(() => {
    if (!userProfile) return;
    const load = async () => {
      const [subs, allTasks] = await Promise.all([getUserSubmissions(userProfile.id), getTasks()]);
      setSubmissions(subs);
      setTasks(new Map(allTasks.map((t) => [t.id, t])));
      setDataLoading(false);
    };
    load();
  }, [userProfile]);

  if (loading || !userProfile) {
    return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 rounded-2xl bg-[#0d1420] animate-pulse" /></div>;
  }

  const allSkills = [...new Set(submissions.flatMap((s) => s.skillsExtracted ?? []))];
  const avgScore = submissions.length > 0 ? Math.round(submissions.reduce((a, s) => a + (s.aiScore ?? 0), 0) / submissions.length) : 0;
  const bestScore = submissions.length > 0 ? Math.max(...submissions.map((s) => s.aiScore ?? 0)) : 0;
  const level = getLevel(avgScore);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

      {/* Profile header */}
      <div className="relative bg-[#0d1420] rounded-2xl p-7 text-white mb-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#d4891a]/8 rounded-full blur-[80px]" />
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#d4891a] flex items-center justify-center text-[26px] font-black text-white flex-shrink-0">
            {userProfile.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-[22px] font-black tracking-tight">{userProfile.name}</h1>
            <p className="text-white/40 text-[13px] mt-0.5">{userProfile.email}</p>
            <div className="flex items-center gap-2.5 mt-2.5">
              <span className={`label-xs px-2.5 py-1 rounded-full border ${level.bg} ${level.color}`}>{level.label}</span>
              <span className="text-white/30 text-[12px] capitalize">{userProfile.role}</span>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-[36px] font-black tracking-tight text-brand-gradient">{submissions.length > 0 ? avgScore : "—"}</p>
            <p className="text-white/30 text-[12px]">Avg Score</p>
          </div>
        </div>
      </div>

      {/* Mini stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Tasks Done",     value: submissions.length, accent: "#d4891a",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.4"/><path d="M5.5 9l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg> },
          { label: "Skills Verified",value: allSkills.length,   accent: "#1a5c45",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l1.8 3.6 4 .58-2.9 2.83.68 3.99L9 11.1l-3.58 1.9.68-3.99L3.2 6.18l4-.58L9 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><path d="M6.5 9l2 2 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg> },
          { label: "Best Score",     value: submissions.length > 0 ? bestScore : "—", accent: "#1a3a7c",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l1.8 3.6 4 .58-2.9 2.83.68 3.99L9 11.1l-3.58 1.9.68-3.99L3.2 6.18l4-.58L9 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg> },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-5 flex items-center gap-4" style={{ borderLeftColor: s.accent, borderLeftWidth: 3 }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${s.accent}12`, color: s.accent }}>{s.icon}</div>
            <div>
              <p className="text-[11px] text-[#8e9aaa] font-medium">{s.label}</p>
              <p className="text-[22px] font-black text-[#0d1420] tracking-tight">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      {allSkills.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="text-[#d4891a]">
              <path d="M7.5 1l1.6 3.24 3.57.52-2.58 2.52.61 3.56L7.5 9.1 4.3 10.84l.61-3.56L2.33 4.76l3.57-.52L7.5 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
            </svg>
            <h2 className="text-[14px] font-bold text-[#0d1420] tracking-tight">Verified Skills</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {allSkills.map((skill, i) => <SkillBadge key={skill} skill={skill} index={i} />)}
          </div>
        </div>
      )}

      {/* Task history */}
      <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="text-[#d4891a]">
            <path d="M2.5 12V9M5 12V6M7.5 12V8M10 12V4M12.5 12V2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <h2 className="text-[14px] font-bold text-[#0d1420] tracking-tight">Task Performance</h2>
        </div>

        {dataLoading ? (
          <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-16 rounded-xl skeleton" />)}</div>
        ) : submissions.length === 0 ? (
          <div className="text-center py-10">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mx-auto mb-3 text-[#e2e6ed]">
              <rect x="4" y="4" width="32" height="32" rx="6" stroke="currentColor" strokeWidth="2"/>
              <path d="M13 20l5 5 9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="text-[#8e9aaa] text-[13px]">No tasks completed yet. Start a challenge to build your profile!</p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {submissions.map((sub) => {
              const task = tasks.get(sub.taskId);
              const diff = task ? (diffConfig[task.difficulty] ?? diffConfig.easy) : null;
              return (
                <div key={sub.id} className="border border-[#f0f2f5] rounded-xl p-4">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      {task && typeIcons[task.type]}
                      <span className="font-bold text-[#0d1420] text-[13px] tracking-tight">{task?.title ?? "Unknown Task"}</span>
                    </div>
                    {diff && (
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${diff.bg} ${diff.border} ${diff.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${diff.dot}`} />{diff.label}
                      </span>
                    )}
                  </div>
                  {sub.aiScore !== undefined && <ScoreBar score={sub.aiScore} />}
                  {sub.feedback && <p className="mt-2 text-[12px] text-[#8e9aaa] line-clamp-2">{sub.feedback}</p>}
                  {sub.skillsExtracted && sub.skillsExtracted.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {sub.skillsExtracted.map((s, i) => <SkillBadge key={s} skill={s} index={i} />)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
