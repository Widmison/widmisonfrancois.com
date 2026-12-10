"use client";

import { useEffect, useState } from "react";
import { ExternalLink, GitFork, Star, Users } from "lucide-react";
import { siteConfig, techStack } from "@/data/portfolio";
import {
  fetchGitHubShowcase,
  getFallbackShowcase,
  type GitHubShowcaseData,
} from "@/lib/github";
import { formatRelativeDate } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticCard } from "@/components/ui/MagneticCard";
import { GitHubIcon } from "@/components/icons/GitHubIcon";

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5">
      <div className="h-4 w-1/2 rounded bg-white/10" />
      <div className="mt-4 h-3 w-full rounded bg-white/5" />
      <div className="mt-2 h-3 w-4/5 rounded bg-white/5" />
      <div className="mt-6 flex gap-3">
        <div className="h-3 w-12 rounded bg-white/10" />
        <div className="h-3 w-12 rounded bg-white/10" />
      </div>
    </div>
  );
}

export function GitHubShowcase() {
  const [data, setData] = useState<GitHubShowcaseData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchGitHubShowcase()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setData(getFallbackShowcase());
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const showcase = data ?? getFallbackShowcase();

  return (
    <section id="github" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--cyan)]">
                Live GitHub Engineering Hub
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--fg)] sm:text-4xl">
                @{siteConfig.githubUser} on GitHub
              </h2>
              <p className="mt-3 text-[color:var(--muted)]">
                Public repositories, language signals, and engineering surface area
                pulled live from the GitHub API — with a curated fallback when
                rate limits apply.
              </p>
            </div>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              <GitHubIcon width={16} height={16} />
              Open GitHub Profile
              <ExternalLink size={14} />
            </a>
          </div>
        </Reveal>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5">
            <GitHubIcon width={16} height={16} className="text-[color:var(--cyan)]" />
            <p className="mt-3 font-mono text-2xl font-semibold text-[color:var(--fg)]">
              {loading && !data ? "—" : showcase.profile.public_repos}
            </p>
            <p className="mt-1 text-xs text-[color:var(--muted)]">Public Repos</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5">
            <Users size={16} className="text-[color:var(--cyan)]" />
            <p className="mt-3 font-mono text-2xl font-semibold text-[color:var(--fg)]">
              {loading && !data ? "—" : showcase.profile.followers}
            </p>
            <p className="mt-1 text-xs text-[color:var(--muted)]">Followers</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5">
            <Users size={16} className="text-[color:var(--cyan)]" />
            <p className="mt-3 font-mono text-2xl font-semibold text-[color:var(--fg)]">
              {loading && !data ? "—" : showcase.profile.following}
            </p>
            <p className="mt-1 text-xs text-[color:var(--muted)]">Following</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5">
            <Star size={16} className="text-[color:var(--cyan)]" />
            <p className="mt-3 font-mono text-2xl font-semibold text-[color:var(--fg)]">
              {loading && !data
                ? "—"
                : showcase.topLanguages.slice(0, 2).join(" · ")}
            </p>
            <p className="mt-1 text-xs text-[color:var(--muted)]">Top Languages</p>
          </div>
        </div>

        {showcase.usingFallback && !loading ? (
          <p className="mb-6 rounded-xl border border-[color:var(--gold)]/20 bg-[color:var(--gold)]/10 px-4 py-3 font-mono text-xs text-[color:var(--gold)]">
            Showing curated static fallback while GitHub rate-limits unauthenticated
            requests.
          </p>
        ) : null}

        <div className="mb-6 flex flex-wrap gap-2">
          {showcase.topLanguages.map((lang) => (
            <span
              key={lang}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-[color:var(--muted)]"
            >
              {lang}
            </span>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {loading && !data
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : showcase.repos.map((repo) => (
                <MagneticCard key={repo.id}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5 transition hover:border-[color:var(--accent)]/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-mono text-sm font-semibold text-[color:var(--fg)]">
                        {repo.name}
                      </h3>
                      <ExternalLink
                        size={14}
                        className="shrink-0 text-[color:var(--muted)]"
                      />
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm text-[color:var(--muted)]">
                      {repo.description || "No description provided."}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-[color:var(--muted)]">
                      {repo.language ? <span>{repo.language}</span> : null}
                      <span className="inline-flex items-center gap-1">
                        <Star size={12} /> {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork size={12} /> {repo.forks_count}
                      </span>
                      <span>Updated {formatRelativeDate(repo.updated_at)}</span>
                    </div>
                  </a>
                </MagneticCard>
              ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-2xl border border-white/10 bg-[color:var(--surface)] p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-[color:var(--fg)]">
              Full Technical Stack
            </h3>
            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {[
                { title: "Frontend & UI", items: techStack.frontend },
                { title: "Backend, Auth & Payments", items: techStack.backend },
                { title: "Cloud, DevOps & Growth", items: techStack.cloud },
              ].map((group) => (
                <div key={group.title}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--gold)]">
                    {group.title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-white/5 bg-black/15 px-3 py-2 text-sm text-[color:var(--muted)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
