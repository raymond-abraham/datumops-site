import { readTime, type Lang } from '../i18n/copy';

type Fm = { title: string; date: string; summary?: string; description?: string; readTime?: number; tags?: string[]; draft?: boolean };
type Md = { frontmatter: Fm; Content: any; rawContent?: () => string };
const all = import.meta.glob<Md>('../content/insights/*/*.md', { eager: true });

export interface Post { slug: string; title: string; date: string; summary: string; readTime: number; tags: string[]; Content: any }

export function getPosts(lang: Lang): Post[] {
  return Object.entries(all)
    .filter(([path, m]) => path.includes(`/insights/${lang}/`) && !m.frontmatter.draft)
    .map(([path, m]) => ({
      slug: path.split('/').pop()!.replace(/\.md$/, ''),
      title: m.frontmatter.title,
      date: String(m.frontmatter.date),
      summary: m.frontmatter.summary ?? m.frontmatter.description ?? '',
      readTime: m.frontmatter.readTime ?? readTime(m.rawContent?.() ?? ''),
      tags: m.frontmatter.tags ?? [],
      Content: m.Content,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(d: string | undefined, lang: Lang) {
  if (!d) return '';
  return new Date(d).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
