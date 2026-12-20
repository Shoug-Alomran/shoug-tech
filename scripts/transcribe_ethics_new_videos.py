#!/usr/bin/env python3
"""Draft Arabic/English captions (.vtt and .srt) for the edited Ethics recordings.

Whisper large-v3-turbo runs on Workers AI through a small local Worker:
`npx wrangler dev` on a Worker with an AI binding that passes the POSTed JSON to
env.AI.run("@cf/openai/whisper-large-v3-turbo", ...). Each recording is cut at
pauses into short windows so every window gets the lesson's own English terms.
Raw results are cached in <output dir>/raw, so a rerun only redoes formatting.
Usage: python scripts/transcribe_ethics_new_videos.py <uploads.json> <output dir> [--only slug ...]
"""
import argparse, base64, json, re, subprocess, sys, time, urllib.request
from pathlib import Path
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
from validate_video_captions import audit, format_cues, repair_timing, timestamp  # noqa: E402

# Credits Whisper invents over silence (learned from subtitle files).
INVENTED = re.compile(r'نانسي قنقر|اشترك(وا)? في القناة|شكرا? للمشاهدة|شكراً للمشاهدة|ترجمة و?تدقيق|Amara\.org|Thank you for watching', re.I)
FF = imageio_ffmpeg.get_ffmpeg_exe()
TERMS = {
    'network-security-and-privacy-part-1': 'network security, privacy, security breaches, direct or indirect interaction of humans, susceptible to human mistakes',
    'network-attack-types': 'unstructured attacks, structured attacks, unskilled hackers, password attacks, brute force, dictionary attack, exploit attacks, IP spoofing, denial of service, DoS, DDoS, backdoor, Trojan, time bomb, malware',
    'network-countermeasures': 'countermeasures, backdoors, logging software, installation records, dual authentication, system administrator, independent auditor, audits, Trojans, time bombs',
    'network-computer-fraud': 'computer fraud, deception, personal gain, online business transactions, false online identity, altering or misrepresenting data',
    'network-cyberterrorism': 'cyberterrorism, information warfare, politically motivated, hacktivism, loss of life, economic loss, disrupt normal operations',
    'network-cybertrespass': 'cybertrespass, unauthorized access, password-protected websites, cyber-vandalism, corrupt data',
    'network-cyber-piracy': 'cyber-piracy, software piracy, proprietary software, copyright protections, cracking, distribute copies',
    'network-security-culture': 'security culture, self-policing, system administrators, copyright, strong passwords, antivirus, firewall, smart cards, biometrics, ethical behavior, resources',
    'cloud-computing-part-1': 'cloud computing, scalable, delivered as a service, Google Drive, Gmail, Microsoft OneDrive, SaaS, PaaS, IaaS',
    'cloud-six-facts': 'cloud computing industry, Amazon, Microsoft, revenues, IT experts, sensitive data, investment, staff',
    'cloud-advantages': 'advantages, economical, increased storage, flexibility, mobility, shift focus, automatic updates, IT department, servers, switches, routers',
    'cloud-disadvantages': 'disadvantages, downtime, internet problem, downloading and uploading, security and legal issues, lack of support, bankrupt, data is lost',
    'cloud-issues': 'issues of cloud computing, data breaches, targeted attack, human error, application vulnerabilities, personal health information, trade secrets, intellectual property, third party, cloud provider',
    'cloud-account-hijacking': 'hijacking of accounts, login information, credentials, eavesdrop, manipulate data, confidentiality, integrity, availability, CIA',
    'cloud-malware-injection': 'abuse of cloud services, malware injection, scripts, embedded code, valid instances, SaaS, eavesdrop',
    'cloud-shared-vulnerabilities': 'shared vulnerabilities, shared responsibility, client, provider, access restrictions, multi-factor authentication, Box, Dropbox, Google',
    'cloud-data-loss': 'data loss, malicious attack, natural disaster, data wipe, service provider, backup, physical storage, Amazon, Google, recovery plan',
    'cloud-ethical-issues': 'ethical issues, compliance, spiteful activity, customer interest, intellectual property, discrimination, cloud provider',
    'cloud-legal-issues': 'legal issues, data centers, jurisdiction, different country, international relations, laws, agreement, providers, responsible',
    'cloud-social-issues': 'social issues, storage, network access, unaffordable, small companies, disadvantaged, individual users, market',
    'social-media-facebook-marketing': 'Facebook, digital marketing, business page, Facebook advertising, classic ads, promoted posts, sponsored stories, Facebook Exchange, FBX, ad retargeting',
    'social-media-benefits': 'social media, brand, social signals, engagement, SEO, search engine optimization, visibility, brand awareness, company branding, customers, traffic',
    'social-media-drawbacks': 'drawbacks, exposure to competitors, qualified personnel, return on investment, ROI, time consuming, brand, negative feedback',
    'social-media-safety-tips': 'strong unique password, eID password, personal information, privacy settings, third party applications, social networking, post',
}


def lessons(uploads):
    js = (ROOT / 'workers/ethics-lessons/src/lessons.js').read_text(encoding='utf8')
    for folder, body in re.findall(r'group\("([^"]+)",.*?\[\n(.*?)\n  \]\)', js, re.S):
        for slug, file, title in re.findall(r'^\s*\["([^"]+)", "([^"]+)", \d+, "([^"]+)"', body, re.M):
            yield slug, title, uploads[f'ethics/{folder}/{file}.mp4']['source']


def windows(path):
    """Cut in the middle of a pause 18-28 s after the previous cut."""
    log = subprocess.run([FF, '-hide_banner', '-nostdin', '-i', str(path), '-vn', '-af', 'silencedetect=noise=-32dB:d=0.15', '-f', 'null', '-'],
                         capture_output=True, text=True, encoding='utf8', errors='ignore').stderr
    h, m, s = re.search(r'Duration: (\d+):(\d+):([\d.]+)', log).groups()
    total = int(h) * 3600 + int(m) * 60 + float(s)
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    pauses = [(b - a, (a + b) / 2) for a, b in zip(starts, ends)]
    cuts = [0.0]
    while total - cuts[-1] > 28:
        near = [p for p in pauses if cuts[-1] + 18 < p[1] < cuts[-1] + 28]
        cuts.append(max(near)[1] if near else cuts[-1] + 28)
    return list(zip(cuts, cuts[1:] + [total]))


LOOP = re.compile(r'(\b\S+\b)(?:\W+\1\b){4,}')


def garbled(result):
    """Whisper sometimes gets stuck repeating one word for a whole window."""
    return sum(len(m.group(0)) for m in LOOP.finditer(result.get('text') or ''))


def transcribe(url, path, a, b, prompt):
    audio = subprocess.run([FF, '-v', 'error', '-nostdin', '-ss', str(a), '-t', str(b - a), '-i', str(path), '-vn', '-ac', '1', '-ar', '16000', '-b:a', '64k', '-f', 'mp3', 'pipe:1'],
                           check=True, stdout=subprocess.PIPE).stdout
    settings = {'language': 'ar', 'task': 'transcribe', 'condition_on_previous_text': False, 'beam_size': 5}
    if prompt:
        settings['initial_prompt'] = prompt
    body = json.dumps({'audio': base64.b64encode(audio).decode(), **settings}).encode()
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, body, {'Content-Type': 'application/json'}), timeout=180) as r:
                return json.load(r)
        except Exception as e:
            detail = e.read().decode()[:300] if hasattr(e, 'read') else repr(e)
            print('retry', a, detail, flush=True)
            time.sleep(5 * (attempt + 1))
    raise RuntimeError('transcription failed')


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('uploads', type=Path)
    p.add_argument('out', type=Path)
    p.add_argument('--videos', type=Path, default=Path('C:/Users/shoug/iCloudDrive/Ethics/edited'))
    p.add_argument('--url', default='http://127.0.0.1:8799/')
    p.add_argument('--only', nargs='*')
    args = p.parse_args()
    (args.out / 'raw').mkdir(parents=True, exist_ok=True)
    for slug, title, source in lessons(json.loads(args.uploads.read_text())):
        if args.only and slug not in args.only:
            continue
        raw = args.out / 'raw' / f'{slug}.json'
        if not raw.exists():
            prompt = f'شرح مادة الأخلاقيات باللهجة السعودية مع مصطلحات English. {title}: {TERMS[slug]}.'
            path = args.videos / source
            raw.write_text(json.dumps([[a, b, transcribe(args.url, path, a, b, prompt)] for a, b in windows(path)], ensure_ascii=False), encoding='utf8')
        windows_ = json.loads(raw.read_text(encoding='utf8'))
        redone = False
        for w in windows_:
            if garbled(w[2]) and not w[2].get('redone'):
                again = transcribe(args.url, args.videos / source, w[0], w[1], None)
                print('redo', slug, round(w[0]), garbled(w[2]), '->', garbled(again), flush=True)
                if garbled(again) < garbled(w[2]):
                    w[2] = again
                w[2]['redone'] = redone = True
        if redone:
            raw.write_text(json.dumps(windows_, ensure_ascii=False), encoding='utf8')
        cues = []
        for a, b, result in windows_:
            for s in result.get('segments') or []:
                start, end, text = a + s['start'], min(b, a + s['end']), s['text'].strip()
                if text and end > start and not INVENTED.search(text):
                    cues.append([timestamp(round(start * 1000)), timestamp(round(end * 1000)), text])
        cues = format_cues(repair_timing(cues))
        head = 'WEBVTT\n\nNOTE Automatic original-language Arabic and English captions generated with Whisper; may contain errors.\n\n'
        (args.out / f'{slug}.vtt').write_text(head + '\n\n'.join(f'{a} --> {b}\n{t}' for a, b, t in cues) + '\n', encoding='utf8', newline='\n')
        (args.out / f'{slug}.srt').write_text('\n\n'.join(f'{i}\n{a.replace(".", ",")} --> {b.replace(".", ",")}\n{t}' for i, (a, b, t) in enumerate(cues, 1)) + '\n', encoding='utf-8-sig', newline='\n')
        print('DONE', slug, len(cues), 'cues', audit(cues) or '', flush=True)


if __name__ == '__main__':
    main()
