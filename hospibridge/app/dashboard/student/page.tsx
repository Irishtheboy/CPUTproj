"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { getTasks, getUserSubmissions, seedTasks } from "@/lib/firestore";
import { Task, Submission } from "@/lib/types";
import TaskCard from "@/components/TaskCard";
import SkillBadge from "@/components/SkillBadge";
import Link from "next/link";

function getLevel(score: number) {
  if (score >= 80) return { label: "Expert",       color: "text-[#4a1a7c]", bg: "bg-[#f7f0fb] border-[#d4b8f5]" };
  if (score >= 60) return { label: "Advanced",     color: "text-[#1a3a7c]", bg: "bg-[#f0f4fb] border-[#b8cdf5]" };
  if (score >= 40) return { label: "Intermediate", color: "text-[#1a5c45]", bg: "bg-[#f0f7f4] border-[#b8ddd0]" };
  if (score >= 20) return { label: "Beginner",     color: "text-[#8f520d]", bg: "bg-[#fdf8f0] border-[#f5d99f]" };
  return               { label: "Newcomer",     color: "text-[#5f6b7c]", bg: "bg-[#f0f2f5] border-[#e2e6ed]" };
}

export default function StudentDashboard() {
  const { userProfile, loading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && !userProfile) { router.push("/auth/login"); return; }
    if (!loading && userProfile?.role === "employer") { router.push("/dashboard/employer"); return; }
  }, [loading, userProfile, router]);

  useEffect(() => {
    if (!userProfile) return;
    const load = async () => {
      await seedTasks();
      const [t, s] = await Promise.all([getTasks(), getUserSubmissions(userProfile.id)]);
      setTasks(t); setSubmissions(s); setDataLoading(false);
    };
    load();
  }, [userProfile]);

  if (loading || !userProfile) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#0d1420] animate-pulse" />
          <p className="text-[13px] text-[#8e9aaa]">Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  const completedIds = new Set(submissions.map((s) => s.taskId));
  const avgScore = submissions.length > 0
    ? Math.round(submissions.reduce((a, s) => a + (s.aiScore ?? 0), 0) / submissions.length) : 0;
  const allSkills = [...new Set(submissions.flatMap((s) => s.skillsExtracted ?? []))];
  const level = getLevel(avgScore);
  const pct = Math.min(100, (submissions.length / Math.max(tasks.length, 1)) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* ── Welcome banner ── */}
      <div className="relative bg-[#0d1420] rounded-2xl p-6 md:p-8 mb-7 overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#d4891a]/8 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-1/3 w-[200px] h-[200px] bg-[#1a3a7c]/10 rounded-full blur-[60px]" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-[#d4891a]">
                <path d="M6.5 1l1.18 2.39 2.64.38-1.91 1.86.45 2.63L6.5 6.6 4.14 7.76l.45-2.63L2.68 3.27l2.64-.38L6.5 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
              </svg>
              <span className="label-xs text-white/40">Student Dashboard</span>
            </div>
            <h1 className="text-[26px] md:text-[32px] font-black text-white tracking-tight">
              Welcome back, {userProfile.name.split(" ")[0]} 👋
            </h1>
            <p className="mt-1.5 text-white/40 text-[13px]">
              {submissions.length === 0
                ? "Complete your first challenge to start building your verified profile."
                : `You've completed ${submissions.length} task${submissions.length !== 1 ? "s" : ""}. Keep going!`}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className={`px-3 py-1.5 rounded-xl text-[12px] font-bold border ${level.bg} ${level.color}`}>
              {level.label}
            </span>
            <Link href="/profile">
              <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/8 hover:bg-white/14 border border-white/12 text-white font-semibold rounded-xl transition-all text-[13px]">
                View Profile
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6.5 3L9.5 6l-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </Link>
          </div>
        </div>
        {tasks.length > 0 && (
          <div className="relative z-10 mt-6">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-white/30">Challenge progress</span>
              <span className="text-[11px] text-white/50 font-semibold">{submissions.length}/{tasks.length} completed</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-[#d4891a] rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        {[
          { label: "Tasks Completed", value: submissions.length,                                    sub: `of ${tasks.length} available`, accent: "#d4891a",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.4"/><path d="M5.5 9l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg> },
          { label: "Avg AI Score",    value: submissions.length > 0 ? `${avgScore}/100` : "—",     sub: submissions.length > 0 ? "across all tasks" : "complete a task", accent: "#1a3a7c",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l1.8 3.6 4 .58-2.9 2.83.68 3.99L9 11.1l-3.58 1.9.68-3.99L3.2 6.18l4-.58L9 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg> },
          { label: "Skills Verified", value: allSkills.length,                                     sub: "by AI evaluation", accent: "#1a5c45",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l1.8 3.6 4 .58-2.9 2.83.68 3.99L9 11.1l-3.58 1.9.68-3.99L3.2 6.18l4-.58L9 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><path d="M6.5 9l2 2 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg> },
          { label: "Experience Level",value: level.label,                                          sub: avgScore > 0 ? `${avgScore} avg score` : "start earning XP", accent: "#4a1a7c",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 14V10M6.5 14V7M10 14V9M13.5 14V4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg> },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-5 flex items-center gap-4" style={{ borderLeftColor: stat.accent, borderLeftWidth: 3 }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${stat.accent}12`, color: stat.accent }}>
              {stat.icon}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-[#8e9aaa] font-medium truncate">{stat.label}</p>
              <p className="text-[20px] font-black text-[#0d1420] tracking-tight leading-tight">{stat.value}</p>
              <p className="text-[10px] text-[#c8d0db] truncate">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Skills ── */}
      {allSkills.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-5 mb-7">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg bg-[#fdf8f0] flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-[#d4891a]">
                <path d="M6.5 1l1.18 2.39 2.64.38-1.91 1.86.45 2.63L6.5 6.6 4.14 7.76l.45-2.63L2.68 3.27l2.64-.38L6.5 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="text-[13px] font-bold text-[#0d1420] tracking-tight">Your Verified Skills</h2>
            <span className="ml-auto label-xs text-[#8e9aaa] bg-[#f0f2f5] px-2 py-0.5 rounded-full">{allSkills.length} skills</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {allSkills.map((skill, i) => <SkillBadge key={skill} skill={skill} index={i} />)}
          </div>
        </div>
      )}

      {/* ── Task feed ── */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#f0f2f5] flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-[#3d4a5c]">
                <rect x="1.5" y="1.5" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M4 6.5l2 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="text-[15px] font-bold text-[#0d1420] tracking-tight">Available Challenges</h2>
          </div>
          <span className="label-xs text-[#8e9aaa] bg-white border border-[#e2e6ed] px-2.5 py-1 rounded-full shadow-sm">
            {tasks.length - completedIds.size} remaining
          </span>
        </div>

        {dataLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <div key={i} className="bg-white rounded-2xl border border-[#e2e6ed] h-52 skeleton" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => <TaskCard key={task.id} task={task} completed={completedIds.has(task.id)} />)}
          </div>
        )}
      </div>
    </div>
  );
}
