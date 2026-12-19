#!/usr/bin/env python3
"""Lay out every ETHCS303 recording as the /learn/?c=ethics course, in slide order.

Writes scripts/ethics-learn-course.json: dividers (Major 1, Major 2, Final, per
the syllabus), chapters and lessons, each lesson with its source video (an R2
key under ethics/ or a local file) and the teach/ethics/ key the player uses.
scripts/copy_ethics_learn_videos.py copies the videos and adds thumbnails and
runtimes; the admin page (/admin/instructors/) then imports the file.
"""
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'scripts/ethics-learn-course.json'
EDITED = 'C:/Users/shoug/iCloudDrive/Ethics/edited/'


def original():
    src = (ROOT / 'scripts/build_ethics_video_pages.py').read_text(encoding='utf8')
    i = src.index('VIDEOS = [')
    out = {}
    for block in re.split(r'\n    \{', src[i:src.index('\n]\n', i)])[1:]:
        def field(k):
            m = re.search(r"'%s':\s*(?:'([^']*)'|\"([^\"]*)\"|([\d.]+))" % k, block)
            return m and next(x for x in m.groups() if x is not None)
        caption = re.search(r"'caption':\s*((?:'[^']*'\s*)+)", block)
        out[field('slug')] = {'title': field('title'), 'video': field('video'), 'seconds': int(field('seconds')),
                              'caption': ''.join(re.findall(r"'([^']*)'", caption.group(1))) if caption else ''}
    for v in json.loads((ROOT / 'scripts/ethics-new-recordings.json').read_text(encoding='utf8')):
        out[v['slug']] = {'title': v['title'], 'video': v['video'], 'seconds': v['seconds'], 'caption': v.get('caption', '')}
    return out


def new_lessons():
    text = (ROOT / 'workers/ethics-lessons/src/lessons.js').read_text(encoding='utf8')
    out = {}
    for folder, rows in re.findall(r'group\("([^"]+)",.*?\[(.*?)\n  \]\),', text, re.S):
        for slug, file, seconds, title, _, caption in re.findall(r'\["([^"]+)", "([^"]+)", (\d+), "([^"]+)", "([^"]+)", "([^"]+)"', rows):
            out[slug] = {'title': title, 'seconds': int(seconds), 'caption': caption,
                         'video': f'ethics/{folder}/{file}.mp4', 'poster': f'ethics/{folder}/thumbnails/{file}.jpg'}
    return out


WALK = 'Slide breakdown walkthrough · '
LAYOUT = [
    ('divider', 'Major 1 chapters'),
    ('Introduction · Moral Systems & Ethical Concepts', [
        'moral-systems-and-ethical-theories-part-1', 'moral-systems-and-ethical-theories-part-2',
        'moral-systems-and-ethical-theories-part-3', ('moral-systems-and-ethical-theories', WALK + 'Moral Systems and the Six Theories')]),
    ('Chapter 2 · Ethical Theories', [
        'divine-command-theory-new-explanation', 'kantianism-part-1', 'kantianism-part-2', 'kantianism-part-3',
        'utilitarianism-part-1', 'utilitarianism-part-2', 'social-contract-theory-new-explanation',
        'virtue-ethics-new-explanation', ('kantianism', WALK + 'Kantianism'), ('utilitarianism', WALK + 'Utilitarianism'),
        ('social-contract-theory', WALK + 'Social Contract Theory')]),
    ('Chapter 3 · Professional Ethics', [
        'professional-ethics-part-1', 'professional-ethics-part-2', 'professional-ethics-part-3',
        ('professional-ethics', WALK + 'Professional Ethics')]),
    ('Chapter 4 · Ethical Issues in Systems Analysis & Software Engineering', [
        'ethical-security-issues-part-1', 'ethical-security-issues-part-2',
        'systems-analysis-software-engineering-part-1', 'systems-analysis-software-engineering-part-2',
        ('ethical-issues-in-systems-analysis-and-software-engineering', WALK + 'Systems Analysis & Software Engineering')]),
    ('Chapter 6 · Network Security & Privacy', [
        'network-security-and-privacy-part-1', 'network-attack-types', 'network-countermeasures', 'network-computer-fraud',
        'network-cyberterrorism', 'network-cybertrespass', 'network-cyber-piracy', 'network-security-culture']),
    ('divider', 'Major 2 chapters'),
    ('Chapter 7-1 · Privacy Issues in Cyberspace', [
        ('privacy-in-cyberspace-part-1', WALK + 'Privacy in Cyberspace — Part 1'),
        ('privacy-in-cyberspace-part-2', WALK + 'Privacy in Cyberspace — Part 2')]),
    ('Chapter 7-2 · Network Security & Privacy in the Cloud', [
        'cloud-computing-part-1', 'cloud-six-facts', 'cloud-advantages', 'cloud-disadvantages', 'cloud-issues',
        'cloud-account-hijacking', 'cloud-malware-injection', 'cloud-shared-vulnerabilities', 'cloud-data-loss',
        'cloud-ethical-issues', 'cloud-legal-issues', 'cloud-social-issues']),
    ('Chapter 8 · Social Media: Ethical, Legal & Security Issues', [
        'social-media-facebook-marketing', 'social-media-benefits', 'social-media-drawbacks', 'social-media-safety-tips']),
    ('Chapter 9 · Social Engineering', [
        'social-engineering', 'phishing', 'smishing', 'vishing', 'impersonation', 'dumpster-diving',
        'avoiding-social-engineering-fraud']),
    ('Chapter 9 · Business Ethics', ['introduction-to-business-ethics']),
    ('Chapter 10 · Intellectual Property Laws', ['intellectual-property-laws', 'patents-and-trademarks', 'trade-secrets']),
    ('divider', 'Final exam chapters'),
    ('Chapter 11 · Cyber Laws in Saudi Arabia', ['cyber-laws-in-saudi-arabia']),
]


def lesson_id(slug):
    return slug[:56]


def main():
    sources = {**original(), **new_lessons()}
    chapters, lessons, seen = [], [], set()
    for n, (title, items) in enumerate(LAYOUT, 1):
        cid = 'ch-%02d' % n
        if title == 'divider':
            chapters.append({'id': cid, 'title': items, 'kind': 'divider', 'order': n * 10})
            continue
        chapters.append({'id': cid, 'title': title, 'kind': 'chapter', 'order': n * 10})
        for m, item in enumerate(items, 1):
            slug, title_override = item if isinstance(item, tuple) else (item, None)
            src = sources[slug]
            lid = lesson_id(slug)
            assert lid not in seen, lid
            seen.add(lid)
            file = 'v' + hashlib.sha1(src['video'].encode()).hexdigest()[:12]
            lessons.append({
                'id': lid, 'chapterId': cid, 'order': m * 10,
                'title': title_override or src['title'], 'description': src['caption'],
                'source': src['video'], 'poster': src.get('poster'), 'seconds': src['seconds'],
                'key': f'teach/ethics/{lid}/{file}.mp4',
            })
    assert len(lessons) == 62, len(lessons)
    OUT.write_text(json.dumps({'course': 'ethics', 'chapters': chapters, 'lessons': lessons}, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
    print(f'{len(chapters)} chapters and dividers, {len(lessons)} lessons, '
          f'{sum(l["seconds"] for l in lessons) / 3600:.1f} hours -> {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
