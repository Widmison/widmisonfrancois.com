"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useContact } from "@/components/providers/ContactProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { openContact } = useContact();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[color:var(--bg)]/80 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="group flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[color:var(--surface)] font-mono text-sm font-semibold tracking-tight text-[color:var(--accent)] shadow-[0_0_0_1px_rgba(37,99,235,0.15)]">
            {siteConfig.monogram}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-[color:var(--fg)] sm:text-base">
              WF <span className="text-[color:var(--muted)]">|</span>{" "}
              {siteConfig.name}
            </span>
            <span className="mt-0.5 hidden items-center gap-1.5 sm:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="truncate font-mono text-[10px] text-[color:var(--muted)]">
                {siteConfig.status}
              </span>
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[color:var(--muted)] transition hover:bg-white/5 hover:text-[color:var(--fg)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[color:var(--surface)] text-[color:var(--muted)] transition hover:text-[color:var(--fg)]"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={siteConfig.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-lg border border-white/10 bg-[color:var(--surface)] px-3 py-2 text-xs font-semibold text-[color:var(--fg)] transition hover:border-[color:var(--accent)]/40 sm:inline-flex"
          >
            Royol Technology
            <ExternalLink size={12} />
          </a>
          <a
            href={siteConfig.clientPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-lg bg-[color:var(--accent)] px-3 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.35)] transition hover:brightness-110 lg:inline-flex"
          >
            Client Portal
            <ExternalLink size={12} />
          </a>
          <button
            type="button"
            onClick={openContact}
            className="hidden rounded-lg border border-[color:var(--gold)]/30 bg-[color:var(--gold)]/10 px-3 py-2 text-xs font-semibold text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/20 md:inline-flex"
          >
            Connect
          </button>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[color:var(--surface)] text-[color:var(--fg)] xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-white/10 bg-[color:var(--bg)]/95 px-4 py-4 backdrop-blur-xl xl:hidden"
          >
            <div className="mb-3 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <p className="font-mono text-[11px] leading-snug text-emerald-200">
                {siteConfig.status}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-[color:var(--fg)] hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 grid gap-2">
              <a
                href={siteConfig.agencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold"
              >
                Royol Technology <ExternalLink size={14} />
              </a>
              <a
                href={siteConfig.clientPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[color:var(--accent)] px-4 py-3 text-sm font-semibold text-white"
              >
                Client Portal <ExternalLink size={14} />
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openContact();
                }}
                className="rounded-xl border border-[color:var(--gold)]/30 bg-[color:var(--gold)]/10 px-4 py-3 text-sm font-semibold text-[color:var(--gold)]"
              >
                Book a Project / Connect
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
