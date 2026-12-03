import { useState, FormEvent } from "react";
import { ArrowRight, Compass, CheckCircle2 } from "lucide-react";
import { CareerOSState, CareerPathway, StudentStage } from "../types/career";

interface DiscoverCareerViewProps {
  state: CareerOSState;
  onRunDiscovery: (input: {
    stage: StudentStage;
    confusion: string;
    interests: string[];
    strengths: string[];
    constraints: string;
  }) => Promise<void>;
  onSelectPathway: (pathway: CareerPathway) => Promise<void>;
  isDiscovering: boolean;
  isSyncingRoadmap: boolean;
  error: string | null;
}

const STAGES: StudentStage[] = [
  "Class 10",
  "Intermediate (Class 11-12)",
  "B.Tech / Undergraduate (Year 1-2)",
  "Final Year / Job Ready",
];

export function DiscoverCareerView({
  state,
  onRunDiscovery,
  onSelectPathway,
  isDiscovering,
  isSyncingRoadmap,
  error,
}: DiscoverCareerViewProps) {
  const { profile, discoverySummary, pathways } = state;

  const [stage, setStage] = useState<StudentStage>(profile.stage);
  const [confusion, setConfusion] = useState(profile.confusion);
  const [interestsText, setInterestsText] = useState(
    profile.interests.join(", ")
  );
  const [strengthsText, setStrengthsText] = useState(
    profile.strengths.join(", ")
  );
  const [constraints, setConstraints] = useState(profile.constraints);
  const [selectingId, setSelectingId] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isDiscovering) return;
    await onRunDiscovery({
      stage,
      confusion,
      interests: interestsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      strengths: strengthsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      constraints,
    });
  }

  async function handleChoosePath(pathway: CareerPathway) {
    setSelectingId(pathway.id);
    try {
      await onSelectPathway(pathway);
    } finally {
      setSelectingId(null);
    }
  }

  return (
    <div className="space-y-8">
      {/* Clarity Diagnostic Form */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Block 1 · Where should I start?
          </p>
          <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            Discover Your Career Direction
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Share what feels uncertain right now—whether choosing between Class
            11 streams or picking a technical track in college. Disha maps 3
            concrete, honest pathways suited to your stage.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Current Academic Stage
              </label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as StudentStage)}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Constraints & Practical Reality
              </label>
              <input
                type="text"
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                placeholder="e.g., Board exams in 3 months, prefer free resources"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Interests & Activities You Enjoy
              </label>
              <input
                type="text"
                value={interestsText}
                onChange={(e) => setInterestsText(e.target.value)}
                placeholder="e.g., Logic puzzles, UI design, biology, robotics"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Subjects or Strengths
              </label>
              <input
                type="text"
                value={strengthsText}
                onChange={(e) => setStrengthsText(e.target.value)}
                placeholder="e.g., Math, explaining concepts, sketching"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              What is confusing you right now?
            </label>
            <textarea
              rows={3}
              required
              value={confusion}
              onChange={(e) => setConfusion(e.target.value)}
              placeholder="Write honestly—e.g., I don't know whether to choose MPC or Design, or whether to focus on DSA vs building projects."
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3.5 text-xs text-red-700">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between gap-4 pt-1">
            <p className="text-xs text-slate-500">
              Generates 3 tailored pathways with honest trade-offs and starter
              projects.
            </p>
            <button
              type="submit"
              disabled={isDiscovering}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              {isDiscovering ? "Analyzing Pathways..." : "Find My Best Paths"}
            </button>
          </div>
        </form>
      </section>

      {/* Recommended Pathways Comparison */}
      <section className="space-y-4">
        <div className="px-1">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Recommended Pathways for {profile.name}
          </h2>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed max-w-3xl">
            {discoverySummary}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {pathways.map((pathway, idx) => {
            const isSelected =
              profile.northStar.toLowerCase() === pathway.title.toLowerCase();
            const isBusy = isSyncingRoadmap && selectingId === pathway.id;

            return (
              <article
                key={pathway.id}
                className={`bg-white rounded-xl p-6 flex flex-col justify-between border transition-colors ${
                  isSelected ? "border-blue-600" : "border-slate-200"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums">
                      0{idx + 1} · {pathway.timeToFirstMilestone}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 font-medium text-blue-600">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Active North Star
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                      {pathway.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pathway.fitReason}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-3 text-xs">
                    <div>
                      <p className="font-medium text-slate-500">
                        Stream / Degree Track
                      </p>
                      <p className="mt-0.5 text-slate-800 leading-relaxed">
                        {pathway.streamOrDegree}
                      </p>
                    </div>

                    <div>
                      <p className="font-medium text-slate-500">Core Skills</p>
                      <p className="mt-0.5 text-slate-800 leading-relaxed">
                        {pathway.coreSkills.join(" · ")}
                      </p>
                    </div>

                    <div>
                      <p className="font-medium text-slate-500">
                        First Mini-Project
                      </p>
                      <p className="mt-0.5 text-slate-800 leading-relaxed">
                        {pathway.starterProject}
                      </p>
                    </div>

                    <div>
                      <p className="font-medium text-slate-500">Reality Check</p>
                      <p className="mt-0.5 text-slate-600 leading-relaxed">
                        {pathway.realityCheck}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={isBusy || isSyncingRoadmap}
                    onClick={() => handleChoosePath(pathway)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                      isSelected
                        ? "bg-slate-900 text-white hover:bg-slate-800"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    } disabled:bg-slate-400`}
                  >
                    {isBusy
                      ? "Generating Roadmap..."
                      : isSelected
                      ? "Rebuild Roadmap for This Path"
                      : "Set as North Star & Build Roadmap"}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
