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

/** Logos shown instead of the names above. The files are in /public/images/tools. A tool without a logo shows its name. */
export const toolLogos: Record<string, string> = {
  Canva: "/images/tools/canva.webp",
  "Adobe Photoshop": "/images/tools/adobe-photoshop.webp",
  "Adobe InDesign": "/images/tools/adobe-indesign.webp",
  CapCut: "/images/tools/capcut.webp",
  OpusClip: "/images/tools/opusclip.webp",
  ChatGPT: "/images/tools/chatgpt.webp",
  Claude: "/images/tools/claude.webp",
  Gemini: "/images/tools/gemini.webp",
  "Google Labs": "/images/tools/google-labs.webp",
  ElevenLabs: "/images/tools/elevenlabs.webp",
  Facebook: "/images/tools/facebook.webp",
  Instagram: "/images/tools/instagram.webp",
  TikTok: "/images/tools/tiktok.webp",
  Pinterest: "/images/tools/pinterest.webp",
  "Meta Business Suite": "/images/tools/meta-business-suite.webp",
  Buffer: "/images/tools/buffer.webp",
  Hootsuite: "/images/tools/hootsuite.webp",
  "Sprout Social": "/images/tools/sprout-social.webp",
  Notion: "/images/tools/notion.webp",
  Trello: "/images/tools/trello.webp",
  ClickUp: "/images/tools/clickup.webp",
  "Google Sheets": "/images/tools/google-sheets.webp",
  Grammarly: "/images/tools/grammarly.webp",
  QuillBot: "/images/tools/quillbot.webp",
  "Copy.ai": "/images/tools/copy-ai.webp",
  Shopee: "/images/tools/shopee.webp",
  "TikTok Seller": "/images/tools/tiktok-seller.webp",
  "Amazon KDP": "/images/tools/amazon-kdp.webp",
  Alibaba: "/images/tools/alibaba.webp",
};
