import { useState, FormEvent } from "react";
import { ArrowUp, Check, Compass, Plus, X } from "lucide-react";
import {
  AgentMessage,
  CareerOSState,
  TaskCategory,
  WorkspaceView,
} from "../types/career";

interface CareerAgentPanelProps {
  state: CareerOSState;
  activeView: WorkspaceView;
  onSendMessage: (message: string) => Promise<void>;
  onAcceptSuggestedTask: (
    messageId: string,
    task: {
      title: string;
      category: TaskCategory;
      durationHours: number;
      whyItMatters: string;
    }
  ) => void;
  isSending: boolean;
  error: string | null;
}

const VIEW_PROMPTS: Record<WorkspaceView, string[]> = {
  weekly: [
    "I fell behind this week—help me reprioritize",
    "How should I split hours between projects and exams?",
  ],
  discover: [
    "My parents prefer engineering, how do I compare paths?",
    "Which path gives me the fastest proof-of-work?",
  ],
  roadmap: [
    "Break my next milestone into smaller weekend steps",
    "Which skill gap should I close first?",
  ],
  opportunities: [
    "Am I ready for a hackathon this month?",
    "How do I prepare for my saved deadline in 5 hours?",
  ],
};

export function CareerAgentPanel({
  state,
  activeView,
  onSendMessage,
  onAcceptSuggestedTask,
  isSending,
  error,
}: CareerAgentPanelProps) {
  const [input, setInput] = useState("");
  const [avatarFailed, setAvatarFailed] = useState(false);

  const { profile, weeklyTasks, milestones, opportunities, messages } = state;
  const completedTasks = weeklyTasks.filter((t) => t.completed).length;
  const completedMilestones = milestones.filter((m) => m.completed).length;
  const savedOpportunities = opportunities.filter((o) => o.saved).length;

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    setInput("");
    await onSendMessage(trimmed);
  }

  return (
    <aside
      aria-label="Personal AI Career Agent"
      className="bg-white border border-slate-200 rounded-xl flex flex-col h-full lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)]"
    >
      {/* Student Context Header */}
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-center gap-3.5">
          {profile.avatarUrl && !avatarFailed ? (
            <img
              src={profile.avatarUrl}
              alt={`${profile.name} portrait`}
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
            />
          ) : (
            <div className="w-11 h-11 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-sm font-semibold text-slate-700 shrink-0">
              {initials}
            </div>
          )}
          <div className="min-w-0">
            <h2 className="font-display text-base font-semibold text-slate-900 truncate">
              {profile.name}
            </h2>
            <p className="text-xs text-slate-500 truncate">
              {profile.stage} · {profile.hoursPerWeek}h/wk
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-100">
          <p className="text-xs font-medium text-slate-500">Current North Star</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900">
            {profile.northStar}
          </p>
          <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-500 tabular-nums font-mono">
            <span>
              {completedTasks}/{weeklyTasks.length} tasks
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {completedMilestones}/{milestones.length} milestones
            </span>
            <span aria-hidden="true">·</span>
            <span>{savedOpportunities} saved</span>
          </div>
        </div>
      </div>

      {/* Companion Thread */}
      <div className="p-5 flex-1 overflow-y-auto space-y-4">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <Compass className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
          <span>Personal Career Agent</span>
        </div>

        <div className="space-y-4">
          {messages.map((msg: AgentMessage) => (
            <div
              key={msg.id}
              className={
                msg.role === "student"
                  ? "ml-6 bg-slate-900 text-white rounded-lg p-3.5 text-sm leading-relaxed"
                  : "bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-sm leading-relaxed text-slate-700"
              }
            >
              <p>{msg.text}</p>
              {msg.nextStepQuestion && (
                <p className="mt-2 text-xs text-slate-500 font-medium">
                  {msg.nextStepQuestion}
                </p>
              )}

              {msg.suggestedTask && msg.suggestedTask.shouldOffer && (
                <div className="mt-3 pt-3 border-t border-slate-200">
                  <p className="text-xs font-medium text-slate-500">
                    Proposed Weekly Task ·{" "}
                    <span className="font-mono tabular-nums">
                      {msg.suggestedTask.durationHours}h
                    </span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {msg.suggestedTask.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {msg.suggestedTask.whyItMatters}
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    {msg.suggestedTask.added ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Added to Weekly Plan
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onAcceptSuggestedTask(msg.id, msg.suggestedTask!)
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        Add to Weekly Plan
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}

          {isSending && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-sm text-slate-500">
              Thinking through your roadmap and deadlines...
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700 flex items-start justify-between gap-2">
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Quick Prompts + Input */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/70 rounded-b-xl space-y-3">
        <div className="flex flex-col gap-1.5">
          {VIEW_PROMPTS[activeView].map((promptText) => (
            <button
              key={promptText}
              type="button"
              disabled={isSending}
              onClick={() => onSendMessage(promptText)}
              className="text-left text-xs text-slate-600 hover:text-blue-600 hover:bg-white px-2.5 py-1.5 rounded-md border border-slate-200/80 bg-white/60 transition-colors disabled:opacity-50 truncate"
            >
              {promptText}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your career companion..."
            aria-label="Ask your career companion"
            disabled={isSending}
            className="flex-1 min-w-0 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            aria-label="Send message"
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors shrink-0"
          >
            {isSending ? (
              <X className="w-4 h-4 opacity-0" aria-hidden="true" />
            ) : (
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </form>
      </div>
    </aside>
  );
}
