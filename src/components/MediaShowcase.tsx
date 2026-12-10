"use client";

import { Clapperboard, ExternalLink, Film, Sparkles } from "lucide-react";
import {
  aiPipeline,
  mediaPlatforms,
  mediaProductions,
} from "@/data/portfolio";
import { MagneticCard } from "@/components/ui/MagneticCard";
import { Reveal } from "@/components/ui/Reveal";

export function MediaShowcase() {
  return (
    <section id="media" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--cyan)]">
              AI Cinema & Digital Media
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-4xl">
              1,017,000+ Followers Across @royoltechnology
            </h2>
            <p className="mt-3 text-[color:var(--muted)]">
              Software engineering fused with viral AI storytelling and digital
              marketing — original serialized dramas, brand sponsorships, and a
              production pipeline built for scale.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {mediaPlatforms.map((platform, index) => (
            <Reveal key={platform.id} delay={index * 0.05}>
              <MagneticCard>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5 transition hover:border-[color:var(--accent)]/40"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-[color:var(--fg)]">
                      {platform.name}
                    </p>
                    <ExternalLink size={14} className="text-[color:var(--muted)]" />
                  </div>
                  <p className="mt-4 font-mono text-3xl font-semibold text-[color:var(--fg)]">
                    {platform.followers}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[color:var(--muted)]">
                    {platform.metricLabel} · {platform.handle}
                  </p>
                </a>
              </MagneticCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-[color:var(--surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[color:var(--gold)]">
                <Film size={18} />
                <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
                  Original AI Serialized Dramas & Productions
                </p>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {mediaProductions.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/5 bg-black/20 p-4"
                  >
                    <h3 className="text-lg font-semibold text-[color:var(--fg)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-white/10 bg-[color:var(--surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[color:var(--cyan)]">
                <Clapperboard size={18} />
                <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
                  AI Production Pipeline
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {aiPipeline.map((tool) => (
                  <li
                    key={tool}
                    className="flex items-center gap-2 rounded-lg border border-white/5 bg-black/15 px-3 py-2.5 text-sm text-[color:var(--muted)]"
                  >
                    <Sparkles size={14} className="shrink-0 text-[color:var(--accent)]" />
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
