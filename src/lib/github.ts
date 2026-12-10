import { githubFallback } from "@/data/portfolio";

export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
};

export type GitHubProfile = {
  login: string;
  name: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
};

export type GitHubShowcaseData = {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  topLanguages: string[];
  usingFallback: boolean;
};

const PROFILE_URL = "https://api.github.com/users/Widmison";
const REPOS_URL =
  "https://api.github.com/users/Widmison/repos?sort=updated&per_page=8";

function deriveTopLanguages(repos: GitHubRepo[]): string[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const ranked = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([lang]) => lang);
  return ranked.length
    ? ranked.slice(0, 4)
    : [...githubFallback.topLanguages];
}

export function getFallbackShowcase(): GitHubShowcaseData {
  return {
    profile: {
      login: githubFallback.login,
      name: githubFallback.name,
      html_url: githubFallback.html_url,
      public_repos: githubFallback.public_repos,
      followers: githubFallback.followers,
      following: githubFallback.following,
      bio: githubFallback.bio,
    },
    repos: githubFallback.repos,
    topLanguages: [...githubFallback.topLanguages],
    usingFallback: true,
  };
}

export async function fetchGitHubShowcase(): Promise<GitHubShowcaseData> {
  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(PROFILE_URL, {
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(REPOS_URL, {
        headers: { Accept: "application/vnd.github+json" },
      }),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      return getFallbackShowcase();
    }

    const profile = (await profileRes.json()) as GitHubProfile;
    const repos = (await reposRes.json()) as GitHubRepo[];

    return {
      profile,
      repos,
      topLanguages: deriveTopLanguages(repos),
      usingFallback: false,
    };
  } catch {
    return getFallbackShowcase();
  }
}
