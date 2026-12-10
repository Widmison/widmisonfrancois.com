"use client";

import { ArrowUpRight, Play } from "lucide-react";
import {
  aiPipeline,
  featuredSeries,
  mediaPlatforms,
  siteConfig,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function MediaShowcase() {
  return (
    <section id="media" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[color:var(--accent)]">
                AI Cinema & Audience Growth
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-5xl sm:leading-[1.08]">
                1,017,000+ followers.
                <span className="mt-2 block text-[color:var(--muted)]">
                  Original series people actually watch.
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[color:var(--muted)]">
                Under {siteConfig.socialHandle}, software craft meets serialized AI
                storytelling. Open the highest-traction Zonyon seasons and Ti Chèf
                directly on YouTube.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 lg:min-w-[28rem]">
              {mediaPlatforms.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <p className="font-mono text-xl font-semibold tracking-tight text-[color:var(--fg)] transition group-hover:text-[color:var(--accent)] sm:text-2xl">
                    {platform.followers}
                  </p>
                  <p className="mt-1 text-xs text-[color:var(--muted)]">
                    {platform.name}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 space-y-4">
          {featuredSeries.map((series, index) => (
            <Reveal key={series.id} delay={index * 0.04}>
              <a
                href={series.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid overflow-hidden border border-white/10 bg-[color:var(--surface)] transition hover:border-[color:var(--accent)]/35 sm:grid-cols-[minmax(0,17rem)_1fr]"
              >
                <div className="relative aspect-video overflow-hidden bg-black sm:aspect-auto sm:min-h-[9.5rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${series.thumbnailId}/hqdefault.jpg`}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-black">
                    <Play size={12} fill="currentColor" />
                    Watch on {series.platform}
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[color:var(--muted)]">
                      <span className="font-mono text-[color:var(--accent)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{series.episodesLabel}</span>
                      <span aria-hidden>•</span>
                      <span>{series.viewsLabel}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-2xl">
                      {series.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[color:var(--muted)]">
                      {series.detail}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--fg)] transition group-hover:text-[color:var(--accent)]">
                    Open all episodes
                    <ArrowUpRight
                      size={15}
                      className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[color:var(--muted)]">
              Production stack used across the series.
            </p>
            <p className="text-sm text-[color:var(--fg)]/80">
              {aiPipeline.join("  ·  ")}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
