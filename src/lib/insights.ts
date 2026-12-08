import type { Lang } from '../i18n/copy';

type Md = { frontmatter: { title: string; date: string; description: string; draft?: boolean }; Content: any };
const all = import.meta.glob<Md>('../content/insights/*/*.md', { eager: true });

export interface Post { slug: string; title: string; date: string; description: string; Content: any }

export function getPosts(lang: Lang): Post[] {
  return Object.entries(all)
    .filter(([path, m]) => path.includes(`/insights/${lang}/`) && !m.frontmatter.draft)
    .map(([path, m]) => ({
      slug: path.split('/').pop()!.replace(/\.md$/, ''),
      ...m.frontmatter,
      Content: m.Content,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(d: string | undefined, lang: Lang) {
  if (!d) return '';
  return new Date(d).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
