import { GITHUB_OWNER, WORK_TOPIC } from '../config';
import type { Lang } from '../i18n/copy';

/**
 * /work is built from two sources, merged by slug (= repo name):
 *  1. GitHub repos owned by GITHUB_OWNER and tagged with WORK_TOPIC (fetched at build time)
 *  2. Local write-ups in src/content/work/<slug>.en.md and <slug>.fr.md
 * A local write-up adds the case-study text and headline number to a repo.
 * A local write-up with no repo still shows (for confidential work with no public code).
 */

export interface WorkItem {
  slug: string;
  title: string;
  summary: string;
  metric?: string;
  repoUrl?: string;
  homepage?: string;
  topics: string[];
  language?: string;
  updated?: string;
  Content?: any;
}

type Md = { frontmatter: Record<string, any>; Content: any };
const local = import.meta.glob<Md>('../content/work/*.md', { eager: true });

function localFor(slug: string, lang: Lang): Md | undefined {
  return local[`../content/work/${slug}.${lang}.md`] ?? local[`../content/work/${slug}.en.md`];
}

interface Repo {
  name: string; description: string | null; html_url: string; homepage: string | null;
  topics?: string[]; language: string | null; pushed_at: string; fork: boolean; archived: boolean;
}

let cache: Repo[] | null = null;
async function fetchRepos(): Promise<Repo[]> {
  if (cache) return cache;
  const owner = process.env.GITHUB_OWNER || GITHUB_OWNER;
  const topic = process.env.WORK_TOPIC || WORK_TOPIC;
  if (!owner) return (cache = []);
  const q = encodeURIComponent(`topic:${topic} user:${owner}`);
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'dash-studios-site' };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(`https://api.github.com/search/repositories?q=${q}&sort=updated&per_page=50`, { headers });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = (await res.json()) as { items: Repo[] };
    cache = data.items.filter((r) => !r.fork && !r.archived);
  } catch (e) {
    console.warn(`[work] Could not load repos from GitHub, building without them: ${e}`);
    cache = [];
  }
  return cache;
}

const pretty = (s: string) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export async function getWork(lang: Lang): Promise<WorkItem[]> {
  const repos = await fetchRepos();
  const slugs = new Set<string>(repos.map((r) => r.name));
  for (const k of Object.keys(local)) slugs.add(k.split('/').pop()!.replace(/\.(en|fr)\.md$/, ''));

  const items: WorkItem[] = [...slugs].map((slug) => {
    const repo = repos.find((r) => r.name === slug);
    const md = localFor(slug, lang);
    const fm = md?.frontmatter ?? {};
    return {
      slug,
      title: fm.title ?? pretty(slug),
      summary: fm.summary ?? repo?.description ?? '',
      metric: fm.metric,
      repoUrl: repo?.html_url ?? fm.repo,
      homepage: repo?.homepage || undefined,
      topics: (repo?.topics ?? fm.topics ?? []).filter((t: string) => t !== (process.env.WORK_TOPIC || WORK_TOPIC)),
      language: repo?.language ?? undefined,
      updated: repo?.pushed_at ?? fm.date,
      Content: md?.Content,
    };
  });
  // Hide drafts (frontmatter draft: true)
  return items
    .filter((i) => !localFor(i.slug, lang)?.frontmatter?.draft)
    .sort((a, b) => (b.updated ?? '').localeCompare(a.updated ?? ''));
}
