"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { getAllStudents, getUserSubmissions } from "@/lib/firestore";
import { User } from "@/lib/types";
import SkillBadge from "@/components/SkillBadge";

function getLevel(score: number) {
  if (score >= 80) return { label: "Expert",       color: "text-[#4a1a7c]", bg: "bg-[#f7f0fb] border-[#d4b8f5]" };
  if (score >= 60) return { label: "Advanced",     color: "text-[#1a3a7c]", bg: "bg-[#f0f4fb] border-[#b8cdf5]" };
  if (score >= 40) return { label: "Intermediate", color: "text-[#1a5c45]", bg: "bg-[#f0f7f4] border-[#b8ddd0]" };
  if (score >= 20) return { label: "Beginner",     color: "text-[#8f520d]", bg: "bg-[#fdf8f0] border-[#f5d99f]" };
  return               { label: "Newcomer",     color: "text-[#5f6b7c]", bg: "bg-[#f0f2f5] border-[#e2e6ed]" };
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
    return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 rounded-2xl bg-[#0d1420] animate-pulse" /></div>;
  }

  const totalTasks = students.reduce((a, s) => a + s.tasksCompleted, 0);
  const avgAll = students.length > 0 ? Math.round(students.reduce((a, s) => a + s.avgScore, 0) / students.length) : 0;
  const active = students.filter((s) => s.tasksCompleted > 0).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[28px] font-black text-[#0d1420] tracking-tight">Employer Dashboard</h1>
        <p className="mt-1 text-[#8e9aaa] text-[13px]">Browse verified student profiles and find the right talent.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Students",    value: students.length, accent: "#d4891a",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="7" cy="6" r="3" stroke="currentColor" strokeWidth="1.4"/><path d="M1.5 15c0-3.038 2.462-5.5 5.5-5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="13" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.3"/><path d="M10 15c0-2.485 1.343-4.5 3-4.5s3 2.015 3 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
          { label: "Tasks Completed",   value: totalTasks,      accent: "#1a5c45",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.4"/><path d="M5.5 9l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg> },
          { label: "Platform Avg Score",value: avgAll > 0 ? `${avgAll}/100` : "—", accent: "#1a3a7c",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l1.8 3.6 4 .58-2.9 2.83.68 3.99L9 11.1l-3.58 1.9.68-3.99L3.2 6.18l4-.58L9 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg> },
          { label: "Active Students",   value: active,          accent: "#4a1a7c",
            icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 14V10M6.5 14V7M10 14V9M13.5 14V4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg> },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-5 flex items-center gap-4" style={{ borderLeftColor: s.accent, borderLeftWidth: 3 }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${s.accent}12`, color: s.accent }}>
              {s.icon}
            </div>
            <div>
              <p className="text-[11px] text-[#8e9aaa] font-medium">{s.label}</p>
              <p className="text-[20px] font-black text-[#0d1420] tracking-tight">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-4 mb-5">
        <div className="relative">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8e9aaa]">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search by name, email, or skill…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-[#e2e6ed] rounded-xl text-[13px] bg-[#f8f9fb] focus:bg-white focus:border-[#c8d0db] transition-all placeholder:text-[#c8d0db]"
          />
        </div>
      </div>

      {/* Student list */}
      <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#d4891a]">
            <path d="M8 1l1.6 3.24 3.57.52-2.58 2.52.61 3.56L8 9.1 4.8 10.84l.61-3.56L2.83 4.76l3.57-.52L8 1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
          </svg>
          <h2 className="text-[14px] font-bold text-[#0d1420] tracking-tight">Student Profiles</h2>
          <span className="ml-auto label-xs text-[#8e9aaa]">{filtered.length} results</span>
        </div>

        {dataLoading ? (
          <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-20 rounded-xl skeleton" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mx-auto mb-3 text-[#e2e6ed]">
              <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"/>
              <circle cx="20" cy="15" r="5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 34c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <p className="text-[#8e9aaa] text-[13px]">{query ? "No students match your search." : "No students registered yet."}</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((student) => {
              const lv = getLevel(student.avgScore);
              return (
                <div key={student.id} className="border border-[#f0f2f5] rounded-xl p-4 hover:border-[#e2e6ed] hover:shadow-sm transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0d1420] flex items-center justify-center font-black text-white text-sm flex-shrink-0">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-[#0d1420] text-[13px] tracking-tight">{student.name}</h3>
                        <span className={`label-xs px-2 py-0.5 rounded-full border ${lv.bg} ${lv.color}`}>{lv.label}</span>
                      </div>
                      <p className="text-[11px] text-[#8e9aaa] mb-2">{student.email}</p>
                      {student.allSkills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {student.allSkills.slice(0, 5).map((sk, i) => <SkillBadge key={sk} skill={sk} index={i} />)}
                          {student.allSkills.length > 5 && <span className="text-[11px] text-[#8e9aaa]">+{student.allSkills.length - 5} more</span>}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-5 text-center flex-shrink-0">
                      {[["Tasks", student.tasksCompleted], ["Avg Score", student.avgScore > 0 ? student.avgScore : "—"], ["Skills", student.allSkills.length]].map(([l, v]) => (
                        <div key={String(l)}>
                          <p className="text-[10px] text-[#8e9aaa] font-medium">{l}</p>
                          <p className="text-[17px] font-black text-[#0d1420] tracking-tight">{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
