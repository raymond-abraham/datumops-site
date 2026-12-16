import { GITHUB_OWNER, GITHUB_TOPIC } from '../config';
import type { Lang } from '../i18n/copy';

/**
 * Work collection (blueprint §6.2), merged by slug (= repo name):
 *  A. Public GitHub repos of GITHUB_OWNER tagged GITHUB_TOPIC, fetched at build time.
 *  B. Write-ups in src/content/work/<slug>.en.md / .fr.md (enrich a repo, or stand alone if confidential).
 * A repo without a write-up becomes a small "system" card: name, description, stack. Never a made-up metric.
 */

export type WorkType = 'audit' | 'build' | 'run';
export interface WorkItem {
  slug: string;
  title: string;
  summary: string;
  sector?: string;
  type?: WorkType;
  metric?: string;
  metricLabel?: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  repoUrl?: string;
  confidential: boolean;
  isSystem: boolean;
  date?: string;
  order: number;
  Content?: any;
}

type Md = { frontmatter: Record<string, any>; Content: any };
const local = import.meta.glob<Md>('../content/work/*.md', { eager: true });
const localFor = (slug: string, lang: Lang): Md | undefined =>
  local[`../content/work/${slug}.${lang}.md`] ?? local[`../content/work/${slug}.en.md`];

interface Repo {
  name: string; description: string | null; html_url: string; topics?: string[];
  language: string | null; pushed_at: string; fork: boolean; archived: boolean;
}

let cache: Repo[] | null = null;
async function fetchRepos(): Promise<Repo[]> {
  if (cache) return cache;
  const owner = process.env.GITHUB_OWNER || GITHUB_OWNER;
  const topic = process.env.GITHUB_TOPIC || GITHUB_TOPIC;
  if (!owner) return (cache = []);
  const q = encodeURIComponent(`topic:${topic} user:${owner}`);
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'datumops-site' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const res = await fetch(`https://api.github.com/search/repositories?q=${q}&sort=updated&per_page=50`, { headers });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    cache = ((await res.json()) as { items: Repo[] }).items.filter((r) => !r.fork && !r.archived);
  } catch (e) {
    console.warn(`[work] Could not load repos from GitHub, building without them: ${e}`);
    cache = [];
  }
  return cache;
}

const pretty = (s: string) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
const topicOf = () => process.env.GITHUB_TOPIC || GITHUB_TOPIC;

export async function getWork(lang: Lang): Promise<WorkItem[]> {
  const repos = await fetchRepos();
  const slugs = new Set<string>(repos.map((r) => r.name));
  for (const k of Object.keys(local)) {
    const s = k.split('/').pop()!.replace(/\.(en|fr)\.md$/, '');
    if (!s.startsWith('_')) slugs.add(s);
  }

  const items = [...slugs].map((slug): WorkItem | null => {
    const repo = repos.find((r) => r.name === slug);
    const md = localFor(slug, lang);
    const fm = md?.frontmatter ?? {};
    if (fm.draft) return null;
    const confidential = !!fm.confidential;
    const metrics: { value: string; label: string }[] = fm.metrics ?? (fm.headline_metric ? [{ value: fm.headline_metric, label: fm.headline_label ?? '' }] : []);
    const stack: string[] = fm.stack ?? [repo?.language, ...(repo?.topics ?? [])].filter((x): x is string => !!x && x !== topicOf());
    return {
      slug,
      title: fm.title ?? pretty(slug),
      summary: fm.summary ?? repo?.description ?? '',
      sector: fm.sector,
      type: fm.type,
      metric: metrics[0]?.value,
      metricLabel: metrics[0]?.label,
      metrics,
      stack,
      repoUrl: confidential ? undefined : (fm.repo ?? repo?.html_url),
      confidential,
      isSystem: !md,
      date: fm.date ? String(fm.date) : repo?.pushed_at,
      order: fm.order ?? 999,
      Content: md?.Content,
    };
  });
  return items
    .filter((i): i is WorkItem => !!i)
    .sort((a, b) => a.order - b.order || (b.date ?? '').localeCompare(a.date ?? ''));
}
