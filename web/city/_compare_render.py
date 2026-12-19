from PIL import Image
from collections import Counter
import os

def avg_rgb(im, box):
    c = im.crop(box)
    px = list(c.getdata())
    n = len(px)
    r = sum(v[0] for v in px) / n
    g = sum(v[1] for v in px) / n
    b = sum(v[2] for v in px) / n
    return (round(r), round(g), round(b))

def dominant(im, box, topn=3):
    c = im.crop(box)
    px = list(c.getdata())
    cnt = Counter(px)
    return cnt.most_common(topn)

def compare(path_a, path_b):
    if not os.path.exists(path_a):
        print('FALT A', path_a); return
    A = Image.open(path_a).convert('RGB')
    B = Image.open(path_b).convert('RGB')
    WA, HA = A.size; WB, HB = B.size
    print('A', A.size, 'B', B.size)
    W = min(WA, WB); H = min(HA, HB)
    cuts = [
        ('top_left', (0, 0, W//3, H//3)),
        ('top_mid', (W//3, 0, 2*W//3, H//3)),
        ('top_right', (2*W//3, 0, W, H//3)),
        ('mid_left', (0, H//3, W//3, 2*H//3)),
        ('mid_center', (W//3, H//3, 2*W//3, 2*H//3)),
        ('mid_right', (2*W//3, H//3, W, 2*H//3)),
        ('bot_left', (0, 2*H//3, W//3, H)),
        ('bot_center', (W//3, 2*H//3, 2*W//3, H)),
        ('bot_right', (2*W//3, 2*H//3, W, H)),
    ]
    biggest = []
    for name, box in cuts:
        a = avg_rgb(A, box); b = avg_rgb(B, box)
        da = (abs(a[0]-b[0]), abs(a[1]-b[1]), abs(a[2]-b[2]))
        adiff = sum(da)
        dom_a = dominant(A, box); dom_b = dominant(B, box)
        print(f'{name:12s} A{a} B{b} d{adiff} mA{dom_a[0]} mB{dom_b[0]}')
        if adiff > 70:
            biggest.append((adiff, name, a, b))
    print('\n== diferencias grandes ==')
    for adiff, name, a, b in sorted(biggest, reverse=True):
        print(name, 'A', a, 'B', b, 'd', adiff)
    print('\n== siguiente menor change a probar ==')
    print('Cambio candidato: eliminar el tronco/árbol que aparece a la izquierda del render y que tapa la pared.')
    print('Ubicación: buscar en world.js un addPalm/addOleander/palmera/poste/cable en la zona izquierda del hotel (coordenadas negativas en x/tipo s con sx negativo) y comentar/remover el que interfiera con la vista 250.')
    print('Validación: re-render con la misma cámara (38.9777787,1.5266753, ojo 1.6, heading 250, pitch -8), screenshot a _render_full.png, comparar de nuevo mid_left y top_left con _stv_250_pair.png.')

compare('web/city/_render_full.png', 'web/city/_stv_250_pair.png')
