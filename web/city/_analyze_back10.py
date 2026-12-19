from PIL import Image
from collections import Counter

def report(path, scale=0.5):
    im = Image.open(path).convert('RGB')
    W, H = im.size
    print('\n==', path, im.size)
    for label, box in [
        ('top_left', (0, 0, W, H // 3)),
        ('top_mid', (W//3, 0, 2*W//3, H//3)),
        ('top_right', (2*W//3, 0, W, H//3)),
        ('mid_left', (0, H//3, W//3, 2*H//3)),
        ('mid_center', (W//3, H//3, 2*W//3, 2*H//3)),
        ('mid_right', (2*W//3, H//3, W, 2*H//3)),
        ('bot_left', (0, 2*H//3, W//3, H)),
        ('bot_center', (W//3, 2*H//3, 2*W//3, H)),
        ('bot_right', (2*W//3, 2*H//3, W, H)),
    ]:
        crop = im.crop(box)
        px = list(crop.getdata())
        avg = tuple(round(sum(v[i] for v in px)/len(px)) for i in range(3))
        c = Counter(px)
        top = c.most_common(3)
        print(f'{label:12s} avg{avg} top{top[0][0]} ({top[0][1]}) top1 {top[1][0]} ({top[1][1]})')

report('web/city/_render_250_pair.png')
report('web/city/_render_250_back10.png')
