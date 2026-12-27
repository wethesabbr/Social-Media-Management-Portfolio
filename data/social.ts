import type { SocialLink } from "./types";
import { mailto } from "./personal";

/**
 * Paste a profile address between the quotes to show the link on the site.
 * Links with an empty address stay hidden, so no button leads nowhere.
 */
const allSocialLinks: SocialLink[] = [
  { label: "Email", url: mailto },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/wethesabbr/" },
  { label: "Instagram", url: "" },
  { label: "GitHub", url: "https://github.com/wethesabbr" },
  { label: "Facebook", url: "" },
  { label: "TikTok", url: "" },
];

export const socialLinks = allSocialLinks.filter((link) => link.url !== "");
