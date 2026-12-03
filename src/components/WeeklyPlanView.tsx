import { useState, FormEvent } from "react";
import { Check, Plus, RefreshCw, CircleAlert, CheckCircle2 } from "lucide-react";
import { CareerOSState, TaskCategory, WorkspaceView } from "../types/career";

interface WeeklyPlanViewProps {
  state: CareerOSState;
  onToggleTask: (taskId: string) => void;
  onAddCustomTask: (
    title: string,
    category: TaskCategory,
    hours: number
  ) => void;
  onApproveProposal: (proposalId: string) => void;
  onDismissProposal: (proposalId: string) => void;
  onRegeneratePlan: () => Promise<void>;
  onNavigate: (view: WorkspaceView) => void;
  isRegenerating: boolean;
  error: string | null;
}

const CATEGORY_LABEL: Record<TaskCategory, string> = {
  learn: "Learn",
  build: "Build",
  opportunity: "Opportunity",
};

export function WeeklyPlanView({
  state,
  onToggleTask,
  onAddCustomTask,
  onApproveProposal,
  onDismissProposal,
  onRegeneratePlan,
  onNavigate,
  isRegenerating,
  error,
}: WeeklyPlanViewProps) {
  const [filter, setFilter] = useState<"all" | TaskCategory>("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<TaskCategory>("build");
  const [newHours, setNewHours] = useState(2);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const { profile, agentBrief, weeklyTasks, proposals, milestones, opportunities } =
    state;

  const totalHours = weeklyTasks.reduce((sum, t) => sum + t.durationHours, 0);
  const completedHours = weeklyTasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + t.durationHours, 0);
  const completedTasks = weeklyTasks.filter((t) => t.completed).length;
  const completedMilestones = milestones.filter((m) => m.completed).length;
  const savedOpportunities = opportunities.filter((o) => o.saved).length;

  const pendingProposals = proposals.filter((p) => p.status === "pending");

  const filteredTasks =
    filter === "all"
      ? weeklyTasks
      : weeklyTasks.filter((t) => t.category === filter);

  function handleAddSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddCustomTask(newTitle.trim(), newCategory, Number(newHours) || 1);
    setNewTitle("");
    setShowAddForm(false);
  }

  return (
    <div className="space-y-8">
      {/* Editorial Header Split */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {profile.stage} · {profile.location}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance leading-tight">
              Your Weekly Career Action Plan
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              {agentBrief}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRegeneratePlan}
              disabled={isRegenerating}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap"
            >
              <RefreshCw
                className={`w-4 h-4 ${isRegenerating ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              {isRegenerating ? "Updating Weekly Plan..." : "Refresh Plan with AI"}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("discover")}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              Revisit Career Discovery
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-100 min-h-[200px] lg:min-h-full relative">
          {!heroImgFailed ? (
            <img
              src="/src/assets/images/career_compass_editorial_1796284764758.jpg"
              alt="Notebook, fountain pen, and brass compass on a sunlit oak study desk"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 bg-slate-100 text-slate-500 text-sm">
              North Star: {profile.northStar}
            </div>
          )}
        </div>
      </section>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* 4-Column Tabular Progress Strip */}
      <section
        aria-label="Weekly progress overview"
        className="bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
      >
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Hours Completed</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {completedHours} / {totalHours}h
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Weekly Tasks</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {completedTasks} / {weeklyTasks.length}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Roadmap Milestones</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {completedMilestones} / {milestones.length}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Saved Deadlines</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {savedOpportunities}
          </p>
        </div>
      </section>

      {/* Block 8 Decision Proposals — Student Stays in Control */}
      {pendingProposals.length > 0 && (
        <section
          aria-label="Agent decision proposals"
          className="bg-white border border-blue-200 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <CircleAlert className="w-4 h-4" aria-hidden="true" />
            <span>Decision Proposal · Waiting for Your Approval</span>
          </div>
          {pendingProposals.map((prop) => (
            <div
              key={prop.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100"
            >
              <div className="space-y-1 max-w-2xl">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  {prop.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {prop.rationale}
                </p>
                <p className="text-xs text-slate-500 pt-1">
                  Suggested addition: <strong className="text-slate-800">{prop.suggestedTaskTitle}</strong> ·{" "}
                  <span className="font-mono tabular-nums">{prop.suggestedHours}h</span>
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onApproveProposal(prop.id)}
                  className="px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  Approve & Apply
                </button>
                <button
                  type="button"
                  onClick={() => onDismissProposal(prop.id)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  Keep Current Plan
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Action Plan Checklist */}
      <section className="bg-white border border-slate-200 rounded-xl">
        <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Action Checklist
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Connected to your {profile.northStar} roadmap and saved opportunities
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 bg-slate-100 rounded-lg">
              {(["all", "learn", "build", "opportunity"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    filter === tab
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab === "all" ? "All" : CATEGORY_LABEL[tab]}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Task
            </button>
          </div>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAddSubmit}
            className="p-5 bg-slate-50 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-6">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Task Title
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Practice 2 recursion problems"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Focus Area
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as TaskCategory)}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="learn">Learn</option>
                <option value="build">Build</option>
                <option value="opportunity">Opportunity</option>
              </select>
            </div>
            <div className="sm:col-span-1">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Hours
              </label>
              <input
                type="number"
                min={0.5}
                max={20}
                step={0.5}
                value={newHours}
                onChange={(e) => setNewHours(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
              >
                Save Task
              </button>
            </div>
          </form>
        )}

        <div className="divide-y divide-slate-200">
          {filteredTasks.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm text-slate-600">
                No tasks in this category yet.
              </p>
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="px-4 py-2 text-xs font-medium text-blue-600 hover:underline"
              >
                Show all weekly tasks
              </button>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="p-5 flex items-start gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  aria-label={
                    task.completed
                      ? `Mark "${task.title}" incomplete`
                      : `Mark "${task.title}" complete`
                  }
                  className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    task.completed
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "bg-white border-slate-300 hover:border-blue-600"
                  }`}
                >
                  {task.completed && (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">
                      {CATEGORY_LABEL[task.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{task.daySlot}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {task.durationHours}h
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{task.linkedTo}</span>
                  </div>

                  <p
                    className={`mt-1 text-sm font-semibold ${
                      task.completed
                        ? "line-through text-slate-400"
                        : "text-slate-900"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {task.whyItMatters}
                  </p>
                </div>

                {task.completed && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Done
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
