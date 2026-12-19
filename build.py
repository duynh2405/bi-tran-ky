"""Gộp engine.js + setup.js + ai.js vào index.html -> dist/bi-tran-ky.html (một tệp, chạy offline)."""
import re, pathlib
root = pathlib.Path(__file__).parent
html = (root / 'index.html').read_text(encoding='utf8')
for name in ['engine.js', 'setup.js', 'ai.js']:
    js = (root / name).read_text(encoding='utf8').replace('</script>', '<\\/script>')
    html = html.replace('<script src="%s"></script>' % name, '<script>\n' + js + '\n</script>')
assert 'src="engine.js"' not in html
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist' / 'bi-tran-ky.html').write_text(html, encoding='utf8')
print('OK dist/bi-tran-ky.html', len(html) // 1024, 'KB')
