"""Camminata di un personaggio da un video (camminata sul posto, fondo magenta).

Uso (dalla radice del progetto):
    python3 tools/camminata_video.py NOME video.mp4 [--ciclo INIZIO LUNGHEZZA]

1. Estrae i fotogrammi del video (ffmpeg).
2. Cerca il ciclo completo (due passi): il tratto in cui l'ultimo fotogramma è più simile al primo.
   Con --ciclo si sceglie a mano (fotogramma di inizio e lunghezza in fotogrammi).
3. Prende 8 fotogrammi a distanza uguale nel ciclo, li scontorna (fondo magenta) e li mette
   sulla tela dei personaggi (560 × 720), TUTTI ALLA STESSA SCALA: il su e giù del corpo resta
   quello del video (GRAFICA.md, «Camminata da un video»).
4. Salva img/chars/NOME-cammina-1.webp … NOME-cammina-8.webp e un'anteprima animata
   originali/anteprime/NOME-camminata.gif.
"""
import os
import subprocess
import sys
import tempfile
import numpy as np
from PIL import Image

QUI = os.path.dirname(os.path.abspath(__file__))
RADICE = os.path.dirname(QUI)
sys.path.insert(0, QUI)
from scontorna_bn import maschera  # noqa: E402

POSE = 8
TELA, ALTO, PIEDI = (560, 720), 700, 716


def fotogrammi(video, cartella):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', video, os.path.join(cartella, 'f%04d.png')], check=True)
    return sorted(os.path.join(cartella, f) for f in os.listdir(cartella) if f.endswith('.png'))


def piccolo(path):
    im = Image.open(path).convert('L').resize((96, 128))
    return np.asarray(im, dtype=np.float32) / 255


def cerca_ciclo(files, minimo=16, massimo=70):
    """Inizio e lunghezza del ciclo: il primo e l'ultimo fotogramma devono essere quasi uguali,
    e a metà ciclo la figura deve essere diversa (non un tratto fermo)."""
    v = [piccolo(f) for f in files]
    n = len(v)
    meglio = None
    for s in range(0, n - minimo):
        for L in range(minimo, min(massimo, n - 1 - s) + 1):
            uguale = np.mean(np.abs(v[s] - v[s + L]))
            meta = np.mean(np.abs(v[s] - v[s + L // 2]))
            if meta < 0.01:
                continue
            punteggio = uguale / meta
            if meglio is None or punteggio < meglio[0]:
                meglio = (punteggio, s, L)
    return meglio[1], meglio[2]


def pulisci(im, src, quota=0.05):
    """Toglie il magenta chiuso tra le gambe, il magenta scurito dalla compressione del video
    e i pezzetti staccati (macchie del fondo vicino ai piedi)."""
    from scipy import ndimage
    a = np.asarray(im).copy()
    # Il disegno è solo bianco, nero e grigio: nel fotogramma originale, un pixel che tende al
    # magenta (anche scuro) è fondo, anche se chiuso tra le gambe.
    rgb = np.asarray(Image.open(src).convert('RGB')).astype(int)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    tinta = (np.minimum(r, b) - g) / np.maximum(1, np.maximum(r, b))
    a[..., 3] = np.where((tinta > 0.45) & (np.minimum(r, b) - g > 12), 0, a[..., 3])
    lab, n = ndimage.label(a[..., 3] > 40)
    if n <= 1:
        return im
    dim = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
    tieni = [i + 1 for i, d in enumerate(dim) if d >= quota * dim.max()]
    vicino = ndimage.binary_dilation(np.isin(lab, tieni), iterations=2)
    a[..., 3] = np.where(vicino, a[..., 3], 0)
    # Zona dei piedi (ultimo 14% della figura): via i tratti sottili dell'ombra disegnata a terra.
    # Restano le parti piene (scarpe, gambe) e i loro bordi.
    pieno = a[..., 3] > 40
    righe = np.nonzero(pieno.any(1))[0]
    if len(righe):
        y0 = righe[-1] - int(0.14 * (righe[-1] - righe[0]))
        solido = ndimage.binary_opening(pieno, iterations=4)
        tenere = ndimage.binary_dilation(solido, iterations=5)
        zona = np.zeros_like(pieno); zona[y0:, :] = True
        a[..., 3] = np.where(zona & ~tenere, 0, a[..., 3])
    return Image.fromarray(a, 'RGBA')


def main(args):
    if len(args) < 2:
        sys.exit(__doc__)
    nome, video = args[0], args[1]
    with tempfile.TemporaryDirectory() as tmp:
        files = fotogrammi(video, tmp)
        if '--ciclo' in args:
            i = args.index('--ciclo')
            s, L = int(args[i + 1]), int(args[i + 2])
        else:
            s, L = cerca_ciclo(files)
        scelti = [s + round(k * L / POSE) for k in range(POSE)]
        print(f'{len(files)} fotogrammi; ciclo da {s} lungo {L}; pose dai fotogrammi {scelti}')
        figure = []
        for k in scelti:
            im = pulisci(maschera(files[k]), files[k])
            figure.append(im.crop(im.getbbox()) if im.getbbox() else im)
            figure[-1].bbox = im.getbbox()
        # Stessa scala per tutte: l'altezza media della figura diventa 700.
        alt_media = np.median([f.height for f in figure])
        k = ALTO / alt_media
        # Stessa posizione: un unico riquadro per tutte le pose, piedi a 716, centro a metà tela.
        x0 = min(f.bbox[0] for f in figure); x1 = max(f.bbox[2] for f in figure)
        y1 = max(f.bbox[3] for f in figure)
        cx = (x0 + x1) / 2
        uscite = []
        for i, f in enumerate(figure, 1):
            g = f.resize((max(1, round(f.width * k)), max(1, round(f.height * k))), Image.LANCZOS)
            tela = Image.new('RGBA', TELA, (0, 0, 0, 0))
            px = round(TELA[0] / 2 + (f.bbox[0] - cx) * k)
            py = round(PIEDI - (y1 - f.bbox[1]) * k)
            tela.paste(g, (px, py), g)
            dst = os.path.join(RADICE, 'img', 'chars', f'{nome}-cammina-{i}.webp')
            tela.save(dst, 'WEBP', quality=90, method=6)
            uscite.append(tela)
            print('  →', os.path.relpath(dst, RADICE))
        prev = os.path.join(RADICE, 'originali', 'anteprime')
        os.makedirs(prev, exist_ok=True)
        fondo = Image.new('RGBA', TELA, (210, 202, 186, 255))
        frames = [Image.alpha_composite(fondo, t).convert('P', palette=Image.ADAPTIVE) for t in uscite]
        gif = os.path.join(prev, f'{nome}-camminata.gif')
        frames[0].save(gif, save_all=True, append_images=frames[1:], duration=150, loop=0)
        print('  →', os.path.relpath(gif, RADICE))


if __name__ == '__main__':
    main(sys.argv[1:])
