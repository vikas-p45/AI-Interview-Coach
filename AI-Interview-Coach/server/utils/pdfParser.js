import fs from "fs";
import pdfParse from "pdf-parse";

export const extractTextFromPDF = async (filePath) => {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
};

// Basic keyword-based skill extraction as a fallback if Gemini call fails
const SKILL_KEYWORDS = [
  "JavaScript", "TypeScript", "React", "Node.js", "Express", "MongoDB", "SQL",
  "Python", "Java", "C++", "AWS", "Docker", "Kubernetes", "Git", "REST API",
  "GraphQL", "Redux", "Next.js", "Tailwind CSS", "HTML", "CSS", "Django",
  "Flask", "Spring Boot", "Machine Learning", "Data Analysis", "Firebase",
  "PostgreSQL", "MySQL", "Redis", "CI/CD", "Agile", "Communication", "Leadership",
];

export const extractSkillsBasic = (text) => {
  const lower = text.toLowerCase();
  return SKILL_KEYWORDS.filter((skill) => lower.includes(skill.toLowerCase()));
};
