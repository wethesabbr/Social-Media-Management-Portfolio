import type { ExperienceEntry } from "./types";

/** Current work first, then newest. Add or remove entries freely; the timeline adapts. */
export const experience: ExperienceEntry[] = [
  {
    company: "Paz Studio",
    role: "Social Media Manager & Content Creator",
    period: "2026 – Present",
    location: "Zamboanga City",
    description: "Journal and healing brand. I create its content and manage posting on TikTok and Instagram.",
    responsibilities: [
      "Manage and schedule posts on TikTok and Instagram to keep the brand present and engaging.",
      "Write and shape the content.",
      "Make sure all visuals fit the brand’s aesthetic and target market.",
      "Present products through curated posting to improve visibility and appeal.",
      "Combine AI visuals with social content to strengthen the brand’s storytelling.",
    ],
    skills: ["TikTok", "Instagram", "Content writing", "AI visuals"],
    logo: "/projects/paz/logo.jpg",
  },
  {
    company: "Luxora Creatives",
    role: "Social Media Manager",
    period: "2026",
    location: "Zamboanga City",
    description:
      "Photography services business. I managed its social media so posts stayed consistent and arrived on time across platforms.",
    responsibilities: [
      "Managed and scheduled content, with consistent branding and timely delivery across platforms.",
      "Wrote captions in the brand’s voice to improve engagement and clarity.",
      "Organized and published photography assets for promotional use.",
      "Kept visuals and messaging consistent to strengthen the brand’s identity.",
      "Helped increase online visibility through structured, audience-focused posting.",
    ],
    skills: ["Content scheduling", "Caption writing", "Brand consistency"],
    logo: "/images/logos/luxora-creatives.jpg",
  },
  {
    company: "Retail Fashion Business",
    role: "Social Media Manager & Content Creator",
    period: "2023 – 2026",
    location: "Zamboanga City",
    description: "E-commerce affiliate brand. I handled customer inquiries by chat and email.",
    responsibilities: [
      "Answered customer inquiries by chat and email with timely, accurate responses.",
      "Resolved concerns promptly and kept accurate records of every interaction.",
    ],
    skills: ["Customer support", "E-commerce"],
  },
];
