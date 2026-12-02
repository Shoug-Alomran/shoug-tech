#!/usr/bin/env python3
"""Build a course's video explanation pages and upload the recordings.

Each course's recordings (NotebookLM explainers, one per chapter) are listed in
scripts/course-videos/<course>.json. Each gets a page with a player, a caption
and the points it walks through, under Study Material > Video Explanations. The
MP4s live in the public `shoug-tech-assets` R2 bucket, served from
https://assets.shoug-tech.com, and never in the repository.

The course's Study Material page (extra-resources/index.html) supplies the page
chrome (head, sidebar, tabs, footer) so the generated pages match the course.

Usage:
    python scripts/build_course_video_pages.py se423               # pages + sidebar
    python scripts/build_course_video_pages.py se423 --upload      # also upload new videos
    python scripts/build_course_video_pages.py se423 --thumbnails  # re-cut every poster

Adding a chapter: add an entry to the course JSON (slug, title, caption, covers,
related; `source` is the recording's path under your home folder; seconds and
video key follow the pattern; "portrait": true for a vertical short), then run
with --upload. Missing posters are cut automatically, the sidebar entries in
scripts/academic-sidebar.json are kept in step, and build_academic_sidebar.py
runs at the end. A new course also needs a Video Explanations card added by hand
to its Study Material page.

Posters need ffmpeg: on PATH, or `pip install imageio-ffmpeg` in .venv.
--upload uses `npx wrangler` with its saved Cloudflare login and skips any
video already live at its URL; it never overwrites a published object.
"""

import argparse
import html
import json
import re
import shutil
import struct
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
DOCS = REPO / 'docs'
MANIFESTS = REPO / 'scripts' / 'course-videos'
SIDEBAR_JSON = REPO / 'scripts' / 'academic-sidebar.json'
SITE = 'https://shoug-tech.com'
BUCKET = 'shoug-tech-assets'
ASSETS = 'https://assets.shoug-tech.com'
BASE_IMAGE = SITE + '/assets/og-banner.png'

# Set per course by configure(); every page helper below reads these.
CODE = COURSE_URL = PARENT_URL = SECTION_URL = SUMMARY = None
SECTION = TEMPLATE = None
BASE_TITLE = BASE_DESC = BASE_URL = None


def configure(course):
    """Load scripts/course-videos/<course>.json and point the globals at that course."""
    global CODE, COURSE_URL, PARENT_URL, SECTION_URL, SUMMARY, SECTION, TEMPLATE
    global BASE_TITLE, BASE_DESC, BASE_URL
    path = MANIFESTS / (course + '.json')
    if not path.exists():
        raise SystemExit('No manifest at %s' % path.relative_to(REPO))
    data = json.loads(path.read_text(encoding='utf-8'))
    CODE, COURSE_URL, SUMMARY = data['code'], data['course_url'], data['summary']
    PARENT_URL = COURSE_URL + 'extra-resources/'
    SECTION_URL = PARENT_URL + 'video-explanations/'
    SECTION = DOCS / SECTION_URL.strip('/')
    TEMPLATE = DOCS / PARENT_URL.strip('/') / 'index.html'
    BASE_TITLE = 'SHOUG.TECH | %s Study Material' % CODE
    BASE_DESC = BASE_TITLE + ' study material from Shoug&#x27;s Digital Garden.'
    BASE_URL = SITE + PARENT_URL
    return sorted(data['videos'], key=lambda v: v['chapter'])

CRUMB_RE = re.compile(r'<span\s+class="current"\s+data-en-text="Study Material"[^>]*>\s*Study Material\s*</span\s*>')
BODY_RE = re.compile(r'<div class="directory-container slide-hub".*?(?=<footer class="shoug-site-footer">)', re.S)
NAV_RE = re.compile(r'<nav class="[^"]*academic-sidebar[^"]*"[^>]*>.*?</nav>', re.S)
STYLE_ID = 'course-video-style'

CSS = """<style id="%s">
.course-videos { margin: 32px 0 56px; padding: 0 32px; }
.course-videos .section-label { margin-bottom: 12px; }
.course-videos .text-block { max-width: 70ch; color: var(--text-secondary); line-height: 1.7; }
.video-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(288px, 1fr)); gap: 20px; margin-top: 32px; }
.video-card {
    display: flex; flex-direction: column; border: 1px solid var(--border-dim); border-radius: 10px;
    background: var(--bg-elevated); overflow: hidden; transition: border-color .18s ease, transform .18s ease;
}
.video-card:hover { border-color: var(--border-purple); transform: translateY(-2px); }
.video-card:focus-visible { outline: 2px solid var(--brand-purple); outline-offset: 2px; }
.video-card-thumb { position: relative; display: block; aspect-ratio: 16 / 9; background: #000; }
.video-card-thumb { overflow: hidden; }
/* Absolute so a portrait poster can't stretch the 16:9 box. */
.video-card-thumb img { position: absolute; inset: 0; display: block; width: 100%%; height: 100%%; object-fit: cover; }
.video-card-thumb img[width="360"] { object-position: 50%% 15%%; }  /* portrait poster: keep its top */
.video-card-duration {
    position: absolute; right: 8px; bottom: 8px; padding: 2px 6px; border-radius: 4px;
    background: rgba(5, 2, 10, .82); color: #fff; font-family: var(--font-mono); font-size: 11px;
}
.video-card-body { display: block; padding: 14px 16px 18px; }
.video-card-eyebrow {
    display: block; margin-bottom: 4px; font-family: var(--font-mono); font-size: 10px;
    letter-spacing: .14em; text-transform: uppercase; color: var(--text-tertiary);
}
.video-card-title { display: block; margin-bottom: 6px; font-size: 17px; font-weight: 600; color: var(--text-primary); }
.video-card-caption { display: block; font-size: 13px; line-height: 1.6; color: var(--text-secondary); }
.video-back {
    display: inline-flex; margin-bottom: 18px; font-family: var(--font-mono); font-size: 11px;
    letter-spacing: .12em; text-transform: uppercase; color: var(--text-tertiary);
}
.video-back:hover { color: var(--text-purple-bright); }
.video-meta {
    display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; font-family: var(--font-mono);
    font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--text-tertiary);
}
.video-meta-tag { padding: 3px 9px; border: 1px solid var(--border-purple); border-radius: 999px; color: var(--text-purple-bright); }
.video-player { border: 1px solid var(--border-med); border-radius: 10px; overflow: hidden; background: #000; }
.video-player video { display: block; width: 100%%; max-height: 78vh; background: #000; }
.video-player.is-portrait { max-width: min(400px, 100%%); }
.video-player.is-portrait video { aspect-ratio: 9 / 16; max-height: none; }
.video-correction {
    display: grid; gap: 4px; max-width: 72ch; margin-top: 18px; padding: 14px 18px;
    border: 1px solid var(--alert-red, #ff2a4b); border-inline-start-width: 4px; border-radius: 8px;
    background: rgba(255, 42, 75, .08); font-size: 14px; line-height: 1.7; color: var(--text-primary);
}
.video-correction strong {
    font-family: var(--font-mono); font-size: 11px; letter-spacing: .14em;
    text-transform: uppercase; color: var(--alert-red, #ff2a4b);
}
.video-caption { max-width: 72ch; margin: 18px 0 0; font-size: 15px; line-height: 1.75; color: var(--text-secondary); }
.video-covers { margin-top: 28px; padding: 20px 22px; border: 1px solid var(--border-dim); border-radius: 10px; background: var(--bg-elevated); }
.video-covers h3 {
    margin-bottom: 14px; font-family: var(--font-mono); font-size: 11px; font-weight: 500;
    letter-spacing: .16em; text-transform: uppercase; color: var(--text-tertiary);
}
.video-covers ul { list-style: none; display: grid; gap: 10px; margin: 0; padding: 0; }
.video-covers li { position: relative; padding-left: 20px; font-size: 14px; line-height: 1.65; color: var(--text-secondary); }
.video-covers li::before {
    content: ''; position: absolute; left: 2px; top: 9px; width: 6px; height: 6px;
    background: var(--brand-purple); border-radius: 1px;
}
.video-related { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
.video-related a {
    display: inline-flex; padding: 10px 14px; border: 1px solid var(--border-dim); border-radius: 8px;
    font-size: 13px; color: var(--text-secondary);
}
.video-related a:hover { border-color: var(--border-purple); color: var(--text-primary); }
.video-pager { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.video-pager a { flex: 1 1 240px; padding: 14px 16px; border: 1px solid var(--border-dim); border-radius: 8px; background: var(--bg-elevated); }
.video-pager a:hover { border-color: var(--border-purple); }
.video-pager .pager-label {
    display: block; margin-bottom: 6px; font-family: var(--font-mono); font-size: 10px;
    letter-spacing: .14em; text-transform: uppercase; color: var(--text-tertiary);
}
.video-pager .pager-title { display: block; font-size: 14px; color: var(--text-primary); }
.video-pager .pager-next { text-align: right; }
@media (max-width: 720px) {
    .course-videos { padding: 0 16px; }
    .video-grid { grid-template-columns: 1fr; gap: 16px; }
}
</style>
""" % STYLE_ID


def esc(text):
    return html.escape(str(text), quote=True)


def runtime(seconds):
    return '%d:%02d' % divmod(seconds, 60)


def page_url(video):
    return SECTION_URL + video['slug'] + '/'


def thumb_url(video):
    return SECTION_URL + 'thumbnails/' + video['slug'] + '.jpg'


def video_src(video):
    return ASSETS + '/' + video['video']


def poster_size(video):
    # NotebookLM's short format is vertical 9:16; mark those "portrait": true.
    return (360, 640) if video.get('portrait') else (640, 360)


def eyebrow(video):
    # A video that isn't one chapter (a whole-course overview, say) sets its own
    # "eyebrow"/"eyebrow_ar"; `chapter` then only orders it.
    # `chapter` may be a sub-chapter such as 6.1, so format it with %s, not %d.
    return video.get('eyebrow') or 'Chapter %s' % video['chapter']


def eyebrow_ar(video):
    return video.get('eyebrow_ar') or 'الفصل %s' % video['chapter']


def label(video):
    return '%s — %s' % (eyebrow(video), video['title'])


def label_ar(video):
    return '%s — %s' % (eyebrow_ar(video), video['title_ar'])


# --------------------------------------------------------------------------- #
# media
# --------------------------------------------------------------------------- #

def probe(path):
    """Duration in seconds, and whether the moov index precedes the media data."""
    data = path.read_bytes()
    order, duration, i = [], None, 0
    while i + 8 <= len(data):
        size, kind = struct.unpack('>I4s', data[i:i + 8])
        header = 8
        if size == 1:
            size, header = struct.unpack('>Q', data[i + 8:i + 16])[0], 16
        elif size == 0:
            size = len(data) - i
        kind = kind.decode('latin1')
        order.append(kind)
        if kind == 'moov':
            at = data.find(b'mvhd', i, i + size)
            version = data[at + 4]
            if version == 0:
                scale, length = struct.unpack('>II', data[at + 16:at + 24])
            else:
                scale, length = struct.unpack('>IQ', data[at + 24:at + 36])
            duration = int(length / scale)  # players round down, so the label must too
        i += size
    faststart = 'moov' in order and 'mdat' in order and order.index('moov') < order.index('mdat')
    return duration, faststart


def ffmpeg():
    found = shutil.which('ffmpeg')
    if found:
        return found
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        raise SystemExit('ffmpeg not found: install it, or `pip install imageio-ffmpeg` in .venv.')


def build_thumbnails(videos, root, force):
    """Cut each missing poster (every poster when `force`), committed beside the pages."""
    out = SECTION / 'thumbnails'
    out.mkdir(parents=True, exist_ok=True)
    exe = None
    for video in videos:
        dest = out / (video['slug'] + '.jpg')
        if dest.exists() and not force:
            continue
        src = root / video['source']
        if not src.exists():
            raise SystemExit('Missing recording for the %s poster: %s' % (video['slug'], src))
        exe = exe or ffmpeg()
        w, h = poster_size(video)
        subprocess.run([
            exe, '-y', '-v', 'error', '-nostdin', '-ss', str(video.get('poster_at', 4)), '-i', str(src),
            '-frames:v', '1', '-q:v', '4',
            '-vf', 'scale=%d:%d:force_original_aspect_ratio=decrease,pad=%d:%d:(ow-iw)/2:(oh-ih)/2:black'
                   % (w, h, w, h),
            str(dest),
        ], check=True)
        print('poster: %s (%.0f KB)' % (dest.relative_to(REPO), dest.stat().st_size / 1024))


def is_live(url):
    # Cloudflare's bot protection answers 403 to Python's default user agent.
    request = urllib.request.Request(url, method='HEAD', headers={'User-Agent': 'curl/8'})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                return int(response.headers.get('Content-Length', 0))
        except urllib.error.HTTPError as err:
            if err.code == 404:
                return None
            raise
        except (urllib.error.URLError, OSError):
            # Connection resets happen on this network, sometimes as a bare
            # ConnectionResetError mid-response; retry before giving up.
            if attempt == 4:
                raise
            time.sleep(3 * (attempt + 1))


def upload(videos, root):
    npx = shutil.which('npx') or shutil.which('npx.cmd')
    if not npx:
        raise SystemExit('npx not found; install Node.js.')
    for video in videos:
        src = root / video['source']
        if not src.exists():
            print('skip (no local file): %s' % src)
            continue
        url = video_src(video)
        live = is_live(url)
        if live is not None:
            if live != src.stat().st_size:
                # A run that died between upload and verification lands here; never overwrite.
                raise SystemExit('Live copy of %s is %d bytes but %s is %d; check it before '
                                 'replacing it by hand.' % (url, live, src, src.stat().st_size))
            print('already live (%d bytes, matches local), leaving unchanged: %s' % (live, url))
            continue
        duration, faststart = probe(src)
        if not faststart:
            raise SystemExit('%s: moov atom is after the media data; remux with '
                             '`ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4` first.' % src.name)
        if abs(duration - video['seconds']) > 2:
            raise SystemExit('%s runs %ds but the manifest says %ds.' % (src.name, duration, video['seconds']))
        subprocess.run([npx, '--yes', 'wrangler', 'r2', 'object', 'put', '%s/%s' % (BUCKET, video['video']),
                        '--file', str(src), '--content-type', 'video/mp4',
                        '--cache-control', 'public, max-age=31536000, immutable', '--remote'], check=True)
        live = is_live(url)
        if live != src.stat().st_size:
            raise SystemExit('Uploaded size mismatch for %s: %s vs %d' % (url, live, src.stat().st_size))
        print('uploaded: %s' % url)


# --------------------------------------------------------------------------- #
# pages
# --------------------------------------------------------------------------- #

def heading(en, ar, tag='h2', extra=''):
    return '<%s class="section-label"%s data-en-text="%s" data-ar-text="%s">%s</%s>' % (
        tag, extra, esc(en), esc(ar), esc(en), tag)


def text_block(en, ar, cls='text-block'):
    return '<p class="%s" data-en-text="%s" data-ar-text="%s">%s</p>' % (cls, esc(en), esc(ar), esc(en))


def card(video):
    return ('<a class="video-card" href="%s">'
            '<span class="video-card-thumb"><img src="%s" alt="" width="%d" height="%d" '
            'loading="lazy" decoding="async"><span class="video-card-duration">%s</span></span>'
            '<span class="video-card-body">'
            '<span class="video-card-eyebrow" data-en-text="%s" data-ar-text="%s">%s</span>'
            '<span class="video-card-title" data-en-text="%s" data-ar-text="%s">%s</span>'
            '<span class="video-card-caption" data-en-text="%s" data-ar-text="%s">%s</span>'
            '</span></a>'
            % (page_url(video), thumb_url(video), *poster_size(video), runtime(video['seconds']),
               esc(eyebrow(video)), esc(eyebrow_ar(video)), esc(eyebrow(video)),
               esc(video['title']), esc(video['title_ar']), esc(video['title']),
               esc(video['caption']), esc(video['caption_ar']), esc(video['caption'])))


INTRO = ('Short AI-generated video overviews of the %s chapters, made with NotebookLM. '
         'Use them to preview a chapter or recap it before the exam, alongside the slides.')
INTRO_AR = ('ملخصات فيديو قصيرة لفصول %s مولّدة بالذكاء الاصطناعي عبر NotebookLM. '
            'استخدمها لاستعراض الفصل قبل دراسته أو لمراجعته قبل الاختبار، إلى جانب الشرائح.')


def hub_body(videos):
    return ''.join([
        '<section class="course-videos" aria-labelledby="videos-heading">',
        heading('VIDEO EXPLANATIONS', 'شروحات الفيديو', extra=' id="videos-heading"'),
        text_block(INTRO % CODE, INTRO_AR % CODE),
        '<div class="video-grid">', ''.join(card(v) for v in videos), '</div>',
        '</section>',
    ])


def correction(video):
    """A visible fix for a mistake in the AI-generated video: {"en": ..., "ar": ...}."""
    fix = video.get('correction')
    if not fix:
        return ''
    return ('<aside class="video-correction" role="note">'
            '<strong data-en-text="Correction" data-ar-text="تصحيح">Correction</strong>'
            '<span data-en-text="%s" data-ar-text="%s">%s</span></aside>'
            % (esc(fix['en']), esc(fix['ar']), esc(fix['en'])))


def detail_body(video, previous, following):
    covers = ''.join('<li>%s</li>' % esc(point) for point in video['covers'])
    related = ''.join('<a href="%s">%s</a>' % (url, esc(name)) for name, url in video.get('related', []))
    pager = []
    if previous:
        pager.append('<a class="pager-prev" rel="prev" href="%s"><span class="pager-label">Previous</span>'
                     '<span class="pager-title">%s</span></a>' % (page_url(previous), esc(label(previous))))
    if following:
        pager.append('<a class="pager-next" rel="next" href="%s"><span class="pager-label">Next</span>'
                     '<span class="pager-title">%s</span></a>' % (page_url(following), esc(label(following))))
    return ''.join([
        '<section class="course-videos video-detail" aria-labelledby="video-heading">',
        '<a class="video-back" href="%s" data-en-text="Back to Video Explanations" '
        'data-ar-text="العودة إلى شروحات الفيديو">Back to Video Explanations</a>' % SECTION_URL,
        '<h2 class="section-label" id="video-heading" data-en-text="%s" data-ar-text="%s">%s</h2>'
        % (esc(label(video)), esc(label_ar(video)), esc(label(video))),
        '<div class="video-meta"><span class="video-meta-tag">AI-generated · NotebookLM</span>'
        '<span>Runtime %s</span></div>' % runtime(video['seconds']),
        '<div class="video-player%s"><video controls playsinline preload="metadata" poster="%s" src="%s" '
        'aria-label="%s">Your browser does not support video playback.</video></div>'
        % (' is-portrait' if video.get('portrait') else '', thumb_url(video), video_src(video),
           esc(label(video))),
        correction(video),
        text_block(video['caption'], video['caption_ar'], 'video-caption'),
        '<div class="video-covers"><h3 data-en-text="IN THIS VIDEO" data-ar-text="في هذا الفيديو">'
        'IN THIS VIDEO</h3><ul>%s</ul></div>' % covers,
        '<div class="video-related">%s</div>' % related if related else '',
        '<nav class="video-pager" aria-label="Video navigation">%s</nav>' % ''.join(pager) if pager else '',
        '</section>',
    ])


def chrome():
    source = TEMPLATE.read_text(encoding='utf-8')
    for needle, what in [(BASE_TITLE, 'title'), (BASE_DESC, 'description'), (BASE_URL, 'url')]:
        if needle not in source:
            raise SystemExit('Template no longer contains the base %s: %r' % (what, needle))
    if not CRUMB_RE.search(source) or not BODY_RE.search(source):
        raise SystemExit('Template breadcrumb or listing markup changed; update the patterns.')
    source = re.sub(r'<style id="%s">.*?</style>\n' % STYLE_ID, '', source, flags=re.S)
    return source.replace('</head>', CSS + '</head>', 1)


def render(template, *, url, title, description, crumb, body, image):
    out = template.replace(BASE_DESC, esc(description))
    out = out.replace(BASE_TITLE, esc(title))
    out = out.replace(BASE_URL, SITE + url)
    if image != BASE_IMAGE:
        out = out.replace(BASE_IMAGE, image)
    parent = ('<a class="breadcrumb-link" href="%s" data-en-text="Study Material" '
              'data-ar-text="المواد الدراسية">Study Material</a> / ' % PARENT_URL)
    out = CRUMB_RE.sub(lambda _m: parent + crumb, out, count=1)
    return BODY_RE.sub(lambda _m: body, out, count=1)


def write(target, text):
    """Write a page, keeping the sidebar build_academic_sidebar.py stamped into it."""
    if target.exists():
        current = NAV_RE.search(target.read_text(encoding='utf-8'))
        if current:
            text = NAV_RE.sub(lambda _m: current.group(0), text, count=1)
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(text, encoding='utf-8')
    print('page: %s' % target.relative_to(REPO))


def build_pages(videos):
    template = chrome()
    current = '<span class="current" data-en-text="%s" data-ar-text="%s">%s</span>'
    write(SECTION / 'index.html', render(
        template, url=SECTION_URL, title='SHOUG.TECH | %s Video Explanations' % CODE,
        description='AI-generated video overviews of %s.' % SUMMARY,
        crumb=current % ('Video Explanations', 'شروحات الفيديو', 'Video Explanations'),
        body=hub_body(videos),
        image=SITE + thumb_url(videos[0]) if videos else BASE_IMAGE))
    hub_link = ('<a class="breadcrumb-link" href="%s" data-en-text="Video Explanations" '
                'data-ar-text="شروحات الفيديو">Video Explanations</a> / ' % SECTION_URL)
    for i, video in enumerate(videos):
        write(SECTION / video['slug'] / 'index.html', render(
            template, url=page_url(video), title='SHOUG.TECH | %s %s Video' % (CODE, label(video)),
            description=video['caption'],
            crumb=hub_link + current % (esc(label(video)), esc(label_ar(video)), esc(label(video))),
            body=detail_body(video, videos[i - 1] if i else None, videos[i + 1] if i + 1 < len(videos) else None),
            image=SITE + thumb_url(video)))


def sync_sidebar(videos):
    """Keep the course's Video Explanations entries in scripts/academic-sidebar.json in step."""
    data = json.loads(SIDEBAR_JSON.read_text(encoding='utf-8'))
    siblings = data['children'].setdefault(PARENT_URL, [])
    if not any(item['url'] == SECTION_URL for item in siblings):
        siblings.append({'url': SECTION_URL,
                         'attrs': 'data-en-text="Video Explanations" data-ar-text="شروحات الفيديو"',
                         'label': 'Video Explanations'})
    data['children'][SECTION_URL] = [{'url': page_url(v), 'attrs': '', 'label': label(v)} for v in videos]
    text = json.dumps(data, indent=2, ensure_ascii=False) + '\n'
    if text != SIDEBAR_JSON.read_text(encoding='utf-8'):
        SIDEBAR_JSON.write_text(text, encoding='utf-8')
        print('sidebar: updated %s' % SIDEBAR_JSON.relative_to(REPO))
    subprocess.run([sys.executable, str(REPO / 'scripts' / 'build_academic_sidebar.py')], check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('course', help='manifest name in scripts/course-videos/, e.g. se423')
    parser.add_argument('--root', type=Path, default=Path.home(),
                        help='folder each video\'s `source` path is relative to (default: your home folder)')
    parser.add_argument('--thumbnails', action='store_true', help='re-cut every poster, not just missing ones')
    parser.add_argument('--upload', action='store_true', help='upload videos not yet live to R2')
    args = parser.parse_args()
    videos = configure(args.course)
    build_thumbnails(videos, args.root, args.thumbnails)
    if args.upload:
        upload(videos, args.root)
    build_pages(videos)
    sync_sidebar(videos)


if __name__ == '__main__':
    main()
