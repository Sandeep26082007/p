import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function handleApiError(res: express.Response, err: unknown) {
  console.error("[Career OS API Error]:", err);
  const message =
    err instanceof Error ? err.message : "An unexpected error occurred.";
  const status =
    typeof (err as { status?: number })?.status === "number"
      ? (err as { status: number }).status
      : message.includes("API_KEY") || message.includes("Secrets")
      ? 400
      : 500;
  res.status(status).json({ error: message });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // 1. Block 1: Discover Career Pathways
  app.post("/api/career/discover", async (req, res) => {
    try {
      const { profile, confusion, interests, strengths, constraints } =
        req.body;
      const ai = getAiClient();

      const prompt = `
Student Profile:
- Name: ${profile?.name || "Student"}
- Current Stage: ${profile?.stage || "Class 10"}
- Location: ${profile?.location || "India"}
- Weekly Study Hours Available: ${profile?.hoursPerWeek || 10}
- Current Confusion: ${confusion || profile?.confusion || "Unsure which stream, skills, and projects to focus on"}
- Interests: ${(interests || profile?.interests || []).join(", ")}
- Strengths / Subjects Liked: ${(strengths || profile?.strengths || []).join(", ")}
- Constraints / Preferences: ${constraints || profile?.constraints || "Needs beginner-friendly, affordable, practical steps"}

Recommend 3 distinct, realistic career pathways suited to this student's exact academic stage (e.g., if Class 10, guide stream selection like MPC vs BiPC vs Design/Commerce + foundation skills; if Intermediate/B.Tech, guide role tracks, core skills, and realistic entry steps).
For each pathway, provide:
- id: short kebab-case slug
- title: clear career or stream-to-career title
- fitReason: 2 concise sentences explaining why this fits their specific strengths and confusion
- streamOrDegree: exact stream/degree recommendation after their current stage (e.g. "Class 11–12 MPC + Computer Science -> B.Tech CSE / Data Science")
- coreSkills: 4 foundational skills to learn first
- realityCheck: honest trade-off or effort required so the student makes an informed decision
- starterProject: one concrete, achievable first mini-project they can build in 1-2 weeks
- timeToFirstMilestone: e.g. "4 weeks"
`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are Disha, a grounded personal AI career companion for students in India. Give honest, stage-appropriate, step-by-step career guidance without buzzwords or hype. Always keep the student in control of their decisions.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description:
                  "A 2-sentence encouraging clarity summary framing how to compare these 3 options.",
              },
              pathways: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    fitReason: { type: Type.STRING },
                    streamOrDegree: { type: Type.STRING },
                    coreSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    realityCheck: { type: Type.STRING },
                    starterProject: { type: Type.STRING },
                    timeToFirstMilestone: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "title",
                    "fitReason",
                    "streamOrDegree",
                    "coreSkills",
                    "realityCheck",
                    "starterProject",
                    "timeToFirstMilestone",
                  ],
                },
              },
            },
            required: ["summary", "pathways"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // 2. Block 2: Build Adaptive Career Roadmap
  app.post("/api/career/roadmap", async (req, res) => {
    try {
      const { profile, targetPathway, currentSkills } = req.body;
      const ai = getAiClient();

      const prompt = `
Build a step-by-step Career Roadmap for this student:
- Name: ${profile?.name || "Student"}
- Academic Stage: ${profile?.stage || "B.Tech 2nd Year"}
- Target Career / North Star: ${targetPathway?.title || profile?.northStar || "AI Product Engineer"}
- Stream / Degree Context: ${targetPathway?.streamOrDegree || profile?.stream || "Engineering / Undergraduate"}
- Already Known Skills: ${(currentSkills || profile?.skills || []).join(", ") || "Basic fundamentals"}
- Weekly Hours: ${profile?.hoursPerWeek || 12} hours/week

Create 6 actionable milestones spread evenly across 3 horizons:
- "short": Next 30 Days (2 milestones)
- "medium": 3 to 6 Months (2 milestones)
- "long": 6 to 12 Months (2 milestones)

Each milestone must have:
- id: unique slug
- horizon: "short" | "medium" | "long"
- title: concise action-oriented milestone title
- description: 1-2 sentences on what to achieve and why it matters
- skillGapStatus: "gap" (needs focused learning) or "building" (in progress) or "ready" (builds on strength)
- targetSkills: 2-3 specific skills/topics
- deliverable: concrete proof-of-work output (project, portfolio piece, certification, or competition entry)
- estimatedWeeks: integer number of weeks
`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are Disha, a personal AI career planner. Design realistic, sequential milestones tailored to Indian students (Class 10, Inter, or College) with concrete deliverables rather than vague advice.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              milestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    horizon: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    skillGapStatus: { type: Type.STRING },
                    targetSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    deliverable: { type: Type.STRING },
                    estimatedWeeks: { type: Type.INTEGER },
                  },
                  required: [
                    "id",
                    "horizon",
                    "title",
                    "description",
                    "skillGapStatus",
                    "targetSkills",
                    "deliverable",
                    "estimatedWeeks",
                  ],
                },
              },
            },
            required: ["milestones"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // 3. Block 8: Generate Weekly Career Action Plan & Proactive Decision Proposals
  app.post("/api/career/weekly-plan", async (req, res) => {
    try {
      const { profile, milestones, savedOpportunities, completedTaskCount } =
        req.body;
      const ai = getAiClient();

      const prompt = `
Generate a fresh, deeply connected Weekly Career Action Plan for:
- Student: ${profile?.name} (${profile?.stage}, ${profile?.location})
- North Star Goal: ${profile?.northStar}
- Weekly Budget: ${profile?.hoursPerWeek} hours/week
- Current Confusion / Focus: ${profile?.confusion}
- Completed Tasks So Far: ${completedTaskCount ?? 0}
- Active Roadmap Milestones: ${(milestones || [])
        .slice(0, 4)
        .map(
          (m: { title: string; horizon: string; completed?: boolean }) =>
            `${m.title} (${m.horizon}, ${m.completed ? "done" : "active"})`
        )
        .join("; ")}
- Saved Opportunities & Deadlines: ${(savedOpportunities || [])
        .map(
          (o: { title: string; deadline: string; category: string }) =>
            `${o.title} (${o.category}, deadline: ${o.deadline})`
        )
        .join("; ") || "None saved yet"}

Return:
1. agentBrief: 2-3 clear sentences explaining the overarching priority for this week based on their roadmap + upcoming deadlines.
2. tasks: 5 concrete tasks for this week. Each task has:
   - id: unique short id
   - title: crisp action item
   - category: "learn" | "build" | "opportunity"
   - daySlot: e.g. "Mon-Tue", "Wed", "Thu-Fri", "Sat", "Sun"
   - durationHours: number (e.g. 2, 1.5, 3)
   - linkedTo: name of the roadmap milestone or opportunity this advances
   - whyItMatters: 1 concise sentence
3. proposal: 1 thoughtful strategic suggestion where the student stays in control (e.g., adjusting hours before a hackathon deadline, picking between two project scopes, or tackling a specific skill gap). Has:
   - id: short id
   - title: clear decision title
   - rationale: 2 sentences explaining what triggered this suggestion
   - actionType: "add_task" | "focus_shift"
   - suggestedTaskTitle: optional concrete task title to add if approved
   - suggestedTaskCategory: "learn" | "build" | "opportunity"
   - suggestedHours: number
`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are Disha, the student's personal AI career agent (Block 8). Connect their career roadmap, skills, and opportunities into one realistic weekly plan that respects their weekly hour budget and keeps them in control of major decisions.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              agentBrief: { type: Type.STRING },
              tasks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                    daySlot: { type: Type.STRING },
                    durationHours: { type: Type.NUMBER },
                    linkedTo: { type: Type.STRING },
                    whyItMatters: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "title",
                    "category",
                    "daySlot",
                    "durationHours",
                    "linkedTo",
                    "whyItMatters",
                  ],
                },
              },
              proposal: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  rationale: { type: Type.STRING },
                  actionType: { type: Type.STRING },
                  suggestedTaskTitle: { type: Type.STRING },
                  suggestedTaskCategory: { type: Type.STRING },
                  suggestedHours: { type: Type.NUMBER },
                },
                required: [
                  "id",
                  "title",
                  "rationale",
                  "actionType",
                  "suggestedTaskTitle",
                  "suggestedTaskCategory",
                  "suggestedHours",
                ],
              },
            },
            required: ["agentBrief", "tasks", "proposal"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // 4. Block 8: Context-Aware Career Companion Conversation + Opportunity Match
  app.post("/api/career/agent-chat", async (req, res) => {
    try {
      const {
        message,
        activeView,
        profile,
        milestones,
        weeklyTasks,
        savedOpportunities,
        history,
      } = req.body;
      const ai = getAiClient();

      const contextBlock = `
Student Context:
- Name: ${profile?.name}
- Stage: ${profile?.stage}
- North Star: ${profile?.northStar}
- Weekly Hours: ${profile?.hoursPerWeek}
- Current Confusion: ${profile?.confusion}
- Current Active Workspace Tab: ${activeView}
- Completed Weekly Tasks: ${(weeklyTasks || []).filter((t: { completed: boolean }) => t.completed).length} / ${(weeklyTasks || []).length}
- Pending Roadmap Milestones: ${(milestones || [])
        .filter((m: { completed: boolean }) => !m.completed)
        .slice(0, 3)
        .map((m: { title: string }) => m.title)
        .join(", ")}
- Saved Opportunities: ${(savedOpportunities || [])
        .map((o: { title: string; deadline: string }) => `${o.title} (${o.deadline})`)
        .join(", ") || "None"}

Recent Conversation:
${(history || [])
  .slice(-4)
  .map((h: { role: string; text: string }) => `${h.role}: ${h.text}`)
  .join("\n")}

Student's Message:
"${message}"
`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: contextBlock,
        config: {
          systemInstruction:
            "You are Disha, a calm, thoughtful personal AI career companion. Never act like a generic Q&A bot. Give direct, step-by-step guidance grounded in the student's current stage, roadmap, and weekly hours. When appropriate, propose one concrete next task the student can choose to add to their weekly plan (keep them in control).",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description:
                  "Direct, empathetic, practical guidance in 2-4 crisp sentences or short actionable steps.",
              },
              nextStepQuestion: {
                type: Type.STRING,
                description:
                  "One brief clarifying follow-up question or nudge to keep momentum.",
              },
              suggestedTask: {
                type: Type.OBJECT,
                properties: {
                  shouldOffer: { type: Type.BOOLEAN },
                  title: { type: Type.STRING },
                  category: { type: Type.STRING },
                  durationHours: { type: Type.NUMBER },
                  whyItMatters: { type: Type.STRING },
                },
                required: [
                  "shouldOffer",
                  "title",
                  "category",
                  "durationHours",
                  "whyItMatters",
                ],
              },
            },
            required: ["reply", "nextStepQuestion", "suggestedTask"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // 5. Block 5: AI Opportunity Eligibility & Action Match
  app.post("/api/career/match-opportunities", async (req, res) => {
    try {
      const { profile, query } = req.body;
      const ai = getAiClient();

      const prompt = `
Student: ${profile?.name}, Stage: ${profile?.stage}, Location: ${profile?.location}
North Star Goal: ${profile?.northStar}
Skills: ${(profile?.skills || []).join(", ")}
Interests: ${(profile?.interests || []).join(", ")}
Custom Filter / Goal: ${query || "Find realistic hackathons, internships, or fellowships suited to my exact academic stage"}

Suggest 3 realistic, concrete opportunities (Hackathons, Internships, or Scholarships/Fellowships) relevant to Indian students at this exact stage (e.g. if Class 10/Inter: Olympiads, ATL Tinkerthon, Inspire Awards, Junior Buildathons, CBSE/State Coding challenges, Pre-college fellowships; if College/B.Tech: Hack2skill buildathons, Smart India Hackathon, GSoC, IIT/IIIT summer internships, Flipkart Grid, Reliance/AICTE scholarships).
Return structured items with eligibility clarity and one concrete prep action.
`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are Disha's opportunity matcher. Match students only to stage-eligible programs with realistic timelines and honest preparation requirements.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              opportunities: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    organizer: { type: Type.STRING },
                    category: {
                      type: Type.STRING,
                      description:
                        "One of: Hackathon, Internship, Fellowship",
                    },
                    deadline: { type: Type.STRING },
                    mode: { type: Type.STRING },
                    eligibilityStatus: {
                      type: Type.STRING,
                      description: "Eligible Now or Prepare First",
                    },
                    eligibilityReason: { type: Type.STRING },
                    prepTaskTitle: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "title",
                    "organizer",
                    "category",
                    "deadline",
                    "mode",
                    "eligibilityStatus",
                    "eligibilityReason",
                    "prepTaskTitle",
                  ],
                },
              },
            },
            required: ["opportunities"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Disha Career OS running on http://localhost:${PORT}`);
  });
}

startServer();
