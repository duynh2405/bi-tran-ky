"""Gộp engine.js + setup.js + ai.js vào index.html -> dist/bi-tran-ky.html (một tệp, chạy offline)."""
import re, pathlib
root = pathlib.Path(__file__).parent
import hashlib
JS = ['themes.js', 'wallet.js', 'engine.js', 'setup.js', 'ai.js', 'adventure.js', 'sync.js', 'render3d.js']
# chống lệch bộ nhớ đệm trên web: gắn ?v=<băm nội dung> vào script trong index.html gốc (GitHub Pages phục vụ tệp rời)
src = (root / 'index.html').read_text(encoding='utf8')
for name in JS:
    h = hashlib.sha1((root / name).read_bytes()).hexdigest()[:8]
    src = re.sub(r'<script src="%s(\?v=[^"]*)?"' % re.escape(name), '<script src="%s?v=%s"' % (name, h), src)
(root / 'index.html').write_text(src, encoding='utf8')
html = re.sub(r'<script src="([\w-]+\.js)\?v=[^"]*"', r'<script src="\1"', src)
for name in ['themes.js', 'wallet.js', 'engine.js', 'setup.js', 'ai.js', 'adventure.js', 'sync.js', 'render3d.js']:
    js = (root / name).read_text(encoding='utf8').replace('</script>', '<\\/script>')
    sid = 'src-' + name[:-3]
    html = html.replace('<script src="%s" id="%s"></script>' % (name, sid), '<script id="%s">\n' % sid + js + '\n</script>')
# nhúng font (base64) để tệp gộp chạy offline một mình
import base64, re as _re
def _font(m):
    data = (root / m.group(1)).read_bytes()
    return 'url(data:font/woff2;base64,' + base64.b64encode(data).decode() + ')'
html = _re.sub(r'url\((fonts/[^)]+\.woff2)\)', _font, html)
def _asset(m):
    data = (root / m.group(2)).read_bytes()
    mime = 'image/webp' if m.group(2).endswith('.webp') else 'audio/mpeg'
    return m.group(1) + 'data:' + mime + ';base64,' + base64.b64encode(data).decode() + m.group(1)
html = _re.sub(r"(['\"])(img/[^'\"]+\.webp|audio/sfx-[\w-]+\.mp3)\1", _asset, html)
assert 'img/gen-' not in html
assert 'src="engine.js"' not in html and 'url(fonts/' not in html
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist' / 'bi-tran-ky.html').write_text(html, encoding='utf8')
print('OK dist/bi-tran-ky.html', len(html) // 1024, 'KB')

# www/ cho Capacitor (app Android): dùng đúng tệp gộp
(root / 'www').mkdir(exist_ok=True)
(root / 'www' / 'index.html').write_text(html, encoding='utf8')
print('OK www/index.html (Capacitor)')
import shutil
shutil.copy(root / 'privacy.html', root / 'www' / 'privacy.html')
shutil.copy(root / 'privacy.html', root / 'dist' / 'privacy.html')
print('OK privacy.html')
# Nhạc nền để tệp rời. Hiệu ứng ngắn đã được nhúng vào HTML.
for dst in ['www', 'dist']:
    (root / dst / 'audio').mkdir(exist_ok=True)
    for f in ['ky-dao.mp3', *sorted(x.name for x in (root / 'audio').glob('bgm-*.mp3'))]:
        shutil.copy(root / 'audio' / f, root / dst / 'audio' / f)
print('OK audio/')
