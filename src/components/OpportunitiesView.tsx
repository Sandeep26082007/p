import { useState } from "react";
import {
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import {
  CareerOSState,
  OpportunityCategory,
  OpportunityItem,
} from "../types/career";

interface OpportunitiesViewProps {
  state: CareerOSState;
  onToggleSaveOpportunity: (id: string) => void;
  onAddPrepToWeekly: (opp: OpportunityItem) => void;
  onMatchMoreOpportunities: (query: string) => Promise<void>;
  isMatching: boolean;
  error: string | null;
}

export function OpportunitiesView({
  state,
  onToggleSaveOpportunity,
  onAddPrepToWeekly,
  onMatchMoreOpportunities,
  isMatching,
  error,
}: OpportunitiesViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<
    "All" | OpportunityCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [aiQuery, setAiQuery] = useState("");
  const [addedPrepIds, setAddedPrepIds] = useState<Record<string, boolean>>({});

  const { profile, opportunities } = state;

  const filtered = opportunities.filter((opp) => {
    const matchesCat =
      categoryFilter === "All" || opp.category === categoryFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  function handleAddPrep(opp: OpportunityItem) {
    onAddPrepToWeekly(opp);
    setAddedPrepIds((prev) => ({ ...prev, [opp.id]: true }));
  }

  return (
    <div className="space-y-6">
      {/* Header & AI Opportunity Finder */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Block 5 · Where can I participate?
          </p>
          <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            Stage-Matched Opportunities & Deadlines
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Hackathons, internships, and scholarships filtered specifically for{" "}
            {profile.stage}, with honest eligibility checks and direct weekly
            prep tasks.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <input
            type="text"
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            placeholder="Ask AI to find specific opportunities (e.g., beginner AI hackathons in Hyderabad)"
            aria-label="Ask AI to match opportunities"
            className="flex-1 bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="button"
            onClick={() => onMatchMoreOpportunities(aiQuery)}
            disabled={isMatching}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            {isMatching ? "Matching..." : "Match Opportunities with AI"}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3.5 text-xs text-red-700">
            {error}
          </div>
        )}
      </section>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-slate-200/70 rounded-lg overflow-x-auto">
          {(["All", "Hackathon", "Internship", "Fellowship"] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  categoryFilter === cat
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat === "All" ? "All Opportunities" : `${cat}s`}
              </button>
            )
          )}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by title or host..."
            aria-label="Filter opportunities"
            className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Opportunities List */}
      <section className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <div className="p-8 text-center space-y-2">
            <p className="text-sm text-slate-600">
              No opportunities match this filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter("All");
                setSearchQuery("");
              }}
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filtered.map((opp) => (
            <article
              key={opp.id}
              className="p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-5"
            >
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    {opp.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-slate-700">
                    Deadline: {opp.deadline}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{opp.mode}</span>
                </div>

                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {opp.title}
                </h2>
                <p className="text-xs font-medium text-slate-500">
                  {opp.organizer}
                </p>

                <div className="pt-1 flex items-start gap-2 text-xs">
                  {opp.eligibilityStatus === "Eligible Now" ? (
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-700 shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Eligible Now
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-amber-700 shrink-0 mt-0.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      Prepare First
                    </span>
                  )}
                  <span className="text-slate-600 leading-relaxed">
                    — {opp.eligibilityReason}
                  </span>
                </div>

                <p className="text-xs text-slate-600 pt-1">
                  <span className="font-medium text-slate-800">
                    Next Prep Step:
                  </span>{" "}
                  {opp.prepTaskTitle}
                </p>
              </div>

              <div className="flex flex-wrap lg:flex-col items-center lg:items-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleSaveOpportunity(opp.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    opp.saved
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  {opp.saved ? "Saved Deadline" : "Save Deadline"}
                </button>

                {addedPrepIds[opp.id] ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-emerald-700">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Added to Weekly Plan
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleAddPrep(opp)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Prep to Weekly Plan
                  </button>
                )}
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
