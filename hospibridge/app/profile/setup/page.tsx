"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { updateUserProfile } from "@/lib/firestore";
import { HospitalitySpecialization, EmployerType } from "@/lib/types";
import toast from "react-hot-toast";
import clsx from "clsx";

const SPECIALIZATIONS: HospitalitySpecialization[] = [
  "Front Office & Reception",
  "Food & Beverage Service",
  "Housekeeping & Accommodation",
  "Event Planning & Coordination",
  "Cruise Ship Operations",
  "Restaurant & Fine Dining",
  "Hotel Management",
  "Travel & Tourism",
  "Spa & Wellness",
  "Kitchen & Culinary",
  "Other",
];

const EMPLOYER_TYPES: EmployerType[] = [
  "Hotel & Resort",
  "Cruise Line",
  "Restaurant & Fine Dining",
  "Event Venue",
  "Travel Agency",
  "Airline & Aviation",
  "Spa & Wellness Centre",
  "Casino & Entertainment",
  "Other",
];

const PREFERRED_ROLES = [
  "Front Desk Agent", "Guest Relations Manager", "Concierge",
  "Food & Beverage Manager", "Restaurant Supervisor", "Sommelier",
  "Housekeeping Supervisor", "Room Attendant", "Laundry Manager",
  "Event Coordinator", "Banqueting Manager", "Wedding Planner",
  "Cruise Ship Steward", "Cruise Director", "Shore Excursion Manager",
  "Hotel General Manager", "Revenue Manager", "Night Auditor",
  "Travel Consultant", "Tour Guide", "Reservations Agent",
  "Spa Therapist", "Wellness Manager", "Fitness Instructor",
];

const LANGUAGES = [
  "English", "Afrikaans", "Zulu", "Xhosa", "Sotho",
  "French", "Spanish", "Portuguese", "German", "Mandarin",
  "Arabic", "Italian", "Dutch", "Japanese", "Hindi",
];

const COUNTRIES = [
  "South Africa", "Zimbabwe", "Botswana", "Namibia", "Mozambique",
  "Kenya", "Nigeria", "Ghana", "Tanzania", "Uganda",
  "United Kingdom", "United States", "Australia", "Canada",
  "United Arab Emirates", "Germany", "France", "Netherlands",
  "Other",
];

export default function ProfileSetupPage() {
  const { userProfile, loading, refreshProfile } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);

  // Shared fields
  const [headline, setHeadline] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [country, setCountry] = useState("South Africa");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");

  // Student fields
  const [university, setUniversity] = useState("");
  const [qualification, setQualification] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
  const [specialization, setSpecialization] = useState<HospitalitySpecialization>("Front Office & Reception");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(["English"]);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [availableFrom, setAvailableFrom] = useState("");
  const [openToWork, setOpenToWork] = useState(true);

  // Employer fields
  const [companyName, setCompanyName] = useState("");
  const [companyType, setCompanyType] = useState<EmployerType>("Hotel & Resort");
  const [companySize, setCompanySize] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    if (!loading && !userProfile) router.push("/auth/login");
    if (!loading && userProfile?.profileComplete) router.push("/profile");
  }, [loading, userProfile, router]);

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const toggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleSave = async () => {
    if (!userProfile) return;
    setSaving(true);
    try {
      const isStudent = userProfile.role === "student";
      const data = isStudent
        ? {
            headline: headline || `${specialization} Student`,
            bio,
            location,
            country,
            phone,
            age: age ? parseInt(age) : undefined,
            university,
            qualification,
            graduationYear,
            specialization,
            languages: selectedLanguages,
            preferredRoles: selectedRoles,
            availableFrom,
            openToWork,
            profileComplete: true,
          }
        : {
            headline: headline || `${companyType} Recruiter`,
            bio,
            location,
            country,
            phone,
            companyName,
            companyType,
            companySize,
            website,
            profileComplete: true,
          };

      await updateUserProfile(userProfile.id, data);
      await refreshProfile();
      toast.success("Profile saved! Welcome to HospiBridge 🏨");
      router.push(isStudent ? "/dashboard/student" : "/dashboard/employer");
    } catch {
      toast.error("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !userProfile) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 rounded-2xl bg-[#0F172A] animate-pulse border border-[#D4AF37]/20" />
      </div>
    );
  }

  const isStudent = userProfile.role === "student";
  const totalSteps = isStudent ? 3 : 2;

  return (
    <div className="min-h-[calc(100vh-60px)] bg-[#FAF7F0]">
      <div className="max-w-2xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#0F172A] border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-4 text-[#D4AF37] font-black text-lg">
            {userProfile.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-[24px] font-black text-[#0F172A] tracking-tight serif">
            {isStudent ? "Build your hospitality portfolio" : "Set up your recruiter profile"}
          </h1>
          <p className="mt-1.5 text-[13px] text-[#64748b]">
            {isStudent
              ? "This is what employers see. Make it count."
              : "Tell students about your organisation and what you're hiring for."}
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className="flex-1 flex items-center gap-2">
              <div className={clsx(
                "h-1.5 flex-1 rounded-full transition-all duration-300",
                i < step ? "bg-[#D4AF37]" : "bg-[#e8e2d0]"
              )} />
            </div>
          ))}
          <span className="text-[11px] text-[#64748b] font-semibold whitespace-nowrap">{step}/{totalSteps}</span>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e2d0] shadow-sm p-7">

          {/* ── STEP 1: Basic Info (all roles) ── */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-[16px] font-bold text-[#0F172A] mb-1 serif">
                  {isStudent ? "About you" : "About your organisation"}
                </h2>
                <p className="text-[12px] text-[#64748b]">This appears at the top of your profile.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  {isStudent ? "Professional headline" : "Your role / title"}
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder={isStudent ? "e.g. Hospitality Management Student | Front Office Specialist" : "e.g. HR Manager at MSC Cruises"}
                  className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Bio / Summary</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  placeholder={isStudent
                    ? "Tell employers about yourself, your passion for hospitality, and what kind of role you're looking for..."
                    : "Describe your organisation, the culture, and what makes working there special..."}
                  className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all resize-none placeholder:text-[#94a3b8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">City / Town</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Cape Town"
                    className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Country</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all"
                  >
                    {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Phone number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 82 000 0000"
                    className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                  />
                </div>
                {isStudent && (
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Age</label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 22"
                      min="16" max="65"
                      className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                    />
                  </div>
                )}
              </div>

              {/* Employer extra fields on step 1 */}
              {!isStudent && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Organisation name</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. MSC Cruises, The Oyster Box Hotel"
                      className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-2">Organisation type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {EMPLOYER_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setCompanyType(t)}
                          className={clsx(
                            "text-left px-3 py-2 rounded-xl border text-[12px] font-medium transition-all",
                            companyType === t
                              ? "border-[#D4AF37] bg-[#fdfaf0] text-[#7a5f0c]"
                              : "border-[#e8e2d0] bg-[#FAF7F0] text-[#64748b] hover:border-[#D4AF37]/40"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Company size</label>
                      <select
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value)}
                        className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all"
                      >
                        <option value="">Select size</option>
                        {["1–10 employees","11–50 employees","51–200 employees","201–500 employees","500+ employees"].map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Website (optional)</label>
                      <input
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://yourcompany.com"
                        className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── STEP 2: Education & Specialization (students) ── */}
          {step === 2 && isStudent && (
            <div className="space-y-5">
              <div>
                <h2 className="text-[16px] font-bold text-[#0F172A] mb-1 serif">Education & Specialization</h2>
                <p className="text-[12px] text-[#64748b]">Your academic background and area of focus.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">University / College / Institution</label>
                <input
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="e.g. Cape Peninsula University of Technology"
                  className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all placeholder:text-[#94a3b8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Qualification</label>
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all"
                  >
                    <option value="">Select qualification</option>
                    {[
                      "Certificate","Higher Certificate","Diploma","Advanced Diploma",
                      "Bachelor of Technology","Bachelor of Commerce","Bachelor of Arts",
                      "Postgraduate Diploma","Honours Degree","Master's Degree","Other",
                    ].map((q) => <option key={q}>{q}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Graduation year</label>
                  <select
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all"
                  >
                    <option value="">Select year</option>
                    {Array.from({ length: 10 }, (_, i) => 2024 + i - 3).map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-2">Hospitality specialization</label>
                <div className="grid grid-cols-2 gap-2">
                  {SPECIALIZATIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSpecialization(s)}
                      className={clsx(
                        "text-left px-3 py-2 rounded-xl border text-[12px] font-medium transition-all",
                        specialization === s
                          ? "border-[#D4AF37] bg-[#fdfaf0] text-[#7a5f0c]"
                          : "border-[#e8e2d0] bg-[#FAF7F0] text-[#64748b] hover:border-[#D4AF37]/40"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-2">Languages spoken</label>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      className={clsx(
                        "px-3 py-1.5 rounded-full border text-[12px] font-medium transition-all",
                        selectedLanguages.includes(lang)
                          ? "border-[#14B8A6] bg-[#f0fdfb] text-[#0d9488]"
                          : "border-[#e8e2d0] bg-[#FAF7F0] text-[#64748b] hover:border-[#14B8A6]/40"
                      )}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 3: Job Preferences (students) ── */}
          {step === 3 && isStudent && (
            <div className="space-y-5">
              <div>
                <h2 className="text-[16px] font-bold text-[#0F172A] mb-1 serif">Job preferences</h2>
                <p className="text-[12px] text-[#64748b]">Help recruiters find you for the right roles.</p>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#FAF7F0] border border-[#e8e2d0] rounded-xl">
                <div>
                  <p className="text-[13px] font-semibold text-[#0F172A]">Open to work</p>
                  <p className="text-[11px] text-[#64748b]">Show recruiters you are actively looking</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenToWork(!openToWork)}
                  className={clsx(
                    "w-11 h-6 rounded-full transition-all relative",
                    openToWork ? "bg-[#14B8A6]" : "bg-[#e8e2d0]"
                  )}
                >
                  <span className={clsx(
                    "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all",
                    openToWork ? "left-5" : "left-0.5"
                  )} />
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Available from</label>
                <input
                  type="date"
                  value={availableFrom}
                  onChange={(e) => setAvailableFrom(e.target.value)}
                  className="w-full px-4 py-2.5 border border-[#e8e2d0] rounded-xl text-sm bg-[#FAF7F0] focus:bg-white focus:border-[#D4AF37] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-2">
                  Roles I am interested in <span className="text-[#94a3b8] font-normal">(select all that apply)</span>
                </label>
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
                  {PREFERRED_ROLES.map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => toggleRole(role)}
                      className={clsx(
                        "px-3 py-1.5 rounded-full border text-[12px] font-medium transition-all",
                        selectedRoles.includes(role)
                          ? "border-[#D4AF37] bg-[#fdfaf0] text-[#7a5f0c]"
                          : "border-[#e8e2d0] bg-[#FAF7F0] text-[#64748b] hover:border-[#D4AF37]/40"
                      )}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#fdfaf0] border border-[#D4AF37]/20 rounded-xl p-4">
                <p className="text-[12px] text-[#7a5f0c] font-semibold mb-1">CV Upload</p>
                <p className="text-[11px] text-[#64748b]">
                  CV upload via file storage is coming soon. For now, your AI-verified portfolio serves as your digital CV — employers can see your scores, skills, and scenario performance directly on your profile.
                </p>
              </div>
            </div>
          )}

          {/* ── STEP 2: Employer preferences ── */}
          {step === 2 && !isStudent && (
            <div className="space-y-5">
              <div>
                <h2 className="text-[16px] font-bold text-[#0F172A] mb-1 serif">What are you hiring for?</h2>
                <p className="text-[12px] text-[#64748b]">Students will see this when browsing opportunities.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-2">Roles you are actively hiring for</label>
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
                  {PREFERRED_ROLES.map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => toggleRole(role)}
                      className={clsx(
                        "px-3 py-1.5 rounded-full border text-[12px] font-medium transition-all",
                        selectedRoles.includes(role)
                          ? "border-[#D4AF37] bg-[#fdfaf0] text-[#7a5f0c]"
                          : "border-[#e8e2d0] bg-[#FAF7F0] text-[#64748b] hover:border-[#D4AF37]/40"
                      )}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#e8e2d0]">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-5 py-2.5 border border-[#e8e2d0] bg-white text-[#0F172A] font-semibold rounded-xl text-[13px] hover:bg-[#FAF7F0] transition-all"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step < totalSteps ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0F172A] hover:bg-[#1a2d6e] text-white font-bold rounded-xl text-[13px] transition-all border border-[#D4AF37]/20"
              >
                Continue
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#D4AF37] hover:bg-[#b8941e] text-[#0F172A] font-bold rounded-xl text-[13px] transition-all shadow-sm disabled:opacity-50"
              >
                {saving ? (
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>
                ) : (
                  <>Save profile <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></>
                )}
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-[12px] text-[#94a3b8] mt-4">
          You can update all of this later from your profile page.
        </p>
      </div>
    </div>
  );
}
