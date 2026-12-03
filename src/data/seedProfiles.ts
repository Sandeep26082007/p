import { CareerOSState } from "../types/career";

export const SEED_PROFILES: Record<string, CareerOSState> = {
  ananya: {
    profile: {
      id: "ananya",
      name: "Ananya Reddy",
      stage: "B.Tech / Undergraduate (Year 1-2)",
      location: "Hyderabad, Telangana",
      avatarUrl: "/src/assets/images/avatar_student_ananya_1796284762714.jpg",
      northStar: "AI & Full-Stack Product Engineer",
      stream: "B.Tech CSE (2nd Year)",
      hoursPerWeek: 12,
      confusion:
        "I know basic Python and HTML/CSS, but I am confused whether to grind DSA daily, build web projects, or enter hackathons to land a summer internship.",
      interests: ["Applied AI", "Web Apps", "Hackathons", "Product Design"],
      strengths: ["Problem solving", "Visual UI sense", "Consistent notes"],
      skills: ["Python", "HTML & CSS", "Basic JavaScript", "Git"],
      constraints:
        "Balancing college semester exams; looking for free resources and remote or Hyderabad opportunities.",
    },
    discoverySummary:
      "Your blend of visual design sense and Python fundamentals makes product-focused engineering a stronger starting lane than pure competitive programming. Build one deployed AI utility first, then layer DSA steadily.",
    pathways: [
      {
        id: "ai-fullstack-engineer",
        title: "AI & Full-Stack Product Engineer",
        fitReason:
          "Combines your visual UI sense with Python basics so you can build end-to-end applications recruiters and hackathon judges can test immediately.",
        streamOrDegree:
          "B.Tech CSE + TypeScript/React + Backend APIs + Applied LLM Integrations",
        coreSkills: ["React & TypeScript", "Node.js / Express", "SQL Basics", "Prompt & API Design"],
        realityCheck:
          "Requires shipping complete working projects rather than watching tutorials; you still need core array/tree DSA for internship screens.",
        starterProject:
          "Campus Study Notes Summarizer with topic-wise quiz export",
        timeToFirstMilestone: "3 weeks",
      },
      {
        id: "data-ml-analyst",
        title: "Applied Data & ML Engineer",
        fitReason:
          "Leverages your Python background and structured note-taking into data pipelines, evaluation metrics, and practical predictive models.",
        streamOrDegree:
          "B.Tech CSE + Python Data Stack + Statistics + FastAPI Deployment",
        coreSkills: ["Pandas & NumPy", "SQL Queries", "Scikit-Learn", "Data Visualization"],
        realityCheck:
          "Entry-level internships are competitive for 2nd-year students unless backed by clean Kaggle or real local datasets.",
        starterProject:
          "Hyderabad Transit & Weather Commute Delay Explorer",
        timeToFirstMilestone: "4 weeks",
      },
      {
        id: "ux-design-technologist",
        title: "Design Engineer / Frontend Specialist",
        fitReason:
          "Turns your eye for clarity and visual layout into high-craft interactive interfaces and accessible design systems.",
        streamOrDegree:
          "B.Tech CSE + Figma Systems + Modern CSS & React + Accessibility",
        coreSkills: ["Figma Prototyping", "Tailwind CSS", "React State Patterns", "WCAG Accessibility"],
        realityCheck:
          "Portfolios are judged strictly on polish, responsiveness, and live interactive links rather than certificates.",
        starterProject:
          "Interactive College Timetable & Exam Countdown Planner",
        timeToFirstMilestone: "2 weeks",
      },
    ],
    milestones: [
      {
        id: "m1-react-ts",
        horizon: "short",
        title: "Ship Interactive React + TypeScript Foundations",
        description:
          "Bridge the gap from static HTML/CSS to component state, forms, and API fetching without getting stuck in long video playlists.",
        skillGapStatus: "building",
        targetSkills: ["TypeScript", "React Hooks", "Fetch APIs"],
        deliverable: "Live 2-page interactive web app deployed on GitHub Pages or Vercel",
        estimatedWeeks: 3,
        completed: true,
      },
      {
        id: "m2-first-hackathon",
        horizon: "short",
        title: "Complete First 24-Hour Hackathon Prototype",
        description:
          "Use a focused buildathon deadline to force scope discipline, Git collaboration, and a 3-minute working demo.",
        skillGapStatus: "gap",
        targetSkills: ["Rapid Prototyping", "Git Branching", "Demo Pitching"],
        deliverable: "Public GitHub repo + 2-minute demo video for Hack2skill",
        estimatedWeeks: 2,
        completed: false,
      },
      {
        id: "m3-backend-db",
        horizon: "medium",
        title: "Build Full-Stack AI App with Persistent Storage",
        description:
          "Move beyond frontend-only demos by connecting an Express API route, structured validation, and persistent user state.",
        skillGapStatus: "gap",
        targetSkills: ["Express APIs", "Schema Validation", "Gemini API Integration"],
        deliverable: "Deployed full-stack utility with README architecture diagram",
        estimatedWeeks: 5,
        completed: false,
      },
      {
        id: "m4-dsa-core",
        horizon: "medium",
        title: "Master Core Interview Patterns (Arrays, HashMaps, Trees)",
        description:
          "Solve 60 curated medium-easy problems systematically instead of random grinding so you clear summer internship OAs.",
        skillGapStatus: "gap",
        targetSkills: ["HashMaps & Sliding Window", "Recursion & Trees", "Time Complexity"],
        deliverable: "Annotated pattern notebook covering 60 solved problems",
        estimatedWeeks: 8,
        completed: false,
      },
      {
        id: "m5-oss-internship",
        horizon: "long",
        title: "Apply to Summer 2027 Engineering Internships & OSS",
        description:
          "Package 2 live projects and hackathon experience into a crisp 1-page resume and apply early to product startups and GSoC orgs.",
        skillGapStatus: "ready",
        targetSkills: ["Resume Tailoring", "Open-Source PRs", "Mock Interviews"],
        deliverable: "15 targeted internship applications + 2 merged OSS pull requests",
        estimatedWeeks: 8,
        completed: false,
      },
      {
        id: "m6-capstone-portfolio",
        horizon: "long",
        title: "Publish Proof-of-Work Engineering Portfolio",
        description:
          "Document technical decisions, before/after latency or UX improvements, and architecture notes for every flagship build.",
        skillGapStatus: "ready",
        targetSkills: ["Technical Writing", "System Trade-offs", "Case Studies"],
        deliverable: "Personal portfolio site featuring 3 case studies",
        estimatedWeeks: 4,
        completed: false,
      },
    ],
    agentBrief:
      "You have 12 hours budgeted this week and a Hack2skill deadline approaching at ACE Engineering College. Instead of splitting energy across random DSA problems, spend 6 hours finishing your working prototype and 4 hours locking down TypeScript API integration.",
    weeklyTasks: [
      {
        id: "t1",
        title: "Build clean API fetch & error-handling state for your prototype",
        category: "build",
        daySlot: "Mon–Tue",
        durationHours: 3,
        linkedTo: "Complete First 24-Hour Hackathon Prototype",
        whyItMatters:
          "Judges test real loading and error handling during live demos.",
        completed: true,
      },
      {
        id: "t2",
        title: "Complete 4 HashMap & Sliding Window problems in Python",
        category: "learn",
        daySlot: "Wed",
        durationHours: 2,
        linkedTo: "Master Core Interview Patterns",
        whyItMatters:
          "Keeps interview readiness moving without derailing build momentum.",
        completed: false,
      },
      {
        id: "t3",
        title: "Draft 3-slide problem-solution flow & test demo script",
        category: "opportunity",
        daySlot: "Thu",
        durationHours: 2,
        linkedTo: "AI Career OS Buildathon (Hack2skill)",
        whyItMatters:
          "Clear storytelling doubles the impact of a working product.",
        completed: false,
      },
      {
        id: "t4",
        title: "Review TypeScript interfaces & Express REST routing patterns",
        category: "learn",
        daySlot: "Fri",
        durationHours: 2,
        linkedTo: "Build Full-Stack AI App with Persistent Storage",
        whyItMatters:
          "Prevents schema mismatches between frontend and backend.",
        completed: false,
      },
      {
        id: "t5",
        title: "Polish GitHub README with screenshots and setup steps",
        category: "build",
        daySlot: "Sat–Sun",
        durationHours: 3,
        linkedTo: "Complete First 24-Hour Hackathon Prototype",
        whyItMatters:
          "Turns a weekend hack into permanent portfolio proof for recruiters.",
        completed: false,
      },
    ],
    proposals: [
      {
        id: "p1-hackathon-scope",
        title: "Pause new DSA topics until Dec 4 Event Day",
        rationale:
          "Your Hack2skill submission closes Thu Dec 3 at 10:00 PM. Reallocating 2 hours from DSA practice to end-to-end testing raises demo reliability without hurting your semester plan.",
        actionType: "add_task",
        suggestedTaskTitle: "Run full 3-minute live demo rehearsal & fix edge cases",
        suggestedTaskCategory: "opportunity",
        suggestedHours: 2,
        status: "pending",
      },
    ],
    opportunities: [
      {
        id: "opp-hack2skill-ace",
        title: "AI-Powered Career OS Buildathon",
        organizer: "Hack2skill · ACE Engineering College, Hyderabad",
        category: "Hackathon",
        deadline: "Dec 3, 2026 · 10:00 PM",
        mode: "Hybrid · Seminar Hall Finals (Dec 4)",
        eligibilityStatus: "Eligible Now",
        eligibilityReason:
          "Open to undergraduate builders; matches your React, Python, and AI product interests.",
        prepTaskTitle: "Prepare final Hack2skill repo, live URL & 3-min pitch",
        saved: true,
      },
      {
        id: "opp-sih-2027",
        title: "Smart India Hackathon Internal Selection Prep",
        organizer: "Ministry of Education Innovation Cell",
        category: "Hackathon",
        deadline: "Feb 15, 2027",
        mode: "Team of 6 · Campus Shortlist",
        eligibilityStatus: "Eligible Now",
        eligibilityReason:
          "Strong fit for 2nd-year CSE students with one deployed full-stack project.",
        prepTaskTitle: "Shortlist 2 SIH problem statements & form a 6-member team",
        saved: false,
      },
      {
        id: "opp-iiith-summer",
        title: "IIIT Hyderabad Summer Research & Product Fellowship",
        organizer: "IIIT Hyderabad",
        category: "Internship",
        deadline: "Mar 10, 2027",
        mode: "On-site · Hyderabad (8 Weeks)",
        eligibilityStatus: "Prepare First",
        eligibilityReason:
          "Requires at least 1 documented AI/software project and solid GitHub history before applying.",
        prepTaskTitle: "Publish 1 detailed AI project case study before February",
        saved: true,
      },
      {
        id: "opp-reliance-ug",
        title: "Reliance Foundation Undergraduate Scholarship",
        organizer: "Reliance Foundation",
        category: "Fellowship",
        deadline: "Jan 20, 2027",
        mode: "Online Aptitude + Profile Review",
        eligibilityStatus: "Eligible Now",
        eligibilityReason:
          "Open to 1st & 2nd year full-time UG students across India based on merit and aptitude.",
        prepTaskTitle: "Gather semester marksheets & complete mock aptitude set",
        saved: false,
      },
    ],
    messages: [
      {
        id: "msg-1",
        role: "agent",
        text: "Welcome back, Ananya. I synced your B.Tech 2nd-year roadmap with Thursday's Hack2skill deadline. Right now, shipping one clean working prototype gives you far more internship leverage than solving disconnected DSA sheets.",
        nextStepQuestion:
          "Do you want to rehearse your Hack2skill demo plan, or adjust next week's balance between DSA and project work?",
      },
    ],
  },

  aarav: {
    profile: {
      id: "aarav",
      name: "Aarav Sharma",
      stage: "Class 10",
      location: "Secunderabad, Telangana",
      avatarUrl: "/src/assets/images/avatar_student_aarav_1796284763401.jpg",
      northStar: "Interactive Computing & Product Design",
      stream: "Choosing between MPC, MEC, and Design Foundation",
      hoursPerWeek: 8,
      confusion:
        "Boards are coming up and everyone tells me to blindly take MPC + JEE coaching, but I love sketching interfaces, solving puzzles, and building small Scratch/Python games. What stream should I choose?",
      interests: ["Logic Puzzles", "UI Sketching", "Game Mechanics", "Robotics"],
      strengths: ["Mathematics", "Visual storytelling", "Curiosity"],
      skills: ["Basic Python", "Canva / Sketching", "School Math"],
      constraints:
        "Need 60% of study time for Class 10 board exam prep; looking for clarity on Class 11-12 streams without closing future options.",
    },
    discoverySummary:
      "You do not have to choose between math and design right now. Taking MPC with Computer Science keeps both B.Tech (CSE/AI) and top Design degrees (B.Des via UCEED/NID) wide open.",
    pathways: [
      {
        id: "mpc-bdes-hci",
        title: "MPC + B.Des / Human-Computer Interaction",
        fitReason:
          "Lets you keep mathematics strong while preparing for UCEED (IIT Bombay/Hyderabad Design) so you can design real digital products.",
        streamOrDegree:
          "Class 11–12 MPC + Computer Science -> B.Des (UCEED) or B.Tech CS + Design",
        coreSkills: ["Visual Sketching", "Logical Reasoning", "Figma Basics", "HTML/CSS"],
        realityCheck:
          "Requires balancing board subjects with a 3-hour/week creative portfolio habit instead of pure rote memorization.",
        starterProject:
          "Redesign your school timetable app on paper + Figma interactive flow",
        timeToFirstMilestone: "3 weeks",
      },
      {
        id: "mpc-cs-game-ai",
        title: "MPC + Computer Science (Software & Simulation)",
        fitReason:
          "Channels your love for math puzzles and game mechanics into real software engineering and interactive graphics.",
        streamOrDegree:
          "Class 11–12 MPC + CS -> B.Tech CSE / Computational Media",
        coreSkills: ["Python Logic", "Coordinate Geometry", "Problem Solving", "Git Basics"],
        realityCheck:
          "Heavy math workload in Class 11–12; make sure you pick a school/junior college that leaves evening hours for hands-on building.",
        starterProject:
          "Build a 2D math-puzzle mini-game in Python Turtle or Pygame",
        timeToFirstMilestone: "4 weeks",
      },
      {
        id: "mec-product-strategy",
        title: "MEC + Product & Digital Economics",
        fitReason:
          "Pairs mathematics and economics with product thinking if you prefer strategy, startups, and user behavior over physics/chemistry.",
        streamOrDegree:
          "Class 11–12 MEC -> IPM / Economics + Product Management or Tech Minor",
        coreSkills: ["Applied Math", "Structured Writing", "Spreadsheet Modeling", "User Research"],
        realityCheck:
          "Closes traditional engineering (B.Tech) eligibility since Physics & Chemistry are dropped after Class 10.",
        starterProject:
          "Analyze canteen wait times at school and propose a token system",
        timeToFirstMilestone: "2 weeks",
      },
    ],
    milestones: [
      {
        id: "a-m1-stream-matrix",
        horizon: "short",
        title: "Compare MPC vs MEC Subject Syllabi & Entrance Doors",
        description:
          "Look at actual Class 11 NCERT Physics, Math, and Economics chapters before deciding so your choice is based on facts, not peer pressure.",
        skillGapStatus: "ready",
        targetSkills: ["Stream Literacy", "Self-Assessment"],
        deliverable: "1-page pros/cons table discussed with parents",
        estimatedWeeks: 2,
        completed: true,
      },
      {
        id: "a-m2-mini-build",
        horizon: "short",
        title: "Build One Interactive Sketch-to-Code Mini Project",
        description:
          "Test whether you enjoy building logic or visual screens more by completing one weekend creation.",
        skillGapStatus: "building",
        targetSkills: ["Python Basics", "Wireframe Sketching"],
        deliverable: "Clickable Figma screen or working Python puzzle",
        estimatedWeeks: 3,
        completed: false,
      },
      {
        id: "a-m3-board-foundation",
        horizon: "medium",
        title: "Lock Class 10 Board Math & Science Core (85%+ Target)",
        description:
          "Protect your academic base so every top junior college and scholarship remains open after March boards.",
        skillGapStatus: "building",
        targetSkills: ["Algebra & Geometry", "Science Concepts", "Time Management"],
        deliverable: "3 timed sample papers reviewed with error log",
        estimatedWeeks: 8,
        completed: false,
      },
      {
        id: "a-m4-uceed-explore",
        horizon: "medium",
        title: "Attempt 2 Past UCEED Spatial & Visualization Puzzles",
        description:
          "Try official IIT Design aptitude questions to see how naturally visual logic clicks for you.",
        skillGapStatus: "gap",
        targetSkills: ["Spatial Reasoning", "Observation", "Perspective Drawing"],
        deliverable: "Completed 2025 UCEED Part-A practice set",
        estimatedWeeks: 4,
        completed: false,
      },
      {
        id: "a-m5-junior-hackathon",
        horizon: "long",
        title: "Enter ATL Tinkerthon or School Innovation Challenge",
        description:
          "Team up with 2 classmates to solve a local school or community problem with a prototype.",
        skillGapStatus: "gap",
        targetSkills: ["Teamwork", "Prototype Presentation"],
        deliverable: "Submitted school innovation entry",
        estimatedWeeks: 6,
        completed: false,
      },
      {
        id: "a-m6-class11-launch",
        horizon: "long",
        title: "Finalize Class 11 Stream & Weekly Balance Schedule",
        description:
          "Enter Class 11 with a calm weekly split between board subjects and 4 hours of hands-on building.",
        skillGapStatus: "ready",
        targetSkills: ["Weekly Planning", "Sustainable Study Habit"],
        deliverable: "Confirmed Class 11 admission + study calendar",
        estimatedWeeks: 4,
        completed: false,
      },
    ],
    agentBrief:
      "You only have 8 hours a week outside school, and Class 10 boards come first. This week focuses on testing your actual enjoyment of visual design vs coding through one low-stress mini-build while protecting board revision.",
    weeklyTasks: [
      {
        id: "at1",
        title: "Read 1 sample chapter of Class 11 Physics & Economics to compare",
        category: "learn",
        daySlot: "Mon–Tue",
        durationHours: 1.5,
        linkedTo: "Compare MPC vs MEC Subject Syllabi",
        whyItMatters:
          "Replaces rumors about streams with your real reaction to the subjects.",
        completed: true,
      },
      {
        id: "at2",
        title: "Sketch 3 screens for a homework tracker app on paper",
        category: "build",
        daySlot: "Wed",
        durationHours: 1.5,
        linkedTo: "Build One Interactive Sketch-to-Code Mini Project",
        whyItMatters:
          "Tests whether interface design genuinely excites you.",
        completed: false,
      },
      {
        id: "at3",
        title: "Solve 15 spatial visualization questions from past UCEED paper",
        category: "opportunity",
        daySlot: "Fri",
        durationHours: 1.5,
        linkedTo: "Attempt 2 Past UCEED Spatial Puzzles",
        whyItMatters:
          "Shows how IIT Design entrance tests actually think.",
        completed: false,
      },
      {
        id: "at4",
        title: "Complete 1 timed Class 10 Board Math sample paper",
        category: "learn",
        daySlot: "Sat",
        durationHours: 2.5,
        linkedTo: "Lock Class 10 Board Math & Science Core",
        whyItMatters:
          "Strong board scores keep every stream and scholarship unlocked.",
        completed: false,
      },
      {
        id: "at5",
        title: "Write 5 bullet points comparing MPC+CS vs MEC to discuss at home",
        category: "build",
        daySlot: "Sun",
        durationHours: 1,
        linkedTo: "Finalize Class 11 Stream",
        whyItMatters:
          "Helps you have a calm, structured conversation with your parents.",
        completed: false,
      },
    ],
    proposals: [
      {
        id: "ap1-stream-clarity",
        title: "Keep both Engineering & Design open with MPC + CS",
        rationale:
          "Many Class 10 students drop Math or Science too early and later discover they need it for B.Des at IITs or CS degrees. Adding a 1-hour weekend Figma experiment lets you test design safely.",
        actionType: "add_task",
        suggestedTaskTitle: "Turn your 3 paper sketches into a clickable Figma prototype",
        suggestedTaskCategory: "build",
        suggestedHours: 1.5,
        status: "pending",
      },
    ],
    opportunities: [
      {
        id: "aopp-atl",
        title: "ATL Marathon / School Innovation Challenge",
        organizer: "Atal Innovation Mission, NITI Aayog",
        category: "Hackathon",
        deadline: "Jan 30, 2027",
        mode: "School Team · Online Submission",
        eligibilityStatus: "Eligible Now",
        eligibilityReason:
          "Open to Class 6–12 students across India; great first experience turning ideas into prototypes.",
        prepTaskTitle: "Brainstorm 1 school/neighborhood problem statement with 2 friends",
        saved: true,
      },
      {
        id: "aopp-inspire",
        title: "INSPIRE Awards — MANAK Student Innovation",
        organizer: "Dept. of Science & Technology, Govt. of India",
        category: "Fellowship",
        deadline: "Feb 28, 2027",
        mode: "School Nomination · ₹10,000 Prototype Grant",
        eligibilityStatus: "Eligible Now",
        eligibilityReason:
          "Open to students aged 10–15 (up to Class 10) with original practical science/tech ideas.",
        prepTaskTitle: "Write a 150-word prototype note for your school science teacher",
        saved: false,
      },
      {
        id: "aopp-zoho-young",
        title: "Young Creators Weekend Design & Logic Camp",
        organizer: "Regional Student Makers Collective",
        category: "Hackathon",
        deadline: "Dec 22, 2026",
        mode: "Weekend Online Workshop",
        eligibilityStatus: "Eligible Now",
        eligibilityReason:
          "Designed specifically for Class 9–12 beginners curious about UI and basic coding.",
        prepTaskTitle: "Register and pick one mini-app idea before Dec 20",
        saved: false,
      },
    ],
    messages: [
      {
        id: "amsg-1",
        role: "agent",
        text: "Hi Aarav. Being unsure after Class 10 is completely normal—most students feel pushed into a stream before ever seeing what real work looks like. Your plan this week protects your board exams while letting you test both coding and UI design firsthand.",
        nextStepQuestion:
          "Would you like me to explain how to talk to your parents about MPC + Design, or test a quick interest check?",
      },
    ],
  },
};
