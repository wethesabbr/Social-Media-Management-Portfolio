import type { ExperienceEntry } from "./types";

/**
 * PLACEHOLDERS: replace each entry with a real role, newest first.
 * Add or remove entries freely; the timeline adapts.
 */
const placeholder: ExperienceEntry = {
  company: "Company name",
  role: "Your position",
  period: "Start – End",
  location: "Location",
  description: "A sentence or two about the company and what you were responsible for there.",
  responsibilities: ["First responsibility or result", "Second responsibility or result", "Third responsibility or result"],
  skills: ["Skill", "Skill", "Tool"],
};

export const experience: ExperienceEntry[] = [
  { ...placeholder, company: "Company name one" },
  { ...placeholder, company: "Company name two" },
  { ...placeholder, company: "Company name three" },
];
