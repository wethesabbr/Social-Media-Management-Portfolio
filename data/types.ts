export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Path to an MP4 in /public. In a project gallery, the image then becomes the video's poster. */
  video?: string;
}

export interface Personal {
  name: string;
  firstName: string;
  title: string;
  /** Second line of the hero headline. Each entry is one line. */
  headline: string[];
  intro: string;
  /** Wrap words in **double asterisks** to emphasise them. */
  bio: string[];
  philosophy: string;
  location: string;
  email: string;
  emailSubject: string;
  availability: string;
  specialties: string[];
  portrait: SiteImage;
  /** Round logo in the navigation, the intro and the footer. The browser tab icon is app/icon.png. */
  avatar: string;
  education: { school: string; degree: string; year: string; location: string; coursework: string[] };
  /** Leadership positions, kept apart from the jobs in experience.ts. */
  leadership: { title: string; organization?: string; description: string }[];
  certifications: { title: string; issuer?: string; year?: string }[];
  process: { title: string; text: string }[];
}

export interface ExperienceEntry {
  company: string;
  /** Leave out when "roles" lists more than one position. */
  role?: string;
  period: string;
  location?: string;
  description?: string;
  /** The list behind "What I did". Leave out to hide the button. */
  responsibilities?: string[];
  /** Several positions at the same company, newest first. */
  roles?: { title: string; period: string; description?: string }[];
  skills: string[];
  /** Path to a logo in /public, for example "/images/logos/acme.svg". */
  logo?: string;
}

export const projectCategories = ["AI Visuals", "Video", "Graphics", "Branding", "Social Media"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export interface ProjectCover {
  /** full: one image edge to edge. phones: phone frames. browser: a browser window. spread: loose prints. */
  layout: "full" | "phones" | "browser" | "spread";
  background: string;
  images: SiteImage[];
  /** Focal point for "full" covers, as a CSS object-position. */
  position?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** null shows "To be added" on the project page. */
  year: string | null;
  description: string;
  role: string;
  tools: string[];
  cover: ProjectCover;
  overview: string;
  /** Leave "background" or "process" out to hide that section. */
  background?: string;
  process?: string[];
  challenges: { challenge: string; solution: string }[];
  results?: { value: string; label: string }[];
  gallery: SiteImage[];
  /** Shows the gallery as one row of numbered cards that scrolls sideways, each with the tools used. */
  carousel?: boolean;
  /** Leave out when there is no public link. The page then offers an email link instead. */
  liveUrl?: string;
  liveLabel?: string;
}

export interface SocialLink {
  label: "Email" | "LinkedIn" | "Instagram" | "GitHub" | "Facebook" | "TikTok";
  /** Leave empty to hide the link everywhere on the site. */
  url: string;
}

export interface Client {
  name: string;
  logo?: string;
  /** Profile or website. Leave out to show the name without a link. */
  url?: string;
}

export interface Feed {
  name: string;
  logo?: string;
  handle: string;
  url: string;
  posts: { src: string; alt: string }[];
}

export interface Service {
  title: string;
  description: string;
}

export interface ToolGroup {
  title: string;
  tools: string[];
}
