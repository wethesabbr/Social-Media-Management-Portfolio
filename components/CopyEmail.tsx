"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
    } catch {
      window.prompt("Copy the email address:", personal.email);
    }
  }

  return (
    <button type="button" onClick={copy} className="group inline-flex min-h-11 items-center gap-3 text-[15px]">
      <span className="break-all">{personal.email}</span>
      {copied ? <Check size={16} strokeWidth={1.75} aria-hidden /> : <Copy size={16} strokeWidth={1.75} aria-hidden className="text-muted transition-colors group-hover:text-fg" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : "Copy email address"}
      </span>
    </button>
  );
}
