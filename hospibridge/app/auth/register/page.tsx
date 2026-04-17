"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { Mail, Lock, User, GraduationCap, Building2, ArrowRight, Sparkles } from "lucide-react";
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
      toast.success("Account created! Welcome to HospiBridge 🎉");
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
      <div className="hidden lg:flex lg:w-[45%] bg-gradient-to-br from-violet-950 via-indigo-900 to-indigo-950 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-600/20 rounded-full blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <span className="text-white font-black text-sm">HB</span>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">HospiBridge</span>
          </Link>
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-1.5 text-xs text-violet-200 mb-6">
            <Sparkles size={11} className="text-violet-400" />
            Join 2,000+ hospitality students
          </div>
          <h2 className="text-3xl font-black text-white leading-tight tracking-tight">
            Your career starts<br />with one task.
          </h2>
          <p className="mt-3 text-white/50 text-sm leading-relaxed max-w-xs">
            Sign up free, complete your first challenge, and let AI verify your skills to employers.
          </p>

          {/* Testimonial */}
          <div className="mt-10 bg-white/8 border border-white/10 rounded-2xl p-5">
            <p className="text-white/70 text-sm leading-relaxed italic">
              &ldquo;HospiBridge helped me land my first hotel management role. The AI feedback was better than any lecturer I had.&rdquo;
            </p>
            <div className="flex items-center gap-2.5 mt-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                SA
              </div>
              <div>
                <p className="text-white text-xs font-semibold">Sipho Andile</p>
                <p className="text-white/40 text-[10px]">Front Office Manager, Cape Town</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 text-xs text-white/25">
          © 2025 HospiBridge
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-10 bg-[#f5f6fa] overflow-y-auto">
        <div className="w-full max-w-[400px]">
          <div className="mb-7">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Create your account</h1>
            <p className="mt-1.5 text-sm text-gray-500">
              Join HospiBridge and start building your career
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
            {/* Role selector */}
            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-700 mb-2.5 tracking-tight">I am a...</p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRole("student")}
                  className={clsx(
                    "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                    role === "student"
                      ? "border-indigo-500 bg-indigo-50/80 shadow-sm shadow-indigo-100"
                      : "border-gray-100 bg-gray-50 hover:border-gray-200"
                  )}
                >
                  <GraduationCap
                    size={22}
                    className={role === "student" ? "text-indigo-600" : "text-gray-400"}
                  />
                  <span className={clsx("text-xs font-bold tracking-tight", role === "student" ? "text-indigo-700" : "text-gray-500")}>
                    Student
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("employer")}
                  className={clsx(
                    "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                    role === "employer"
                      ? "border-indigo-500 bg-indigo-50/80 shadow-sm shadow-indigo-100"
                      : "border-gray-100 bg-gray-50 hover:border-gray-200"
                  )}
                >
                  <Building2
                    size={22}
                    className={role === "employer" ? "text-indigo-600" : "text-gray-400"}
                  />
                  <span className={clsx("text-xs font-bold tracking-tight", role === "employer" ? "text-indigo-700" : "text-gray-500")}>
                    Employer
                  </span>
                </button>
              </div>
            </div>

            {/* Google */}
            <button
              type="button"
              onClick={handleGoogle}
              className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all mb-4"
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
                <div className="w-full border-t border-gray-100" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-gray-400">or with email</span>
              </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 tracking-tight">Full name</label>
                <div className="relative">
                  <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white focus:border-indigo-400 transition-all placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 tracking-tight">Email address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white focus:border-indigo-400 transition-all placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 tracking-tight">Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white focus:border-indigo-400 transition-all placeholder:text-gray-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold rounded-xl transition-all shadow-sm shadow-indigo-200 text-sm disabled:opacity-50 mt-1"
              >
                {loading ? (
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                ) : (
                  <>Create account <ArrowRight size={14} /></>
                )}
              </button>
            </form>
          </div>

          <p className="mt-5 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
