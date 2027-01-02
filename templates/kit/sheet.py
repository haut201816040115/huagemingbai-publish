# python3 sheet.py <snap_dir>  → <snap_dir>/sheet_N.png contact sheets (labels = timestamp) for quick review
import sys, glob
from PIL import Image, ImageDraw
d = sys.argv[1]; fs = sorted(glob.glob(d + '/t_*.png'))
if not fs: sys.exit('no t_*.png in ' + d)
w0, h0 = Image.open(fs[0]).size; V = h0 > w0
w, h, cols, per = ((270, 480, 7, 7) if V else (640, 360, 3, 6))
for si in range(0, len(fs), per):
    ch = fs[si:si + per]; rows = (len(ch) + cols - 1) // cols
    S = Image.new('RGB', (cols * (w + 8) + 8, rows * (h + 30) + 8), 'white'); dr = ImageDraw.Draw(S)
    for i, f in enumerate(ch):
        x = 8 + (i % cols) * (w + 8); y = 8 + (i // cols) * (h + 30)
        S.paste(Image.open(f).convert('RGB').resize((w, h)), (x, y)); dr.text((x, y + h + 6), f.split('/')[-1], fill='black')
    S.save(f'{d}/sheet_{si // per}.png')
print(f'{(len(fs) + per - 1) // per} sheet(s) in {d}')
