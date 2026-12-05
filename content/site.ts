import { todo, type Maybe } from "@/lib/todo";

export const SITE = {
  name: "Prerak Shah",
  initials: "PS",
  role: "Software Engineer",
  url: "https://prerakshah10.github.io/portfolio",
  city: "Ahmedabad",
  region: "Gujarat",
  country: "IN",
  timeZone: "Asia/Kolkata",
  tzLabel: "IST",

  title: "Prerak Shah — Software Engineer (Python, Django, FastAPI, Applied AI)",
  description:
    "Prerak Shah is a software engineer in Ahmedabad building Python backends with Django, FastAPI and Frappe, and applied-AI features with RAG and Gemini. MS CS, Sacramento State.",

  email: "preraksh10@gmail.com",
  phone: "+91 91065 24811",
  whatsapp: "https://wa.me/919106524811",
  // LinkedIn PDF says /in/preraksh10; the old site linked /in/prerak98.
  linkedin: "https://www.linkedin.com/in/preraksh10",
  github: "https://github.com/prerakshah10",
  medium: "https://medium.com/@preraksh10",
  resume: todo("Résumé URL (PDF link)") as Maybe,

  lookingFor: todo("What you're looking for — e.g. role type, remote/on-site, location") as Maybe,

  /** Nav "available" dot. Built and styled; switch on when you want it. */
  availability: { enabled: false, label: "Open to new roles" },

  gaId: "G-574CQ520DQ",
  googleSiteVerification: todo("Google Search Console verification code (optional)") as Maybe,
} as const;

export const NAV = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
