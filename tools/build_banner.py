"""Build assets/banner.svg from tools/banner.src.svg with font subsets embedded, so it renders the same everywhere.

    MONO_DIR=~/Library/Fonts BLACKLETTER=/path/UnifrakturMaguntia-Book.ttf \
      uv run --with fonttools --with brotli tools/build_banner.py
"""
import base64, io, os, pathlib, re
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
MONO = pathlib.Path(os.path.expanduser(os.environ.get('MONO_DIR', '~/Library/Fonts')))
BLACKLETTER = pathlib.Path(os.path.expanduser(os.environ['BLACKLETTER']))
src = (ROOT / 'tools/banner.src.svg').read_text()
body = src.split('</style>')[1]
chars = ''.join(sorted(set(re.sub(r'<[^>]+>', '', body))))
# Only the title uses blackletter; subsetting it to its own text keeps the SVG small.
bl_chars = ''.join(sorted(set(''.join(re.findall(r'class="bl"[^>]*>([^<]*)<', body)))))

def face(path, family, text, weight=400):
    font = TTFont(path)
    opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = []
    sub = subset.Subsetter(opts); sub.populate(text=text); sub.subset(font)
    buf = io.BytesIO(); font.flavor = 'woff2'; font.save(buf)
    data = base64.b64encode(buf.getvalue()).decode()
    return f"@font-face {{ font-family: '{family}'; font-weight: {weight}; src: url(data:font/woff2;base64,{data}) format('woff2'); }}"

fonts = '\n'.join([
    face(MONO / 'JetBrainsMonoNerdFont-Regular.ttf', 'VNM', chars),
    face(MONO / 'JetBrainsMonoNerdFont-Bold.ttf', 'VNM', chars, 700),
    face(BLACKLETTER, 'VNB', bl_chars),
])
out = src.replace('/*FONTS*/', fonts)
(ROOT / 'assets/banner.svg').write_text(out)
print(f'assets/banner.svg: {len(out) // 1024} KB, {len(chars)} glyphs, blackletter: {bl_chars!r}')
