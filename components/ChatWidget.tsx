"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { personal } from "@/data/personal";
import { assistantName, maxHistory, maxQuestionLength, type ChatMessage } from "@/lib/chat";
import { cn } from "@/lib/cn";

const suggestions = [
  `What brands has ${personal.firstName} worked with?`,
  `What tools does ${personal.firstName} use?`,
  "Show me the AI visuals.",
];

/** The conversation lasts until the browser tab is closed, so a refresh doesn't erase it. */
const storageKey = "chat";
function loadConversation(): ChatMessage[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function saveConversation(messages: ChatMessage[]) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(messages));
  } catch {
    // Storage can be blocked. The chat still works, but a refresh starts it over.
  }
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, busy, error, open]);

  function close() {
    // The launcher is hidden while the chat is open, so it has to reappear before it can take focus.
    flushSync(() => setOpen(false));
    launcher.current?.focus();
  }

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    const next: ChatMessage[] = [...messages, { role: "user", text }];
    setMessages(next);
    setDraft("");
    setError("");
    setBusy(true);
    input.current?.focus();
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-maxHistory) }),
      });
      const data = (await response.json()) as { text?: string; error?: string };
      if (data.text) {
        const answered: ChatMessage[] = [...next, { role: "model", text: data.text }];
        setMessages(answered);
        saveConversation(answered);
        return;
      }
      fail(data.error);
    } catch {
      fail();
    } finally {
      setBusy(false);
    }

    /** Puts the question back in the box, so it can be sent again. */
    function fail(message = "The answer didn’t arrive. Please check your connection and try again.") {
      setMessages(messages);
      setDraft(text);
      setError(message);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void ask(draft);
  }

  return (
    <div data-chat className="fixed bottom-4 right-4 z-30 md:bottom-6 md:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            id="chat-panel"
            role="dialog"
            aria-labelledby="chat-title"
            onKeyDown={(event) => event.key === "Escape" && close()}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97, transition: { duration: 0.2 } }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
            className="absolute bottom-0 right-0 flex h-[34rem] max-h-[calc(100dvh-6.5rem)] w-[calc(100vw-2rem)] max-w-[24rem] origin-bottom-right flex-col overflow-hidden rounded-[14px] border border-line bg-bg shadow-[0_16px_50px_rgba(0,0,0,0.18)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-line py-3 pl-5 pr-3">
              <h2 id="chat-title" className="text-2xl leading-tight">
                Ask about {personal.firstName}’s work
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close chat"
                className="grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
              >
                <X size={18} strokeWidth={1.75} aria-hidden />
              </button>
            </div>

            <div ref={log} role="log" aria-label="Conversation" className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5 text-[15px] leading-relaxed">
              <Bubble role="model">
                Hi, I’m {assistantName}! 👋 I know {personal.firstName}’s work inside out. What are you curious about?
              </Bubble>
              {messages.length === 0 && !busy && (
                <div className="flex flex-col items-start gap-2 pt-1">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void ask(suggestion)}
                      className="min-h-11 rounded-full border border-line px-4 py-2 text-left text-sm transition-colors hover:border-fg"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((message, index) => (
                <Bubble key={index} role={message.role}>
                  {message.role === "model" ? <Answer text={message.text} onNavigate={() => setOpen(false)} /> : message.text}
                </Bubble>
              ))}
              {busy && (
                <Bubble role="model">
                  <span className="sr-only">Writing an answer</span>
                  <span aria-hidden className="flex h-6 items-center gap-1">
                    {[0, 150, 300].map((delay) => (
                      <span key={delay} style={{ animationDelay: `${delay}ms` }} className="size-1.5 animate-pulse rounded-full bg-muted" />
                    ))}
                  </span>
                </Bubble>
              )}
              {error && (
                <p role="alert" className="rounded-[12px] border border-line px-4 py-3 text-sm">
                  {error}
                </p>
              )}
            </div>

            <form onSubmit={submit} className="border-t border-line p-3">
              <div className="flex items-center gap-2 rounded-full bg-surface p-1 pl-4 focus-within:ring-2 focus-within:ring-fg">
                <input
                  ref={input}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  maxLength={maxQuestionLength}
                  aria-label="Your question"
                  placeholder="Type a question"
                  autoComplete="off"
                  enterKeyHint="send"
                  className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted focus-visible:outline-none"
                />
                <button
                  type="submit"
                  disabled={busy || !draft.trim()}
                  aria-label="Send question"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-button text-button-text transition-opacity disabled:cursor-default disabled:opacity-30"
                >
                  <ArrowUp size={17} strokeWidth={2} aria-hidden />
                </button>
              </div>
              <p className="px-2 pt-2.5 text-xs leading-normal text-muted">
                {assistantName} is an AI powered by Google Gemini, and can be wrong. Google may review and use messages, so don’t share personal details.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        ref={launcher}
        type="button"
        onClick={() => {
          if (messages.length === 0) setMessages(loadConversation());
          setOpen(true);
        }}
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        aria-label={`Ask about ${personal.firstName}’s work`}
        className={cn(
          "flex h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-button text-sm font-medium text-button-text shadow-[0_4px_20px_rgba(0,0,0,0.18)] ring-1 ring-white/20 transition-transform duration-300 hover:scale-[1.04] active:scale-95 md:px-5",
          open && "invisible",
        )}
      >
        <MessageCircle size={18} strokeWidth={1.75} aria-hidden />
        <span className="hidden md:inline">Ask about my work</span>
      </button>
    </div>
  );
}

function Bubble({ role, children }: { role: ChatMessage["role"]; children: ReactNode }) {
  return (
    <div className={cn("flex", role === "user" && "justify-end")}>
      <div
        className={cn(
          "max-w-[88%] whitespace-pre-wrap rounded-[14px] px-4 py-2.5 [overflow-wrap:anywhere]",
          role === "user" ? "bg-button text-button-text" : "bg-surface",
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Shows **bold** and [links](/page) from an answer. Only this site's pages and email links become clickable. */
function Answer({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const link = "font-medium underline decoration-1 underline-offset-4";
  return text
    .replace(/^[*-] +/gm, "• ")
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g)
    .map((part, index) => {
      if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={index} className="font-medium">{part.slice(2, -2)}</strong>;
      const [, label, href] = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part) ?? [];
      if (!label) return part;
      if (href === `mailto:${personal.email}`) return <a key={index} href={href} className={link}>{label}</a>;
      if (/^\/(?![/\\])/.test(href)) return <Link key={index} href={href} onClick={onNavigate} className={link}>{label}</Link>;
      return label;
    });
}
