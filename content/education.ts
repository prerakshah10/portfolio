import { todo, type Maybe } from "@/lib/todo";

export const EDUCATION = [
  {
    school: "California State University, Sacramento",
    degree: "MS, Computer Science",
    years: "2019 — 2021",
    courses: ["Algorithms & Paradigms", "Database Management", "Cloud Computing", "Artificial Intelligence", "Computer Systems", "Mobile Computing"],
  },
  {
    school: "Gujarat Technological University",
    degree: "BE, Computer Engineering",
    years: "2015 — 2019",
    courses: ["Software Engineering", "Algorithm Analysis", "Operating Systems", "Data Structures", "OOP with Java", "System Programming"],
  },
  {
    school: "Laurentian University",
    degree: "Computer Engineering",
    years: "2018",
    courses: [] as string[],
  },
];

export type Cert = { name: string; issuer: Maybe; url: Maybe };

export const CERTS: Cert[] = [
  { name: "Machine Learning", issuer: "Coursera", url: "https://www.coursera.org/account/accomplishments/certificate/T35SUUACB57Q" },
  { name: "Google Cloud Fundamentals: Core Infrastructure", issuer: "Coursera", url: "https://www.coursera.org/account/accomplishments/certificate/YXL7T5WBYCF5" },
  { name: "Google Kubernetes Engine", issuer: "Coursera", url: "https://www.coursera.org/account/accomplishments/certificate/SYMGV7ZXBS9X" },
  { name: "Docker Essentials: A Developer Introduction", issuer: "Credly", url: "https://www.credly.com/badges/1a8d7943-7b3f-4a17-92e3-cb2942f03339" },
  { name: "Prompt Design in Vertex AI", issuer: "Google Cloud skill badge", url: todo("Vertex AI badge link") },
  { name: "Neural Networks and Deep Learning", issuer: todo("Issuer"), url: todo("Certificate link") },
  { name: "Machine Learning with Python — Level 1", issuer: todo("Issuer"), url: todo("Certificate link") },
];

export const PUBLICATION = {
  title: "A Performance Study on Cryptographic Algorithms for IoT Devices",
  url: todo("Publication link") as Maybe,
  venue: todo("Where / when published") as Maybe,
};
