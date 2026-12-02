export const profileData = {
  name: "Angela Shylyn P.",
  shortName: "Angela Shylyn",
  initials: "AS",
  role: "Information Technology Undergraduate | Aspiring AI Software Engineer",
  headline: "Building Intelligent Applications with AI & Code.",
  subheadline:
    "B.Tech IT undergraduate focused on Python backend engineering, REST APIs, and Generative AI integration—building structured LLM applications today while exploring agentic workflows, semantic retrieval, and personalized career systems.",
  availabilityBadge: "Open to AI & Software Engineering Internships",
  location: "Chennai, India",
  education: {
    college: "St. Joseph's College of Engineering, Chennai",
    degree: "B.Tech Information Technology",
    graduationYear: "2027",
    cgpa: "8.54/10",
  },
  summary:
    "Information Technology undergraduate with hands-on experience in AI-powered application development, Generative AI integration, and backend engineering. Proficient in Python, Java, and SQL, with strong foundations in OOP, Data Structures, Algorithms, and DBMS. Experienced in integrating LLM APIs, developing RESTful services, and building full-stack applications. Interested in developing intelligent AI agents and scalable software solutions using emerging AI technologies.",
  links: {
    email: "angelashylyn@gmail.com",
    github: "https://github.com/Shylyn05",
    linkedin: "https://www.linkedin.com/in/angela-shylyn-9b226429b/",
    leetcode: "https://leetcode.com/u/AngelaShylyn/",
    codechef: "https://www.codechef.com/users/deep_stone_48",
  },
};

export const alignmentData = {
  heading: "Built for AI Product Engineering",
  subheading:
    "Connecting my hands-on LLM, FastAPI, and full-stack experience with what I am eager to build next in intelligent career and agentic systems.",
  handsOnExperience: [
    {
      title: "LLM API & Generative AI Integration",
      detail:
        "Integrated Google Gemini API into Preptor to drive dynamic, phase-aware interview question generation across structured user sessions.",
      tags: ["Google Gemini API", "Generative AI"],
    },
    {
      title: "Python Backend & RESTful Services",
      detail:
        "Built structured FastAPI endpoints in Python to orchestrate AI requests, manage session workflows, and serve performance analytics.",
      tags: ["Python", "FastAPI", "REST APIs"],
    },
    {
      title: "Full-Stack & Data Layer Engineering",
      detail:
        "Developed React.js frontends backed by SQL (MySQL), MongoDB, and Firebase for recruitment, booking, and interview preparation workflows.",
      tags: ["React.js", "SQL", "MySQL", "Firebase"],
    },
    {
      title: "Applied ML Evaluation & Benchmarking",
      detail:
        "Trained and compared classification pipelines in Scikit-learn, XGBoost, and CatBoost using Accuracy, Precision, Recall, F1, and ROC-AUC.",
      tags: ["Scikit-learn", "Docker", "Git & GitHub"],
    },
  ],
  exploringNext: [
    {
      topic: "LLM-Powered Agents & Tool Usage",
      note: "Architecting multi-step agents with structured tool calling and durable context retention across user interactions.",
    },
    {
      topic: "Semantic Search & Embeddings",
      note: "Using vector representations to power intent-aware matching beyond exact keyword overlap.",
    },
    {
      topic: "RAG Pipelines & Retrieval Ranking",
      note: "Grounding LLM responses with retrieved domain context and personalized ranking signals.",
    },
    {
      topic: "LLM Evaluation & Cloud Deployment",
      note: "Designing systematic output evaluation suites alongside containerized Docker and cloud deployments.",
    },
  ],
};

export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    accent: "cyan",
    items: [
      { name: "Python", priority: true },
      { name: "Java", priority: false },
      { name: "JavaScript", priority: true },
      { name: "SQL", priority: true },
      { name: "Dart", priority: false },
    ],
  },
  {
    id: "ai-gen-ai",
    title: "AI & Generative AI",
    accent: "indigo",
    items: [
      { name: "Google Gemini API", priority: true },
      { name: "Generative AI", priority: true },
      { name: "Scikit-learn", priority: true },
      { name: "XGBoost & CatBoost", priority: false },
      { name: "Model Evaluation (ROC-AUC, F1)", priority: false },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    accent: "cyan",
    items: [
      { name: "FastAPI", priority: true },
      { name: "REST APIs", priority: true },
      { name: "Node.js", priority: false },
      { name: "Backend Workflow Design", priority: false },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    accent: "indigo",
    items: [
      { name: "React.js", priority: true },
      { name: "HTML5 & CSS3", priority: false },
      { name: "Tailwind CSS", priority: false },
      { name: "Recharts", priority: false },
      { name: "Flutter", priority: false },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    accent: "cyan",
    items: [
      { name: "MySQL", priority: true },
      { name: "MongoDB", priority: true },
      { name: "Firebase", priority: true },
    ],
  },
  {
    id: "tools-cs",
    title: "Developer Tools & Core CS",
    accent: "indigo",
    items: [
      { name: "Git & GitHub", priority: true },
      { name: "Docker", priority: true },
      { name: "Data Structures & Algorithms", priority: false },
      { name: "Object-Oriented Programming", priority: false },
      { name: "DBMS", priority: false },
    ],
  },
];

export const featuredProject = {
  id: "preptor",
  badge: "Flagship Project · AI & Full-Stack",
  title: "Preptor — AI Mock Interview Platform",
  subtitle:
    "Five-phase adaptive technical interview preparation powered by FastAPI and the Google Gemini API.",
  githubUrl: "https://github.com/Shylyn05/ai_mock_interview",
  techStack: [
    "React.js",
    "Python",
    "FastAPI",
    "Google Gemini API",
    "Firebase",
    "Recharts",
  ],
  summary:
    "Built an AI-powered mock interview platform with five structured interview phases, adaptive Gemini-generated question flows, FastAPI backend services, session history, and visual performance tracking.",
  keyFeatures: [
    "Five-phase structured mock interview workflow with adaptive question progression",
    "Google Gemini API integration for dynamic, role-relevant interview questions",
    "Python & FastAPI backend services managing interview orchestration and REST APIs",
    "Persistent session history and structured post-interview reports",
    "Visual performance analytics built with Recharts to track readiness across sessions",
  ],
  deepDive: {
    problem:
      "Candidates preparing for technical interviews often practice with static question lists that fail to adapt across interview stages or surface structured feedback across sessions.",
    solution:
      "Designed Preptor around five sequential interview phases where a FastAPI backend coordinates adaptive question generation via the Google Gemini API, stores session history in Firebase, and surfaces analytical interview reports in React.",
    technologyChoices: [
      {
        choice: "Python + FastAPI",
        reason:
          "Provides clean, typed REST endpoints and fast async request handling for orchestrating LLM calls and interview state.",
      },
      {
        choice: "Google Gemini API",
        reason:
          "Enables flexible, context-aware question generation tailored to each of the five interview phases.",
      },
      {
        choice: "React.js + Recharts",
        reason:
          "Delivers an interactive multi-phase interview interface alongside clear visual charts for tracking performance over time.",
      },
      {
        choice: "Firebase",
        reason:
          "Supports user session persistence and lightweight storage for interview history and generated reports.",
      },
    ],
    phases: [
      { step: "01", label: "Phase 1", title: "Session Setup & Context" },
      { step: "02", label: "Phase 2", title: "Core Foundations" },
      { step: "03", label: "Phase 3", title: "Technical Depth" },
      { step: "04", label: "Phase 4", title: "Adaptive Follow-ups" },
      { step: "05", label: "Phase 5", title: "Report & Analytics" },
    ],
  },
};

export const secondaryProjects = [
  {
    id: "psych-risk-ml",
    category: "Machine Learning & Evaluation",
    title: "Intelligent Multi-Level Psychological Risk Assessment Framework",
    githubUrl: "https://github.com/Shylyn05/psychological-risk-assessment-ml",
    techStack: [
      "Python",
      "Scikit-learn",
      "Logistic Regression",
      "Random Forest",
      "XGBoost",
      "CatBoost",
    ],
    description:
      "Built a machine learning framework to classify psychological risk levels using academic, behavioral, and lifestyle features with systematic multi-model benchmarking.",
    highlights: [
      "Compared Logistic Regression, Random Forest, XGBoost, and CatBoost classifiers on multi-dimensional feature sets",
      "Evaluated and benchmarked models across Accuracy, Precision, Recall, F1-score, and ROC-AUC",
      "Structured data preprocessing and evaluation pipeline focused on analytical rigor and reproducibility",
    ],
  },
  {
    id: "hiresphere",
    category: "Full-Stack & Database Engineering",
    title: "HireSphere — Placement Management System",
    githubUrl: "https://github.com/Shylyn05/HireSphere-Placement-Management-System",
    techStack: ["React.js", "Node.js", "MySQL", "Firebase"],
    description:
      "Developed a placement management system supporting student registration, job listings, and end-to-end application tracking across recruitment workflows.",
    highlights: [
      "Built React.js interfaces connected to Node.js backend endpoints for candidate and job workflows",
      "Designed relational database operations in MySQL alongside Firebase services for structured state management",
      "Implemented student onboarding, role listings, and application status tracking in a unified platform",
    ],
  },
];

export const internships = [
  {
    id: "abserve",
    company: "Abserve Tech",
    location: "Madurai",
    role: "Web Development Intern",
    period: "May 2025 – June 2025",
    techStack: ["React.js", "JavaScript", "HTML", "CSS", "Git"],
    bullets: [
      "Developed a movie ticket booking application featuring movie listings, interactive seat selection, and end-to-end booking workflows.",
      "Built responsive frontend interfaces using React.js, HTML, CSS, and JavaScript with version control via Git.",
    ],
  },
  {
    id: "webgapp",
    company: "WebGapp Solutions",
    location: "Madurai",
    role: "Flutter Development Intern",
    period: "July 2024 – August 2024",
    techStack: ["Flutter", "Dart", "Firebase"],
    bullets: [
      "Developed an e-commerce mobile application supporting product browsing and structured shopping workflows.",
      "Integrated Firebase authentication and database services to manage user accounts and product catalog data.",
    ],
  },
];

export const achievements = [
  {
    title: "Winner — Makethon 2.0",
    detail: "Smart India Hackathon (SIH) Internal Hackathon Edition",
    type: "Hackathon",
  },
  {
    title: "Finalist — Technothon'25",
    detail: "EmpowerHer women's safety prototype",
    type: "Hackathon",
  },
  {
    title: "Notable Participant — Mapathon'25",
    detail: "Crop Sustainability Mapping using MCDA",
    type: "Hackathon",
  },
];

export const competitiveProgramming = [
  {
    platform: "CodeChef",
    rating: "4 Star",
    detail: "Competitive programming profile",
    url: "https://www.codechef.com/users/deep_stone_48",
  },
  {
    platform: "LeetCode",
    rating: "125+ Solved",
    detail: "Data Structures & Algorithms",
    url: "https://leetcode.com/u/AngelaShylyn/",
  },
  {
    platform: "AtCoder",
    rating: "Brown",
    detail: "Algorithmic contests",
    url: null,
  },
  {
    platform: "SkillRack",
    rating: "1000+ Solved",
    detail: "Problem-solving practice",
    url: null,
  },
];

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    tag: "AI Foundations",
  },
  {
    title: "Oracle Fusion AI Agent Studio Certified Foundations Associate — Rel 1",
    issuer: "Oracle",
    tag: "AI Agents",
  },
  {
    title: "Agentic Automation Developer Associate Training",
    issuer: "UiPath Academy",
    tag: "Agentic Automation",
  },
  {
    title: "Database Management System",
    issuer: "NPTEL",
    tag: "DBMS",
  },
];
