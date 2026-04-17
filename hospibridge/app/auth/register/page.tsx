"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { UserRole } from "@/lib/types";
import clsx from "clsx";

export default function RegisterPage() {
  const { register, loginWithGoogle } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await register(email, password, name, role);
      toast.success("Welcome to HospiBridge! Your career journey begins now 🏨");
      router.push(role === "student" ? "/dashboard/student" : "/dashboard/employer");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Registration failed";
      toast.error(msg.includes("email-already-in-use") ? "Email already registered" : msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle(role);
      toast.success("Signed in with Google!");
      router.push(role === "student" ? "/dashboard/student" : "/dashboard/employer");
    } catch {
      toast.error("Google sign-in failed");
    }
  };

  return (
    <div className="min-h-[calc(100vh-60px)] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#0F172A] relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#D4AF37]/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#14B8A6]/6 rounded-full blur-[100px]" />
        <div className="absolute inset-0 dot-grid opacity-[0.06]" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/25 flex items-center justify-center">
              <span className="text-[#D4AF37] font-black text-sm">HB</span>
            </div>
            <span className="text-white font-bold text-lg tracking-tight serif">HospiBridge</span>
          </Link>
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full px-3 py-1.5 text-xs text-[#D4AF37] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            Join 2,000+ hospitality students
          </div>
          <h2 className="text-3xl font-black text-white leading-tight tracking-tight serif">
            Your career starts<br />with one scenario.
          </h2>
          <p className="mt-3 text-white/50 text-sm leading-relaxed max-w-xs">
            Sign up free, complete your first challenge, and let AI verify your skills to employers.
          </p>

          {/* Level preview */}
          <div className="mt-8 space-y-2">
            {[
              { icon: "🌱", label: "Trainee",      desc: "Start your journey" },
              { icon: "🎖️", label: "Junior Staff",  desc: "3 scenarios completed" },
              { icon: "⭐", label: "Supervisor",    desc: "6 scenarios completed" },
              { icon: "🏆", label: "Manager",       desc: "10 scenarios completed" },
              { icon: "👑", label: "Director",      desc: "15 scenarios completed" },
            ].map((lv, i) => (
              <div key={lv.label} className={clsx("flex items-center gap-2.5 text-sm", i === 0 ? "text-white/80" : "text-white/30")}>
                <span className="text-base">{lv.icon}</span>
                <span className="font-semibold">{lv.label}</span>
                <span className="text-[11px]">— {lv.desc}</span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="mt-8 bg-white/5 border border-[#D4AF37]/15 rounded-2xl p-5">
            <p className="text-white/70 text-sm leading-relaxed italic">
              &ldquo;HospiBridge helped me land my first hotel management role. The AI feedback was better than any lecturer I had.&rdquo;
            </p>
            <div className="flex items-center gap-2.5 mt-4">
              <div className="w-8 h-8 rounded-full bg-[#14B8A6] flex items-center justify-center text-white text-xs font-bold">
                SA
              </div>
              <div>
                <p className="text-white text-xs font-semibold">Sipho Andile</p>
                <p className="text-white/40 text-[10px]">Front Office Manager, Cape Town</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-white/20">
          © 2025 HospiBridge · The Premier Hospitality Training Platform
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-10 bg-[#FAF7F0] overflow-y-auto">
        <div className="w-full max-w-[400px]">
          <div className="mb-7">
            <h1 className="text-2xl font-black text-[#0F172A] tracking-tight serif">Create your account</h1>
            <p className="mt-1.5 text-sm text-[#64748b]">
              Join HospiBridge and start building your hospitality career
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-7">
            {/* Role selector */}
            <div className="mb-5">
              <p className="text-xs font-semibold text-[#0F172A] mb-2.5 tracking-tight">I am a...</p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRole("student")}
                  className={clsx(
                    "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                    role === "student"
                      ? "border-[#D4AF37] bg-[#fdfaf0] shadow-sm shadow-[#D4AF37]/10"
                      : "border-[#e8e2d0] bg-[#FAF7F0] hover:border-[#D4AF37]/40"
                  )}
                >
                  <span className="text-2xl">🎓</span>
                  <span className={clsx("text-xs font-bold tracking-tight", role === "student" ? "text-[#7a5f0c]" : "text-[#64748b]")}>
                    Student
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("employer")}
                  className={clsx(
                    "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                    role === "employer"
                      ? "border-[#D4AF37] bg-[#fdfaf0] shadow-sm shadow-[#D4AF37]/10"
                      : "border-[#e8e2d0] bg-[#FAF7F0] hover:border-[#D4AF37]/40"
                  )}
                >
                  <span className="text-2xl">🏨</span>
                  <span className={clsx("text-xs font-bold tracking-tight", role === "employer" ? "text-[#7a5f0c]" : "text-[#64748b]")}>
                    Employer
                  </span>
                </button>
              </div>
            </div>

            {/* Google */}
            <button
              type="button"
              onClick={handleGoogle}
              className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm font-semibold text-[#0F172A] hover:bg-[#FAF7F0] hover:border-[#D4AF37]/30 transition-all mb-4"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#e8e2d0]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-[#94a3b8]">or with email</span>
              </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5 tracking-tight">Full name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5 tracking-tight">Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5 tracking-tight">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#0F172A] hover:bg-[#1a2d6e] text-white font-bold rounded-xl transition-all text-sm disabled:opacity-50 mt-1 border border-[#D4AF37]/20"
              >
                {loading ? (
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                ) : (
                  <>Create account <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></>
                )}
              </button>
            </form>
          </div>

          <p className="mt-5 text-center text-sm text-[#64748b]">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-[#D4AF37] font-semibold hover:text-[#b8941e] transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
