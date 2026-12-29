"""Thumbnails for SE411 tiles: the shared renderer without the floating buttons, and with tall shots cropped to fill the tile."""
import build_slide_hub as hub

INIT = """document.addEventListener('DOMContentLoaded', () => {
  const s = document.createElement('style');
  s.textContent = 'body *{animation:none!important} [data-thumb-hide]{visibility:hidden!important}';
  document.head.appendChild(s);
  document.querySelectorAll('img[loading=lazy]').forEach((i, n) => { if (n < 12) i.loading = 'eager'; });
  const hide = () => document.querySelectorAll('body *').forEach(e => {
    if (getComputedStyle(e).position === 'fixed') e.setAttribute('data-thumb-hide', '');
  });
  for (let t = 100; t <= 900; t += 100) setTimeout(hide, t);
});"""


class Renderer(hub.Renderer):
    def __enter__(self):
        super().__enter__()
        for page in (self.tabs or {}).values():
            page.context.add_init_script(INIT)
        return self

    def shot(self, mode, url):
        img = super().shot(mode, url)
        want = hub.CELL[0] / hub.CELL[1]
        if img.width / img.height < want:
            img = img.crop((0, 0, img.width, round(img.width / want)))
        return img
