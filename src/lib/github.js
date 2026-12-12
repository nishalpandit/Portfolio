import { portfolio2026 } from "../data/portfolio2026.js";

const cacheKey = "nkp-portfolio-github-2026";
const cacheDuration = 60 * 60 * 1000;

function readCache() {
  try {
    const stored = JSON.parse(localStorage.getItem(cacheKey));
    if (
      stored?.commits?.length &&
      Date.now() - stored.savedAt < cacheDuration
    ) {
      return stored.commits;
    }
  } catch {
    return null;
  }
  return null;
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 6500);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    return await response.json();
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function loadGithubActivity() {
  const cache = readCache();
  if (cache) return { commits: cache, source: "cached" };

  try {
    const events = await fetchJson(
      "https://api.github.com/users/nishalpandit/events/public?per_page=100",
    );
    const seenRepos = new Set();
    const pushes = events
      .filter(
        (event) =>
          event.type === "PushEvent" && event.created_at?.startsWith("2026"),
      )
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .filter((event) => {
        const repo = event.repo?.name;
        const sha = event.payload?.head;
        if (!repo || !sha || seenRepos.has(repo)) return false;
        seenRepos.add(repo);
        return true;
      })
      .slice(0, 5);

    const results = await Promise.allSettled(
      pushes.map(async (event) => {
        const [owner, repo] = event.repo.name.split("/");
        const commit = await fetchJson(
          `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/commits/${event.payload.head}`,
        );
        if (
          commit.author?.login?.toLowerCase() !== portfolio2026.github.username
        )
          return null;
        const date = commit.commit?.author?.date || event.created_at;
        if (!date.startsWith("2026")) return null;
        return {
          repo: event.repo.name,
          sha: commit.sha,
          message: commit.commit.message.split("\n")[0],
          date,
          url: commit.html_url,
        };
      }),
    );

    const commits = results
      .filter((result) => result.status === "fulfilled" && result.value)
      .map((result) => result.value)
      .sort((a, b) => b.date.localeCompare(a.date));
    if (!commits.length)
      throw new Error("No 2026 public commits were available");

    const known = new Set(commits.map((commit) => commit.sha));
    commits.push(
      ...portfolio2026.github.cachedCommits.filter(
        (commit) => !known.has(commit.sha),
      ),
    );
    commits.sort((a, b) => b.date.localeCompare(a.date));

    try {
      localStorage.setItem(
        cacheKey,
        JSON.stringify({ savedAt: Date.now(), commits }),
      );
    } catch {
      // Continue with the live response when storage is disabled.
    }
    return { commits, source: "live" };
  } catch {
    return {
      commits: cache || portfolio2026.github.cachedCommits,
      source: "snapshot",
    };
  }
}

export async function loadRepositories() {
  const repositories = [];
  try {
    for (let page = 1; ; page++) {
      const batch = await fetchJson(
        "https://api.github.com/users/nishalpandit/repos?sort=created&per_page=100&page=" +
          page,
      );
      repositories.push(
        ...batch.filter((repo) => repo.created_at.startsWith("2026-")),
      );
      if (batch.length < 100 || batch.some((repo) => repo.created_at < "2026"))
        break;
    }
    return repositories;
  } catch {
    return portfolio2026.repositories;
  }
}
