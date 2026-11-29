"""Sbarra del confine: chiusa e alzata, con la stessa cornice (i pali restano allo stesso posto nel gioco).

La sbarra alzata si ricava dalla sbarra chiusa: il palo a strisce ruota intorno al palo con il perno.
La forcella vuota (le sue punte erano sotto il palo) viene da una seconda immagine.
Immagini fatte con Higgsfield (Nano Banana 2): originali/mondo/sbarra.png e sbarra-forcella.png.

Uso (dalla radice del progetto):
    python3 tools/sbarra_alzata.py
Poi: python3 tools/texture_mondo.py elenco, e cambia ?v=N di texture.js in mondo/index.html.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage

QUI = os.path.dirname(os.path.abspath(__file__))
RADICE = os.path.dirname(QUI)
SRC = os.path.join(RADICE, 'originali', 'mondo', 'sbarra.png')
OUT = os.path.join(RADICE, 'img', 'mondo')
FORCELLA = os.path.join(RADICE, 'originali', 'mondo', 'sbarra-forcella.png')
sys.argv = sys.argv[:1] + [RADICE, SRC, OUT, FORCELLA]
sys.path.insert(0, QUI)
from scontorna_bn import maschera

# 1. Scontorno a piena risoluzione (come tools/texture_mondo.py, oggetto).
im = maschera(SRC)
rgb = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float32)
m = np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1]
ref = np.median(rgb[:8, :8].reshape(-1, 3), axis=0)
k = np.clip(m / max(1.0, min(ref[0], ref[2]) - ref[1]), 0, 1)
a = np.asarray(im).copy()
a[..., 3] = np.where(k > 0.85, 0, a[..., 3])
H, W = a.shape[:2]

# 2. La linea del palo: i pixel rossi delle strisce (#8b1e1e circa).
r, g, b, al = [a[..., i].astype(int) for i in range(4)]
rosso = (r > 90) & (r - g > 45) & (r - b > 45) & (al > 200)
ys, xs = np.nonzero(rosso)
P = np.stack([xs, ys], 1).astype(float)
c = P.mean(0)
_, _, vt = np.linalg.svd(P - c, full_matrices=False)
d = vt[0] / np.linalg.norm(vt[0])
if d[0] > 0: d = -d                       # d punta verso la punta del palo (in basso a sinistra)
t = (P - c) @ d
nrm = np.array([-d[1], d[0]])
spess = np.percentile(np.abs((P - c) @ nrm), 98)
print('spessore palo (metà, px):', round(spess, 1))

# 3. Fascia del palo: pixel opachi vicini alla linea. Il palo con il perno è il pezzo opaco più a destra.
yy, xx = np.mgrid[0:H, 0:W]
Q = np.stack([xx - c[0], yy - c[1]], -1)
lungo = Q @ d
largo = np.abs(Q @ nrm)
opaco = a[..., 3] > 40
fascia = opaco & (largo <= spess * 1.6)
# Estremi del palo lungo la linea.
tp = lungo[fascia]
t_punta, t_coda = tp.max(), tp.min()
# Il perno: dove il palo entra nel palo verticale a destra. Stima: colonna del palo verticale
# = pixel opachi lontani dalla linea, vicino alla coda.
lontano = opaco & (largo > spess * 3)
lab, n = ndimage.label(lontano)
pezzi = sorted([(ndimage.sum(np.ones_like(lab), lab, i), i) for i in range(1, n + 1)], reverse=True)[:2]
centri = [ndimage.center_of_mass(lab == i) for _, i in pezzi]   # (y, x)
destra = max(centri, key=lambda cy: cy[1])
sinistra = min(centri, key=lambda cy: cy[1])
t_perno = (np.array([destra[1], destra[0]]) - c) @ d
perno = c + d * t_perno
print('perno', perno.round(), 'coda', round(t_coda), 'punta', round(t_punta))
# Il palo che ruota: dalla forcella in poi fino al perno, escluse le colonne dei due pali verticali.
pali = ndimage.binary_dilation(np.isin(lab, [i for _, i in pezzi]), iterations=int(spess))
palo = fascia & (lungo > t_perno + spess * 1.2) & ~pali
# La parte del palo dentro la forcella resta? No: la forcella resta vuota, il palo esce tutto.
palo |= fascia & (lungo > t_perno + spess * 1.2) & pali & (largo <= spess * 1.1) & (np.hypot(xx - sinistra[1], yy - sinistra[0]) > spess * 2.5)

strato = np.zeros_like(a); strato[palo] = a[palo]
resto = a.copy(); resto[palo, 3] = 0

# 4. Rotazione: il palo punta in alto, un poco inclinato verso sinistra.
ang_ora = np.degrees(np.arctan2(-d[1], d[0]))      # angolo matematico (y in su) della direzione del palo
ang_dopo = 100.0
rot = ang_dopo - ang_ora
pad = int(t_punta - t_perno) + 40
grande = Image.new('RGBA', (W, H + pad), (0, 0, 0, 0))
grande.paste(Image.fromarray(strato, 'RGBA'), (0, pad))
grande = grande.rotate(rot, resample=Image.BICUBIC, center=(perno[0], perno[1] + pad))
base = Image.new('RGBA', (W, H + pad), (0, 0, 0, 0))
base.paste(Image.fromarray(resto, 'RGBA'), (0, pad))
alzata = Image.alpha_composite(base, grande)

# 4b. La forcella vuota: le punte erano sotto il palo. Si prende la forcella vuota di un'altra immagine
#     (argomento 4, facoltativo), alla stessa larghezza e con la base nello stesso punto.
if len(sys.argv) > 4:
    alt = maschera(sys.argv[4])
    rr = np.asarray(Image.open(sys.argv[4]).convert('RGB')).astype(np.float32)
    mm = np.minimum(rr[..., 0], rr[..., 2]) - rr[..., 1]
    rf = np.median(rr[:8, :8].reshape(-1, 3), axis=0)
    kk = np.clip(mm / max(1.0, min(rf[0], rf[2]) - rf[1]), 0, 1)
    b2 = np.asarray(alt).copy(); b2[..., 3] = np.where(kk > 0.85, 0, b2[..., 3])
    l2, n2 = ndimage.label(b2[..., 3] > 40)
    grandi = [i for i in range(1, n2 + 1) if (l2 == i).sum() > 2000]
    fi = min(grandi, key=lambda i: ndimage.center_of_mass(l2 == i)[1])   # il pezzo più a sinistra
    sl = ndimage.find_objects((l2 == fi).astype(int))[0]
    forca = b2[sl].copy(); forca[(l2[sl] != fi), 3] = 0
    # Forcella vecchia: il pezzo opaco a sinistra (sotto il palo), con un margine.
    fv = (lab == min(pezzi, key=lambda p: ndimage.center_of_mass(lab == p[1])[1])[1])
    sy, sx = ndimage.find_objects(fv.astype(int))[0]
    # Altezza della forcella vecchia: dalla base alla cima delle punte (le punte sporgono sopra il palo).
    x0, x1 = sx.start - int(spess), sx.stop + int(spess)
    sopra = opaco & ~fascia
    sopra[:, :max(0, x0)] = False; sopra[:, x1:] = False
    sopra[sy.stop:, :] = False
    righe_s = np.nonzero(sopra.any(1))[0]
    righe_s = righe_s[righe_s > sy.start - 4 * spess]
    cima = righe_s.min() if len(righe_s) else sy.start
    alt_vecchia = sy.stop - cima
    alt_nuova = forca.shape[0]
    fattore = alt_vecchia / max(1, alt_nuova)
    fimg = Image.fromarray(forca, 'RGBA')
    fimg = fimg.resize((max(1, round(fimg.width * fattore)), max(1, round(fimg.height * fattore))), Image.LANCZOS)
    # Cancella la forcella vecchia e i resti intorno, poi incolla la nuova con la base allo stesso punto.
    av = np.asarray(alzata).copy()
    zona = ndimage.binary_dilation(fv, iterations=int(spess * 2.2))
    zona_p = np.zeros_like(av[..., 3], dtype=bool); zona_p[pad:, :] = zona
    av[zona_p, 3] = 0
    alzata = Image.fromarray(av, 'RGBA')
    cx = (sx.start + sx.stop) / 2; base_y = sy.stop + pad
    alzata.alpha_composite(fimg, (round(cx - fimg.width / 2), round(base_y - fimg.height)))
    print('forcella: fattore', round(fattore, 3))

# 4c. Via i resti sottili e i pezzetti staccati.
av = np.asarray(alzata).copy()
l3, n3 = ndimage.label(av[..., 3] > 40)
dim = ndimage.sum(np.ones_like(l3), l3, range(1, n3 + 1))
tieni = [i + 1 for i, s in enumerate(dim) if s > 0.02 * dim.max()]
tenere = ndimage.binary_dilation(np.isin(l3, tieni), iterations=2)
aperto = ndimage.binary_opening(av[..., 3] > 40, iterations=3)
av[..., 3] = np.where(tenere & ndimage.binary_dilation(aperto, iterations=3), av[..., 3], 0)
alzata = Image.fromarray(av, 'RGBA')
chiusa = Image.new('RGBA', (W, H + pad), (0, 0, 0, 0))
chiusa.paste(Image.fromarray(a, 'RGBA'), (0, pad))

# 5. Stessa cornice per le due immagini: così nel gioco i pali restano allo stesso posto.
box = Image.alpha_composite(chiusa, alzata).getbbox()
os.makedirs(OUT, exist_ok=True)
for nome, img in [('sbarra', chiusa), ('sbarra-alzata', alzata)]:
    x = img.crop(box)
    x = x.resize((384, round(x.height * 384 / x.width)), Image.LANCZOS)
    x.save(os.path.join(OUT, f'oggetto-{nome}.webp'), 'WEBP', quality=85, method=6)
    print(nome, x.size)
