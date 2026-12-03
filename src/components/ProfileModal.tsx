import { useState, FormEvent } from "react";
import { X } from "lucide-react";
import { StudentProfile, StudentStage } from "../types/career";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeProfileId: string;
  onSelectSeedProfile: (profileId: "ananya" | "aarav") => void;
  onCreateCustomProfile: (profile: StudentProfile) => Promise<void>;
  isGenerating: boolean;
  error: string | null;
}

const STAGES: StudentStage[] = [
  "Class 10",
  "Intermediate (Class 11-12)",
  "B.Tech / Undergraduate (Year 1-2)",
  "Final Year / Job Ready",
];

export function ProfileModal({
  isOpen,
  onClose,
  activeProfileId,
  onSelectSeedProfile,
  onCreateCustomProfile,
  isGenerating,
  error,
}: ProfileModalProps) {
  const [mode, setMode] = useState<"presets" | "custom">("presets");
  const [name, setName] = useState("");
  const [stage, setStage] = useState<StudentStage>(
    "B.Tech / Undergraduate (Year 1-2)"
  );
  const [location, setLocation] = useState("Hyderabad, Telangana");
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [interestsText, setInterestsText] = useState(
    "Web Development, Applied AI, Problem Solving"
  );
  const [skillsText, setSkillsText] = useState("Basic Python, HTML & CSS");
  const [confusion, setConfusion] = useState(
    "I don't know which career track fits me best, which projects to build first, or how to prepare for internships."
  );

  if (!isOpen) return null;

  async function handleCustomSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || isGenerating) return;

    const customProfile: StudentProfile = {
      id: "custom",
      name: name.trim(),
      stage,
      location: location.trim() || "India",
      northStar: "Determining Best-Fit Pathway",
      stream: stage,
      hoursPerWeek: Number(hoursPerWeek) || 10,
      confusion: confusion.trim(),
      interests: interestsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      strengths: ["Curiosity", "Self-directed learning"],
      skills: skillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      constraints: "Needs step-by-step clarity and realistic weekly milestones.",
    };

    await onCreateCustomProfile(customProfile);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2
            id="profile-modal-title"
            className="font-display text-lg font-semibold text-slate-900"
          >
            Student Profile & Context
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Segmented Mode Control */}
          <div className="inline-flex p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setMode("presets")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === "presets"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Student Journeys
            </button>
            <button
              type="button"
              onClick={() => setMode("custom")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === "custom"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Start Your Own Profile
            </button>
          </div>

          {mode === "presets" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  onSelectSeedProfile("ananya");
                  onClose();
                }}
                className={`text-left p-4 rounded-xl border transition-colors ${
                  activeProfileId === "ananya"
                    ? "border-blue-600 bg-blue-50/40"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src="/src/assets/images/avatar_student_ananya_1796284762714.jpg"
                    alt="Ananya Reddy"
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg object-cover border border-slate-200"
                  />
                  <div>
                    <p className="font-display font-semibold text-slate-900">
                      Ananya Reddy
                    </p>
                    <p className="text-xs text-slate-500">
                      B.Tech 2nd Yr · Hyderabad
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  Torn between DSA grinding, web projects, and Hack2skill
                  buildathons while aiming for her first summer internship.
                </p>
                <p className="mt-3 text-xs font-medium text-blue-600">
                  {activeProfileId === "ananya"
                    ? "Currently active"
                    : "Load Ananya's Career OS"}
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectSeedProfile("aarav");
                  onClose();
                }}
                className={`text-left p-4 rounded-xl border transition-colors ${
                  activeProfileId === "aarav"
                    ? "border-blue-600 bg-blue-50/40"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src="/src/assets/images/avatar_student_aarav_1796284763401.jpg"
                    alt="Aarav Sharma"
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg object-cover border border-slate-200"
                  />
                  <div>
                    <p className="font-display font-semibold text-slate-900">
                      Aarav Sharma
                    </p>
                    <p className="text-xs text-slate-500">
                      Class 10 · Secunderabad
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  Unsure whether to pick MPC, MEC, or Design after Class 10
                  boards while balancing exam preparation and curiosity.
                </p>
                <p className="mt-3 text-xs font-medium text-blue-600">
                  {activeProfileId === "aarav"
                    ? "Currently active"
                    : "Load Aarav's Career OS"}
                </p>
              </button>
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Karthikeya Rao"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Academic Stage
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value as StudentStage)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {STAGES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    City / State
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Career Prep Hours / Week
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={40}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Interests (comma-separated)
                </label>
                <input
                  type="text"
                  value={interestsText}
                  onChange={(e) => setInterestsText(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Current Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  What feels confusing right now?
                </label>
                <textarea
                  rows={3}
                  value={confusion}
                  onChange={(e) => setConfusion(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap"
                >
                  {isGenerating
                    ? "Building Personal Career OS..."
                    : "Build My Career OS"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
