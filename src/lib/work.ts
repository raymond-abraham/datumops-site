import type { Lang } from '../i18n/copy';

/**
 * Work cases: src/content/work/<slug>.en.md (and .fr.md once translated).
 * Every case is work a founder did before DatumOps. Never present it as a DatumOps client or result.
 * Only cleared text goes in this folder: the repository is public.
 */

export interface WorkItem {
  slug: string;
  title: string;
  tag: string;
  by: string;
  home: boolean;
  order: number;
  card: string;
  context: string;
  problem: string;
  did: string;
  result: string;
  glance: string[];
  code?: string;
  untranslated: boolean;
}

type Md = { frontmatter: Record<string, any> };
const local = import.meta.glob<Md>('../content/work/*.md', { eager: true });

export async function getWork(lang: Lang): Promise<WorkItem[]> {
  const slugs = new Set<string>();
  for (const k of Object.keys(local)) {
    const s = k.split('/').pop()!.replace(/\.(en|fr)\.md$/, '');
    if (!s.startsWith('_')) slugs.add(s);
  }
  const items = [...slugs].map((slug): WorkItem | null => {
    const own = local[`../content/work/${slug}.${lang}.md`];
    const md = own ?? local[`../content/work/${slug}.en.md`];
    const fm = md?.frontmatter;
    if (!fm || fm.draft) return null;
    return {
      slug,
      title: fm.title,
      tag: fm.tag,
      by: fm.by,
      home: !!fm.home,
      order: fm.order ?? 999,
      card: fm.card,
      context: fm.context,
      problem: fm.problem,
      did: fm.did,
      result: fm.result,
      glance: fm.glance ?? [],
      code: fm.code,
      untranslated: !own,
    };
  });
  return items.filter((i): i is WorkItem => !!i).sort((a, b) => a.order - b.order);
}
