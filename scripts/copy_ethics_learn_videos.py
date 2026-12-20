#!/usr/bin/env python3
"""Copy every lesson in scripts/ethics-learn-course.json to its teach/ethics/ key.

Downloads the existing R2 object (or uses the local edited file), keeps the
original encoding unless it is over Wrangler's 300 MiB upload limit, uploads,
downloads it back to check every byte, and records the runtime, size and a small
JPEG thumbnail in the course file. Safe to rerun: finished lessons are skipped.
Usage: python scripts/copy_ethics_learn_videos.py <work dir>
"""
import base64, hashlib, json, os, re, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
from pathlib import Path
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parent.parent
COURSE = ROOT / 'scripts/ethics-learn-course.json'
EDITED = Path('C:/Users/shoug/iCloudDrive/Ethics/edited')
BUCKET = 'shoug-ethics-private'
LIMIT = 295 * 1024 * 1024
FF = imageio_ffmpeg.get_ffmpeg_exe()
WORK = Path(sys.argv[1])
UPLOADED = json.loads((WORK / 'uploads.json').read_text()) if (WORK / 'uploads.json').exists() else {}


def wrangler(*args):
    return subprocess.run('npx --yes wrangler r2 object ' + ' '.join(f'"{a}"' for a in args) + ' --remote',
                          shell=True, capture_output=True, text=True, encoding='utf8', errors='ignore')


def duration(path):
    err = subprocess.run([FF, '-hide_banner', '-i', str(path)], capture_output=True, text=True, encoding='utf8', errors='ignore').stderr
    h, m, s = re.search(r'Duration: (\d+):(\d+):([\d.]+)', err).groups()
    return int(h) * 3600 + int(m) * 60 + float(s)


def md5(path):
    h = hashlib.md5()
    with open(path, 'rb') as f:
        while chunk := f.read(1 << 22):
            h.update(chunk)
    return h.hexdigest()


def local_source(lesson):
    # The 24 new lessons: reuse the file that was uploaded (and checked) last week.
    up = UPLOADED.get(lesson['source'])
    return EDITED / up['source'] if up else None


def main():
    data = json.loads(COURSE.read_text(encoding='utf8'))
    for lesson in data['lessons']:
        if lesson.get('video'):
            continue
        src, out, back = WORK / 'src.mp4', WORK / 'out.mp4', WORK / 'back.mp4'
        for f in (src, out, back):
            f.unlink(missing_ok=True)
        try:
            local = local_source(lesson)
            if local:
                source = local
            else:
                for attempt in range(3):  # long downloads are sometimes cut off
                    src.unlink(missing_ok=True)
                    r = wrangler('get', f'{BUCKET}/{lesson["source"]}', '--file', str(src))
                    if not r.returncode and src.exists() and src.stat().st_size:
                        break
                if r.returncode or not src.exists() or not src.stat().st_size:
                    raise RuntimeError('missing source: ' + (r.stdout + r.stderr)[-300:])
                source = src
            seconds = duration(source)
            big = source.stat().st_size > LIMIT
            codec = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-maxrate', '%dk' % min(6000, int(LIMIT * 8 / seconds / 1000 * .88 - 130)),
                     '-bufsize', '6000k', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k'] if big else ['-c', 'copy']
            subprocess.run([FF, '-v', 'error', '-nostdin', '-y', '-i', str(source), '-map', '0:v:0', '-map', '0:a:0?', *codec, '-movflags', '+faststart', str(out)], check=True)
            if out.stat().st_size > 300 * 1024 * 1024 or abs(duration(out) - seconds) > 1.5:
                raise RuntimeError('bad output')
            r = wrangler('put', f'{BUCKET}/{lesson["key"]}', '--file', str(out), '--content-type', 'video/mp4')
            if r.returncode:
                raise RuntimeError('upload: ' + (r.stdout + r.stderr)[-300:])
            r = wrangler('get', f'{BUCKET}/{lesson["key"]}', '--file', str(back))
            if r.returncode or md5(back) != md5(out):
                raise RuntimeError('verify failed')
            thumb = WORK / 'thumb.jpg'
            for q in (5, 8, 12):
                subprocess.run([FF, '-v', 'error', '-y', '-ss', str(min(12, seconds * .06)), '-i', str(out), '-frames:v', '1', '-vf', 'scale=480:-2', '-q:v', str(q), str(thumb)], check=True)
                b64 = base64.b64encode(thumb.read_bytes()).decode()
                if len(b64) < 85000:
                    break
            lesson['seconds'] = round(seconds)
            lesson['video'] = {'key': lesson['key'], 'size': out.stat().st_size, 'type': 'video/mp4',
                               'name': Path(lesson['source']).name[:200], 'duration': round(seconds)}
            lesson['thumb'] = 'data:image/jpeg;base64,' + b64
            lesson['recompressed'] = big
            COURSE.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
            print('OK', lesson['id'], round(out.stat().st_size / 2**20), 'MB', 'recompressed' if big else '', flush=True)
        except Exception as e:
            print('FAIL', lesson['id'], repr(e)[-400:], flush=True)
    done = sum(1 for l in data['lessons'] if l.get('video'))
    print(f'copied {done} / {len(data["lessons"])}', flush=True)


if __name__ == '__main__':
    main()
