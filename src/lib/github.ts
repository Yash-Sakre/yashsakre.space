/** Re-fetch the contribution calendar at most once a day. */
const REVALIDATE_SECONDS = 60 * 60 * 24;

export type ContributionDay = {
  date: string;
  count: number;
  /** 0 (none) → 4 (most), as GitHub buckets them. */
  level: 0 | 1 | 2 | 3 | 4;
};

export type Contributions = {
  total: number;
  days: ContributionDay[];
};

/**
 * Last year of public GitHub contributions for `username`, via the public
 * github-contributions-api (it reads the same calendar as the GitHub profile).
 * Returns null when the service is unreachable, so the section can hide.
 */
export async function getContributions(username: string): Promise<Contributions | null> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      {
        next: { revalidate: REVALIDATE_SECONDS },
        // Never let a slow API hold up the build or a page render.
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      total?: { lastYear?: number };
      contributions?: ContributionDay[];
    };
    if (!data.contributions?.length) return null;
    return { total: data.total?.lastYear ?? 0, days: data.contributions };
  } catch {
    return null;
  }
}

/** The GitHub username from a profile URL like https://github.com/name. */
export function githubUsername(profileUrl: string) {
  return new URL(profileUrl).pathname.split("/").filter(Boolean)[0] ?? "";
}
