import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[color:var(--fg)]">
            {siteConfig.monogram} | {siteConfig.name}
          </p>
          <p className="mt-1 font-mono text-xs text-[color:var(--muted)]">
            © {year} · Port St. Lucie / South Florida · Remote-ready
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-mono text-xs text-[color:var(--muted)]">
          <a
            href={siteConfig.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[color:var(--fg)]"
          >
            Royol Technology
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[color:var(--fg)]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linksHubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[color:var(--fg)]"
          >
            Links Hub
          </a>
          <a href={siteConfig.phoneHref} className="hover:text-[color:var(--fg)]">
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
