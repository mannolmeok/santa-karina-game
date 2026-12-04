import base64, glob, io, json, os
from PIL import Image
G = os.path.dirname(os.path.abspath(__file__))
css = open(f'{G}/src/style.css').read()
body = open(f'{G}/src/body.html').read()
js = '\n'.join(open(f).read() for f in sorted(glob.glob(f'{G}/src/js/*.js')))

# drawn pixel art, stored at its native pixel size (shown with image-rendering:pixelated)
BLOCK = {'hd_': 3, 'px_': 5, 'th_': 5, 'ob_': 4}
assets = {}
for f in sorted(glob.glob(f'{G}/assets/*.png')):
    n = os.path.basename(f)[:-4]
    if 'sheet' in n or n[:3] in ('hd_', 'px_', 'ob_', 'th_'):
        continue
    im = Image.open(f).convert('RGBA')
    b = BLOCK.get(n[:3], 1)
    if b > 1:
        im = im.resize((im.width // b, im.height // b), Image.NEAREST)
    buf = io.BytesIO()
    im.save(buf, 'PNG', optimize=True)
    assets[n] = 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()
# photos (wallpaper, scarf photos she sends): JPEG as is
for f in sorted(glob.glob(f'{G}/assets/*.jpg')):
    assets[os.path.basename(f)[:-4]] = 'data:image/jpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
ajs = 'const ASSET=' + json.dumps(assets) + ';\n'

title = '<title>산타 카리나 피하기</title>'
artifact = f"{title}\n<style>\n{css}\n</style>\n{body}\n<script>\n{ajs}{js}\n</script>\n"
desc = '여친 카톡 오는데 산타 카리나 영상은 계속 재생 중… 진짜 내 폰 같은 밈 게임'
page = f"""<!doctype html>
<html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
{title}
<meta name="description" content="{desc}">
<meta property="og:title" content="산타 카리나 피하기 🎅"><meta property="og:description" content="{desc}"><meta property="og:type" content="website">
<meta name="theme-color" content="#000000"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="산타 카리나 피하기">
<style>
{css}
</style></head><body>
{body}
<script>
{ajs}{js}
</script>
</body></html>
"""
open(f'{G}/index.html', 'w').write(page)
print('assets KB', len(ajs) // 1024, 'page KB', len(page) // 1024)
