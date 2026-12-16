/* ==========================================================================
   Portfolio API Service (Fetch API + Async/Await + JSON + Exception Handling)
   ========================================================================== */

const BASE_URL = import.meta.env?.BASE_URL ?? '/';
const PORTFOLIO_DATA_URL = `${BASE_URL}data/portfolio.json`;
const GITHUB_API_BASE = 'https://api.github.com/users';
const EXCLUDED_GITHUB_REPOS = ['nexgilewealthmanagement', 'nextgilewealthmanagement'];

function normalizeRepoName(name) {
  return (name || '').toLowerCase().replace(/[_-\s]/g, '');
}

/**
 * Fetches structured portfolio data from local JSON using Fetch API & Async/Await.
 * @returns {Promise<Object>} Parsed portfolio JSON payload
 */
export async function fetchPortfolioData() {
  const response = await fetch(PORTFOLIO_DATA_URL, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Failed to load portfolio data (HTTP ${response.status})`);
  }

  return response.json();
}

/**
 * Fetches public GitHub repositories for the given username via REST API.
 * Gracefully handles rate limits or offline states without crashing the UI.
 * @param {string} username
 * @returns {Promise<Array>} Array of normalized repository objects
 */
export async function fetchGitHubRepos(username) {
  if (!username) return [];

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub REST API returned HTTP ${response.status}`);
    }

    const repos = await response.json();
    if (!Array.isArray(repos)) return [];

    return repos
      .filter(
        (repo) =>
          !repo.fork &&
          !EXCLUDED_GITHUB_REPOS.includes(normalizeRepoName(repo.name))
      )
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description || 'Repository on GitHub',
        htmlUrl: repo.html_url,
        homepage: repo.homepage || '',
        language: repo.language || 'Code',
        stars: repo.stargazers_count || 0,
        updatedAt: repo.updated_at,
      }));
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Enriches project links automatically if matching public GitHub repositories exist.
 * @param {Array} projects
 * @param {Array} repos
 * @returns {Array}
 */
export function enrichProjectsWithGitHub(projects, repos) {
  if (!Array.isArray(projects) || !Array.isArray(repos) || repos.length === 0) {
    return projects;
  }

  return projects.map((project) => {
    const keyword = normalizeRepoName(project.repoKeyword);
    if (!keyword) return project;

    const match = repos.find((repo) => normalizeRepoName(repo.name).includes(keyword));
    if (!match) return project;

    const hasCuratedLiveUrl =
      Boolean(project.liveUrl) && !project.liveUrl.includes('github.com');

    return {
      ...project,
      repoUrl:
        project.id === 'ecommerce-java'
          ? project.repoUrl
          : match.htmlUrl || project.repoUrl,
      liveUrl: hasCuratedLiveUrl
        ? project.liveUrl
        : match.homepage && match.homepage.startsWith('http')
          ? match.homepage
          : project.liveUrl || match.htmlUrl,
      matchedRepo: match,
    };
  });
}
