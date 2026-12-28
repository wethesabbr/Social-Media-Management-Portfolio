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
    company: "Dairhee",
    role: "Content Creator",
    period: "2025 – Present",
    description:
      "TikTok account for budget-friendly home decor, apartment and gift ideas. In 2026 it grew from about 8K to 22K followers in around four months.",
    responsibilities: [
      "Create photo carousel posts about budget-friendly home decor, furniture, apartment essentials and gift ideas.",
      "Write short cover hooks, such as “steal my low budget home deco finds”, that say what the post offers at a glance.",
      "Keep covers recognizable with large text over soft fabric and cozy room photos.",
      "Plan posts around seasons and sales, such as Christmas gifts, the new year and 9.9.",
      "Gained 13.7K net followers and 20.2M post views from December 2025 to December 2026. The top posts reached 2.7M and 1.8M views.",
    ],
    skills: ["TikTok", "Content creation", "Photo carousels", "Copywriting"],
    logo: "/images/logos/dairhee.png",
  },
  {
    company: "The New Blazer",
    period: "Sep 2023 – Present",
    description: "Yearbook publication of Western Mindanao State University.",
    roles: [
      {
        title: "Videographer",
        period: "Aug 2026 – Present",
        description:
          "I produce videos about school events, activities and stories, from filming to editing and visual storytelling.",
      },
      {
        title: "Auditor",
        period: "Jan 2025 – Present",
        description: "I manage the organization’s Google Sheets, ledger and financial statements.",
      },
      {
        title: "Layout Artist",
        period: "Sep 2023 – Aug 2026",
        description:
          "I designed publication materials, artworks and yearbook pages with engaging, well-organized layouts.",
      },
    ],
    skills: ["Filming", "Video editing", "Layout design", "Microsoft Excel", "Google Sheets"],
    logo: "/images/logos/the-new-blazer.jpg",
  },
  {
    company: "Department of Migrant Workers",
    role: "Administrative Intern",
    period: "Aug 2026 – Dec 2026",
    location: "Zamboanga Peninsula",
    description: "I handled administrative tasks, data encoding and customer service.",
    skills: ["Office administration", "Organization skills", "Data encoding", "Customer service"],
    logo: "/images/logos/department-of-migrant-workers.png",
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
];
