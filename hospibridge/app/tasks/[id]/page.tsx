"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getTask, createSubmission, updateSubmission, getUserSubmissions } from "@/lib/firestore";
import { Task, Submission, AIEvaluation } from "@/lib/types";
import toast from "react-hot-toast";
import SkillBadge from "@/components/SkillBadge";
import Link from "next/link";
import clsx from "clsx";

function ScoreRing({ score }: { score: number }) {
  const pct = score / 100;
  const r = 44;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#d4891a" : score >= 40 ? "#f59e0b" : "#ef4444";
  const trackColor = score >= 80 ? "#d1fae5" : score >= 60 ? "#fdf8f0" : score >= 40 ? "#fef3c7" : "#fee2e2";

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-24 h-24">
        <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90">
          <circle cx="48" cy="48" r={r} fill="none" stroke={trackColor} strokeWidth="8" />
          <circle
            cx="48" cy="48" r={r} fill="none"
            stroke={color} strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[22px] font-black text-[#0d1420] tracking-tight">{score}</span>
        </div>
      </div>
      <span className="text-[11px] text-[#8e9aaa]">out of 100</span>
    </div>
  );
}

const typeConfig: Record<string, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
  scenario: {
    label: "Scenario", color: "text-[#1a3a7c]", bg: "bg-[#f0f4fb]",
    icon: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M2 3A1.5 1.5 0 013.5 1.5h8A1.5 1.5 0 0113 3v7a1.5 1.5 0 01-1.5 1.5H8.5l-2.5 2v-2H3.5A1.5 1.5 0 012 10V3z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M4.5 5.5h6M4.5 7.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
  },
  quiz: {
    label: "Quiz", color: "text-[#8f520d]", bg: "bg-[#fdf8f0]",
    icon: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="6" stroke="currentColor" strokeWidth="1.2"/><path d="M5.5 6C5.5 4.895 6.395 4 7.5 4s2 .895 2 2c0 .667-.5 1.167-1 1.5S7.5 8 7.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><circle cx="7.5" cy="10.5" r=".75" fill="currentColor"/></svg>,
  },
  simulation: {
    label: "Simulation", color: "text-[#4a1a7c]", bg: "bg-[#f7f0fb]",
    icon: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M2.5 12V8M5.5 12V5.5M8.5 12V7.5M11.5 12V3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><path d="M2.5 5l3-2 3 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
};

const diffConfig: Record<string, { label: string; dot: string; text: string; bg: string; border: string }> = {
  easy:   { label: "Easy",   dot: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50",  border: "border-emerald-200" },
  medium: { label: "Medium", dot: "bg-amber-500",   text: "text-amber-700",   bg: "bg-amber-50",    border: "border-amber-200"   },
  hard:   { label: "Hard",   dot: "bg-red-500",     text: "text-red-700",     bg: "bg-red-50",      border: "border-red-200"     },
};

export default function TaskPage() {
  const { id } = useParams<{ id: string }>();
  const { userProfile, loading } = useAuth();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [response, setResponse] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState<AIEvaluation | null>(null);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => { if (!loading && !userProfile) router.push("/auth/login"); }, [loading, userProfile, router]);

  useEffect(() => {
    if (!userProfile || !id) return;
    const load = async () => {
      const [t, subs] = await Promise.all([getTask(id), getUserSubmissions(userProfile.id)]);
      setTask(t);
      const existing = subs.find((s) => s.taskId === id);
      if (existing) {
        setResponse(existing.response);
        if (existing.aiScore !== undefined) setEvaluation({ score: existing.aiScore, feedback: existing.feedback ?? "", skills: existing.skillsExtracted ?? [] });
      }
      setPageLoading(false);
    };
    load();
  }, [userProfile, id]);

  const handleSubmit = async () => {
    if (!userProfile || !task) return;
    if (response.trim().length < 20) { toast.error("Please write a more detailed response (at least 20 characters)"); return; }
    setSubmitting(true);
    try {
      const submissionId = await createSubmission({ userId: userProfile.id, taskId: task.id, response });
      toast.loading("AI is evaluating your response…", { id: "eval" });
      const res = await fetch("/api/evaluate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ response, taskTitle: task.title, taskType: task.type }) });
      const evalResult: AIEvaluation = await res.json();
      await updateSubmission(submissionId, { aiScore: evalResult.score, feedback: evalResult.feedback, skillsExtracted: evalResult.skills });
      toast.success("Evaluation complete!", { id: "eval" });
      setEvaluation(evalResult);
    } catch (err) {
      toast.error("Submission failed. Please try again.", { id: "eval" });
      console.error(err);
    } finally { setSubmitting(false); }
  };

  if (pageLoading || loading) {
    return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 rounded-2xl bg-[#0d1420] animate-pulse" /></div>;
  }

  if (!task) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mx-auto mb-4 text-[#e2e6ed]">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2"/>
          <path d="M24 14v12M24 32v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <h2 className="text-[18px] font-bold text-[#3d4a5c]">Task not found</h2>
        <Link href="/dashboard/student"><button className="mt-4 px-4 py-2 bg-[#0d1420] text-white rounded-xl text-[13px] font-semibold">Back to Dashboard</button></Link>
      </div>
    );
  }

  const type = typeConfig[task.type] ?? typeConfig.scenario;
  const diff = diffConfig[task.difficulty] ?? diffConfig.easy;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-[13px] text-[#8e9aaa] hover:text-[#0d1420] mb-6 transition-colors">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11.5 7h-9M5 3.5L1.5 7 5 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Back to Dashboard
      </Link>

      {/* Task header */}
      <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-6 mb-5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${type.bg} ${type.color}`}>
            {type.icon}
            <span className="text-[11px] font-semibold">{type.label}</span>
          </div>
          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${diff.bg} ${diff.border} ${diff.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${diff.dot}`} />{diff.label}
          </span>
          {evaluation && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5L3.5 6.5L7.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Completed
            </span>
          )}
        </div>
        <h1 className="text-[20px] font-black text-[#0d1420] tracking-tight mb-3">{task.title}</h1>
        <p className="text-[14px] text-[#5f6b7c] leading-relaxed">{task.description}</p>
      </div>

      {/* Response / Results */}
      {!evaluation ? (
        <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-6">
          <h2 className="text-[14px] font-bold text-[#0d1420] tracking-tight mb-1.5">Your Response</h2>
          <p className="text-[13px] text-[#8e9aaa] mb-4">Write a detailed, professional response. The AI will evaluate your communication, problem-solving, and industry knowledge.</p>
          <textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            rows={8}
            placeholder="Type your response here… Be specific, professional, and thorough."
            className="w-full border border-[#e2e6ed] rounded-xl p-4 text-[13px] text-[#0d1420] bg-[#f8f9fb] focus:bg-white focus:border-[#c8d0db] transition-all resize-none leading-relaxed placeholder:text-[#c8d0db]"
          />
          <div className="flex items-center justify-between mt-4">
            <span className="text-[11px] text-[#c8d0db]">{response.length} characters</span>
            <button
              onClick={handleSubmit}
              disabled={submitting || response.trim().length < 20}
              className={clsx(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all",
                submitting || response.trim().length < 20
                  ? "bg-[#f0f2f5] text-[#c8d0db] cursor-not-allowed"
                  : "bg-[#0d1420] hover:bg-[#1a2232] text-white shadow-sm"
              )}
            >
              {submitting ? (
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="1.5" y="1.5" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.3"/><circle cx="7.5" cy="7.5" r="2.5" stroke="currentColor" strokeWidth="1.3"/><path d="M7.5 1.5v2M7.5 11.5v2M1.5 7.5h2M11.5 7.5h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
              )}
              Submit for AI Evaluation
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Score card */}
          <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-lg bg-[#fdf8f0] flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#d4891a]">
                  <rect x="1.5" y="1.5" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.2"/>
                  <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M7 1.5v1.5M7 11v1.5M1.5 7H3M11 7h1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </div>
              <h2 className="text-[14px] font-bold text-[#0d1420] tracking-tight">AI Evaluation Results</h2>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <ScoreRing score={evaluation.score} />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-emerald-500">
                    <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M4.5 7l2 2 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-[13px] font-semibold text-[#0d1420]">Evaluation complete</span>
                </div>
                <p className="text-[13px] text-[#5f6b7c] leading-relaxed">{evaluation.feedback}</p>
              </div>
            </div>
          </div>

          {/* Skills */}
          {evaluation.skills.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-5">
              <h3 className="text-[13px] font-bold text-[#0d1420] tracking-tight mb-3">Skills Detected</h3>
              <div className="flex flex-wrap gap-2">
                {evaluation.skills.map((skill, i) => <SkillBadge key={skill} skill={skill} index={i} />)}
              </div>
            </div>
          )}

          {/* Response */}
          <div className="bg-white rounded-2xl border border-[#e2e6ed] shadow-sm p-5">
            <h3 className="text-[13px] font-bold text-[#0d1420] tracking-tight mb-3">Your Response</h3>
            <p className="text-[13px] text-[#5f6b7c] leading-relaxed whitespace-pre-wrap">{response}</p>
          </div>

          <div className="flex gap-3">
            <Link href="/dashboard/student" className="flex-1">
              <button className="w-full py-2.5 border border-[#e2e6ed] bg-white hover:bg-[#f8f9fb] text-[#3d4a5c] font-semibold rounded-xl text-[13px] transition-all">Back to Dashboard</button>
            </Link>
            <Link href="/profile" className="flex-1">
              <button className="w-full py-2.5 bg-[#0d1420] hover:bg-[#1a2232] text-white font-bold rounded-xl text-[13px] transition-all shadow-sm">View My Profile</button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
