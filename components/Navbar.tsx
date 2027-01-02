"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { BriefcaseBusiness, Folder, Hand, House, Images, Menu, Smile, X, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { SocialLinks } from "./ui/SocialLinks";
import { navigation } from "@/data/navigation";
import { personal } from "@/data/personal";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/use-active-section";

const icons: Record<(typeof navigation)[number]["id"], LucideIcon> = {
  home: House,
  about: Smile,
  experience: BriefcaseBusiness,
  work: Folder,
  graphics: Images,
};
const sectionIds = navigation.map((item) => item.id);
const spring = { type: "spring", bounce: 0.15, duration: 0.6 } as const;

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const section = useActiveSection(sectionIds, onHome);
  const active = onHome ? section : pathname.startsWith("/projects") ? "work" : pathname === "/about" ? "about" : pathname === "/graphics" ? "graphics" : "";

  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 120));

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 48rem)");
    const close = () => setOpen(false);
    document.body.style.overflow = "hidden";
    document.getElementById("content")?.setAttribute("inert", "");
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      document.getElementById("content")?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <header className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-50 py-3 transition-[background-color,backdrop-filter] duration-500 md:bg-transparent md:pt-4 md:backdrop-blur-none",
          compact && !open && "bg-bg/80 backdrop-blur-xl",
        )}
      >
        <div className={cn("shell flex items-center justify-between gap-2", compact && "md:justify-center")}>
          <motion.div layout="position" transition={spring} className={cn("pointer-events-auto", !compact && "md:flex-1")}>
            <Link
              href="/"
              onClick={() => {
                setOpen(false);
                if (onHome) window.scrollTo({ top: 0 });
              }}
              aria-label={`${personal.name}, home`}
              className="group inline-flex h-11 items-center gap-2.5 rounded-full"
            >
              <span data-nav-avatar className="relative block size-9 overflow-hidden rounded-full bg-surface ring-1 ring-line">
                <Image
                  src={personal.avatar}
                  alt=""
                  fill
                  sizes="36px"
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-110"
                />
              </span>
              <span className={cn("text-[15px] font-medium tracking-tight", compact && "hidden")}>{personal.firstName}</span>
            </Link>
          </motion.div>

          <motion.nav
            layout="position"
            transition={spring}
            aria-label="Main"
            className="pointer-events-auto hidden items-center rounded-full bg-surface/85 p-1 backdrop-blur-xl md:flex"
          >
            {navigation.map((item) => {
              const Icon = icons[item.id];
              const isActive = active === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] transition-colors duration-300 hover:text-fg",
                    isActive ? "text-fg" : "text-muted",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      transition={spring}
                      className="absolute inset-0 rounded-full bg-raised shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                    />
                  )}
                  <Icon
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden
                    className="relative hidden lg:block transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:-rotate-6"
                  />
                  <span className="relative whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}
          </motion.nav>

          <motion.div
            layout="position"
            transition={spring}
            className={cn("pointer-events-auto flex items-center justify-end gap-2", !compact && "md:flex-1")}
          >
            <ThemeToggle />
            <Link
              href="/#contact"
              aria-label="Contact"
              className={cn(
                "group hidden h-11 items-center justify-center gap-2 rounded-full bg-button text-sm font-medium text-button-text ring-1 ring-white/20 transition-transform duration-300 hover:scale-[1.04] active:scale-95 md:flex",
                compact ? "w-11" : "px-5",
              )}
            >
              <Hand size={16} strokeWidth={1.75} aria-hidden className="origin-bottom transition-transform duration-300 group-hover:rotate-[18deg]" />
              <span className={cn(compact && "hidden")}>Contact</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full bg-button text-button-text transition-transform active:scale-95 md:hidden"
            >
              {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            </button>
          </motion.div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 42px) 38px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 42px) 38px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 42px) 38px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-bg px-5 pb-10 pt-28 md:hidden"
          >
            <nav aria-label="Mobile">
              <ul>
                {[...navigation, { id: "contact", label: "Contact", href: "/#contact" }].map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        document.body.style.overflow = "";
                        setOpen(false);
                      }}
                      className="flex items-center justify-between py-4 font-serif text-[2.75rem] leading-none tracking-tight"
                    >
                      {item.label}
                      {active === item.id && <span className="size-2 rounded-full bg-fg" />}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-10">
              <p className="mb-4 break-all text-sm text-muted">{personal.email}</p>
              <SocialLinks />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
