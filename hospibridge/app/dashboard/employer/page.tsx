"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { getAllStudents, getUserSubmissions } from "@/lib/firestore";
import { User } from "@/lib/types";
import SkillBadge from "@/components/SkillBadge";

function getHospitalityLevel(tasksCompleted: number) {
  if (tasksCompleted >= 15) return { label: "Director",     icon: "👑", color: "text-[#D4AF37]",  bg: "bg-[#fdfaf0] border-[#D4AF37]" };
  if (tasksCompleted >= 10) return { label: "Manager",      icon: "🏆", color: "text-[#0F172A]",  bg: "bg-[#e8e2d0] border-[#0F172A]" };
  if (tasksCompleted >= 6)  return { label: "Supervisor",   icon: "⭐", color: "text-[#0d9488]",  bg: "bg-[#f0fdfb] border-[#14B8A6]" };
  if (tasksCompleted >= 3)  return { label: "Junior Staff", icon: "🎖️", color: "text-[#1a2d6e]",  bg: "bg-[#f0f4fb] border-[#1a2d6e]" };
  return                           { label: "Trainee",      icon: "🌱", color: "text-[#64748b]",  bg: "bg-[#f8f9fb] border-[#94a3b8]" };
}

interface StudentWithStats extends User { tasksCompleted: number; avgScore: number; allSkills: string[]; }

export default function EmployerDashboard() {
  const { userProfile, loading } = useAuth();
  const router = useRouter();
  const [students, setStudents] = useState<StudentWithStats[]>([]);
  const [filtered, setFiltered] = useState<StudentWithStats[]>([]);
  const [query, setQuery] = useState("");
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && !userProfile) { router.push("/auth/login"); return; }
    if (!loading && userProfile?.role === "student") { router.push("/dashboard/student"); return; }
  }, [loading, userProfile, router]);

  useEffect(() => {
    const load = async () => {
      const all = await getAllStudents();
      const withStats = await Promise.all(all.map(async (s) => {
        const subs = await getUserSubmissions(s.id);
        const avgScore = subs.length > 0 ? Math.round(subs.reduce((a, x) => a + (x.aiScore ?? 0), 0) / subs.length) : 0;
        const allSkills = [...new Set(subs.flatMap((x) => x.skillsExtracted ?? []))];
        return { ...s, tasksCompleted: subs.length, avgScore, allSkills };
      }));
      withStats.sort((a, b) => b.avgScore - a.avgScore);
      setStudents(withStats); setFiltered(withStats); setDataLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    if (!query.trim()) { setFiltered(students); return; }
    const q = query.toLowerCase();
    setFiltered(students.filter((s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || s.allSkills.some((sk) => sk.toLowerCase().includes(q))));
  }, [query, students]);

  if (loading || !userProfile) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#0F172A] animate-pulse border border-[#D4AF37]/20" />
          <p className="text-[13px] text-[#64748b]">Loading talent pool…</p>
        </div>
      </div>
    );
  }

  const totalTasks = students.reduce((a, s) => a + s.tasksCompleted, 0);
  const avgAll = students.length > 0 ? Math.round(students.reduce((a, s) => a + s.avgScore, 0) / students.length) : 0;
  const topPerformers = students.filter((s) => s.avgScore >= 80).length;
  const active = students.filter((s) => s.tasksCompleted > 0).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="relative bg-[#0F172A] rounded-2xl p-6 md:p-8 mb-7 overflow-hidden border border-[#D4AF37]/10">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#D4AF37]/6 rounded-full blur-[100px]" />
        <div className="absolute inset-0 dot-grid opacity-[0.04]" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#D4AF37] text-sm">🏨</span>
            <span className="label-xs text-white/40">Employer Dashboard</span>
          </div>
          <h1 className="text-[26px] md:text-[32px] font-black text-white tracking-tight serif">Talent Discovery</h1>
          <p className="mt-1.5 text-white/40 text-[13px]">Find ready-to-hire hospitality professionals, verified by AI.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        {[
          { label: "Total Candidates",  value: students.length,                    sub: "registered students",          accent: "#D4AF37",  emoji: "👥" },
          { label: "Scenarios Done",    value: totalTasks,                         sub: "across all students",          accent: "#0d9488",  emoji: "🎭" },
          { label: "Platform Avg Score",value: avgAll > 0 ? `${avgAll}/100` : "—", sub: "AI evaluation average",        accent: "#1a2d6e",  emoji: "🤖" },
          { label: "Top Performers",    value: topPerformers,                      sub: "scored 80+ on scenarios",      accent: "#7c3aed",  emoji: "🏆" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-5 flex items-center gap-4 card-lift" style={{ borderLeftColor: s.accent, borderLeftWidth: 3 }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl" style={{ background: `${s.accent}12` }}>
              {s.emoji}
            </div>
            <div>
              <p className="text-[11px] text-[#64748b] font-medium">{s.label}</p>
              <p className="text-[20px] font-black text-[#0F172A] tracking-tight">{s.value}</p>
              <p className="text-[10px] text-[#94a3b8]">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-4 mb-5">
        <div className="relative">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search by name, email, or skill…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-[#e8e2d0] rounded-xl text-[13px] bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
          />
        </div>
      </div>

      {/* Student list */}
      <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-base">🌟</span>
          <h2 className="text-[14px] font-bold text-[#0F172A] tracking-tight serif">Candidate Profiles</h2>
          <span className="ml-auto label-xs text-[#64748b]">{filtered.length} results</span>
        </div>

        {dataLoading ? (
          <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-20 rounded-xl skeleton" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <span className="text-5xl block mb-3">🏨</span>
            <p className="text-[#64748b] text-[13px]">{query ? "No candidates match your search." : "No candidates registered yet — check back soon!"}</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((student) => {
              const lv = getHospitalityLevel(student.tasksCompleted);
              const isTopPerformer = student.avgScore >= 80;
              const isRisingStar = student.avgScore >= 60 && student.avgScore < 80;
              return (
                <div key={student.id} className="border border-[#e8e2d0] rounded-xl p-4 hover:border-[#D4AF37]/30 hover:shadow-sm transition-all bg-[#fdfbf7]">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0F172A] flex items-center justify-center font-black text-[#D4AF37] text-sm flex-shrink-0 border border-[#D4AF37]/20">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-bold text-[#0F172A] text-[13px] tracking-tight">{student.name}</h3>
                        <span className={`label-xs px-2 py-0.5 rounded-full border ${lv.bg} ${lv.color}`}>{lv.icon} {lv.label}</span>
                        {isTopPerformer && <span className="label-xs px-2 py-0.5 rounded-full bg-[#fdfaf0] border border-[#D4AF37]/40 text-[#7a5f0c]">🏆 Top Performer</span>}
                        {isRisingStar && <span className="label-xs px-2 py-0.5 rounded-full bg-[#f0fdfb] border border-[#14B8A6]/40 text-[#0d9488]">⭐ Rising Star</span>}
                      </div>
                      <p className="text-[11px] text-[#94a3b8] mb-2">{student.email}</p>
                      {student.allSkills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {student.allSkills.slice(0, 5).map((sk, i) => <SkillBadge key={sk} skill={sk} index={i} />)}
                          {student.allSkills.length > 5 && <span className="text-[11px] text-[#94a3b8]">+{student.allSkills.length - 5} more</span>}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-5 text-center flex-shrink-0">
                      {[["Scenarios", student.tasksCompleted], ["Avg Score", student.avgScore > 0 ? `${student.avgScore}/100` : "—"], ["Skills", student.allSkills.length]].map(([l, v]) => (
                        <div key={String(l)}>
                          <p className="text-[10px] text-[#94a3b8] font-medium">{l}</p>
                          <p className="text-[17px] font-black text-[#0F172A] tracking-tight">{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!dataLoading && filtered.length > 0 && active === 0 && (
          <p className="text-center text-[12px] text-[#94a3b8] mt-4">Students will appear here once they complete scenarios.</p>
        )}
      </div>
    </div>
  );
}
