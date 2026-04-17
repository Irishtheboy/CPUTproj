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
  const color = score >= 80 ? "#D4AF37" : score >= 60 ? "#14B8A6" : score >= 40 ? "#f59e0b" : "#ef4444";
  const trackColor = score >= 80 ? "#fdfaf0" : score >= 60 ? "#f0fdfb" : score >= 40 ? "#fef3c7" : "#fee2e2";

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
          <span className="text-[22px] font-black text-[#0F172A] tracking-tight serif">{score}</span>
        </div>
      </div>
      <span className="text-[11px] text-[#64748b]">out of 100</span>
    </div>
  );
}

function getGuestPersona(task: Task) {
  const personas: Record<string, { name: string; mood: string; moodLabel: string; moodClass: string; role: string; venue: string }> = {
    scenario:   { name: "Mr. James Harrison",  mood: "😡", moodLabel: "Frustrated",  moodClass: "mood-angry",   role: "Front Desk Manager",  venue: "The Grand Meridian Hotel" },
    quiz:       { name: "Training Assessment", mood: "📋", moodLabel: "Assessment",  moodClass: "mood-neutral", role: "Hospitality Trainer",  venue: "HospiBridge Academy" },
    simulation: { name: "Event Coordinator",   mood: "😐", moodLabel: "Expectant",   moodClass: "mood-neutral", role: "Events Manager",       venue: "The Prestige Convention Centre" },
  };
  return personas[task.type] ?? personas.scenario;
}

const typeConfig: Record<string, { label: string; emoji: string; color: string; bg: string }> = {
  scenario:   { label: "Scenario",   emoji: "🎭", color: "text-[#1a2d6e]", bg: "bg-[#f0f4fb]" },
  quiz:       { label: "Quiz",       emoji: "📋", color: "text-[#7a5f0c]", bg: "bg-[#fdfaf0]" },
  simulation: { label: "Simulation", emoji: "📊", color: "text-[#7c3aed]", bg: "bg-[#f5f3ff]" },
};

const diffConfig: Record<string, { label: string; text: string; bg: string; border: string }> = {
  easy:   { label: "Easy",   text: "text-emerald-700", bg: "bg-emerald-50",  border: "border-emerald-200" },
  medium: { label: "Medium", text: "text-amber-700",   bg: "bg-amber-50",    border: "border-amber-200"   },
  hard:   { label: "Hard",   text: "text-red-700",     bg: "bg-red-50",      border: "border-red-200"     },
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
      const existing = subs.find((s: Submission) => s.taskId === id);
      if (existing) {
        setResponse(existing.response);
        if (existing.aiScore !== undefined) setEvaluation({ score: existing.aiScore, feedback: existing.feedback ?? "", improvementTip: existing.improvementTip, skills: existing.skillsExtracted ?? [] });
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
      toast.loading("Evaluating your response like a real manager…", { id: "eval" });
      const res = await fetch("/api/evaluate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ response, taskTitle: task.title, taskType: task.type }) });
      const evalResult: AIEvaluation = await res.json();
      await updateSubmission(submissionId, { aiScore: evalResult.score, feedback: evalResult.feedback, improvementTip: evalResult.improvementTip, skillsExtracted: evalResult.skills });
      toast.success("Evaluation complete! 🏆", { id: "eval" });
      setEvaluation(evalResult);
    } catch (err) {
      toast.error("Submission failed. Please try again.", { id: "eval" });
      console.error(err);
    } finally { setSubmitting(false); }
  };

  if (pageLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#0F172A] animate-pulse border border-[#D4AF37]/20" />
          <p className="text-[13px] text-[#64748b]">Loading scenario…</p>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <span className="text-5xl block mb-4">🏨</span>
        <h2 className="text-[18px] font-bold text-[#0F172A] serif">Scenario not found</h2>
        <Link href="/dashboard/student">
          <button className="mt-4 px-5 py-2.5 bg-[#0F172A] text-white rounded-xl text-[13px] font-semibold border border-[#D4AF37]/20">
            ← Back to Training Hub
          </button>
        </Link>
      </div>
    );
  }

  const type = typeConfig[task.type] ?? typeConfig.scenario;
  const diff = diffConfig[task.difficulty] ?? diffConfig.easy;
  const persona = getGuestPersona(task);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-[13px] text-[#64748b] hover:text-[#0F172A] mb-6 transition-colors">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11.5 7h-9M5 3.5L1.5 7 5 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Back to Training Hub
      </Link>

      {/* Guest persona card */}
      <div className="bg-[#0F172A] rounded-2xl p-5 mb-5 border border-[#D4AF37]/15 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#D4AF37]/5 rounded-full blur-[60px]" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="label-xs text-[#D4AF37]/60 bg-[#D4AF37]/10 border border-[#D4AF37]/20 px-2 py-0.5 rounded-full">🏨 {persona.venue}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border ${persona.moodClass}`}>
              {persona.mood}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-white font-bold text-[14px]">{persona.name}</p>
                <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${persona.moodClass}`}>
                  {persona.mood} {persona.moodLabel}
                </span>
              </div>
              <p className="text-white/40 text-[12px] mt-0.5">You are the <span className="text-white/60 font-semibold">{persona.role}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Task header */}
      <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-6 mb-5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${type.bg} ${type.color}`}>
            <span>{type.emoji}</span>
            <span className="text-[11px] font-semibold">{type.label}</span>
          </div>
          <span className={`inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full border ${diff.bg} ${diff.border} ${diff.text}`}>
            {diff.label}
          </span>
          {evaluation && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#fdfaf0] text-[#7a5f0c] border border-[#D4AF37]/30">
              ✅ Completed
            </span>
          )}
        </div>
        <h1 className="text-[20px] font-black text-[#0F172A] tracking-tight mb-3 serif">{task.title}</h1>
        <p className="text-[14px] text-[#64748b] leading-relaxed">{task.description}</p>
      </div>

      {/* Response / Results */}
      {!evaluation ? (
        <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-6">
          <h2 className="text-[14px] font-bold text-[#0F172A] tracking-tight mb-1.5 serif">Your Response</h2>
          <p className="text-[13px] text-[#64748b] mb-4">Write a detailed, professional response. The AI will evaluate your communication, problem-solving, and industry knowledge — just like a real manager would.</p>
          <textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            rows={8}
            placeholder="Type your response here… Be specific, professional, and thorough. Show how you would handle this as a hospitality professional."
            className="w-full border border-[#e8e2d0] rounded-xl p-4 text-[13px] text-[#0F172A] bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all resize-none leading-relaxed placeholder:text-[#94a3b8]"
          />
          <div className="flex items-center justify-between mt-4">
            <span className="text-[11px] text-[#94a3b8]">{response.length} characters</span>
            <button
              onClick={handleSubmit}
              disabled={submitting || response.trim().length < 20}
              className={clsx(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all",
                submitting || response.trim().length < 20
                  ? "bg-[#e8e2d0] text-[#94a3b8] cursor-not-allowed"
                  : "bg-[#D4AF37] hover:bg-[#b8941e] text-[#0F172A] shadow-sm shadow-[#D4AF37]/20"
              )}
            >
              {submitting ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>
                  Evaluating like a real manager…
                </>
              ) : (
                <>🤖 Submit for AI Evaluation</>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Score card */}
          <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <span className="text-base">🤖</span>
              <h2 className="text-[14px] font-bold text-[#0F172A] tracking-tight serif">AI Evaluation Results</h2>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <ScoreRing score={evaluation.score} />
              <div className="flex-1 space-y-3">
                <div className="bg-[#FAF7F0] border border-[#e8e2d0] rounded-xl p-4">
                  <p className="text-[11px] font-bold text-[#64748b] mb-2">🤖 Your Training Manager says:</p>
                  <p className="text-[13px] text-[#0F172A] leading-relaxed">{evaluation.feedback}</p>
                </div>
                {evaluation.improvementTip && (
                  <div className="bg-[#fdfaf0] border border-[#D4AF37]/30 rounded-xl p-4">
                    <p className="text-[11px] font-bold text-[#7a5f0c] mb-2">💡 One thing to improve:</p>
                    <p className="text-[13px] text-[#0F172A] leading-relaxed">{evaluation.improvementTip}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Skills */}
          {evaluation.skills.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-5">
              <h3 className="text-[13px] font-bold text-[#0F172A] tracking-tight mb-3 serif">✅ Skills Demonstrated</h3>
              <div className="flex flex-wrap gap-2">
                {evaluation.skills.map((skill, i) => <SkillBadge key={skill} skill={skill} index={i} />)}
              </div>
            </div>
          )}

          {/* Response */}
          <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-5">
            <h3 className="text-[13px] font-bold text-[#0F172A] tracking-tight mb-3 serif">Your Response</h3>
            <p className="text-[13px] text-[#64748b] leading-relaxed whitespace-pre-wrap">{response}</p>
          </div>

          <div className="flex gap-3">
            <Link href="/dashboard/student" className="flex-1">
              <button className="w-full py-2.5 border border-[#e8e2d0] bg-white hover:bg-[#FAF7F0] text-[#0F172A] font-semibold rounded-xl text-[13px] transition-all">
                ← Back to Training Hub
              </button>
            </Link>
            <Link href="/profile" className="flex-1">
              <button className="w-full py-2.5 bg-[#D4AF37] hover:bg-[#b8941e] text-[#0F172A] font-bold rounded-xl text-[13px] transition-all shadow-sm">
                View My Portfolio →
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
