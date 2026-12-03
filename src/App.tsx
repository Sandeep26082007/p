import { useEffect, useState } from "react";
import { Compass } from "lucide-react";
import { SEED_PROFILES } from "./data/seedProfiles";
import {
  CareerOSState,
  CareerPathway,
  OpportunityItem,
  RoadmapMilestone,
  StudentProfile,
  StudentStage,
  TaskCategory,
  WorkspaceView,
} from "./types/career";
import { TopBar } from "./components/TopBar";
import { WeeklyPlanView } from "./components/WeeklyPlanView";
import { DiscoverCareerView } from "./components/DiscoverCareerView";
import { RoadmapView } from "./components/RoadmapView";
import { OpportunitiesView } from "./components/OpportunitiesView";
import { CareerAgentPanel } from "./components/CareerAgentPanel";
import { ProfileModal } from "./components/ProfileModal";

const STORAGE_KEY = "disha_career_os_state_v1";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data as T;
}

export default function App() {
  const [state, setState] = useState<CareerOSState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CareerOSState;
      }
    } catch {
      // ignore storage errors
    }
    return SEED_PROFILES.ananya;
  });

  const [activeView, setActiveView] = useState<WorkspaceView>("weekly");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [mobileAgentOpen, setMobileAgentOpen] = useState(false);

  const [isRegeneratingPlan, setIsRegeneratingPlan] = useState(false);
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [isRebuildingRoadmap, setIsRebuildingRoadmap] = useState(false);
  const [isMatchingOpportunities, setIsMatchingOpportunities] = useState(false);
  const [isSendingChat, setIsSendingChat] = useState(false);
  const [isCreatingProfile, setIsCreatingProfile] = useState(false);

  const [viewError, setViewError] = useState<string | null>(null);
  const [chatError, setChatError] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota issues
    }
  }, [state]);

  function handleSelectView(view: WorkspaceView) {
    setViewError(null);
    setActiveView(view);
  }

  function handleSelectSeedProfile(profileId: "ananya" | "aarav") {
    setViewError(null);
    setChatError(null);
    setState(SEED_PROFILES[profileId]);
    setActiveView("weekly");
  }

  async function handleCreateCustomProfile(customProfile: StudentProfile) {
    setIsCreatingProfile(true);
    setProfileError(null);
    try {
      const discovery = await postJson<{
        summary: string;
        pathways: CareerPathway[];
      }>("/api/career/discover", {
        profile: customProfile,
        confusion: customProfile.confusion,
        interests: customProfile.interests,
        strengths: customProfile.strengths,
        constraints: customProfile.constraints,
      });

      const primaryPathway = discovery.pathways[0];
      const updatedProfile: StudentProfile = {
        ...customProfile,
        northStar: primaryPathway?.title || customProfile.northStar,
        stream: primaryPathway?.streamOrDegree || customProfile.stream,
      };

      const [roadmapRes, oppsRes] = await Promise.all([
        postJson<{ milestones: Omit<RoadmapMilestone, "completed">[] }>(
          "/api/career/roadmap",
          {
            profile: updatedProfile,
            targetPathway: primaryPathway,
            currentSkills: updatedProfile.skills,
          }
        ),
        postJson<{ opportunities: Omit<OpportunityItem, "saved">[] }>(
          "/api/career/match-opportunities",
          { profile: updatedProfile }
        ),
      ]);

      const milestones: RoadmapMilestone[] = roadmapRes.milestones.map((m) => ({
        ...m,
        horizon:
          m.horizon === "short" || m.horizon === "medium" || m.horizon === "long"
            ? m.horizon
            : "short",
        skillGapStatus:
          m.skillGapStatus === "gap" ||
          m.skillGapStatus === "building" ||
          m.skillGapStatus === "ready"
            ? m.skillGapStatus
            : "building",
        completed: false,
      }));

      const opportunities: OpportunityItem[] = oppsRes.opportunities.map(
        (o, idx) => ({
          ...o,
          category:
            o.category === "Hackathon" ||
            o.category === "Internship" ||
            o.category === "Fellowship"
              ? o.category
              : "Hackathon",
          eligibilityStatus:
            o.eligibilityStatus === "Eligible Now" ||
            o.eligibilityStatus === "Prepare First"
              ? o.eligibilityStatus
              : "Eligible Now",
          saved: idx === 0,
        })
      );

      const weeklyRes = await postJson<{
        agentBrief: string;
        tasks: Array<{
          id: string;
          title: string;
          category: TaskCategory;
          daySlot: string;
          durationHours: number;
          linkedTo: string;
          whyItMatters: string;
        }>;
        proposal: {
          id: string;
          title: string;
          rationale: string;
          actionType: "add_task" | "focus_shift";
          suggestedTaskTitle: string;
          suggestedTaskCategory: TaskCategory;
          suggestedHours: number;
        };
      }>("/api/career/weekly-plan", {
        profile: updatedProfile,
        milestones,
        savedOpportunities: opportunities.filter((o) => o.saved),
        completedTaskCount: 0,
      });

      setState({
        profile: updatedProfile,
        discoverySummary: discovery.summary,
        pathways: discovery.pathways,
        milestones,
        agentBrief: weeklyRes.agentBrief,
        weeklyTasks: weeklyRes.tasks.map((t) => ({ ...t, completed: false })),
        proposals: [{ ...weeklyRes.proposal, status: "pending" }],
        opportunities,
        messages: [
          {
            id: `msg-${Date.now()}`,
            role: "agent",
            text: `Welcome, ${updatedProfile.name}. Based on your stage (${updatedProfile.stage}) and what feels confusing right now, I mapped 3 pathways and built a ${updatedProfile.hoursPerWeek}h/week plan around "${updatedProfile.northStar}".`,
            nextStepQuestion:
              "Want to inspect the 3 pathways in Discover Career, or jump straight into your first task this week?",
          },
        ],
      });

      setIsProfileOpen(false);
      setActiveView("discover");
    } catch (err) {
      setProfileError(
        err instanceof Error ? err.message : "Failed to initialize profile."
      );
    } finally {
      setIsCreatingProfile(false);
    }
  }

  // Block 8: Weekly Plan handlers
  function handleToggleTask(taskId: string) {
    setState((prev) => ({
      ...prev,
      weeklyTasks: prev.weeklyTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  }

  function handleAddCustomTask(
    title: string,
    category: TaskCategory,
    hours: number
  ) {
    setState((prev) => ({
      ...prev,
      weeklyTasks: [
        {
          id: `custom-${Date.now()}`,
          title,
          category,
          daySlot: "This Week",
          durationHours: hours,
          linkedTo: prev.profile.northStar,
          whyItMatters: "Added manually to keep your personal plan aligned.",
          completed: false,
        },
        ...prev.weeklyTasks,
      ],
    }));
  }

  function handleApproveProposal(proposalId: string) {
    setState((prev) => {
      const target = prev.proposals.find((p) => p.id === proposalId);
      if (!target) return prev;
      return {
        ...prev,
        proposals: prev.proposals.map((p) =>
          p.id === proposalId ? { ...p, status: "approved" } : p
        ),
        weeklyTasks: target.suggestedTaskTitle
          ? [
              {
                id: `prop-task-${Date.now()}`,
                title: target.suggestedTaskTitle,
                category: target.suggestedTaskCategory || "opportunity",
                daySlot: "This Week",
                durationHours: target.suggestedHours || 2,
                linkedTo: target.title,
                whyItMatters: target.rationale,
                completed: false,
              },
              ...prev.weeklyTasks,
            ]
          : prev.weeklyTasks,
      };
    });
  }

  function handleDismissProposal(proposalId: string) {
    setState((prev) => ({
      ...prev,
      proposals: prev.proposals.map((p) =>
        p.id === proposalId ? { ...p, status: "dismissed" } : p
      ),
    }));
  }

  async function handleRegenerateWeeklyPlan() {
    setIsRegeneratingPlan(true);
    setViewError(null);
    try {
      const completedCount = state.weeklyTasks.filter((t) => t.completed).length;
      const data = await postJson<{
        agentBrief: string;
        tasks: Array<{
          id: string;
          title: string;
          category: TaskCategory;
          daySlot: string;
          durationHours: number;
          linkedTo: string;
          whyItMatters: string;
        }>;
        proposal: {
          id: string;
          title: string;
          rationale: string;
          actionType: "add_task" | "focus_shift";
          suggestedTaskTitle: string;
          suggestedTaskCategory: TaskCategory;
          suggestedHours: number;
        };
      }>("/api/career/weekly-plan", {
        profile: state.profile,
        milestones: state.milestones,
        savedOpportunities: state.opportunities.filter((o) => o.saved),
        completedTaskCount: completedCount,
      });

      setState((prev) => ({
        ...prev,
        agentBrief: data.agentBrief,
        weeklyTasks: data.tasks.map((t) => ({ ...t, completed: false })),
        proposals: [{ ...data.proposal, status: "pending" }],
      }));
    } catch (err) {
      setViewError(
        err instanceof Error ? err.message : "Could not refresh weekly plan."
      );
    } finally {
      setIsRegeneratingPlan(false);
    }
  }

  // Block 1: Discovery handlers
  async function handleRunDiscovery(input: {
    stage: StudentStage;
    confusion: string;
    interests: string[];
    strengths: string[];
    constraints: string;
  }) {
    setIsDiscovering(true);
    setViewError(null);
    try {
      const updatedProfile: StudentProfile = {
        ...state.profile,
        stage: input.stage,
        confusion: input.confusion,
        interests: input.interests,
        strengths: input.strengths,
        constraints: input.constraints,
      };
      const data = await postJson<{
        summary: string;
        pathways: CareerPathway[];
      }>("/api/career/discover", {
        profile: updatedProfile,
        ...input,
      });

      setState((prev) => ({
        ...prev,
        profile: updatedProfile,
        discoverySummary: data.summary,
        pathways: data.pathways,
      }));
    } catch (err) {
      setViewError(
        err instanceof Error ? err.message : "Could not analyze pathways."
      );
    } finally {
      setIsDiscovering(false);
    }
  }

  async function handleSelectPathway(pathway: CareerPathway) {
    setIsRebuildingRoadmap(true);
    setViewError(null);
    try {
      const updatedProfile: StudentProfile = {
        ...state.profile,
        northStar: pathway.title,
        stream: pathway.streamOrDegree,
      };

      const roadmapData = await postJson<{
        milestones: Omit<RoadmapMilestone, "completed">[];
      }>("/api/career/roadmap", {
        profile: updatedProfile,
        targetPathway: pathway,
        currentSkills: updatedProfile.skills,
      });

      const newMilestones: RoadmapMilestone[] = roadmapData.milestones.map(
        (m) => ({
          ...m,
          horizon:
            m.horizon === "short" ||
            m.horizon === "medium" ||
            m.horizon === "long"
              ? m.horizon
              : "short",
          skillGapStatus:
            m.skillGapStatus === "gap" ||
            m.skillGapStatus === "building" ||
            m.skillGapStatus === "ready"
              ? m.skillGapStatus
              : "building",
          completed: false,
        })
      );

      setState((prev) => ({
        ...prev,
        profile: updatedProfile,
        milestones: newMilestones,
        messages: [
          ...prev.messages,
          {
            id: `msg-path-${Date.now()}`,
            role: "agent",
            text: `Updated your North Star to "${pathway.title}". I also rebuilt your 6-step roadmap starting with "${newMilestones[0]?.title}".`,
            nextStepQuestion:
              "Want me to refresh your Weekly Action Plan to match this new roadmap?",
          },
        ],
      }));
      setActiveView("roadmap");
    } catch (err) {
      setViewError(
        err instanceof Error ? err.message : "Could not rebuild roadmap."
      );
    } finally {
      setIsRebuildingRoadmap(false);
    }
  }

  // Block 2: Roadmap handlers
  function handleToggleMilestone(milestoneId: string) {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === milestoneId ? { ...m, completed: !m.completed } : m
      ),
    }));
  }

  function handleAddMilestoneToWeekly(milestone: RoadmapMilestone) {
    setState((prev) => ({
      ...prev,
      weeklyTasks: [
        {
          id: `ms-task-${Date.now()}`,
          title: `Advance milestone: ${milestone.title}`,
          category: "build",
          daySlot: "This Week",
          durationHours: 2.5,
          linkedTo: milestone.title,
          whyItMatters: `Produces deliverable: ${milestone.deliverable}`,
          completed: false,
        },
        ...prev.weeklyTasks,
      ],
    }));
  }

  async function handleRebuildRoadmap() {
    setIsRebuildingRoadmap(true);
    setViewError(null);
    try {
      const data = await postJson<{
        milestones: Omit<RoadmapMilestone, "completed">[];
      }>("/api/career/roadmap", {
        profile: state.profile,
        targetPathway: {
          title: state.profile.northStar,
          streamOrDegree: state.profile.stream,
        },
        currentSkills: state.profile.skills,
      });

      setState((prev) => ({
        ...prev,
        milestones: data.milestones.map((m) => ({
          ...m,
          horizon:
            m.horizon === "short" ||
            m.horizon === "medium" ||
            m.horizon === "long"
              ? m.horizon
              : "short",
          skillGapStatus:
            m.skillGapStatus === "gap" ||
            m.skillGapStatus === "building" ||
            m.skillGapStatus === "ready"
              ? m.skillGapStatus
              : "building",
          completed: false,
        })),
      }));
    } catch (err) {
      setViewError(
        err instanceof Error ? err.message : "Could not rebuild roadmap."
      );
    } finally {
      setIsRebuildingRoadmap(false);
    }
  }

  // Block 5: Opportunities handlers
  function handleToggleSaveOpportunity(id: string) {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, saved: !o.saved } : o
      ),
    }));
  }

  function handleAddPrepToWeekly(opp: OpportunityItem) {
    setState((prev) => ({
      ...prev,
      weeklyTasks: [
        {
          id: `opp-task-${Date.now()}`,
          title: opp.prepTaskTitle,
          category: "opportunity",
          daySlot: "Before Deadline",
          durationHours: 2,
          linkedTo: opp.title,
          whyItMatters: `Prepares your application before ${opp.deadline}.`,
          completed: false,
        },
        ...prev.weeklyTasks,
      ],
    }));
  }

  async function handleMatchMoreOpportunities(query: string) {
    setIsMatchingOpportunities(true);
    setViewError(null);
    try {
      const data = await postJson<{
        opportunities: Omit<OpportunityItem, "saved">[];
      }>("/api/career/match-opportunities", {
        profile: state.profile,
        query,
      });

      const newItems: OpportunityItem[] = data.opportunities.map((o) => ({
        ...o,
        id: `${o.id}-${Date.now()}`,
        category:
          o.category === "Hackathon" ||
          o.category === "Internship" ||
          o.category === "Fellowship"
            ? o.category
            : "Hackathon",
        eligibilityStatus:
          o.eligibilityStatus === "Eligible Now" ||
          o.eligibilityStatus === "Prepare First"
            ? o.eligibilityStatus
            : "Eligible Now",
        saved: false,
      }));

      setState((prev) => ({
        ...prev,
        opportunities: [...newItems, ...prev.opportunities],
      }));
    } catch (err) {
      setViewError(
        err instanceof Error
          ? err.message
          : "Could not find matching opportunities."
      );
    } finally {
      setIsMatchingOpportunities(false);
    }
  }

  // Block 8: Agent Chat handlers
  async function handleSendMessage(message: string) {
    setIsSendingChat(true);
    setChatError(null);
    const studentMsgId = `s-${Date.now()}`;

    setState((prev) => ({
      ...prev,
      messages: [
        ...prev.messages,
        { id: studentMsgId, role: "student", text: message },
      ],
    }));

    try {
      const data = await postJson<{
        reply: string;
        nextStepQuestion: string;
        suggestedTask: {
          shouldOffer: boolean;
          title: string;
          category: TaskCategory;
          durationHours: number;
          whyItMatters: string;
        };
      }>("/api/career/agent-chat", {
        message,
        activeView,
        profile: state.profile,
        milestones: state.milestones,
        weeklyTasks: state.weeklyTasks,
        savedOpportunities: state.opportunities.filter((o) => o.saved),
        history: state.messages.slice(-4),
      });

      setState((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          {
            id: `a-${Date.now()}`,
            role: "agent",
            text: data.reply,
            nextStepQuestion: data.nextStepQuestion,
            suggestedTask: data.suggestedTask?.shouldOffer
              ? { ...data.suggestedTask, added: false }
              : undefined,
          },
        ],
      }));
    } catch (err) {
      setChatError(
        err instanceof Error
          ? err.message
          : "Career companion could not reply."
      );
    } finally {
      setIsSendingChat(false);
    }
  }

  function handleAcceptSuggestedTask(
    messageId: string,
    task: {
      title: string;
      category: TaskCategory;
      durationHours: number;
      whyItMatters: string;
    }
  ) {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) =>
        m.id === messageId && m.suggestedTask
          ? { ...m, suggestedTask: { ...m.suggestedTask, added: true } }
          : m
      ),
      weeklyTasks: [
        {
          id: `agent-task-${Date.now()}`,
          title: task.title,
          category:
            task.category === "learn" ||
            task.category === "build" ||
            task.category === "opportunity"
              ? task.category
              : "build",
          daySlot: "This Week",
          durationHours: task.durationHours || 1.5,
          linkedTo: prev.profile.northStar,
          whyItMatters: task.whyItMatters,
          completed: false,
        },
        ...prev.weeklyTasks,
      ],
    }));
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopBar
        activeView={activeView}
        onSelectView={handleSelectView}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Block Viewport */}
          <div className="lg:col-span-8 min-w-0">
            {activeView === "weekly" && (
              <WeeklyPlanView
                state={state}
                onToggleTask={handleToggleTask}
                onAddCustomTask={handleAddCustomTask}
                onApproveProposal={handleApproveProposal}
                onDismissProposal={handleDismissProposal}
                onRegeneratePlan={handleRegenerateWeeklyPlan}
                onNavigate={handleSelectView}
                isRegenerating={isRegeneratingPlan}
                error={viewError}
              />
            )}

            {activeView === "discover" && (
              <DiscoverCareerView
                state={state}
                onRunDiscovery={handleRunDiscovery}
                onSelectPathway={handleSelectPathway}
                isDiscovering={isDiscovering}
                isSyncingRoadmap={isRebuildingRoadmap}
                error={viewError}
              />
            )}

            {activeView === "roadmap" && (
              <RoadmapView
                state={state}
                onToggleMilestone={handleToggleMilestone}
                onAddMilestoneToWeekly={handleAddMilestoneToWeekly}
                onRebuildRoadmap={handleRebuildRoadmap}
                isRebuilding={isRebuildingRoadmap}
                error={viewError}
              />
            )}

            {activeView === "opportunities" && (
              <OpportunitiesView
                state={state}
                onToggleSaveOpportunity={handleToggleSaveOpportunity}
                onAddPrepToWeekly={handleAddPrepToWeekly}
                onMatchMoreOpportunities={handleMatchMoreOpportunities}
                isMatching={isMatchingOpportunities}
                error={viewError}
              />
            )}
          </div>

          {/* Desktop Persistent Block 8 Career Companion */}
          <div className="hidden lg:block lg:col-span-4">
            <CareerAgentPanel
              state={state}
              activeView={activeView}
              onSendMessage={handleSendMessage}
              onAcceptSuggestedTask={handleAcceptSuggestedTask}
              isSending={isSendingChat}
              error={chatError}
            />
          </div>
        </div>
      </main>

      {/* Mobile Companion Toggle Button */}
      <div className="lg:hidden fixed bottom-4 right-4 z-30">
        <button
          type="button"
          onClick={() => setMobileAgentOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg"
        >
          <Compass className="w-4 h-4" aria-hidden="true" />
          Ask Career Agent
        </button>
      </div>

      {/* Mobile Companion Drawer */}
      {mobileAgentOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Personal Career Agent"
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end"
        >
          <div className="w-full max-w-md bg-slate-50 h-full p-3 flex flex-col">
            <div className="flex justify-end pb-2">
              <button
                type="button"
                onClick={() => setMobileAgentOpen(false)}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg"
              >
                Close Companion
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <CareerAgentPanel
                state={state}
                activeView={activeView}
                onSendMessage={handleSendMessage}
                onAcceptSuggestedTask={handleAcceptSuggestedTask}
                isSending={isSendingChat}
                error={chatError}
              />
            </div>
          </div>
        </div>
      )}

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        activeProfileId={state.profile.id}
        onSelectSeedProfile={handleSelectSeedProfile}
        onCreateCustomProfile={handleCreateCustomProfile}
        isGenerating={isCreatingProfile}
        error={profileError}
      />
    </div>
  );
}
