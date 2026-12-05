import { todo, type Maybe } from "@/lib/todo";

export type Layer = "ai" | "backend" | "data" | "firmware";

export type Role = {
  company: string;
  title: string;
  location: string;
  start: string; // "May 2026"
  end: string; // "Present"
  startYear: number;
  layer?: Layer;
  bullets: Maybe<string[]>;
  /** Shown only in `next dev`, for the owner to resolve. */
  note?: Maybe;
};

/** Last year of a role (current year if ongoing). */
export const endYear = (r: Role) => (r.end === "Present" ? new Date().getFullYear() : Number(r.end.match(/\d{4}/)?.[0] ?? r.startYear));
/** "2022", "2024–25" or "2026–now". */
export const yearSpan = (r: Role) =>
  r.end === "Present" ? `${r.startYear}–now` : endYear(r) === r.startYear ? `${r.startYear}` : `${r.startYear}–${String(endYear(r)).slice(2)}`;

/** Source of truth: LinkedIn (Dec 2026). Old-site details are used only where LinkedIn is silent. */
export const ROLES: Role[] = [
  {
    company: "Keepsake Automation",
    title: "Software Engineer",
    location: "Ahmedabad, India",
    start: "May 2026",
    end: "Present",
    startYear: 2026,
    bullets: todo("2–3 lines on what you build at Keepsake Automation"),
  },
  {
    company: "Khodiyar CAD Center",
    title: "Software Engineer",
    location: "Ahmedabad, India",
    start: "Dec 2024",
    end: "Sep 2025",
    startYear: 2024,
    layer: "backend",
    bullets: [
      "Led a team of three developers across several product initiatives.",
      "Built a full-stack MVP backend with Django REST Framework and SimpleJWT, with token-refresh logic in Next.js for secure, uninterrupted sessions.",
      "Worked with leadership to break complex business problems into scalable technical solutions.",
      "Introduced Agile project management in Jira, speeding up sprint delivery by 30%.",
    ],
  },
  {
    company: "CloudTrend Technologies",
    title: "Software Engineer",
    location: "United States",
    start: "Nov 2023",
    end: "Mar 2024",
    startYear: 2023,
    layer: "backend",
    bullets: [
      "Built and shipped core client features with Python, Django and Next.js.",
      "Integrated Power BI models into a Python/Flask backend to power internal dashboards for financial and operational metrics.",
      "Brought project timelines forward by 15% by running sprint tasks and bug tracking in Jira.",
    ],
  },
  {
    company: "Solidigm",
    title: "Software Engineer",
    location: "Sacramento, CA, USA",
    start: "Jun 2022",
    end: "Aug 2023",
    startYear: 2022,
    layer: "firmware",
    bullets: [
      "Developed security features based on the NVMe specification, across Python test automation and low-level C++ firmware.",
      "Planned and ran 10+ functional, unit and stress tests to validate new security features.",
      "Automated PCIe/NVMe reset tests in Python, cutting test time by 20%.",
      "Debugged security-firmware failures from CLI, telemetry and UART logs, improving software efficiency by 20%.",
      "Contributed to the design and architecture of firmware security features.",
    ],
  },
  {
    company: "Fanalyze",
    title: "Data Scientist",
    location: "California, USA",
    start: "Feb 2022",
    end: "Jun 2022",
    startYear: 2022,
    layer: "data",
    bullets: [
      "Led the creation of a new AI/ML module within the development team.",
      "Built Python machine-learning models that predict NFL game outcomes with 72% accuracy.",
      "Improved model accuracy by 15% through feature engineering and hyperparameter tuning.",
      "Added teams' odds of winning as a signal, improving accuracy for future-season outcomes by 10%.",
    ],
  },
  {
    company: "California State University, Sacramento",
    title: "Graduate Teaching Assistant",
    location: "Sacramento, CA, USA",
    start: "Aug 2021",
    end: "Dec 2021",
    startYear: 2021,
    bullets: [
      "Teaching assistant for Programming Concepts and Methodology I and II, supporting 120+ students in online lectures.",
      "Planned course material with the professor, explained computer-science concepts, helped with assignments, and graded weekly quizzes and exams.",
    ],
  },
  {
    company: "NXP Semiconductors",
    title: "Student Technical Intern",
    location: "Austin, TX, USA",
    start: "May 2021",
    end: "Aug 2021",
    startYear: 2021,
    layer: "data",
    bullets: [
      "Led development of a dashboard for the manufacturing unit in the Silicon Signoff team.",
      "Preprocessed and analysed 8M+ records of semiconductor data with Python.",
      "Built an interactive Dash/Plotly dashboard of key metrics that helped reduce production errors by 5%.",
    ],
  },
];
