"""Gộp engine.js + setup.js + ai.js vào index.html -> dist/bi-tran-ky.html (một tệp, chạy offline)."""
import re, pathlib
root = pathlib.Path(__file__).parent
html = (root / 'index.html').read_text(encoding='utf8')
for name in ['themes.js', 'wallet.js', 'engine.js', 'setup.js', 'ai.js', 'render3d.js']:
    js = (root / name).read_text(encoding='utf8').replace('</script>', '<\\/script>')
    sid = 'src-' + name[:-3]
    html = html.replace('<script src="%s" id="%s"></script>' % (name, sid), '<script id="%s">\n' % sid + js + '\n</script>')
# nhúng font (base64) để tệp gộp chạy offline một mình
import base64, re as _re
def _font(m):
    data = (root / m.group(1)).read_bytes()
    return 'url(data:font/woff2;base64,' + base64.b64encode(data).decode() + ')'
html = _re.sub(r'url\((fonts/[^)]+\.woff2)\)', _font, html)
def _img(m):
    data = (root / m.group(2)).read_bytes()
    return m.group(1) + 'data:image/webp;base64,' + base64.b64encode(data).decode() + m.group(1)
html = _re.sub(r"(['\"])(img/[^'\"]+\.webp)\1", _img, html)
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
# nhạc: để tệp rời (không nhúng base64 cho nhẹ trang)
for dst in ['www', 'dist']:
    (root / dst / 'audio').mkdir(exist_ok=True)
    for f in (root / 'audio').glob('*.mp3'): shutil.copy(f, root / dst / 'audio' / f.name)
print('OK audio/')
