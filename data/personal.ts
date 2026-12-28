import type { Personal } from "./types";

export const personal: Personal = {
  name: "Briege Tanya Chavez",
  firstName: "Briege",
  title: "Social Media Manager & Content Creator",
  headline: ["A Social Media Manager", "& Content Creator."],
  intro:
    "I help brands stay active, professional and engaging online through strategic content, engaging visuals and a little help from AI.",
  bio: [
    "Hi, I’m **Briege Tanya Chavez**, a **social media manager and content creator** for brands. I help businesses build a stronger social media presence through strategic content creation, engaging visuals and consistent brand management with the help of AI.",
    "From creating graphics, editing reels, planning content and writing captions to managing pages and tracking performance, I help brands **stay active, professional and engaging online**.",
  ],
  philosophy:
    "I focus on content that not only looks good but also connects with the target audience.",
  location: "Zamboanga City, Philippines",
  email: "briegetanyachavez0604@gmail.com",
  emailSubject: "Let’s work together",
  availability: "Available for opportunities",
  specialties: ["Social media management", "Content creation", "Graphics and visuals"],
  portrait: {
    src: "/profile/briege-chavez.jpg",
    alt: "Portrait of Briege Tanya Chavez in a grey blazer against a dark backdrop",
    width: 672,
    height: 896,
  },
  avatar: "/profile/logo.png",
  education: {
    school: "Western Mindanao State University",
    degree: "Bachelor of Science in Economics",
    year: "2027",
    location: "Zamboanga City, Philippines",
    coursework: [
      "Econometrics (Regression Analysis)",
      "Statistical Methods",
      "Quantitative Research",
      "Data Interpretation & Forecasting",
      "Mathematical Optimization",
      "Microeconomic Analysis",
      "Macroeconomic Data Analysis",
    ],
  },
  leadership: [
    {
      title: "Economics Councilor",
      description: "Represented and supported the interests and initiatives of Economics students.",
    },
    {
      title: "Creatives Committee Chair",
      description: "Led creative initiatives and coordinated creative-related activities.",
    },
    {
      title: "Creatives Head",
      organization: "College of Liberal Arts",
      description: "Oversaw creative projects and contributed to the college’s visual communications and organizational initiatives.",
    },
    {
      title: "Former Public Relations Commissioner",
      organization: "Junior Jaycees (JJC)",
      description: "Took part in organizational communications and public relations initiatives.",
    },
  ],
  certifications: [
    { title: "SQL (Basic & Intermediate)", issuer: "HackerRank", year: "2026" },
    { title: "Introduction to Data Science", issuer: "DICT-ITU / Cisco", year: "2026" },
    { title: "Data Analysis in Excel", issuer: "DataCamp", year: "2026" },
    { title: "Data Science Essentials with Python", issuer: "Cisco Academy" },
    { title: "SQL (MySQL)" },
  ],
  process: [
    {
      title: "Research",
      text: "I start with trending topics, current news and viral content related to the brand or niche, so posts stay relevant and timely.",
    },
    {
      title: "Plan",
      text: "Ideas go into a content calendar, which keeps posting consistent and strategically planned ahead.",
    },
    {
      title: "Create",
      text: "I brainstorm concepts for graphics and reels, write captions in the brand’s voice, and schedule the content.",
    },
    {
      title: "Improve",
      text: "After posting, I monitor engagement and performance to see what works best and shape what comes next.",
    },
  ],
};

export const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(personal.emailSubject)}`;
