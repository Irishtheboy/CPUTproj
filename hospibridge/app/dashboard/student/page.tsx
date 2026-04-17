"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { getTasks, getUserSubmissions, seedTasks } from "@/lib/firestore";
import { Task, Submission } from "@/lib/types";
import TaskCard from "@/components/TaskCard";
import SkillBadge from "@/components/SkillBadge";
import Link from "next/link";

function getHospitalityLevel(tasksCompleted: number) {
  if (tasksCompleted >= 15) return { label: "Director",     next: 20, icon: "👑", color: "text-[#D4AF37]",  bg: "bg-[#fdfaf0] border-[#D4AF37]",   xpColor: "bg-[#D4AF37]" };
  if (tasksCompleted >= 10) return { label: "Manager",      next: 15, icon: "🏆", color: "text-[#0F172A]",  bg: "bg-[#e8e2d0] border-[#0F172A]",   xpColor: "bg-[#0F172A]" };
  if (tasksCompleted >= 6)  return { label: "Supervisor",   next: 10, icon: "⭐", color: "text-[#0d9488]",  bg: "bg-[#f0fdfb] border-[#14B8A6]",   xpColor: "bg-[#14B8A6]" };
  if (tasksCompleted >= 3)  return { label: "Junior Staff", next: 6,  icon: "🎖️", color: "text-[#1a2d6e]",  bg: "bg-[#f0f4fb] border-[#1a2d6e]",   xpColor: "bg-[#1a2d6e]" };
  return                           { label: "Trainee",      next: 3,  icon: "🌱", color: "text-[#64748b]",  bg: "bg-[#f8f9fb] border-[#94a3b8]",   xpColor: "bg-[#94a3b8]" };
}

function getBadges(submissions: Submission[]) {
  const badges = [];
  if (submissions.length >= 1)  badges.push({ icon: "🎯", label: "First Steps",           desc: "Completed your first scenario" });
  if (submissions.length >= 5)  badges.push({ icon: "🏆", label: "Customer Service Pro",  desc: "5 scenarios completed" });
  if (submissions.length >= 10) badges.push({ icon: "⚡", label: "Crisis Handler",         desc: "10 scenarios completed" });
  if (submissions.some((s) => (s.aiScore ?? 0) >= 90)) badges.push({ icon: "⭐", label: "5-Star Communicator", desc: "Scored 90+ on a scenario" });
  if (submissions.some((s) => (s.aiScore ?? 0) >= 80)) badges.push({ icon: "💎", label: "Excellence Award",    desc: "Scored 80+ on a scenario" });
  return badges;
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
          <div className="w-12 h-12 rounded-2xl bg-[#0F172A] animate-pulse border border-[#D4AF37]/20" />
          <p className="text-[13px] text-[#64748b]">Preparing your training environment…</p>
        </div>
      </div>
    );
  }

  const completedIds = new Set(submissions.map((s) => s.taskId));
  const avgScore = submissions.length > 0
    ? Math.round(submissions.reduce((a, s) => a + (s.aiScore ?? 0), 0) / submissions.length) : 0;
  const allSkills = [...new Set(submissions.flatMap((s) => s.skillsExtracted ?? []))];
  const level = getHospitalityLevel(submissions.length);
  const badges = getBadges(submissions);
  const xpPct = Math.min(100, Math.round((submissions.length / level.next) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* ── Welcome banner ── */}
      <div className="relative bg-[#0F172A] rounded-2xl p-6 md:p-8 mb-7 overflow-hidden border border-[#D4AF37]/10">
        <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#D4AF37]/6 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-[200px] h-[200px] bg-[#14B8A6]/6 rounded-full blur-[60px]" />
        <div className="absolute inset-0 dot-grid opacity-[0.04]" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#D4AF37] text-sm">🏨</span>
              <span className="label-xs text-white/40">Training Hub</span>
            </div>
            <h1 className="text-[26px] md:text-[32px] font-black text-white tracking-tight serif">
              Welcome back, {userProfile.name.split(" ")[0]} 👋
            </h1>
            <p className="mt-1.5 text-white/40 text-[13px]">
              {submissions.length === 0
                ? "No scenarios yet — your first opportunity is waiting! 🏨"
                : `You've completed ${submissions.length} scenario${submissions.length !== 1 ? "s" : ""}. Keep going, future hospitality leader!`}
            </p>

            {/* XP bar */}
            <div className="mt-5 max-w-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="flex items-center gap-1.5 text-[12px] text-white/50">
                  <span>{level.icon}</span>
                  <span className="font-semibold text-white/70">{level.label}</span>
                </span>
                <span className="text-[11px] text-white/30">{submissions.length}/{level.next} XP to next level</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full ${level.xpColor} rounded-full transition-all duration-1000`}
                  style={{ width: `${xpPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <span className={`px-3 py-1.5 rounded-xl text-[12px] font-bold border ${level.bg} ${level.color}`}>
              {level.icon} {level.label}
            </span>
            <Link href="/profile">
              <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/25 text-[#D4AF37] font-semibold rounded-xl transition-all text-[13px]">
                My Portfolio
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6.5 3L9.5 6l-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        {[
          { label: "Scenarios Done",  value: submissions.length,                                    sub: `of ${tasks.length} available`,          accent: "#D4AF37",  emoji: "🎭" },
          { label: "Avg AI Score",    value: submissions.length > 0 ? `${avgScore}/100` : "—",     sub: submissions.length > 0 ? "across all scenarios" : "complete a scenario", accent: "#1a2d6e",  emoji: "🤖" },
          { label: "Skills Verified", value: allSkills.length,                                     sub: "by AI evaluation",                      accent: "#0d9488",  emoji: "✅" },
          { label: "Current Level",   value: level.label,                                          sub: `${level.icon} ${xpPct}% to next level`, accent: "#7c3aed",  emoji: level.icon },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-5 flex items-center gap-4 card-lift" style={{ borderLeftColor: stat.accent, borderLeftWidth: 3 }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl" style={{ background: `${stat.accent}12` }}>
              {stat.emoji}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-[#64748b] font-medium truncate">{stat.label}</p>
              <p className="text-[18px] font-black text-[#0F172A] tracking-tight leading-tight">{stat.value}</p>
              <p className="text-[10px] text-[#94a3b8] truncate">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Badges ── */}
      {badges.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-5 mb-7">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">🎖️</span>
            <h2 className="text-[13px] font-bold text-[#0F172A] tracking-tight">Earned Badges</h2>
            <span className="ml-auto label-xs text-[#64748b] bg-[#FAF7F0] border border-[#e8e2d0] px-2 py-0.5 rounded-full">{badges.length} badges</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {badges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2 bg-[#FAF7F0] border border-[#e8e2d0] rounded-xl px-3 py-2 hover:border-[#D4AF37]/40 transition-colors">
                <span className="text-xl">{badge.icon}</span>
                <div>
                  <p className="text-[12px] font-bold text-[#0F172A]">{badge.label}</p>
                  <p className="text-[10px] text-[#64748b]">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Skills ── */}
      {allSkills.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-5 mb-7">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">✅</span>
            <h2 className="text-[13px] font-bold text-[#0F172A] tracking-tight">AI-Verified Skills</h2>
            <span className="ml-auto label-xs text-[#64748b] bg-[#FAF7F0] border border-[#e8e2d0] px-2 py-0.5 rounded-full">{allSkills.length} skills</span>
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
            <span className="text-base">🎭</span>
            <h2 className="text-[15px] font-bold text-[#0F172A] tracking-tight serif">Available Scenarios</h2>
          </div>
          <span className="label-xs text-[#64748b] bg-white border border-[#e8e2d0] px-2.5 py-1 rounded-full shadow-sm">
            {tasks.length - completedIds.size} remaining
          </span>
        </div>

        {dataLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <div key={i} className="bg-white rounded-2xl border border-[#e8e2d0] h-52 skeleton" />)}
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#e8e2d0]">
            <span className="text-5xl block mb-4">🏨</span>
            <p className="text-[#0F172A] font-bold text-[15px] mb-1">No scenarios yet — your first opportunity is waiting!</p>
            <p className="text-[#64748b] text-[13px]">Scenarios will appear here once they&apos;re available.</p>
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
