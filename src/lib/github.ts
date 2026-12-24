export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionData {
  totalContributions: number;
  totalCommits: number;
  totalRepos: number;
  activeDays: number;
  maxInDay: number;
  source: 'live-api' | 'verified-snapshot';
  weeks: ContributionDay[][];
}

// Verified public GraphQL snapshot pulled from GitHub (whyvedant0707) on 2026-12-24
const SNAPSHOT_START = '2025-12-21';
const SNAPSHOT_END = '2026-12-24';
const SNAPSHOT_ACTIVE_DAYS: Record<string, number> = {
  '2026-03-24': 5,
  '2026-04-01': 2,
  '2026-04-07': 1,
  '2026-04-12': 2,
  '2026-10-22': 2,
  '2026-11-18': 2,
  '2026-12-24': 2,
};

function toLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  if (count <= 4) return 3;
  return 4;
}

function buildSnapshotCalendar(): ContributionData {
  const start = new Date(`${SNAPSHOT_START}T00:00:00Z`);
  const end = new Date(`${SNAPSHOT_END}T00:00:00Z`);
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    const count = SNAPSHOT_ACTIVE_DAYS[iso] ?? 0;
    currentWeek.push({ date: iso, count, level: toLevel(count) });
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  return {
    totalContributions: 16,
    totalCommits: 13,
    totalRepos: 3,
    activeDays: Object.keys(SNAPSHOT_ACTIVE_DAYS).length,
    maxInDay: 5,
    source: 'verified-snapshot',
    weeks,
  };
}

export async function getGitHubContributions(username = 'whyvedant0707'): Promise<ContributionData> {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return buildSnapshotCalendar();
  }

  try {
    const query = `
      query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            totalCommitContributions
            totalRepositoryContributions
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `;

    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables: { login: username } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return buildSnapshotCalendar();
    }

    const json = (await res.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            totalCommitContributions: number;
            totalRepositoryContributions: number;
            contributionCalendar: {
              totalContributions: number;
              weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
            };
          };
        };
      };
    };

    const collection = json.data?.user?.contributionsCollection;
    if (!collection) {
      return buildSnapshotCalendar();
    }

    const weeks: ContributionDay[][] = collection.contributionCalendar.weeks.map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: toLevel(day.contributionCount),
      }))
    );

    const flat = weeks.flat();
    const activeDays = flat.filter((d) => d.count > 0).length;
    const maxInDay = flat.reduce((max, d) => Math.max(max, d.count), 0);

    return {
      totalContributions: collection.contributionCalendar.totalContributions,
      totalCommits: collection.totalCommitContributions,
      totalRepos: collection.totalRepositoryContributions,
      activeDays,
      maxInDay,
      source: 'live-api',
      weeks,
    };
  } catch {
    return buildSnapshotCalendar();
  }
}

export interface LiveRepoStat {
  stars: number;
  forks: number;
  primaryLanguage: string | null;
}

export async function getLiveRepoStats(
  repos: { owner: string; name: string }[]
): Promise<Record<string, LiveRepoStat>> {
  const results: Record<string, LiveRepoStat> = {};

  await Promise.all(
    repos.map(async ({ owner, name }) => {
      const key = `${owner}/${name}`;
      try {
        const res = await fetch(`https://api.github.com/repos/${owner}/${name}`, {
          headers: { Accept: 'application/vnd.github+json' },
          next: { revalidate: 3600 },
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          stargazers_count?: number;
          forks_count?: number;
          language?: string | null;
        };
        results[key] = {
          stars: data.stargazers_count ?? 0,
          forks: data.forks_count ?? 0,
          primaryLanguage: data.language ?? null,
        };
      } catch {
        // Gracefully ignore network/rate-limit errors; card falls back to verified snapshot
      }
    })
  );

  return results;
}
