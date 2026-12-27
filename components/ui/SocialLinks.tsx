import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { socialLinks } from "@/data/social";
import type { SocialLink } from "@/data/types";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const svg = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" {...stroke}>
    {children}
  </svg>
);

const icons: Record<SocialLink["label"], ReactNode> = {
  Email: <Mail size={17} strokeWidth={1.75} aria-hidden />,
  LinkedIn: svg(<><path d="M16 9a5 5 0 0 1 5 5v6h-4v-6a1.5 1.5 0 0 0-3 0v6h-4V9.5h4V11a4 4 0 0 1 2-2Z" /><path d="M3 9.5h4V20H3z" /><circle cx="5" cy="5" r="2" /></>),
  Instagram: svg(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.2 6.8h.01" /></>),
  GitHub: svg(<><path d="M15 21v-3.5a3.3 3.3 0 0 0-1-2.7c3.2-.3 6-1.5 6-6a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.3s-1.2-.3-3.5 1.3a12 12 0 0 0-6 0C6.7 1.7 5.5 2 5.5 2a4.6 4.6 0 0 0-.1 3.3A5 5 0 0 0 4 8.8c0 4.5 2.8 5.7 6 6a3.3 3.3 0 0 0-1 2.7V21" /><path d="M9 18.5c-3 1-4-1-5.5-1.5" /></>),
  Facebook: svg(<path d="M17 3h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2Z" />),
  TikTok: svg(<path d="M14 3v12a4 4 0 1 1-4-4M14 3c.3 3 2.3 5 5.5 5.2" />),
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.url}
            aria-label={link.label}
            title={link.label}
            {...(link.url.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
            className="grid size-11 place-items-center rounded-full border border-line text-fg transition duration-300 hover:-translate-y-1 hover:border-fg"
          >
            {icons[link.label]}
          </a>
        </li>
      ))}
    </ul>
  );
}
