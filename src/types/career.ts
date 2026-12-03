export type WorkspaceView = "weekly" | "discover" | "roadmap" | "opportunities";

export type StudentStage =
  | "Class 10"
  | "Intermediate (Class 11-12)"
  | "B.Tech / Undergraduate (Year 1-2)"
  | "Final Year / Job Ready";

export interface StudentProfile {
  id: string;
  name: string;
  stage: StudentStage;
  location: string;
  avatarUrl?: string;
  northStar: string;
  stream: string;
  hoursPerWeek: number;
  confusion: string;
  interests: string[];
  strengths: string[];
  skills: string[];
  constraints: string;
}

export interface CareerPathway {
  id: string;
  title: string;
  fitReason: string;
  streamOrDegree: string;
  coreSkills: string[];
  realityCheck: string;
  starterProject: string;
  timeToFirstMilestone: string;
}

export type MilestoneHorizon = "short" | "medium" | "long";

export interface RoadmapMilestone {
  id: string;
  horizon: MilestoneHorizon;
  title: string;
  description: string;
  skillGapStatus: "gap" | "building" | "ready";
  targetSkills: string[];
  deliverable: string;
  estimatedWeeks: number;
  completed: boolean;
}

export type TaskCategory = "learn" | "build" | "opportunity";

export interface WeeklyTask {
  id: string;
  title: string;
  category: TaskCategory;
  daySlot: string;
  durationHours: number;
  linkedTo: string;
  whyItMatters: string;
  completed: boolean;
}

export interface AgentProposal {
  id: string;
  title: string;
  rationale: string;
  actionType: "add_task" | "focus_shift";
  suggestedTaskTitle: string;
  suggestedTaskCategory: TaskCategory;
  suggestedHours: number;
  status: "pending" | "approved" | "dismissed";
}

export type OpportunityCategory = "Hackathon" | "Internship" | "Fellowship";

export interface OpportunityItem {
  id: string;
  title: string;
  organizer: string;
  category: OpportunityCategory;
  deadline: string;
  mode: string;
  eligibilityStatus: "Eligible Now" | "Prepare First";
  eligibilityReason: string;
  prepTaskTitle: string;
  saved: boolean;
}

export interface AgentMessage {
  id: string;
  role: "agent" | "student";
  text: string;
  nextStepQuestion?: string;
  suggestedTask?: {
    shouldOffer: boolean;
    title: string;
    category: TaskCategory;
    durationHours: number;
    whyItMatters: string;
    added?: boolean;
  };
}

export interface CareerOSState {
  profile: StudentProfile;
  discoverySummary: string;
  pathways: CareerPathway[];
  milestones: RoadmapMilestone[];
  agentBrief: string;
  weeklyTasks: WeeklyTask[];
  proposals: AgentProposal[];
  opportunities: OpportunityItem[];
  messages: AgentMessage[];
}
