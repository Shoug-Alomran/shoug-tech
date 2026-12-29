"""Grade every CS210 past paper in a browser: model answers must get full marks, blank ones zero.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/cs210_annotated/check_exams.py [screenshot folder]
"""
import functools
import html
import http.server
import re
import sys
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from build_cs210_past_papers import BASE, PAPERS  # noqa: E402


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def answer(it):
    m = re.sub(r"<svg.*?</svg>|<table.*?</table>", " ", it["model"], flags=re.S)
    if it["type"] == "code":  # what a student would type: the code block only
        return "\n".join(re.findall(r"```\n?(.*?)\n?```", m, re.S))
    return html.unescape(m.replace("`", "").replace("**", ""))


def main():
    from playwright.sync_api import sync_playwright
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT / "docs")))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    origin = "http://127.0.0.1:%d" % server.server_address[1]
    bad = 0
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel="chrome")
        ctx = b.new_context(viewport={"width": 1280, "height": 900}, service_workers="block")
        ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin) else r.abort())
        for p in PAPERS:
            pg = ctx.new_page()
            errs = []
            pg.on("pageerror", lambda x: errs.append(str(x)))
            pg.on("dialog", lambda d: d.accept())
            pg.goto(f"{origin}{BASE}{p['slug']}/{p['file']}.html", wait_until="load")
            pg.click("#submit")
            blank = pg.locator("#results .big").inner_text()
            if "Nothing to review" in pg.locator("#results").inner_text():
                bad += 1
                print("  !! a blank paper lists no concepts to review")
            want = sum(it["pts"] for part in p["parts"]() for it in part["items"])
            for pi, part in enumerate(p["parts"]()):
                for qi, it in enumerate(part["items"]):
                    q = pg.locator(f"#p{pi}q{qi}")
                    if it["type"] == "mcq":
                        q.locator(f'input[value="{it["a"]}"]').evaluate("e => e.click()")
                    else:
                        q.locator("textarea").first.fill(answer(it))
                    q.locator("[data-check]").click()
                    if "no" in q.get_attribute("class").split() or "part-ok" in q.get_attribute("class").split():
                        bad += 1
                        print("  !!", p["label"], part["title"], qi + 1, q.locator("[data-pts]").inner_text(), "|", q.locator(".missing").all_inner_texts())
            pg.click("#submit")
            full = pg.locator("#results .big").inner_text()
            wide = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
            print(p["label"], "| blank", blank, "| model answers", full, "| want", round(want, 2), "| overflow", wide, errs or "")
            bad += len(errs) + (not blank.startswith("0")) + (wide > 0)
            if len(sys.argv) > 1:
                pg.screenshot(path=str(Path(sys.argv[1]) / (p["slug"] + ".png")), full_page=True)
            pg.set_viewport_size({"width": 390, "height": 800})
            w = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
            if w > 0:
                bad += 1
                print("  !! overflow on a phone:", w)
            pg.close()
        b.close()
    server.shutdown()
    print("problems:", bad)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
