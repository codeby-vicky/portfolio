import {
  Blocks,
  Braces,
  Server,
  PanelsTopLeft,
  Database,
  BrainCircuit,
  Wrench,
  CodeXml,
} from "lucide-react";
export const skillCategories = [
  {
    title: "Enterprise ERP",
    icon: Blocks,
    learning: true,
    skills: ["Sage X3", "ERP development", "ERP customization"],
  },
  { title: "Programming", icon: Braces, skills: ["Java", "Python", "JavaScript", "SQL"] },
  {
    title: "Backend",
    icon: Server,
    skills: ["Spring Boot", "Flask", "REST APIs", "JWT authentication"],
  },
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    skills: ["HTML", "CSS", "JavaScript (DOM)", "React.js", "React Native"],
  },
  { title: "Databases", icon: Database, skills: ["PostgreSQL", "MySQL", "SQLite"] },
  {
    title: "AI & data",
    icon: BrainCircuit,
    skills: [
      "Generative AI",
      "LLM integration (Ollama)",
      "OCR",
      "NLP",
      "Computer vision (OpenCV, YOLOv8)",
      "Document intelligence",
    ],
  },
  {
    title: "Development tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "Android Studio", "MS Excel"],
  },
  {
    title: "Software engineering",
    icon: CodeXml,
    skills: [
      "Data structures & algorithms",
      "Object-oriented programming",
      "SDLC",
      "Debugging",
      "Testing",
    ],
  },
];
