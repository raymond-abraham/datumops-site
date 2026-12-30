"""Make the built site work from any sub-path (used for the GitHub Pages preview).

Rewrites root-relative links (/audit, /_astro/x.css) to relative ones and adds a
noindex tag, so the preview is not listed by search engines. Usage: python3 scripts/relativize.py dist
"""
import glob, os, re, sys

root = sys.argv[1] if len(sys.argv) > 1 else 'dist'
os.chdir(root)
for f in ['sitemap-index.xml', 'sitemap-0.xml']:
    if os.path.exists(f):
        os.remove(f)
open('robots.txt', 'w').write('User-agent: *\nDisallow: /\n')
open('.nojekyll', 'w').write('')

for f in glob.glob('**/*.html', recursive=True):
    pre = '../' * f.count('/')
    s = open(f, encoding='utf-8').read()

    def rep(m):
        attr, url = m.group(1), m.group(2)
        path, _, h = url.partition('#')
        path = path.strip('/')
        if path == '':
            tgt = pre or './'
        elif '.' in path.split('/')[-1]:
            tgt = pre + path
        else:
            tgt = pre + path + '/'
        return f'{attr}="{tgt}' + ('#' + h if h else '') + '"'

    s = re.sub(r'\b(href|src|data-thanks)="(/(?!/)[^"]*)"', rep, s)
    s = re.sub(r'url\(/(logos|images|_astro)/', lambda m: f'url({pre}{m.group(1)}/', s)
    if 'name="robots"' not in s:
        s = s.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">', 1)
    else:
        s = re.sub(r'<meta name="robots" content="[^"]*"', '<meta name="robots" content="noindex, nofollow"', s)
    open(f, 'w', encoding='utf-8').write(s)

for f in glob.glob('_astro/*.css'):
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'url\(/_astro/', 'url(', s)
    open(f, 'w', encoding='utf-8').write(s)
print('relativized', root)
