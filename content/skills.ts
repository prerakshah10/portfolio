import { todo, type Maybe } from "@/lib/todo";

/**
 * Skills, grouped. Each skill can have:
 * - `icon`: a colour logo in public/skills/<icon>.svg;
 * - `match`: extra names to look for. "Where I used it" is filled in automatically
 *   from project stacks (content/projects.ts) and experience bullets (content/experience.ts);
 * - `note`: anything else worth saying (a course, a certificate) — or a todo.
 */
export type Skill = {
  name: string;
  icon: string;
  match?: string[];
  note?: Maybe;
};
/** Dark logos that are flipped to light in dark mode so they stay visible. */
export const INVERT_IN_DARK = new Set(["nextjs", "github", "flask", "django", "djangorest", "aws", "mysql", "pandas"]);

export type SkillGroup = { label: string; items: Skill[] };

export const SKILLS: SkillGroup[] = [
  {
    label: "Languages",
    items: [
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "C++", icon: "cplusplus" },
      { name: "JavaScript", icon: "javascript", note: todo("Where you used JavaScript") },
      { name: "HTML5", icon: "html5", match: ["HTML"], note: todo("Where you used HTML") },
      { name: "CSS3", icon: "css3", match: ["CSS"], note: todo("Where you used CSS") },
    ],
  },
  {
    label: "Backend & frameworks",
    items: [
      { name: "Django", icon: "django" },
      { name: "Django REST Framework", icon: "djangorest" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Flask", icon: "flask" },
      { name: "Frappe / ERPNext", icon: "frappe", match: ["Frappe", "ERPNext"], note: todo("Where you used Frappe / ERPNext") },
      { name: "REST & JWT", icon: "jwt", match: ["SimpleJWT", "JWT"] },
    ],
  },
  {
    label: "Frontend & mobile",
    items: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "Streamlit", icon: "streamlit" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Android", icon: "android" },
    ],
  },
  {
    label: "AI & machine learning",
    items: [
      { name: "Gemini / Vertex AI", icon: "gemini", match: ["Gemini", "Gemini API", "Vertex AI"], note: "Prompt design in Vertex AI — Google Cloud badge" },
      { name: "Claude", icon: "claude", note: todo("Where you used Claude") },
      { name: "RAG", icon: "rag" },
      { name: "BERT / NLP", icon: "nlp", match: ["BERT", "NLP"] },
      { name: "Neural networks", icon: "neural", match: ["Neural networks", "Deep learning"] },
      { name: "Machine learning", icon: "ml", match: ["machine-learning", "AI/ML"] },
      { name: "XGBoost", icon: "xgboost" },
      { name: "scikit-learn", icon: "scikitlearn", note: todo("Where you used scikit-learn") },
      { name: "OpenCV", icon: "opencv", note: todo("Where you used OpenCV") },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "Pandas", icon: "pandas", note: todo("Where you used Pandas") },
      { name: "NumPy", icon: "numpy", note: todo("Where you used NumPy") },
      { name: "Dash / Plotly", icon: "plotly", match: ["Dash", "Plotly"] },
      { name: "Power BI", icon: "powerbi" },
      { name: "Jupyter", icon: "jupyter" },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "PostgreSQL", icon: "postgresql", note: todo("Where you used PostgreSQL") },
      { name: "MySQL", icon: "mysql", note: todo("Where you used MySQL") },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "Google Cloud", icon: "googlecloud", match: ["GCP", "Google Cloud"], note: "Google Cloud Platform Fundamentals certificate" },
      { name: "AWS", icon: "aws", note: todo("Where you used AWS") },
      { name: "Heroku", icon: "heroku" },
      { name: "Docker", icon: "docker", note: "Docker Essentials — Credly badge" },
      { name: "Kubernetes", icon: "kubernetes", note: "Google Kubernetes Engine course — Coursera" },
    ],
  },
  {
    label: "Tools & practice",
    items: [
      { name: "Git", icon: "git", note: todo("Where you used Git") },
      { name: "GitHub", icon: "github", note: "Code for every project on this site" },
      { name: "Jira", icon: "jira" },
      { name: "VS Code", icon: "vscode", note: todo("Where you used VS Code (or drop it)") },
      { name: "Test automation", icon: "testing", match: ["test automation", "reset tests"] },
    ],
  },
];
