import Link from "next/link";

const features = [
  { code: "AI",  color: "text-[#D4AF37]", bg: "bg-[#fdfaf0]", border: "border-[#f5e49a]", title: "AI Skill Evaluation",    desc: "Every submission is scored by AI for professionalism, problem-solving, and communication in seconds." },
  { code: "CV",  color: "text-[#1a2d6e]", bg: "bg-[#f0f4fb]", border: "border-[#b0bade]", title: "Professional Portfolio", desc: "Your profile auto-builds as you complete scenarios, showcasing verified skills and AI scores employers trust." },
  { code: "HB",  color: "text-[#0d9488]", bg: "bg-[#f0fdfb]", border: "border-[#99f6e4]", title: "Employer Matching",       desc: "Employers post real challenges and discover candidates based on proven performance, not just grades." },
  { code: "SC",  color: "text-[#7c3aed]", bg: "bg-[#f5f3ff]", border: "border-[#ddd6fe]", title: "Immersive Scenarios",     desc: "Real-world simulations: handle difficult guests, plan events, manage crises from your browser." },
  { code: "XP",  color: "text-[#b45309]", bg: "bg-[#fffbeb]", border: "border-[#fde68a]", title: "Gamified Progression",    desc: "Earn XP, unlock badges, and level up from Trainee to Director as you master hospitality skills." },
  { code: "VF",  color: "text-[#0F172A]", bg: "bg-[#f8fafc]", border: "border-[#e2e8f0]", title: "Verified Credentials",    desc: "AI-verified task completions give employers confidence in your real capabilities, not just your degree." },
];

const steps = [
  { n: "01", title: "Create your account", desc: "Sign up free as a student or employer in under 2 minutes." },
  { n: "02", title: "Pick a scenario",      desc: "Browse immersive hospitality scenarios, quizzes, and simulations." },
  { n: "03", title: "Get AI evaluated",     desc: "Submit your response and our AI scores it like a senior industry professional." },
  { n: "04", title: "Get hired",            desc: "Your verified portfolio gets matched to employers looking for your exact skills." },
];

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">

      {/* HERO */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden min-h-[94vh] flex items-center">
        <div className="absolute inset-0 dot-grid opacity-[0.08]" />
        <div className="absolute top-[-120px] left-[8%] w-[600px] h-[600px] bg-[#D4AF37]/8 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-[-80px] right-[5%] w-[400px] h-[400px] bg-[#14B8A6]/8 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/6 border border-[#D4AF37]/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-[12px] font-semibold text-white/70 tracking-wide">AI-Powered Skill Verification for Tourism and Hospitality</span>
            </div>

            <h1 className="text-[48px] md:text-[68px] font-black leading-[1.02] tracking-[-0.02em]">
              <span className="serif text-white">Where Hospitality</span>
              <br />
              <span className="serif text-gold-gradient">Careers Begin.</span>
            </h1>

            <p className="mt-7 text-[17px] text-white/50 max-w-xl leading-relaxed font-light">
              Complete real-world hospitality scenarios, get evaluated by AI like a senior manager,
              and build a verified portfolio that employers actually trust.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/auth/register">
                <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D4AF37] hover:bg-[#b8941e] text-[#0F172A] font-bold rounded-xl transition-all shadow-lg shadow-[#D4AF37]/20 text-[14px]">
                  Start for free
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </Link>
              <Link href="/auth/login">
                <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/6 border border-white/12 text-white/80 font-semibold rounded-xl hover:bg-white/10 transition-all text-[14px]">
                  Sign in
                </button>
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[["TM","#D4AF37"],["SA","#0d9488"],["KD","#1a2d6e"],["NP","#7c3aed"]].map(([init, color], i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0F172A] flex items-center justify-center text-[10px] font-bold text-white" style={{ background: color }}>
                    {init}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="11" height="11" viewBox="0 0 11 11" fill="#D4AF37"><path d="M5.5 1l1.18 2.39 2.64.38-1.91 1.86.45 2.63L5.5 7.1 3.14 8.26l.45-2.63L1.68 3.77l2.64-.38L5.5 1z"/></svg>
                  ))}
                </div>
                <p className="text-[11px] text-white/40">Trusted by 2,000+ hospitality students</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden xl:block absolute right-16 top-1/2 -translate-y-1/2 z-10 w-[300px]">
          <div className="bg-white/5 backdrop-blur-xl border border-[#D4AF37]/15 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="label-xs text-[#D4AF37]/70 bg-[#D4AF37]/10 border border-[#D4AF37]/20 px-2 py-0.5 rounded-full">Live Scenario</span>
              <span className="ml-auto text-[11px] text-white/30">The Grand Hotel</span>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-xl p-3.5 mb-3">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center font-bold text-red-400">!</div>
                <div>
                  <p className="text-white text-[12px] font-semibold">Mr. James Harrison</p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full mood-angry border">Frustrated Guest</span>
                </div>
              </div>
              <p className="text-white/50 text-[11px] leading-relaxed italic">&ldquo;My room is not ready and I have a meeting in 90 minutes!&rdquo;</p>
            </div>
            <p className="text-[11px] text-white/30 mb-3">You are the Front Desk Manager. How do you respond?</p>
            <div className="flex items-center justify-between pt-3 border-t border-white/8">
              <span className="text-white/30 text-[11px]">Scenario - Medium</span>
              <span className="flex items-center gap-1 text-[#D4AF37] text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />AI Ready
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#FAF7F0] border-b border-[#e8e2d0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-[#e8e2d0]">
            {[
              { v: "2,000+", l: "hospitality students trained" },
              { v: "500+",   l: "real-world scenarios and challenges" },
              { v: "3x",     l: "faster hiring with verified skills" },
              { v: "AI",     l: "powered evaluation engine" },
            ].map((s) => (
              <div key={s.l} className="text-center px-6 py-2">
                <p className="text-[36px] font-black text-[#0F172A] tracking-tight leading-none serif">{s.v}</p>
                <p className="mt-2 text-[12px] text-[#64748b] leading-snug max-w-[130px] mx-auto">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY THIS MATTERS */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="label-xs text-[#b8941e] bg-[#fdfaf0] border border-[#f5e49a] px-3 py-1 rounded-full inline-block mb-4">The Problem</span>
          <h2 className="text-[40px] md:text-[52px] font-black text-[#0F172A] tracking-tight serif">Why this matters</h2>
          <p className="mt-4 text-[#64748b] max-w-lg mx-auto text-[15px] leading-relaxed">
            The hospitality industry is booming but employers cannot find job-ready graduates.
            Students graduate with theory but no proof of real-world skills.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { tag: "The Gap",      tagC: "text-red-700 bg-red-50 border-red-200",           border: "border-[#fecaca]", bg: "from-red-50/60 to-orange-50/40",    num: "60%", numC: "text-red-600",    title: "The Experience Gap",    desc: "60% of hospitality graduates report lacking practical experience when entering the job market. Degrees alone are not enough." },
            { tag: "The Solution", tagC: "text-[#7a5f0c] bg-[#fdfaf0] border-[#f5e49a]",   border: "border-[#f5e49a]", bg: "from-[#fdfaf0]/80 to-[#faf3d0]/40", num: "AI",  numC: "text-[#D4AF37]", title: "AI Changes Everything", desc: "Our AI evaluates responses like a senior industry professional, scoring communication, problem-solving, and empathy in seconds." },
            { tag: "The Outcome",  tagC: "text-[#0d9488] bg-[#f0fdfb] border-[#99f6e4]",   border: "border-[#99f6e4]", bg: "from-[#f0fdfb]/60 to-[#ccfbf1]/40", num: "3x",  numC: "text-[#14B8A6]", title: "Proof Over Promises",   desc: "Instead of a CV that says good communicator, show employers an AI-verified score of 87/100 on a real guest complaint scenario." },
          ].map((item) => (
            <div key={item.title} className={`bg-gradient-to-br ${item.bg} border ${item.border} rounded-2xl p-7 card-lift`}>
              <div className="flex items-center justify-between mb-5">
                <span className={`label-xs px-2.5 py-1 rounded-full border ${item.tagC}`}>{item.tag}</span>
                <span className={`text-[32px] font-black ${item.numC} tracking-tight serif`}>{item.num}</span>
              </div>
              <h3 className="font-bold text-[#0F172A] text-[16px] mb-2 tracking-tight">{item.title}</h3>
              <p className="text-[#64748b] text-[13px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white py-24 border-y border-[#e8e2d0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="label-xs text-[#1a2d6e] bg-[#f0f4fb] border border-[#b0bade] px-3 py-1 rounded-full inline-block mb-4">Platform Features</span>
            <h2 className="text-[40px] md:text-[52px] font-black text-[#0F172A] tracking-tight serif">Everything you need to get hired</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className={`group rounded-2xl border ${f.border} bg-white p-6 card-lift cursor-default`}>
                <div className={`w-12 h-12 rounded-xl ${f.bg} ${f.color} flex items-center justify-center mb-5 font-black text-[11px] tracking-widest`}>
                  {f.code}
                </div>
                <h3 className="font-bold text-[#0F172A] text-[14px] mb-2 tracking-tight">{f.title}</h3>
                <p className="text-[13px] text-[#64748b] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="label-xs text-[#0d9488] bg-[#f0fdfb] border border-[#99f6e4] px-3 py-1 rounded-full inline-block mb-4">How It Works</span>
          <h2 className="text-[40px] md:text-[52px] font-black text-[#0F172A] tracking-tight serif">From zero to hired in 4 steps</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.n} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-5 left-[calc(50%+24px)] right-0 h-px bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
              )}
              <div className="w-10 h-10 rounded-2xl bg-[#0F172A] text-[#D4AF37] flex items-center justify-center font-black text-[11px] mb-5 shadow-sm border border-[#D4AF37]/20">
                {step.n}
              </div>
              <h3 className="font-bold text-[#0F172A] text-[13px] mb-2 tracking-tight">{step.title}</h3>
              <p className="text-[13px] text-[#64748b] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOR EMPLOYERS */}
      <section className="bg-[#0F172A] py-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/6 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#14B8A6]/6 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="label-xs text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/20 px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-6">
                For Employers
              </span>
              <h2 className="text-[36px] md:text-[48px] font-black text-white tracking-tight leading-tight serif">
                Find candidates who can actually do the job
              </h2>
              <p className="mt-5 text-white/50 leading-relaxed text-[15px]">
                Post real challenges, see how students respond, and shortlist based on AI-verified performance, not just a CV.
              </p>
              <ul className="mt-8 space-y-3.5">
                {["Post custom challenges for your property","Filter students by skill and AI score","View full AI-verified portfolios","Shortlist and contact top candidates"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[13px] text-white/60">
                    <div className="w-5 h-5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/25 flex items-center justify-center flex-shrink-0">
                      <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5L3.5 6.5L7.5 2.5" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link href="/auth/register">
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] hover:bg-[#b8941e] text-[#0F172A] font-bold rounded-xl transition-all shadow-lg shadow-[#D4AF37]/20 text-[14px]">
                    Post a challenge
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </Link>
              </div>
            </div>
            <div className="bg-white/4 backdrop-blur-sm border border-[#D4AF37]/15 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <span className="label-xs text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/20 px-2 py-0.5 rounded-full">Top Performer</span>
                <span className="bg-emerald-500/15 text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/25">91/100</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37] flex items-center justify-center text-[#0F172A] font-black text-sm">TM</div>
                <div>
                  <p className="text-white font-semibold text-[13px]">Thabo Mokoena</p>
                  <p className="text-white/40 text-[11px]">Hospitality Student - Manager Level</p>
                </div>
              </div>
              <p className="label-xs text-white/25 mb-2">Verified Skills</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["Communication","Problem-solving","Empathy","Upselling","Crisis Management"].map((s) => (
                  <span key={s} className="bg-[#D4AF37]/12 text-[#eecf5a] text-[11px] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/18">{s}</span>
                ))}
              </div>
              <p className="label-xs text-white/25 mb-2">Recent Scenarios</p>
              <div className="space-y-2">
                {[["Handle a Difficult Hotel Guest","94"],["Restaurant Overbooking Crisis","88"]].map(([t, s]) => (
                  <div key={t} className="flex items-center justify-between bg-white/4 rounded-xl px-3 py-2.5">
                    <span className="text-white/50 text-[12px] truncate mr-3">{t}</span>
                    <span className="text-emerald-400 text-[12px] font-bold flex-shrink-0">{s}/100</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/6">
                <p className="text-white/25 text-[11px]">12 scenarios completed - Recommended for hire</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#FAF7F0]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="relative bg-[#0F172A] rounded-3xl p-12 md:p-16 overflow-hidden shadow-2xl shadow-[#0F172A]/20 border border-[#D4AF37]/10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#D4AF37]/8 rounded-full blur-[60px]" />
            <div className="relative z-10">
              <span className="label-xs text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/20 px-3 py-1 rounded-full inline-block mb-6">Get Started Today</span>
              <h2 className="text-[36px] md:text-[52px] font-black text-white tracking-tight serif">Ready to bridge the gap?</h2>
              <p className="mt-4 text-white/50 text-[15px] max-w-lg mx-auto leading-relaxed">
                Join thousands of hospitality students building verified skills and getting hired faster.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/auth/register">
                  <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D4AF37] hover:bg-[#b8941e] text-[#0F172A] font-bold rounded-xl transition-all shadow-lg shadow-[#D4AF37]/20 text-[14px]">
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

      {/* FOOTER */}
      <footer className="bg-[#0F172A] border-t border-[#D4AF37]/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[10px] bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
              <span className="text-[#D4AF37] font-black text-[11px]">HB</span>
            </div>
            <span className="text-white font-bold text-[14px] tracking-tight serif">Hospi<span className="text-[#D4AF37]">Bridge</span></span>
          </div>
          <p className="text-[12px] text-white/25">2025 HospiBridge. The Premier Hospitality Training Platform.</p>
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