"""Build assets/banner.svg from tools/banner.src.svg with font subsets embedded, so it renders the same everywhere.

    MONO_DIR=~/Library/Fonts TITLE_FONT=/path/CinzelDecorative-Bold.ttf RUNIC_FONT=/path/NotoSansRunic-Regular.ttf \
      uv run --with fonttools --with brotli tools/build_banner.py
"""
import base64, io, os, pathlib, re
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
MONO = pathlib.Path(os.path.expanduser(os.environ.get('MONO_DIR', '~/Library/Fonts')))
TITLE = pathlib.Path(os.path.expanduser(os.environ['TITLE_FONT']))
RUNIC = pathlib.Path(os.path.expanduser(os.environ['RUNIC_FONT']))
src = (ROOT / 'tools/banner.src.svg').read_text()
body = src.split('</style>')[1]
chars = ''.join(sorted(set(re.sub(r'<[^>]+>', '', body))))
# Display faces are subset to their own class's text only, which keeps the SVG small.
def class_chars(cls):
    return ''.join(sorted(set(''.join(re.findall(rf'class="{cls}"[^>]*>([^<]*)<', body)))))
ti_chars, rn_chars = class_chars('ti'), class_chars('rn')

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
    face(TITLE, 'VNT', ti_chars, 700),
    face(RUNIC, 'VNR', rn_chars),
])
out = src.replace('/*FONTS*/', fonts)
(ROOT / 'assets/banner.svg').write_text(out)
print(f'assets/banner.svg: {len(out) // 1024} KB, {len(chars)} glyphs, title: {ti_chars!r}, runes: {len(rn_chars)}')
