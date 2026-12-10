"use client";

import { Cable, Music2, Shield, Workflow } from "lucide-react";
import { fieldEngineering, timeline } from "@/data/portfolio";
import { MagneticCard } from "@/components/ui/MagneticCard";
import { Reveal } from "@/components/ui/Reveal";

export function HybridEdge() {
  return (
    <>
      <section id="field" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--cyan)]">
                The Hybrid Edge
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-4xl">
                Telecommunications, Low-Voltage & Physical Infrastructure
              </h2>
              <p className="mt-3 text-[color:var(--muted)]">
                Bridging enterprise fiber field work, commercial low-voltage
                installs, and cloud software — rare range from splice tray to
                SaaS dashboard.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <MagneticCard>
                <article className="h-full rounded-2xl border border-white/10 bg-[color:var(--surface)] p-6">
                  <Cable className="text-[color:var(--accent)]" size={22} />
                  <h3 className="mt-4 text-xl font-semibold text-[color:var(--fg)]">
                    {fieldEngineering.att.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">
                    {fieldEngineering.att.body}
                  </p>
                </article>
              </MagneticCard>
            </Reveal>
            <Reveal delay={0.06}>
              <MagneticCard>
                <article className="h-full rounded-2xl border border-white/10 bg-[color:var(--surface)] p-6">
                  <Shield className="text-[color:var(--gold)]" size={22} />
                  <h3 className="mt-4 text-xl font-semibold text-[color:var(--fg)]">
                    {fieldEngineering.royolField.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">
                    {fieldEngineering.royolField.body}
                  </p>
                </article>
              </MagneticCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="audio" className="px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <MagneticCard>
              <article className="rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(37,99,235,0.12),rgba(15,22,36,0.95)_40%,rgba(212,175,55,0.08))] p-6 sm:p-8">
                <Music2 className="text-[color:var(--gold)]" size={22} />
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[color:var(--fg)]">
                  {fieldEngineering.audio.title}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[color:var(--muted)] sm:text-base">
                  {fieldEngineering.audio.body}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "FL Studio",
                    "Spectrasonics Omnisphere",
                    "Konpa",
                    "Gouyad",
                    "Zouk",
                    "Afro-Soul",
                    "Drill",
                    "AI Audio Models",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-black/20 px-2.5 py-1 font-mono text-[11px] text-[color:var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </MagneticCard>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-8 flex items-center gap-2">
              <Workflow className="text-[color:var(--cyan)]" size={18} />
              <h2 className="text-2xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-3xl">
                Education & Journey Timeline
              </h2>
            </div>
          </Reveal>

          <div className="relative space-y-4 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-white/10 sm:before:left-4">
            {timeline.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="relative grid gap-3 rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5 pl-12 sm:grid-cols-[140px_1fr] sm:pl-14">
                  <span className="absolute left-[7px] top-6 h-2.5 w-2.5 rounded-full bg-[color:var(--accent)] shadow-[0_0_12px_rgba(37,99,235,0.8)] sm:left-[13px]" />
                  <p className="font-mono text-xs text-[color:var(--cyan)]">
                    {item.period}
                  </p>
                  <div>
                    <h3 className="text-lg font-semibold text-[color:var(--fg)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
                      {item.detail}
                    </p>
                    {"url" in item && item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex text-sm font-semibold text-[color:var(--cyan)] hover:underline"
                      >
                        royoltechnology.com
                      </a>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
