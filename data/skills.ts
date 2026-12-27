import type { Service, ToolGroup } from "./types";

export const services: Service[] = [
  {
    title: "Social Media Management",
    description: "Content calendars, scheduling, captions and performance tracking that keep a page active and consistent.",
  },
  {
    title: "Content Creation",
    description: "Reels, short-form edits and AI-assisted video, from the first prompt to the final cut.",
  },
  {
    title: "Graphics & Visuals",
    description: "Campaign graphics, product visuals, logos and book covers that hold together as one brand.",
  },
];

export const toolGroups: ToolGroup[] = [
  { title: "Graphics & video", tools: ["Canva", "Adobe Photoshop", "Adobe InDesign", "CapCut", "OpusClip"] },
  { title: "AI", tools: ["ChatGPT", "Claude", "Gemini", "Google Labs", "ElevenLabs"] },
  { title: "Social", tools: ["Facebook", "Instagram", "TikTok", "Pinterest"] },
  { title: "Management", tools: ["Meta Business Suite", "Buffer", "Hootsuite", "Sprout Social"] },
  { title: "Planning & copy", tools: ["Notion", "Trello", "ClickUp", "Google Sheets", "Grammarly", "QuillBot", "Copy.ai"] },
  { title: "E-commerce", tools: ["Shopee", "TikTok Seller", "Amazon KDP", "Alibaba"] },
];
