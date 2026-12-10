"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Mail, Phone, Send, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  contactLinks,
  contactServices,
  siteConfig,
} from "@/data/portfolio";
import { useContact } from "@/components/providers/ContactProvider";

type Status = "idle" | "loading" | "success" | "error";

export function ContactDrawer() {
  const { open, closeContact } = useContact();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      service: String(data.get("service") || ""),
      message: String(data.get("message") || ""),
    };

    setStatus("loading");
    setMessage("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      const subject = encodeURIComponent(
        `Project inquiry — ${payload.service || "General"}`,
      );
      const body = encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\nService: ${payload.service}\n\n${payload.message}`,
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setMessage("Opening your email client with the inquiry details.");
      form.reset();
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Widmison Francois — ${payload.service}`,
          from_name: payload.name,
          email: payload.email,
          message: `Service: ${payload.service}\n\n${payload.message}`,
        }),
      });

      if (!res.ok) throw new Error("Submit failed");
      setStatus("success");
      setMessage("Inquiry sent. I’ll follow up shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "Couldn’t reach the form endpoint. Email hello@royoltechnology.com or call the toll-free line.",
      );
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close contact drawer overlay"
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeContact}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col border-l border-white/10 bg-[color:var(--bg)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--cyan)]">
                  Project Inquiry
                </p>
                <h2
                  id="contact-drawer-title"
                  className="text-lg font-semibold text-[color:var(--fg)]"
                >
                  Book a Project / Connect
                </h2>
              </div>
              <button
                type="button"
                onClick={closeContact}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[color:var(--muted)]"
                aria-label="Close contact drawer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="mb-5 grid gap-2">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[color:var(--surface)] px-3 py-3 text-sm font-semibold text-[color:var(--fg)]"
                >
                  <Phone size={16} className="text-[color:var(--accent)]" />
                  {siteConfig.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[color:var(--surface)] px-3 py-3 text-sm font-semibold text-[color:var(--fg)]"
                >
                  <Mail size={16} className="text-[color:var(--cyan)]" />
                  {siteConfig.email}
                </a>
              </div>

              <form onSubmit={onSubmit} className="space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[color:var(--muted)]">
                    Name
                  </span>
                  <input
                    required
                    name="name"
                    className="w-full rounded-xl border border-white/10 bg-[color:var(--surface)] px-3 py-2.5 text-sm text-[color:var(--fg)] outline-none ring-[color:var(--accent)] focus:ring-2"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[color:var(--muted)]">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    name="email"
                    className="w-full rounded-xl border border-white/10 bg-[color:var(--surface)] px-3 py-2.5 text-sm text-[color:var(--fg)] outline-none ring-[color:var(--accent)] focus:ring-2"
                    placeholder="you@company.com"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[color:var(--muted)]">
                    Engagement type
                  </span>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-white/10 bg-[color:var(--surface)] px-3 py-2.5 text-sm text-[color:var(--fg)] outline-none ring-[color:var(--accent)] focus:ring-2"
                  >
                    <option value="" disabled>
                      Select a focus
                    </option>
                    {contactServices.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[color:var(--muted)]">
                    Project details
                  </span>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    className="w-full resize-none rounded-xl border border-white/10 bg-[color:var(--surface)] px-3 py-2.5 text-sm text-[color:var(--fg)] outline-none ring-[color:var(--accent)] focus:ring-2"
                    placeholder="Timeline, scope, links, and goals..."
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                >
                  <Send size={16} />
                  {status === "loading" ? "Sending..." : "Send Inquiry"}
                </button>

                {message ? (
                  <p
                    className={
                      status === "error"
                        ? "text-sm text-red-400"
                        : "text-sm text-emerald-400"
                    }
                  >
                    {message}
                  </p>
                ) : null}
              </form>

              <div className="mt-8 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--muted)]">
                  Quick links
                </p>
                {contactLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 px-3 py-2.5 text-sm text-[color:var(--fg)] hover:bg-white/5"
                  >
                    {link.label}
                    <ExternalLink size={14} className="text-[color:var(--muted)]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
