"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function LoginPage() {
  const { login, loginWithGoogle } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      setTimeout(() => router.push("/dashboard/student"), 500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Login failed";
      toast.error(msg.includes("invalid") ? "Invalid email or password" : msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await loginWithGoogle("student");
      toast.success("Signed in with Google!");
      router.push("/dashboard/student");
    } catch {
      toast.error("Google sign-in failed");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-60px)] flex">
      {/* Left panel — hospitality themed */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#0F172A] relative overflow-hidden flex-col justify-between p-12">
        {/* Gold glow effects */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#D4AF37]/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#14B8A6]/6 rounded-full blur-[100px]" />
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
            AI-Powered Skill Verification
          </div>
          <h2 className="text-3xl font-black text-white leading-tight tracking-tight serif">
            Your hospitality<br />career starts here.
          </h2>
          <p className="mt-3 text-white/50 text-sm leading-relaxed max-w-xs">
            Complete real-world scenarios, get AI-evaluated, and land the hospitality role you deserve.
          </p>
          <div className="mt-8 space-y-3">
            {[
              "AI evaluates every submission",
              "Auto-builds your professional portfolio",
              "Matched to top hospitality employers",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm text-white/60">
                <div className="w-4 h-4 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/25 flex items-center justify-center flex-shrink-0">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 4l2 2 4-4" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                {item}
              </div>
            ))}
          </div>

          {/* Scenario preview */}
          <div className="mt-10 bg-white/5 border border-[#D4AF37]/15 rounded-2xl p-4">
            <p className="label-xs text-[#D4AF37]/60 mb-3">Sample Scenario</p>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center text-base">😡</div>
              <div>
                <p className="text-white text-[11px] font-semibold">Mr. Harrison — Frustrated Guest</p>
                <span className="text-[10px] text-red-400">Room not ready · Business traveler</span>
              </div>
            </div>
            <p className="text-white/40 text-[11px] italic">&ldquo;How do you de-escalate and turn this into a 5-star experience?&rdquo;</p>
          </div>
        </div>

        <div className="relative z-10 text-xs text-white/20">
          © 2025 HospiBridge · The Premier Hospitality Training Platform
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 bg-[#FAF7F0]">
        <div className="w-full max-w-[400px]">
          <div className="mb-8">
            <h1 className="text-2xl font-black text-[#0F172A] tracking-tight serif">Welcome back</h1>
            <p className="mt-1.5 text-sm text-[#64748b]">
              Sign in to your HospiBridge account
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-7">
            {/* Google */}
            <button
              onClick={handleGoogle}
              disabled={googleLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm font-semibold text-[#0F172A] hover:bg-[#FAF7F0] hover:border-[#D4AF37]/30 transition-all disabled:opacity-50 mb-5"
            >
              {googleLoading ? (
                <svg className="animate-spin h-4 w-4 text-[#64748b]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              )}
              Continue with Google
            </button>

            <div className="relative mb-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#e8e2d0]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-[#94a3b8]">or sign in with email</span>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5 tracking-tight">
                  Email address
                </label>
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
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5 tracking-tight">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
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
                  <>Sign in <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></>
                )}
              </button>
            </form>
          </div>

          <p className="mt-5 text-center text-sm text-[#64748b]">
            Don&apos;t have an account?{" "}
            <Link href="/auth/register" className="text-[#D4AF37] font-semibold hover:text-[#b8941e] transition-colors">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
