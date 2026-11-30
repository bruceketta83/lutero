"""Prepara texture e immagini per «Il mondo» (mondo/) e aggiorna mondo/texture.js.

Uso:
  python3 tools/texture_mondo.py suolo ciottoli originali/mondo/ciottoli.png
  python3 tools/texture_mondo.py muro intonaco originali/mondo/intonaco.png
  python3 tools/texture_mondo.py tetto tegole originali/mondo/tegole.png
  python3 tools/texture_mondo.py oggetto pozzo originali/mondo/pozzo.png
  python3 tools/texture_mondo.py abitante kunz originali/personaggi/kunz.jpg
  python3 tools/texture_mondo.py elenco          (riscrive solo mondo/texture.js)
  python3 tools/texture_mondo.py suolo terra originali/mondo/terra.jpg --scurisci 30
                                                 (più scura di 30 livelli di grigio, su 255)

Texture (suolo, muro, tetto):
  1. taglia al quadrato centrale e porta a 512 × 512;
  2. toglie il colore (bianco e nero, GRAFICA.md);
  3. allarga i grigi e controlla la luminosità;
  4. rende la texture ripetibile: i bordi destro/sinistro e alto/basso si uniscono senza righe.
Oggetti: toglie il fondo magenta (come tools/scontorna_bn.py), ritaglia, larghezza 384 px.
Abitanti: come gli altri personaggi (tools/scontorna_bn.py), in img/chars/<nome>.webp.
"""
import os
import re
import sys
import numpy as np
from PIL import Image, ImageOps

QUI = os.path.dirname(os.path.abspath(__file__))
RADICE = os.path.dirname(QUI)
sys.path.insert(0, QUI)

NOMI = {
    'suolo': ['ciottoli', 'terra', 'erba', 'campo', 'legno', 'pietra'],
    'muro': ['pietra', 'scuro', 'intonaco', 'mura'],
    'tetto': ['tegole', 'ardesia', 'paglia', 'scandole'],
    'oggetto': ['torchio', 'casse', 'tavolo-mazzi', 'stendino', 'lampada', 'risme', 'botte', 'cesto', 'pozzo',
                'bancarella', 'bacheca', 'albero', 'legna', 'panca', 'scaffale', 'scrittoio', 'tavolino-candela',
                'leggio', 'scaffale-reliquie', 'croce-argento', 'candelabro', 'teca', 'scrigno', 'tavolo-libro',
                'libro-grande', 'croce-vaso', 'carro', 'casotto', 'torre', 'palco', 'croce-grande', 'stendardo',
                'cassa-offerte', 'cartello', 'libro', 'sbarra', 'sbarra-alzata',
                # Capitolo 2 (Lipsia, 1519)
                'cattedra-martino', 'cattedra-giorgio', 'tavolo-notai', 'banchi', 'seggio', 'carro-rotto',
                'bancarella-libri', 'drappo',
                'cartello-incrocio'],
}
# Personaggi della storia (js/stanze.js) preparati come gli abitanti: stessa tela 560 × 720.
PERSONAGGI_STORIA = ['portinaio-erfurt',
                     # Capitolo 2 (Lipsia, 1519)
                     'eck', 'karlstadt', 'melantone', 'duca-giorgio', 'mosellano', 'kaspar', 'notaio',
                     'studente-wittenberg', 'studente-wittenberg-2', 'studente-lipsia', 'venditore-fogli']
GRUPPI = {'suolo': 'suoli', 'muro': 'muri', 'tetto': 'tetti', 'oggetto': 'oggetti'}
LATO = 512


def ripetibile(a):
    """Unisce la texture con sé stessa spostata di mezzo lato: al bordo resta solo la copia spostata."""
    n = a.shape[0]
    spostata = np.roll(np.roll(a, n // 2, axis=0), n // 2, axis=1)
    t = np.linspace(0, 1, n)
    w1 = 1 - np.abs(2 * t - 1)                    # 0 al bordo, 1 al centro
    w = np.outer(w1, w1) ** 0.6
    return a * w + spostata * (1 - w)


def texture(tipo, nome, src, scurisci=0):
    im = Image.open(src).convert('L')
    lato = min(im.size)
    im = im.crop(((im.width - lato) // 2, (im.height - lato) // 2, (im.width + lato) // 2, (im.height + lato) // 2))
    im = im.resize((LATO, LATO), Image.LANCZOS)
    im = ImageOps.autocontrast(im, cutoff=1)
    a = ripetibile(np.asarray(im).astype(np.float32))
    media = a.mean()
    # Un suolo troppo scuro nasconde le persone; uno troppo chiaro abbaglia sotto il buio.
    obiettivo = {'suolo': (95, 175), 'muro': (80, 200), 'tetto': (40, 120)}[tipo]
    if (tipo, nome) == ('muro', 'scuro'):
        obiettivo = (30, 90)   # il Convento Nero resta scuro
    if not obiettivo[0] <= media <= obiettivo[1]:
        corr = np.clip(media, *obiettivo) - media
        a = a + corr
        print(f'  luminosità media {media:.0f}: corretta di {corr:+.0f} (valori buoni {obiettivo[0]}–{obiettivo[1]})')
    if scurisci:
        a = a - scurisci
        print(f'  più scura di {scurisci} (luminosità media {a.mean():.0f})')
    out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'L').convert('RGB')
    dst = os.path.join(RADICE, 'img', 'mondo', f'{tipo}-{nome}.webp')
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    out.save(dst, 'WEBP', quality=82, method=6)
    print(f'  → {os.path.relpath(dst, RADICE)} ({os.path.getsize(dst) // 1024} KB)')


def oggetto(nome, src, un_pezzo=False):
    from scontorna_bn import maschera
    im = maschera(src)
    # Negli oggetti il fondo magenta resta anche chiuso tra le parti (tra i pali, sotto il telo):
    # anche lì diventa trasparente.
    rgb = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
    m = np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1]
    ref = np.median(rgb[:8, :8].reshape(-1, 3), axis=0)
    k = np.clip(m / max(1.0, min(ref[0], ref[2]) - ref[1]), 0, 1)
    a = np.asarray(im).copy()
    a[..., 3] = np.where(k > 0.85, 0, a[..., 3])
    im = Image.fromarray(a, 'RGBA')
    box = im.getbbox()
    if un_pezzo:
        # Tiene solo il pezzo più grande: toglie le «ombre» staccate che a volte il modello aggiunge.
        from scipy import ndimage
        a = np.asarray(im).copy()
        lab, n = ndimage.label(a[..., 3] > 40)
        if n > 1:
            grande = 1 + int(np.argmax(ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))))
            vicino = ndimage.binary_dilation(lab == grande, iterations=3)
            a[..., 3] = np.where(vicino, a[..., 3], 0)
            im = Image.fromarray(a, 'RGBA')
            box = im.getbbox()
    im = im.crop(box)
    w = 384
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    dst = os.path.join(RADICE, 'img', 'mondo', f'oggetto-{nome}.webp')
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, 'WEBP', quality=85, method=6)
    print(f'  → {os.path.relpath(dst, RADICE)} ({im.width} × {im.height})')


def abitante(nome, src):
    from scontorna_bn import scontorna
    dst = os.path.join(RADICE, 'img', 'chars', f'{nome}.webp')
    scontorna([src], [dst])
    # Stessa tela degli altri personaggi (GRAFICA.md, sezione 4): 560 × 720, figura alta 700,
    # piedi a 716, figura al centro. Così il gioco la mette alla stessa scala.
    fig = Image.open(dst).convert('RGBA')
    fig = fig.crop(fig.getbbox())
    fig = fig.resize((round(fig.width * 700 / fig.height), 700), Image.LANCZOS)
    tela = Image.new('RGBA', (560, 720), (0, 0, 0, 0))
    tela.paste(fig, ((560 - fig.width) // 2, 716 - 700), fig)
    tela.save(dst, 'WEBP', quality=88, method=6)
    print(f'  → {os.path.relpath(dst, RADICE)}')


def ids_abitanti():
    testo = open(os.path.join(RADICE, 'mondo', 'abitanti.js'), encoding='utf-8').read()
    return re.findall(r"\{\s*id: '([a-z0-9-]+)', nome:", testo)


def elenco():
    """Riscrive mondo/texture.js con i file che esistono davvero."""
    cartella = os.path.join(RADICE, 'img', 'mondo')
    file = set(os.listdir(cartella)) if os.path.isdir(cartella) else set()
    gruppi = {g: [n for n in NOMI[t] if f'{t}-{n}.webp' in file] for t, g in GRUPPI.items()}
    chars = set(os.listdir(os.path.join(RADICE, 'img', 'chars')))
    gruppi['abitanti'] = [i for i in ids_abitanti() if f'{i}.webp' in chars]
    righe = ',\n'.join(f"  {g}: [{', '.join(repr(n) for n in v)}]" for g, v in gruppi.items())
    js = ("/* Texture e immagini del mondo fatte con Gemini.\n"
          "   NON modificare a mano: lo scrive tools/texture_mondo.py.\n"
          "   Ogni nome qui ha un file in ../img/mondo/ (abitanti: in ../img/chars/). */\n"
          f"const TEXTURE = {{\n{righe},\n}};\n")
    open(os.path.join(RADICE, 'mondo', 'texture.js'), 'w', encoding='utf-8').write(js)
    print('mondo/texture.js aggiornato:', {g: len(v) for g, v in gruppi.items()})
    print('Ricorda: cambia ?v=N di texture.js in mondo/index.html.')


def main(args):
    if args[:1] == ['elenco']:
        elenco()
        return
    scurisci = 0
    un_pezzo = '--un-pezzo' in args
    args = [a for a in args if a != '--un-pezzo']
    if '--scurisci' in args:
        i = args.index('--scurisci')
        scurisci = int(args[i + 1])
        args = args[:i] + args[i + 2:]
    if len(args) != 3:
        print(__doc__)
        sys.exit(1)
    tipo, nome, src = args
    if tipo == 'abitante':
        validi = ids_abitanti() + PERSONAGGI_STORIA
        if nome not in validi:
            sys.exit(f'Abitante sconosciuto: {nome}. Nomi validi: {", ".join(validi)}')
        abitante(nome, src)
    elif tipo in NOMI:
        if nome not in NOMI[tipo]:
            sys.exit(f'Nome sconosciuto per {tipo}: {nome}. Nomi validi: {", ".join(NOMI[tipo])}')
        print(f'{tipo} {nome}: {src}')
        oggetto(nome, src, un_pezzo) if tipo == 'oggetto' else texture(tipo, nome, src, scurisci)
    else:
        sys.exit(f'Tipo sconosciuto: {tipo}. Tipi validi: suolo, muro, tetto, oggetto, abitante, elenco')
    elenco()


if __name__ == '__main__':
    main(sys.argv[1:])
