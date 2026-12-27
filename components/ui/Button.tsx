import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ButtonProps {
  href: string;
  children: ReactNode;
  icon?: LucideIcon;
  variant?: "solid" | "text";
  size?: "md" | "lg";
  className?: string;
}

/** A link styled as a pill. The icon swaps with a copy of itself on hover. */
export function Button({ href, children, icon: Icon = ArrowUpRight, variant = "solid", size = "md", className }: ButtonProps) {
  const external = /^(https?:|mailto:)/.test(href);
  const classes = cn(
    "group/button inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-transform duration-300 ease-out-expo active:scale-95",
    variant === "solid" && "bg-button text-button-text hover:scale-[1.04]",
    variant === "solid" && (size === "lg" ? "h-14 px-8 text-base" : "h-12 px-6 text-sm"),
    variant === "text" && "h-12 px-3 text-sm text-fg",
    className,
  );
  const content = (
    <>
      <span className={cn(variant === "text" && "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-out-expo group-hover/button:bg-[length:100%_1px]")}>
        {children}
      </span>
      <span className="relative block size-4 overflow-hidden" aria-hidden="true">
        <Icon size={16} strokeWidth={1.75} className="absolute inset-0 transition-transform duration-500 ease-out-expo group-hover/button:-translate-y-full group-hover/button:translate-x-full" />
        <Icon size={16} strokeWidth={1.75} className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-500 ease-out-expo group-hover/button:translate-x-0 group-hover/button:translate-y-0" />
      </span>
    </>
  );
  if (external) {
    return (
      <a href={href} className={classes} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
