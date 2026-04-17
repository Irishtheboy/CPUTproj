
import Link from "next/link";

// ── Custom SVG icons (no generic lucide on landing) ───────────────────────
function IconAI() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect x="3" y="3" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="11" cy="11" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M11 3v2M11 17v2M3 11h2M17 11h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
function IconCV() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect x="4" y="2" width="14" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="11" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M6.5 15c0-2.485 2.015-4 4.5-4s4.5 1.515 4.5 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}
function IconMatch() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="7" cy="11" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="15" cy="11" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M11 8.5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
function IconTask() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect x="3" y="3" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M7 11l2.5 2.5L15 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IconProgress() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M4 17V13M8 17V9M12 17V11M16 17V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M4 10l4-3 4 2 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IconVerified() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 2l2.09 4.26L18 7.27l-3.5 3.41.83 4.82L11 13.27l-4.33 2.23.83-4.82L4 7.27l4.91-1.01L11 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M8.5 11l1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const features = [
  { Icon: IconAI,       color: "text-[#d4891a]", bg: "bg-[#fdf8f0]", border: "border-[#f5d99f]", title: "AI Skill Evaluation",     desc: "Every submission is scored by AI for professionalism, problem-solving, and communication — in seconds." },
  { Icon: IconCV,       color: "text-[#1a3a7c]", bg: "bg-[#f0f4fb]", border: "border-[#b8cdf5]", title: "Digital CV Builder",       desc: "Your profile auto-builds as you complete tasks, showcasing verified skills and AI scores employers trust." },
  { Icon: IconMatch,    color: "text-[#1a5c45]", bg: "bg-[#f0f7f4]", border: "border-[#b8ddd0]", title: "Employer Matching",        desc: "Employers post real challenges and discover candidates based on proven performance, not just grades." },
  { Icon: IconTask,     color: "text-[#4a1a7c]", bg: "bg-[#f7f0fb]", border: "border-[#d4b8f5]", title: "Micro-Tasks & Scenarios",  desc: "Real-world simulations: handle difficult guests, plan events, manage crises — all from your browser." },
  { Icon: IconProgress, color: "text-[#7c1a3a]", bg: "bg-[#fbf0f4]", border: "border-[#f5b8cc]", title: "Skill Progression",        desc: "Track your growth with experience points, skill scores, and level-up milestones." },
  { Icon: IconVerified, color: "text-[#1a4a6c]", bg: "bg-[#f0f8fb]", border: "border-[#b8ddf5]", title: "Verified Credentials",     desc: "AI-verified task completions give employers confidence in your real capabilities." },
];

const steps = [
  { n: "01", title: "Create your account",  desc: "Sign up free as a student or employer in under 2 minutes." },
  { n: "02", title: "Pick a challenge",      desc: "Browse real-world hospitality scenarios, quizzes, and simulations." },
  { n: "03", title: "Get AI evaluated",      desc: "Submit your response — our AI scores it for skills and professionalism." },
  { n: "04", title: "Get hired",             desc: "Your verified profile gets matched to employers looking for your exact skills." },
];

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#0d1420] text-white overflow-hidden min-h-[94vh] flex items-center">
        {/* Subtle dot grid */}
        <div className="absolute inset-0 dot-grid opacity-[0.06]" />
        {/* Warm glow */}
        <div className="absolute top-[-100px] left-[10%] w-[500px] h-[500px] bg-[#d4891a]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[-80px] right-[5%] w-[400px] h-[400px] bg-[#1a3a7c]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-white/6 border border-white/10 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4891a] animate-pulse" />
              <span className="text-[12px] font-semibold text-white/70 tracking-wide">AI-Powered Skill Verification · Tourism & Hospitality</span>
            </div>

            {/* Headline */}
            <h1 className="text-[52px] md:text-[72px] font-black leading-[1.02] tracking-[-0.03em]">
              <span className="text-white">We don&apos;t help</span>
              <br />
              <span className="text-white">students </span>
              <span className="text-brand-gradient">find jobs.</span>
              <br />
              <span className="text-white">We make them </span>
              <span style={{ background: "linear-gradient(135deg,#34d399,#10b981)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                employable.
              </span>
            </h1>

            <p className="mt-7 text-[17px] text-white/50 max-w-xl leading-relaxed font-light">
              Complete real-world hospitality tasks, get evaluated by AI, and build a
              verified digital CV that employers actually trust.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/auth/register">
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#d4891a] hover:bg-[#b86e10] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#d4891a]/20 text-[14px]">
                  Start for free
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </Link>
              <Link href="/auth/login">
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-white/6 border border-white/12 text-white/80 font-semibold rounded-xl hover:bg-white/10 transition-all text-[14px]">
                  Sign in
                </button>
              </Link>
            </div>

            {/* Social proof */}
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[["TM","#d4891a"],["SA","#1a5c45"],["KD","#1a3a7c"],["NP","#4a1a7c"]].map(([init, color], i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0d1420] flex items-center justify-center text-[10px] font-bold text-white" style={{ background: color }}>
                    {init}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="11" height="11" viewBox="0 0 11 11" fill="#d4891a"><path d="M5.5 1l1.18 2.39 2.64.38-1.91 1.86.45 2.63L5.5 7.1 3.14 8.26l.45-2.63L1.68 3.77l2.64-.38L5.5 1z"/></svg>
                  ))}
                </div>
                <p className="text-[11px] text-white/40">Trusted by 2,000+ hospitality students</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating profile card */}
        <div className="hidden xl:block absolute right-16 top-1/2 -translate-y-1/2 z-10 w-[280px]">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#d4891a] flex items-center justify-center text-white text-sm font-black">TM</div>
              <div>
                <p className="text-white text-[13px] font-semibold">Thabo Mokoena</p>
                <p className="text-white/40 text-[11px]">Hospitality Student</p>
              </div>
              <div className="ml-auto">
                <span className="bg-emerald-500/15 text-emerald-400 text-[11px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/25">91/100</span>
              </div>
            </div>
            <p className="label-xs text-white/30 mb-2">AI Verified Skills</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {["Communication","Problem-solving","Empathy","Upselling"].map((s) => (
                <span key={s} className="bg-[#d4891a]/15 text-[#efc063] text-[10px] px-2 py-0.5 rounded-full border border-[#d4891a]/20">{s}</span>
              ))}
            </div>
            <div className="pt-3 border-t border-white/8 flex items-center justify-between">
              <span className="text-white/30 text-[11px]">12 tasks completed</span>
              <span className="flex items-center gap-1 text-emerald-400 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />Active
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-[#e2e6ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-[#f0f2f5]">
            {[
              { v: "60%", l: "of graduates lack real-world experience" },
              { v: "3×",  l: "faster hiring with verified skills" },
              { v: "500+",l: "hospitality tasks & challenges" },
              { v: "AI",  l: "powered skill evaluation engine" },
            ].map((s) => (
              <div key={s.l} className="text-center px-6 py-2">
                <p className="text-[36px] font-black text-[#0d1420] tracking-tight leading-none">{s.v}</p>
                <p className="mt-2 text-[12px] text-[#8e9aaa] leading-snug max-w-[130px] mx-auto">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY THIS MATTERS ─────────────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="label-xs text-[#d4891a] bg-[#fdf8f0] border border-[#f5d99f] px-3 py-1 rounded-full inline-block mb-4">The Problem</span>
          <h2 className="text-[40px] md:text-[52px] font-black text-[#0d1420] tracking-tight">Why this matters</h2>
          <p className="mt-4 text-[#5f6b7c] max-w-lg mx-auto text-[15px] leading-relaxed">
            The hospitality industry is booming — but employers can&apos;t find job-ready graduates.
            Students graduate with theory but no proof of real-world skills.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            { tag: "The Gap",      tagC: "text-red-700 bg-red-50 border-red-200",       border: "border-[#fecaca]", bg: "from-red-50/60 to-orange-50/40",     num: "60%", numC: "text-red-600",     title: "The Experience Gap",    desc: "60% of hospitality graduates report lacking practical experience when entering the job market. Degrees alone aren't enough." },
            { tag: "The Solution", tagC: "text-[#8f520d] bg-[#fdf8f0] border-[#f5d99f]",border: "border-[#f5d99f]", bg: "from-[#fdf8f0]/80 to-[#faefd8]/40",  num: "AI",  numC: "text-[#d4891a]",  title: "AI Changes Everything", desc: "Our AI evaluates responses like a senior industry professional — scoring communication, problem-solving, and empathy in seconds." },
            { tag: "The Outcome",  tagC: "text-emerald-700 bg-emerald-50 border-emerald-200", border: "border-emerald-200", bg: "from-emerald-50/60 to-teal-50/40", num: "3×", numC: "text-emerald-600", title: "Proof Over Promises",   desc: "Instead of a CV that says 'good communicator', show employers an AI-verified score of 87/100 on a real guest complaint scenario." },
          ].map((item) => (
            <div key={item.title} className={`bg-gradient-to-br ${item.bg} border ${item.border} rounded-2xl p-7 card-lift`}>
              <div className="flex items-center justify-between mb-5">
                <span className={`label-xs px-2.5 py-1 rounded-full border ${item.tagC}`}>{item.tag}</span>
                <span className={`text-[32px] font-black ${item.numC} tracking-tight`}>{item.num}</span>
              </div>
              <h3 className="font-bold text-[#0d1420] text-[16px] mb-2 tracking-tight">{item.title}</h3>
              <p className="text-[#5f6b7c] text-[13px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="label-xs text-[#1a3a7c] bg-[#f0f4fb] border border-[#b8cdf5] px-3 py-1 rounded-full inline-block mb-4">Platform Features</span>
            <h2 className="text-[40px] md:text-[52px] font-black text-[#0d1420] tracking-tight">Everything you need to get hired</h2>
            <p className="mt-4 text-[#5f6b7c] max-w-lg mx-auto text-[15px]">
              A complete platform for students to prove their skills and employers to find the right talent.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className={`group rounded-2xl border ${f.border} bg-white p-6 card-lift cursor-default`}>
                <div className={`w-11 h-11 rounded-xl ${f.bg} ${f.color} flex items-center justify-center mb-5`}>
                  <f.Icon />
                </div>
                <h3 className="font-bold text-[#0d1420] text-[14px] mb-2 tracking-tight">{f.title}</h3>
                <p className="text-[13px] text-[#5f6b7c] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="label-xs text-[#1a5c45] bg-[#f0f7f4] border border-[#b8ddd0] px-3 py-1 rounded-full inline-block mb-4">How It Works</span>
          <h2 className="text-[40px] md:text-[52px] font-black text-[#0d1420] tracking-tight">From zero to hired in 4 steps</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.n} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-5 left-[calc(50%+24px)] right-0 h-px bg-gradient-to-r from-[#e2e6ed] to-transparent" />
              )}
              <div className="w-10 h-10 rounded-2xl bg-[#0d1420] text-white flex items-center justify-center font-black text-[11px] mb-5 shadow-sm">
                {step.n}
              </div>
              <h3 className="font-bold text-[#0d1420] text-[13px] mb-2 tracking-tight">{step.title}</h3>
              <p className="text-[13px] text-[#5f6b7c] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOR EMPLOYERS ────────────────────────────────────────────────── */}
      <section className="bg-[#0d1420] py-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4891a]/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#1a3a7c]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="label-xs text-[#efc063] bg-[#d4891a]/10 border border-[#d4891a]/20 px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-6">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1.2"/><path d="M3 5h4M5 3v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                For Employers
              </span>
              <h2 className="text-[36px] md:text-[48px] font-black text-white tracking-tight leading-tight">
                Find candidates who can actually do the job
              </h2>
              <p className="mt-5 text-white/50 leading-relaxed text-[15px]">
                Post real challenges, see how students respond, and shortlist based on AI-verified performance — not just a CV.
              </p>
              <ul className="mt-8 space-y-3.5">
                {[
                  "Post custom challenges for your property",
                  "Filter students by skill and AI score",
                  "View full AI-verified profiles",
                  "Shortlist and contact top candidates",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[13px] text-white/60">
                    <div className="w-5 h-5 rounded-full bg-[#d4891a]/15 border border-[#d4891a]/25 flex items-center justify-center flex-shrink-0">
                      <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5L3.5 6.5L7.5 2.5" stroke="#d4891a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link href="/auth/register">
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#d4891a] hover:bg-[#b86e10] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#d4891a]/20 text-[14px]">
                    Post a challenge
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </Link>
              </div>
            </div>

            {/* Mock profile card */}
            <div className="bg-white/4 backdrop-blur-sm border border-white/8 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#d4891a] flex items-center justify-center text-white font-black text-sm">TM</div>
                  <div>
                    <p className="text-white font-semibold text-[13px]">Thabo Mokoena</p>
                    <p className="text-white/40 text-[11px]">Hospitality Student · Level 3</p>
                  </div>
                </div>
                <span className="bg-emerald-500/15 text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/25">91/100</span>
              </div>
              <p className="label-xs text-white/25 mb-2">Verified Skills</p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {["Communication","Problem-solving","Empathy","Upselling","Crisis Management"].map((s) => (
                  <span key={s} className="bg-[#d4891a]/12 text-[#efc063] text-[11px] px-2.5 py-0.5 rounded-full border border-[#d4891a]/18">{s}</span>
                ))}
              </div>
              <p className="label-xs text-white/25 mb-2">Recent Tasks</p>
              <div className="space-y-2">
                {[["Handle a Difficult Hotel Guest","94"],["Restaurant Overbooking Crisis","88"]].map(([t, s]) => (
                  <div key={t} className="flex items-center justify-between bg-white/4 rounded-xl px-3 py-2.5">
                    <span className="text-white/50 text-[12px] truncate mr-3">{t}</span>
                    <span className="text-emerald-400 text-[12px] font-bold flex-shrink-0">{s}/100</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-white/6 flex items-center justify-between">
                <p className="text-white/25 text-[11px]">12 tasks · 3 shortlists</p>
                <button className="text-[12px] text-[#d4891a] font-semibold hover:text-[#efc063] transition-colors">View profile →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#f8f9fb]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="relative bg-[#0d1420] rounded-3xl p-12 md:p-16 overflow-hidden shadow-2xl shadow-[#0d1420]/20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#d4891a]/10 rounded-full blur-[60px]" />
            <div className="relative z-10">
              <span className="label-xs text-[#efc063] bg-[#d4891a]/10 border border-[#d4891a]/20 px-3 py-1 rounded-full inline-block mb-6">Get Started Today</span>
              <h2 className="text-[36px] md:text-[52px] font-black text-white tracking-tight">Ready to bridge the gap?</h2>
              <p className="mt-4 text-white/50 text-[15px] max-w-lg mx-auto leading-relaxed">
                Join thousands of hospitality students building verified skills and getting hired faster.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/auth/register">
                  <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#d4891a] hover:bg-[#b86e10] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#d4891a]/20 text-[14px]">
                    Get started free
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </Link>
                <Link href="/auth/login">
                  <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/6 border border-white/12 text-white/80 font-semibold rounded-xl hover:bg-white/10 transition-all text-[14px]">
                    Sign in
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="bg-[#0d1420] border-t border-white/6 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[10px] bg-white/8 border border-white/10 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2.5 8C2.5 4.962 4.962 2.5 8 2.5s5.5 2.462 5.5 5.5-2.462 5.5-5.5 5.5S2.5 11.038 2.5 8z" stroke="#d4891a" strokeWidth="1.3"/>
                <path d="M5.5 8h5M8 5.5v5" stroke="#d4891a" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-white font-bold text-[14px] tracking-tight">Hospi<span className="text-[#d4891a]">Bridge</span></span>
          </div>
          <p className="text-[12px] text-white/25">© 2025 HospiBridge. Built for the Tourism & Hospitality industry.</p>
          <div className="flex items-center gap-5 text-[12px] text-white/30">
            <span className="hover:text-white/60 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
