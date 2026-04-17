"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
  const { userProfile, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const dashboardHref =
    userProfile?.role === "student" ? "/dashboard/student" : "/dashboard/employer";

  return (
    <nav className="sticky top-0 z-50 bg-[#fdfbf7]/95 backdrop-blur-xl border-b border-[#e8e2d0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[58px]">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-[10px] bg-[#0F172A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#1a2d6e] transition-colors border border-[#D4AF37]/20">
              <span className="text-[#D4AF37] font-black text-[11px]">HB</span>
            </div>
            <span className="font-bold text-[#0F172A] text-[15px] tracking-tight serif">
              Hospi<span className="text-[#D4AF37]">Bridge</span>
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <div className="hidden md:flex items-center gap-0.5">
            {userProfile ? (
              <>
                <Link
                  href={dashboardHref}
                  className={clsx(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all",
                    pathname === dashboardHref
                      ? "bg-[#fdfaf0] text-[#7a5f0c] border border-[#D4AF37]/20"
                      : "text-[#0F172A] hover:text-[#0F172A] hover:bg-[#FAF7F0]"
                  )}
                >
                  🏠 Dashboard
                </Link>

                {userProfile.role === "student" && (
                  <Link
                    href="/profile"
                    className={clsx(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all",
                      pathname === "/profile"
                        ? "bg-[#fdfaf0] text-[#7a5f0c] border border-[#D4AF37]/20"
                        : "text-[#0F172A] hover:text-[#0F172A] hover:bg-[#FAF7F0]"
                    )}
                  >
                    📋 My Portfolio
                  </Link>
                )}

                {/* User pill */}
                <div className="relative ml-2">
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex items-center gap-2 pl-2.5 pr-2 py-1.5 rounded-xl border border-[#e8e2d0] hover:border-[#D4AF37]/30 bg-white hover:bg-[#FAF7F0] transition-all text-[13px]"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#0F172A] flex items-center justify-center text-[#D4AF37] text-[10px] font-bold flex-shrink-0">
                      {userProfile.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-[#0F172A] font-medium max-w-[90px] truncate">
                      {userProfile.name.split(" ")[0]}
                    </span>
                    <svg
                      width="12" height="12" viewBox="0 0 12 12" fill="none"
                      className={clsx("text-[#94a3b8] transition-transform flex-shrink-0", menuOpen && "rotate-180")}
                    >
                      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  {menuOpen && (
                    <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-xl border border-[#e8e2d0] shadow-[0_8px_32px_-8px_rgba(15,23,42,0.12)] py-1 z-50">
                      <div className="px-3 py-2.5 border-b border-[#FAF7F0]">
                        <p className="text-xs font-semibold text-[#0F172A] truncate">{userProfile.name}</p>
                        <p className="text-[11px] text-[#94a3b8] truncate mt-0.5">{userProfile.email}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                          <path d="M5 2H2.5A1.5 1.5 0 001 3.5v6A1.5 1.5 0 002.5 11H5M8.5 9.5L11 7l-2.5-2.5M11 7H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="px-4 py-1.5 text-[13px] font-medium text-[#0F172A] hover:text-[#0F172A] hover:bg-[#FAF7F0] rounded-lg transition-all"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/register"
                  className="px-4 py-1.5 text-[13px] font-semibold text-white bg-[#0F172A] hover:bg-[#1a2d6e] rounded-lg transition-all shadow-sm border border-[#D4AF37]/20"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>

          {/* ── Mobile ── */}
          <div className="md:hidden">
            {userProfile ? (
              <button onClick={handleLogout} className="p-2 rounded-lg text-[#64748b] hover:bg-[#FAF7F0] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 2H3A1.5 1.5 0 001.5 3.5v9A1.5 1.5 0 003 14H6M10.5 11.5L14 8l-3.5-3.5M14 8H6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <Link href="/auth/register" className="px-3 py-1.5 text-[13px] font-semibold text-white bg-[#0F172A] rounded-lg border border-[#D4AF37]/20">
                Get started
              </Link>
            )}
          </div>
        </div>
      </div>

      {menuOpen && <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />}
    </nav>
  );
}
