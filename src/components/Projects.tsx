"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { useMemo, useState } from "react";
import {
  projectFilters,
  projects,
  type ProjectCategory,
} from "@/data/portfolio";
import { MagneticCard } from "@/components/ui/MagneticCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visible = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.category.includes(filter));
  }, [filter]);

  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--cyan)]">
                Flagship Engineering
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-4xl">
                Software & Web Platforms Built for Production
              </h2>
              <p className="mt-3 text-[color:var(--muted)]">
                Real systems shipping logistics ops, retainer billing, AI voice
                pipelines, and conversion-led client growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {projectFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-xs font-semibold transition",
                    filter === item.id
                      ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-white"
                      : "border-white/10 bg-[color:var(--surface)] text-[color:var(--muted)] hover:text-[color:var(--fg)]",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
              >
                <MagneticCard className="h-full">
                  <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[color:var(--surface)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--accent)]/25 bg-[color:var(--accent)]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[color:var(--cyan)]">
                          <Layers size={11} />
                          {project.badge}
                        </span>
                        <h3 className="mt-4 text-xl font-semibold tracking-tight text-[color:var(--fg)]">
                          {project.title}
                        </h3>
                      </div>
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[color:var(--muted)] transition group-hover:border-[color:var(--accent)]/40 group-hover:text-[color:var(--fg)]"
                          aria-label={`Open ${project.title}`}
                        >
                          <ArrowUpRight size={16} />
                        </a>
                      ) : null}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">
                      {project.overview}
                    </p>

                    <div className="mt-5 rounded-xl border border-white/5 bg-black/20 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--gold)]">
                        Key Engineering
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[color:var(--fg)]/85">
                        {project.engineering}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-[color:var(--muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--cyan)] hover:underline"
                      >
                        Visit live platform
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <p className="mt-6 font-mono text-xs text-[color:var(--muted)]">
                        Private / research architecture
                      </p>
                    )}
                  </article>
                </MagneticCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
