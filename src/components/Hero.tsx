"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, MessageSquare } from "lucide-react";
import { hero, impactStats, siteConfig } from "@/data/portfolio";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticCard } from "@/components/ui/MagneticCard";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { useContact } from "@/components/providers/ContactProvider";
import { cn } from "@/lib/utils";

export function Hero() {
  const { openContact } = useContact();

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,189,248,0.08),_transparent_45%),linear-gradient(180deg,var(--bg),var(--bg))]" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--cyan)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {siteConfig.location}
          </p>

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-[color:var(--muted)] sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {hero.ctas.map((cta) => {
              const shared =
                "inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition";
              if (cta.action === "openContact") {
                return (
                  <button
                    key={cta.label}
                    type="button"
                    onClick={openContact}
                    className={cn(
                      shared,
                      "border border-white/10 bg-white/5 text-[color:var(--fg)] hover:bg-white/10",
                    )}
                  >
                    <MessageSquare size={16} />
                    {cta.label}
                  </button>
                );
              }
              if (cta.variant === "primary") {
                return (
                  <a
                    key={cta.label}
                    href={cta.href}
                    className={cn(
                      shared,
                      "bg-[color:var(--accent)] text-white shadow-[0_0_32px_rgba(37,99,235,0.35)] hover:brightness-110",
                    )}
                  >
                    <ArrowDownRight size={16} />
                    {cta.label}
                  </a>
                );
              }
              return (
                <a
                  key={cta.label}
                  href={cta.href}
                  target={cta.external ? "_blank" : undefined}
                  rel={cta.external ? "noopener noreferrer" : undefined}
                  className={cn(
                    shared,
                    "border border-white/10 bg-[color:var(--surface)] text-[color:var(--fg)] hover:border-[color:var(--cyan)]/40",
                  )}
                >
                  <GitHubIcon width={16} height={16} />
                  {cta.label}
                </a>
              );
            })}
          </div>
        </motion.div>

        <div
          id="about"
          className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {impactStats.map((stat, index) => (
            <MagneticCard key={stat.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.08, duration: 0.6 }}
                className="h-full rounded-2xl border border-white/10 bg-[color:var(--surface)]/90 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur"
              >
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  className="font-mono text-3xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-4xl"
                />
                <p className="mt-3 text-sm font-medium text-[color:var(--fg)]">
                  {stat.label}
                </p>
                <p className="mt-1 font-mono text-xs text-[color:var(--muted)]">
                  {stat.detail}
                </p>
              </motion.div>
            </MagneticCard>
          ))}
        </div>
      </div>
    </section>
  );
}
