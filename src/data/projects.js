// Project data. Existing projects kept from the original site;
// SentinelEye AI and Nexora added (previously missing). MedFlow AI removed
// per confirmation (naming conflict with "MedTow AI" was never resolved
// and the project is not being carried forward on the portfolio).
//
// `category`: "professional" projects are presented as the lead,
// fresher-facing showcase (Nexora, HeisenParser, FormGen PRO);
// everything else is grouped under "personal" projects.
//
// `live`: deployed demo URL. Left empty until real deployed links are
// confirmed — the Live Demo button only renders when this is set, so
// nothing unverified gets shown (see standing never-fabricate rule).
export const projects = [
  {
    id: "dina-vasool",
    name: "Dina Vasool ",
    badge: "Java · Spring Boot · React Native",
    icon: "fa-solid fa-hand-holding-dollar",
    accent: "teal",
    category: "professional",
    description:
      "Full daily-collection and microfinance tracking system, built solo end-to-end — Android app, backend API, database design, and cloud deployment.",
    detail:
      "Replaces a paper ledger with a mobile app handling loan disbursement, daily payment collection, and automated end-of-day accounting. Multi-tenant architecture keeps each business's data fully isolated, with a server-side scheduled job auto-closing the day's accounts every night and CSV export that correctly handles Tamil text.",
    tags: ["Java 21", "Spring Boot 3.5", "Spring Security", "JWT", "PostgreSQL", "React Native", "Expo", "Docker", "Render"],
    github: "",
    live: "https://dina-vasool.onrender.com",
    featured: true,
  },
  {
    id: "nexora",
    name: "Nexora",
    badge: "Java · Spring Boot",
    icon: "fa-solid fa-diagram-project",
    accent: "amber",
    category: "professional",
    description:
      "Offline AI-powered software engineering assistant that transforms requirements into structured project blueprints, with JWT-secured authentication and an integrated AI chat workspace.",
    detail:
      "Reduces repetitive software planning effort through privacy-focused, fully offline AI assistance, using a local LLM (Gemma via LM Studio) so no requirement data ever leaves the machine.",
    tags: ["Java", "Spring Boot", "Spring Security", "JWT", "SQLite", "REST APIs"],
    github: "https://github.com/codeby-vicky/Nexora",
    live: "",
    featured: true,
  },
  {
    id: "heisenparser",
    name: "HeisenParser",
    badge: "Dev Tooling · AST",
    icon: "fa-solid fa-code-branch",
    accent: "teal",
    category: "professional",
    description:
      "Developer-focused code analysis tool that parses source code and generates an interactive Abstract Syntax Tree (AST) visualization.",
    detail:
      "Helps developers analyze complex program structure, understand code organization, and simplify debugging by making a program's internal structure visible.",
    tags: ["Python", "Electron.js", "AST", "Code Analysis"],
    github: "https://github.com/codeby-vicky/Heisenparser",
    live: "",
    featured: true,
  },
  {
    id: "formgen-pro",
    name: "FormGen PRO",
    badge: "AI · Automation",
    icon: "fa-solid fa-wand-magic-sparkles",
    accent: "amber",
    category: "professional",
    description:
      "AI-powered form generation platform built during a Full-Stack Python internship — a chatbot-based system that converts natural language prompts into structured digital forms.",
    detail:
      "Backend built with Python and Flask, integrating a local LLM via Ollama for the conversational form-generation logic, with response collection and management built in.",
    tags: ["Python", "Flask", "Ollama", "LLM", "Automation"],
    github: "https://github.com/codeby-vicky/formzy",
    live: "",
    featured: true,
  },
  {
    id: "dwie-ai",
    name: "DWIE AI",
    badge: "ML · Document Intelligence",
    icon: "fa-solid fa-brain",
    accent: "teal",
    category: "personal",
    description:
      "Hybrid Web and Document Intelligence Engine that processes structured and unstructured documents using OCR, NLP, and machine learning to extract information and enable intelligent querying.",
    detail:
      "Built to turn scattered documents into a queryable knowledge source, combining text extraction, retrieval, and language-model reasoning in one pipeline.",
    tags: ["Python", "OCR", "NLP", "Transformers", "Flask"],
    github: "https://github.com/codeby-vicky/DWIE-AI-Web-and-Doc-Intelligence-Engine",
    live: "",
    featured: false,
  },
  {
    id: "sentineleye-ai",
    name: "SentinelEye AI",
    badge: "Computer Vision · Privacy",
    icon: "fa-solid fa-eye",
    accent: "amber",
    category: "personal",
    description:
      "Desktop privacy-protection system using real-time face recognition and object detection, with OCR-based content detection and automated screen-blur alerts.",
    detail:
      "Protects confidential on-screen information from shoulder-surfing in shared or public environments by detecting unauthorized viewers and sensitive content in real time.",
    tags: ["Electron.js", "Python", "OpenCV", "InsightFace", "YOLOv8", "MediaPipe", "EasyOCR"],
    github: "https://github.com/codeby-vicky/sentineleye-AI",
    live: "",
    featured: false,
  },
  {
    id: "gan-guard",
    name: "GAN Guard",
    badge: "ML · Anomaly Detection",
    icon: "fa-solid fa-shield-halved",
    accent: "teal",
    category: "personal",
    description:
      "Machine learning system that automatically detects unusual or anomalous activity in surveillance footage.",
    detail:
      "Applies computer vision and machine learning techniques to flag irregular patterns in video feeds, reducing dependence on continuous manual monitoring.",
    tags: ["Python", "Machine Learning", "OpenCV", "Computer Vision"],
    github: "https://github.com/codeby-vicky/GAN-Guard",
    live: "",
    featured: false,
  },
  {
    id: "smart-inventory",
    name: "SmartInventory",
    badge: "Android · Mobile",
    icon: "fa-brands fa-android",
    accent: "teal",
    category: "personal",
    description:
      "Mobile inventory management application that helps track, organize, and manage stock records directly from an Android device.",
    detail:
      "Built to simplify day-to-day inventory tracking and record-keeping for small-scale use cases.",
    tags: ["Android", "Java", "SQLite", "Mobile"],
    github: "https://github.com/codeby-vicky/smartinventory",
    live: "",
    featured: false,
  },
];
