import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";
// Run at request time (never at build time), but cache the upstream GitHub
// response for 1 hour via the per-fetch `revalidate` to respect rate limits.
export const dynamic = "force-dynamic";

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
}

function ghHeaders(): HeadersInit {
  const headers: HeadersInit = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function GET() {
  const username = siteConfig.githubUsername;
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers: ghHeaders(),
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
        headers: ghHeaders(),
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      // 404 (user not found) or 403 (rate limit). Return 200 with a flag so the
      // UI can render a tidy "not connected" state instead of an error.
      const reason = userRes.status === 404 ? "not_found" : "unavailable";
      return NextResponse.json(
        { available: false, reason, username, status: userRes.status },
        { status: 200 }
      );
    }

    const user = await userRes.json();
    const repos: GitHubRepo[] = await reposRes.json();

    const ownRepos = repos.filter((r) => !r.fork);
    const languageCounts: Record<string, number> = {};
    for (const repo of ownRepos) {
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      }
    }
    const languages = Object.entries(languageCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const totalStars = ownRepos.reduce((sum, r) => sum + r.stargazers_count, 0);

    const pinned = [...ownRepos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.updated_at) - +new Date(a.updated_at))
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.updated_at,
      }));

    return NextResponse.json({
      profile: {
        login: user.login,
        name: user.name,
        avatar: user.avatar_url,
        url: user.html_url,
        followers: user.followers,
        following: user.following,
        publicRepos: user.public_repos,
        bio: user.bio,
      },
      available: true,
      stats: { totalStars, totalRepos: ownRepos.length },
      languages,
      pinned,
    });
  } catch (err) {
    console.error("GitHub route error:", err);
    return NextResponse.json({ error: "Failed to fetch GitHub data" }, { status: 500 });
  }
}
