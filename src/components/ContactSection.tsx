"use client";

import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import {
  contactLinks,
  contactServices,
  siteConfig,
} from "@/data/portfolio";
import { useContact } from "@/components/providers/ContactProvider";
import { Reveal } from "@/components/ui/Reveal";

export function ContactSection() {
  const { openContact } = useContact();

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(160deg,rgba(37,99,235,0.22),rgba(15,22,36,0.95)_45%,rgba(7,10,18,1))] p-8 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--cyan)]">
              Executive Contact
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-4xl">
              Let’s build software, AI media, or South Florida technical installs.
            </h2>
            <p className="mt-4 max-w-2xl text-[color:var(--muted)]">
              Clients, agencies, brands, and collaborators — connect for{" "}
              {contactServices.join(", ").replace(/, ([^,]*)$/, ", or $1")}.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openContact}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
              >
                Open Project Inquiry
                <ArrowUpRight size={16} />
              </button>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-[color:var(--fg)]"
              >
                <Phone size={16} />
                {siteConfig.phone}
              </a>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {contactLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-[color:var(--muted)] transition hover:border-[color:var(--accent)]/40 hover:text-[color:var(--fg)]"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--gold)]">
                    {link.label}
                  </span>
                  <span className="mt-1 block truncate">{link.href.replace("https://", "")}</span>
                </a>
              ))}
              <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-[color:var(--muted)]">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--gold)]">
                  Location
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5">
                  <MapPin size={14} />
                  {siteConfig.location}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
