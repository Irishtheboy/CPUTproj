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
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#e2e6ed]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[58px]">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group">
            {/* Custom logomark */}
            <div className="w-8 h-8 rounded-[10px] bg-[#0d1420] flex items-center justify-center flex-shrink-0 group-hover:bg-[#1a2232] transition-colors">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 9C3 5.686 5.686 3 9 3s6 2.686 6 6-2.686 6-6 6S3 12.314 3 9z" stroke="#d4891a" strokeWidth="1.5"/>
                <path d="M6 9h6M9 6v6" stroke="#d4891a" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-bold text-[#0d1420] text-[15px] tracking-tight">
              Hospi<span className="text-[#d4891a]">Bridge</span>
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
                      ? "bg-[#fdf8f0] text-[#b86e10]"
                      : "text-[#3d4a5c] hover:text-[#0d1420] hover:bg-[#f8f9fb]"
                  )}
                >
                  {/* Dashboard icon */}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
                    <rect x="1" y="1" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                    <rect x="8" y="1" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                    <rect x="1" y="8" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                    <rect x="8" y="8" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                  </svg>
                  Dashboard
                </Link>

                {userProfile.role === "student" && (
                  <Link
                    href="/profile"
                    className={clsx(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all",
                      pathname === "/profile"
                        ? "bg-[#fdf8f0] text-[#b86e10]"
                        : "text-[#3d4a5c] hover:text-[#0d1420] hover:bg-[#f8f9fb]"
                    )}
                  >
                    {/* Profile icon */}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
                      <circle cx="7" cy="4.5" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
                      <path d="M1.5 12.5c0-2.485 2.462-4.5 5.5-4.5s5.5 2.015 5.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                    My Profile
                  </Link>
                )}

                {/* User pill */}
                <div className="relative ml-2">
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex items-center gap-2 pl-2.5 pr-2 py-1.5 rounded-xl border border-[#e2e6ed] hover:border-[#c8d0db] bg-white hover:bg-[#f8f9fb] transition-all text-[13px]"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#0d1420] flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                      {userProfile.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-[#2a3444] font-medium max-w-[90px] truncate">
                      {userProfile.name.split(" ")[0]}
                    </span>
                    <svg
                      width="12" height="12" viewBox="0 0 12 12" fill="none"
                      className={clsx("text-[#8e9aaa] transition-transform flex-shrink-0", menuOpen && "rotate-180")}
                    >
                      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  {menuOpen && (
                    <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-xl border border-[#e2e6ed] shadow-[0_8px_32px_-8px_rgba(13,20,32,0.15)] py-1 z-50">
                      <div className="px-3 py-2.5 border-b border-[#f0f2f5]">
                        <p className="text-xs font-semibold text-[#0d1420] truncate">{userProfile.name}</p>
                        <p className="text-[11px] text-[#8e9aaa] truncate mt-0.5">{userProfile.email}</p>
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
                  className="px-4 py-1.5 text-[13px] font-medium text-[#3d4a5c] hover:text-[#0d1420] hover:bg-[#f8f9fb] rounded-lg transition-all"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/register"
                  className="px-4 py-1.5 text-[13px] font-semibold text-white bg-[#0d1420] hover:bg-[#1a2232] rounded-lg transition-all shadow-sm"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>

          {/* ── Mobile ── */}
          <div className="md:hidden">
            {userProfile ? (
              <button onClick={handleLogout} className="p-2 rounded-lg text-[#5f6b7c] hover:bg-[#f0f2f5] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 2H3A1.5 1.5 0 001.5 3.5v9A1.5 1.5 0 003 14H6M10.5 11.5L14 8l-3.5-3.5M14 8H6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <Link href="/auth/register" className="px-3 py-1.5 text-[13px] font-semibold text-white bg-[#0d1420] rounded-lg">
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
