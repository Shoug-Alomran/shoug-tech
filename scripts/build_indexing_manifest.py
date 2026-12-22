#!/usr/bin/env python3
"""Build the edge SEO manifest from real files; never infer PDF wrapper equivalence."""
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import quote, unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / 'docs'
OUTPUT = ROOT / 'workers/indexing/src/manifest.json'
LEGACY = ROOT / 'workers/indexing/src/legacy-redirects.json'
ORIGIN = 'https://shoug-tech.com'


def build():
    redirects = {
        '/Academics/software-engineering/SE201/Chapter-2/Software-Processes.html':
        '/academics/software-engineering/se201/slide-breakdowns/02-chapter-2-software-processes/',
    }
    # SE423 slide folders were renamed to chapter numbers (2026-10-10).
    se423 = '/academics/software-engineering/se423/slides/'
    for old, new in {
        'introduction': 'chapter-1',
        'project-performance-domains': 'chapter-1.2',
        'tailoring-models-methods-and-artifacts': 'chapter-1.3',
        'team': 'chapter-3',
        'development-approach': 'chapter-4',
        'risk-management': 'chapter-5',
        'estimation': 'chapter-6',
        'scheduling-and-tracking': 'chapter-6.2',
        'quality': 'chapter-7',
        'stakeholders': 'chapter-8',
        'change-management': 'chapter-9',
    }.items():
        redirects[f'{se423}{old}/'] = f'{se423}{new}/'
        redirects[f'{se423}{old}/{old}.pdf'] = f'{se423}{new}/{old}.pdf'
    redirects[f'{se423}software-engineering/'] = f'{se423}chapter-2/'
    # Chapter 1 parts 1.2 and 1.3 were merged into the Chapter 1 page of each section (2026-10-11).
    sec = '/academics/software-engineering/se423/'
    for old, new in {
        'slide-breakdowns/02-project-performance-domains/': 'slide-breakdowns/01-introduction/',
        'slide-breakdowns/03-tailoring-models-methods-and-artifacts/': 'slide-breakdowns/01-introduction/',
        'extra-resources/mindmaps/05-project-performance-domains/': 'extra-resources/mindmaps/04-introduction/',
        'extra-resources/mindmaps/11-tailoring-models-methods-and-artifacts/': 'extra-resources/mindmaps/04-introduction/',
        'exams/05-project-performance-domains-quiz/': 'exams/04-introduction-quiz/',
        'exams/11-tailoring-models-methods-and-artifacts-quiz/': 'exams/04-introduction-quiz/',
    }.items():
        redirects[sec + old] = sec + new
    # CYS402 slides were split by instructor (2026-12-15); the original decks are Dr. Ali's.
    cys402 = '/academics/cybersecurity/cys402/slides/'
    for deck in sorted((DOCS / cys402.lstrip('/') / 'alis-slides').glob('chapter-*/')):
        name = deck.name
        redirects[f'{cys402}{name}/'] = f'{cys402}alis-slides/{name}/'
        redirects[f'{cys402}{name}/{name}.pdf'] = f'{cys402}alis-slides/{name}/{name}.pdf'
    canonicals = {}
    candidates = {}
    for pdf in sorted(DOCS.rglob('*.pdf')):
        relative = pdf.relative_to(DOCS).as_posix()
        path = '/' + relative
        canonical = ORIGIN + quote(path, safe='/')
        wrapper = pdf.parent / 'index.html'
        if wrapper.is_file():
            html = wrapper.read_text()
            refs = re.findall(r'(?:src|data-pdf-src)=["\']([^"\']+)["\']', html)
            wrapper_url = ORIGIN + quote('/' + pdf.parent.relative_to(DOCS).as_posix() + '/', safe='/')
            if any(unquote(urlsplit(urljoin(wrapper_url, ref)).path) == path for ref in refs):
                canonical = wrapper_url
        canonicals[path] = canonical
        # PDF nesting moved flat course /slides/name.pdf into /slides/topic/name.pdf.
        # Accept only unambiguous names, and never shadow an existing file.
        parts = relative.split('/')
        if 'slides' in parts:
            i = parts.index('slides')
            old = '/' + '/'.join(parts[:i + 1] + [pdf.name])
            candidates.setdefault(old, []).append(path)
    for old, targets in candidates.items():
        if len(targets) == 1 and not (DOCS / old.lstrip('/')).exists():
            redirects[old] = quote(targets[0], safe='/')
    # Older moves found in git history by build_legacy_redirects.py. Explicit rules win.
    # Only committed files count: this Worker can go live before the working tree does,
    # and a redirect must never replace a live page or point at one not published yet.
    committed = {
        name[len('docs/'):]
        for name in subprocess.run(
            ['git', '-c', 'core.quotepath=false', 'ls-tree', '-r', 'HEAD', '--name-only', '--', 'docs'],
            cwd=ROOT, capture_output=True, text=True, check=True,
        ).stdout.splitlines()
    }
    as_file = lambda url: unquote(url).lstrip('/') + ('index.html' if url.endswith('/') else '')
    legacy = json.loads(LEGACY.read_text(encoding='utf-8')) if LEGACY.is_file() else {}
    for old, new in legacy.items():
        if as_file(new) in committed and as_file(old) not in committed:
            redirects.setdefault(old, new)
    # Other Courses became Humanities (2026-12-22). ETHCS303's old address is
    # redirected by the shoug-ethics-lessons Worker: it never reaches Pages.
    for name in sorted(committed):
        if not name.startswith('academics/humanities/') or name.startswith('academics/humanities/ethcs303/'):
            continue
        rest = name[len('academics/humanities/'):]
        if rest == 'index.html' or rest.endswith('/index.html'):
            rest = rest[:-len('index.html')]
        if 'academics/other-courses/' + rest not in committed:
            redirects.setdefault('/academics/other-courses/' + rest, quote('/academics/humanities/' + rest, safe='/'))
    for destination in redirects.values():
        target = DOCS / unquote(destination).lstrip('/')
        if destination.endswith('/'):
            target /= 'index.html'
        assert target.is_file(), destination
    return {'redirects': redirects, 'canonicals': canonicals}


if __name__ == '__main__':
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    manifest = build()
    OUTPUT.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + '\n')
    print(f"Indexing manifest: {len(manifest['redirects'])} redirects, {len(manifest['canonicals'])} PDF canonicals")
