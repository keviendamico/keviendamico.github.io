// Snapshots the public GitHub repos (with their full language breakdown) into
// data/projects.json at build time, so the page never hits the GitHub API's
// 60 requests/hour unauthenticated limit at runtime.
// Uses GITHUB_TOKEN when present (CI), anonymous requests otherwise.
import { mkdir, writeFile } from 'node:fs/promises';

const USER = 'keviendamico';
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function getJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status} on ${url}`);
  return res.json();
}

const repos = await getJson(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`);
const publicRepos = repos.filter((r) => !r.fork);

const projects = await Promise.all(
  publicRepos.map(async (r) => {
    const langBytes = await getJson(r.languages_url);
    return {
      name: r.name,
      full_name: r.full_name,
      html_url: r.html_url,
      description: r.description,
      fork: r.fork,
      stargazers_count: r.stargazers_count,
      pushed_at: r.pushed_at,
      language: r.language,
      languages: Object.keys(langBytes).sort((a, b) => langBytes[b] - langBytes[a]),
    };
  })
);

await mkdir('data', { recursive: true });
await writeFile('data/projects.json', JSON.stringify({ generated_at: new Date().toISOString(), projects }, null, 2));
console.log(`data/projects.json: ${projects.length} repositories`);
