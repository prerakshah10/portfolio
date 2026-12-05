import { todo, type Maybe } from "@/lib/todo";

/** Hero + About copy. Drafted only from LinkedIn and the old site — review the wording. */

export const HERO = {
  role: "Software engineer",
  place: "Ahmedabad, India",
  school: "MS CS · Sacramento State",
  greeting: "Hi, I'm Prerak Shah. I build —",
  // Draft from LinkedIn facts: review the wording.
  statement:
    "A software engineer across the whole stack: Python backends in Django, FastAPI and Frappe, front ends in Next.js and React, and LLM features — RAG, Gemini — that turn documents and data into answers. Earlier work in NVMe firmware and semiconductor data taught me to care about what sits underneath.",
};

/** Hero "stack": the layers I've worked in, top to bottom. No company names here — those live in Experience. */
export const STRATA: { id: string; label: string; items: string; detail: string }[] = [
  {
    id: "ai",
    label: "AI / LLM",
    items: "RAG · Gemini · Streamlit",
    detail: "A RAG and summarisation service on FastAPI, and a Gemini chat app — both live for anyone to try.",
  },
  {
    id: "fullstack",
    label: "Full-stack",
    items: "Next.js · React · Django",
    detail: "Shipped client features end to end with Python, Django and Next.js, including secure token refresh on the front end.",
  },
  {
    id: "backend",
    label: "Backend",
    items: "Django REST · FastAPI · Frappe",
    detail: "Led a team of three on a Django REST + JWT product — and sprints got 30% faster after the move to Agile.",
  },
  {
    id: "data",
    label: "Data & firmware",
    items: "Python · Dash · C++",
    detail: "Turned 8M+ semiconductor records into a dashboard that helped cut production errors by 5%, and automated NVMe reset tests that cut test time by 20%.",
  },
];

export const ABOUT = {
  heading: ["Backends first.", "Then the clever part."],
  paragraphs: [
    "I'm a software engineer from Ahmedabad. I studied Computer Engineering at Gujarat Technological University, with coursework at Laurentian University in Canada in 2018, then did an MS in Computer Science at Sacramento State — where I was also a graduate teaching assistant for 120+ students.",
    "My work has moved down the stack and back up: NVMe security firmware and test automation at Solidigm, semiconductor data at NXP, sports-prediction models at Fanalyze, then Django and Next.js products at CloudTrend and Khodiyar CAD Center, where I led a team of three.",
    "Today I'm a software engineer at Keepsake Automation, and most of my own projects put large language models to practical use — retrieval, summarisation, chat — on top of backends built to last.",
  ],
  principles: [
    "Turn messy requirements into secure, simple backends.",
    "Let automation carry reliability — tests that run themselves.",
    "Keep learning what's new; ship what's actually useful.",
  ],
  interests: ["Algorithms", "Cloud computing", "Machine learning", "Firmware engineering"],
  languages: ["English", "Hindi", "Gujarati"],
  offKeyboard: todo("A line about life outside work (optional)") as Maybe,
};

export const CONTACT = {
  heading: ["Hiring for a backend", "or applied-AI role?"],
  emphasis: "Let's talk.",
};
