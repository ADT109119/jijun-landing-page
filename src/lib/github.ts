import { siteConfig } from '../config/site';

export interface RepoStats {
  stars: number;
  forks: number;
}

let cachedPromise: Promise<RepoStats> | null = null;

/**
 * Resolve GitHub repository star/fork counts during static build with fast,
 * resilient fallback to verified config values when offline or rate-limited.
 */
export async function getRepoStats(): Promise<RepoStats> {
  if (cachedPromise) return cachedPromise;

  const fallback: RepoStats = {
    stars: siteConfig.github.fallbackStars,
    forks: siteConfig.github.fallbackForks,
  };

  cachedPromise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    try {
      const res = await fetch(`https://api.github.com/repos/${siteConfig.github.repo}`, {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'jijun-landing-page',
        },
        signal: controller.signal,
      });
      if (!res.ok) return fallback;
      const data = (await res.json()) as {
        stargazers_count?: unknown;
        forks_count?: unknown;
      };
      return {
        stars:
          typeof data.stargazers_count === 'number' && Number.isFinite(data.stargazers_count)
            ? data.stargazers_count
            : fallback.stars,
        forks:
          typeof data.forks_count === 'number' && Number.isFinite(data.forks_count)
            ? data.forks_count
            : fallback.forks,
      };
    } catch {
      return fallback;
    } finally {
      clearTimeout(timer);
    }
  })();

  return cachedPromise;
}
