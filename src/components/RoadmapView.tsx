import { useState } from "react";
import {
  Check,
  CheckCircle2,
  CircleAlert,
  Clock,
  Plus,
  RefreshCw,
} from "lucide-react";
import {
  CareerOSState,
  MilestoneHorizon,
  RoadmapMilestone,
} from "../types/career";

interface RoadmapViewProps {
  state: CareerOSState;
  onToggleMilestone: (milestoneId: string) => void;
  onAddMilestoneToWeekly: (milestone: RoadmapMilestone) => void;
  onRebuildRoadmap: () => Promise<void>;
  isRebuilding: boolean;
  error: string | null;
}

const HORIZON_LABELS: Record<MilestoneHorizon, string> = {
  short: "Next 30 Days",
  medium: "3–6 Months",
  long: "6–12 Months",
};

function SkillGapIndicator({
  status,
}: {
  status: RoadmapMilestone["skillGapStatus"];
}) {
  if (status === "gap") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
        <CircleAlert className="w-3.5 h-3.5" aria-hidden="true" />
        Skill gap to close
      </span>
    );
  }
  if (status === "building") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700">
        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
        Building now
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
      Strength ready
    </span>
  );
}

export function RoadmapView({
  state,
  onToggleMilestone,
  onAddMilestoneToWeekly,
  onRebuildRoadmap,
  isRebuilding,
  error,
}: RoadmapViewProps) {
  const [horizonFilter, setHorizonFilter] = useState<"all" | MilestoneHorizon>(
    "all"
  );
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const { profile, milestones } = state;
  const completedCount = milestones.filter((m) => m.completed).length;

  const visibleMilestones =
    horizonFilter === "all"
      ? milestones
      : milestones.filter((m) => m.horizon === horizonFilter);

  function handleSendToWeekly(milestone: RoadmapMilestone) {
    onAddMilestoneToWeekly(milestone);
    setAddedIds((prev) => ({ ...prev, [milestone.id]: true }));
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Block 2 · What&apos;s next? ·{" "}
            <span className="font-mono tabular-nums">
              {completedCount}/{milestones.length} completed
            </span>
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            Career Roadmap: {profile.northStar}
          </h1>
          <p className="text-sm text-slate-600">
            Step-by-step milestones tailored to {profile.stage}, with clear
            deliverables and skill-gap tracking.
          </p>
        </div>

        <button
          type="button"
          onClick={onRebuildRoadmap}
          disabled={isRebuilding}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <RefreshCw
            className={`w-4 h-4 ${isRebuilding ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          {isRebuilding ? "Rebuilding Roadmap..." : "Rebuild Roadmap with AI"}
        </button>
      </section>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Horizon Segmented Filter */}
      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full">
          {(["all", "short", "medium", "long"] as const).map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setHorizonFilter(h)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                horizonFilter === h
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {h === "all" ? "All Horizons" : HORIZON_LABELS[h]}
            </button>
          ))}
        </div>
      </div>

      {/* Milestone List */}
      <section className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {visibleMilestones.map((milestone, index) => (
          <div
            key={milestone.id}
            className="p-6 flex flex-col md:flex-row md:items-start justify-between gap-5"
          >
            <div className="flex items-start gap-4 min-w-0 flex-1">
              <button
                type="button"
                onClick={() => onToggleMilestone(milestone.id)}
                aria-label={
                  milestone.completed
                    ? `Mark "${milestone.title}" incomplete`
                    : `Mark "${milestone.title}" complete`
                }
                className={`mt-1 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  milestone.completed
                    ? "bg-emerald-600 border-emerald-600 text-white"
                    : "bg-white border-slate-300 hover:border-blue-600"
                }`}
              >
                {milestone.completed && (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                  <span className="font-mono tabular-nums font-medium text-slate-700">
                    0{index + 1} · {HORIZON_LABELS[milestone.horizon]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {milestone.estimatedWeeks} weeks
                  </span>
                  <span aria-hidden="true">·</span>
                  <SkillGapIndicator status={milestone.skillGapStatus} />
                </div>

                <h2
                  className={`font-display text-lg font-semibold ${
                    milestone.completed
                      ? "line-through text-slate-400"
                      : "text-slate-900"
                  }`}
                >
                  {milestone.title}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {milestone.description}
                </p>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-1.5 text-xs">
                  <p className="text-slate-600">
                    <span className="font-medium text-slate-800">Skills:</span>{" "}
                    {milestone.targetSkills.join(" · ")}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium text-slate-800">
                      Proof of work:
                    </span>{" "}
                    {milestone.deliverable}
                  </p>
                </div>
              </div>
            </div>

            {!milestone.completed && (
              <div className="md:pt-1 shrink-0">
                {addedIds[milestone.id] ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-emerald-700">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Added to Weekly Plan
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSendToWeekly(milestone)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 hover:border-blue-600 hover:text-blue-600 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add to This Week
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
