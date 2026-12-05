import { todo, type Maybe } from "@/lib/todo";

/**
 * Every project is one entry. Filters, counts, the /work/ archive, case-study
 * pages, the sitemap and share images all come from this list.
 * To add a project: append an entry (newest first) — nothing else to edit.
 */

export const CATEGORIES = {
  genai: "Generative AI",
  ml: "Machine learning",
  web: "Web apps",
  mobile: "Mobile",
} as const;
export type Category = keyof typeof CATEGORIES;

export type Project = {
  slug: string;
  title: string;
  /** One line: the problem and what was built. */
  summary: string;
  categories: Category[];
  stack: string[];
  role: Maybe;
  year: Maybe<number>;
  links: { live?: string; code?: string };
  overview: string[];
  built: string[];
  features: string[];
  outcome: Maybe;
  learned: Maybe;
};

export const PROJECTS: Project[] = [
  {
    slug: "document-analysis-tool",
    title: "Document Analysis Tool",
    summary:
      "Turns static PDFs into a knowledge base you can question — RAG for precise answers, context stuffing for whole-document summaries.",
    categories: ["genai", "web"],
    stack: ["Python", "FastAPI", "RAG", "Gemini", "Streamlit"],
    role: "Solo — design & build",
    year: todo("Year built"),
    links: {
      live: "https://doc-insights.streamlit.app/",
      code: "https://github.com/prerakshah10/Document-Analysis-Tool",
    },
    overview: [
      "An AI-powered application that transforms static PDF documents into interactive knowledge bases.",
      "It was rebuilt as a decoupled client–server service so it can safely handle several users at once in a cloud-constrained environment.",
    ],
    built: [
      "A dual architecture: Retrieval-Augmented Generation (RAG) answers precise questions, while context stuffing handles full-document summaries.",
      "A stateless FastAPI backend with a separate Streamlit frontend, a cloud-optimised vector store and garbage collection.",
    ],
    features: [
      "Decoupled backend (FastAPI) and frontend (Streamlit)",
      "Cloud-optimised vector store with garbage collection",
      "Two modes: RAG question-answering and document summarisation",
      "Session management with tenant isolation between users",
    ],
    outcome: todo("Outcome — usage, accuracy, or what it proved"),
    learned: todo("What you learned / would do differently"),
  },
  {
    slug: "chat-with-gemini",
    title: "Chat with Gemini",
    summary:
      "A personal-assistant web app for real-time conversations with Google's Gemini 2.0 Flash model.",
    categories: ["genai", "web"],
    stack: ["Python", "Gemini API", "Streamlit"],
    role: "Solo — design & build",
    year: todo("Year built"),
    links: {
      live: "https://askgeminiai.streamlit.app/",
      code: "https://github.com/prerakshah10/Chat-with-Gemini",
    },
    overview: [
      "A generative-AI web application that acts as a personal assistant: ask a question, get a real-time answer from Google's Gemini Flash model.",
      "Built to learn how to integrate large language models into an application without a paid API dependency, using Gemini 2.0 Flash through the GenAI API.",
    ],
    built: [
      "A Python app with a simple Streamlit chat interface that returns real-time responses from Gemini 2.0 Flash.",
    ],
    features: [
      "Real-time text generation with Gemini 2.0 Flash",
      "Clean, responsive chat UI",
      "Error handling for API failures",
      "Secure API-key management",
    ],
    outcome: todo("Outcome"),
    learned: todo("What you learned / would do differently"),
  },
  {
    slug: "h1b-visa-prediction",
    title: "H1B Visa Status Prediction",
    summary:
      "Predicting H1B application outcomes from 2011–2016 data, aiming to beat classical baselines with neural networks.",
    categories: ["ml"],
    stack: ["Python", "Neural networks", "XGBoost", "Jupyter"],
    role: todo("Role — solo or team?"),
    year: todo("Year built"),
    links: { code: "https://github.com/prerakshah10/H1B-visa-Status-Prediction" },
    overview: [
      "H1B visas, filed every year for highly skilled foreign nationals, are among the most in-demand US visas, and allocation is often described as a lottery.",
      "Outcomes still depend on factors such as salary, work location and full-time employment — so the question was how well they can be predicted.",
    ],
    built: [
      "Models trained on application data from 2011–2016. Naïve Bayes, Random Forest and XGBoost served as baselines, with the aim of outperforming them using deep models (neural networks / CNN).",
    ],
    features: [
      "Baselines: Naïve Bayes, Random Forest, XGBoost",
      "Deep models: neural networks and a CNN",
      "Features: salary, work location, employment type",
    ],
    outcome: todo("Result — did the deep models beat the baselines? by how much?"),
    learned: todo("What you learned"),
  },
  {
    slug: "sentiment-analysis-bert",
    title: "Sentiment Analysis with BERT",
    summary: "Fine-tuning BERT to classify the sentiment of text, evaluated with F1 and accuracy.",
    categories: ["ml"],
    stack: ["Python", "BERT", "Deep learning", "NLP"],
    role: todo("Role — solo or team?"),
    year: todo("Year built"),
    links: {
      code: "https://github.com/prerakshah10/Sentiment-Analysis-with-Deep-learning-using-BERT",
    },
    overview: [
      "A deep-learning project to analyse and determine the sentiment of a text dataset using a fine-tuned BERT model.",
    ],
    built: [
      "An end-to-end pipeline: clean the text, split it with stratification, tokenise with the BERT tokenizer, fine-tune, then evaluate.",
    ],
    features: [
      "Text cleaning and preprocessing",
      "Stratified train / validation split",
      "BERT tokenisation and fine-tuning architecture",
      "Training loop with F1-score and accuracy evaluation",
    ],
    outcome: todo("Result — F1 / accuracy reached"),
    learned: todo("What you learned"),
  },
  {
    slug: "health-web-app",
    title: "Health Web App",
    summary:
      "A web portal where patients enter symptoms and get a prediction of possible diseases, built on trained ML models.",
    categories: ["web", "ml"],
    stack: ["Python", "Flask", "Bootstrap", "Machine learning", "Heroku"],
    role: todo("Role — solo or team?"),
    year: todo("Year built"),
    links: { code: "https://github.com/prerakshah10/Health-Web-App" },
    overview: [
      "A portal that predicts the likelihood of diseases from symptoms can save people time and help physicians with diagnosis.",
    ],
    built: [
      "Analysed and preprocessed disease datasets, trained several machine-learning and deep-learning models, and served them through a Flask website deployed on Heroku.",
    ],
    features: [
      "Symptom entry and disease prediction",
      "Several ML / deep-learning models compared",
      "Flask + Bootstrap web interface",
      "Deployed on Heroku",
    ],
    outcome: todo("Outcome"),
    learned: todo("What you learned"),
  },
  {
    slug: "smart-cash-manager",
    title: "Smart Cash Manager",
    summary: "An Android expense diary: track income and spending, see your balance, and generate reports.",
    categories: ["mobile"],
    stack: ["Java", "Android", "SQLite"],
    role: todo("Role — solo or team?"),
    year: todo("Year built"),
    links: { code: "https://github.com/prerakshah10/Smart-Cash-Manager" },
    overview: [
      "An Android application that works as a digital, automated diary for expenses.",
    ],
    built: [
      "Users sign up or log in, then track income and expenses day by day, with data stored locally in SQLite.",
    ],
    features: [
      "Individual user accounts",
      "Income and expense tracking",
      "Remaining balance at a glance",
      "Expense and income reports",
      "Receipt photos from the camera or gallery",
    ],
    outcome: todo("Outcome"),
    learned: todo("What you learned"),
  },
];

export const projectIndex = (p: Project) => String(PROJECTS.indexOf(p) + 1).padStart(2, "0");
export const categoryLabel = (p: Project) => p.categories.map((c) => CATEGORIES[c]).join(" · ");
export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
