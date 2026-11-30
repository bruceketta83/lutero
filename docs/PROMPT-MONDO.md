# Prompt per le texture e le immagini del «Mondo» (Gemini)

Immagini per la versione in stile gioco di ruolo online (`mondo/`). Leggi prima [GRAFICA.md](../GRAFICA.md).
Ogni immagine che manca resta disegnata nel codice: puoi aggiungerle una alla volta.

## Come usare i prompt

1. Apri una chat nuova per ogni immagine.
2. Allega come riferimento di stile `originali/sfondi/tipografia.jpg`.
3. Dalla seconda texture in poi, allega anche la prima texture riuscita.
4. Incolla il blocco di stile giusto, poi il prompt dell'immagine.
5. Scarica in PNG alla massima risoluzione.
6. Salva il file in `originali/mondo/` con il nome indicato.
7. Esegui il comando indicato sotto il prompt.
8. Cambia `?v=N` di `texture.js` in `mondo/index.html`.
9. Apri `mondo/` e controlla il risultato da vicino e da lontano.

Inizia da queste 3 texture, che coprono gran parte della mappa: **ciottoli**, **intonaco**, **tegole**.

## Blocco di stile: texture (suoli, muri, tetti)

```
Seamless tileable texture, seen perfectly from above (flat, orthographic, no
perspective, no horizon, no vanishing point). Black and white ink illustration:
dense cross-hatching, pen linework, soft grey ink wash, the look of an old
engraving printed on paper. Germany, early 16th century.
Even lighting over the whole image: no strong shadow on one side, no vignette,
no bright spot in the centre. Same density of detail everywhere, so the texture
can repeat without visible seams or patterns.
NO colour at all, only black, white and grey. No text, no letters, no numbers,
no watermark, no frame, no objects, no people, no animals.
Square image, 2048 x 2048 pixels.
```

## Blocco di stile: oggetti

```
Black and white ink illustration of a single object for a 2D isometric game,
seen from above at a 3/4 angle (camera about 30 degrees above the ground,
object turned 45 degrees, like classic isometric games). Dense cross-hatching,
heavy black shadows, detailed realistic pen linework. Germany, early 16th century.
The object stands alone in the centre, whole, nothing cut off at the edges.
Solid flat magenta background (#FF00FF), no shadow on the background, no floor.
Do NOT use magenta or pink anywhere in the object.
NO colour at all, only black, white and grey, unless a colour is listed below.
No text, no letters, no watermark, no frame, no people.
Square image, 2048 x 2048 pixels.
```

## Suoli

**1. `ciottoli.png` — Ciottoli della piazza**
```
Old cobblestone pavement of a medieval town square: rounded river stones of
different sizes, packed tightly, with dark mud and grit in the gaps. A few
stones are cracked or missing. Worn and uneven.
```
`python3 tools/texture_mondo.py suolo ciottoli originali/mondo/ciottoli.png`

**2. `terra.png` — Strada di terra**
```
Muddy dirt road: packed earth with cart ruts, small stones, footprints,
a few small puddles drawn with fine ink lines. Wet and dark.
```
`python3 tools/texture_mondo.py suolo terra originali/mondo/terra.png`

**3. `erba.png` — Erba rada**
```
Short, sparse, trampled grass on cold ground, early spring. Small tufts,
bare patches of earth, a few dry leaves and small stones.
```
`python3 tools/texture_mondo.py suolo erba originali/mondo/erba.png`

**4. `campo.png` — Campo arato**
```
Ploughed field in late winter: straight parallel furrows of dark earth,
clods of soil, a few old stalks. The furrows run straight across the image.
```
`python3 tools/texture_mondo.py suolo campo originali/mondo/campo.png`

**5. `legno.png` — Pavimento di assi**
```
Old wooden floor of a workshop: long planks running straight across the
image, wood grain, knots, nail heads, ink stains and scratches.
```
`python3 tools/texture_mondo.py suolo legno originali/mondo/legno.png`

**6. `pietra.png` — Pavimento di lastre di pietra**
```
Floor of a Gothic church: large square stone slabs, worn smooth in places,
thin dark joints, small cracks, faint dust.
```
`python3 tools/texture_mondo.py suolo pietra originali/mondo/pietra.png`

## Muri

Una texture copre una casella di larghezza e tutta l'altezza del muro.

**7. `intonaco.png` — Intonaco delle case a graticcio**
```
Rough lime plaster wall, off-white, with cracks, stains, damp marks at the
bottom and small patches where the plaster has fallen and shows bricks.
No wooden beams: only the plaster.
```
`python3 tools/texture_mondo.py muro intonaco originali/mondo/intonaco.png`

Le travi scure del graticcio restano disegnate nel codice, sopra l'intonaco.

**8. `pietra-muro.png` — Muro di pietra**
```
Wall of rough cut stone blocks laid in regular horizontal courses, thick
mortar joints, weathered edges, moss in some joints.
```
`python3 tools/texture_mondo.py muro pietra originali/mondo/pietra-muro.png`

**9. `scuro.png` — Muro del Convento Nero**
```
Wall of very dark, old stone blocks, almost black, soot-stained, with
irregular courses and deep shadows in the joints.
```
`python3 tools/texture_mondo.py muro scuro originali/mondo/scuro.png`

**10. `mura.png` — Mura della città**
```
Massive town wall of large irregular field stones and rubble, thick mortar,
weathered and cracked, a few small plants growing in the gaps.
```
`python3 tools/texture_mondo.py muro mura originali/mondo/mura.png`

## Tetti

**11. `tegole.png` — Tegole**
```
Roof of old clay tiles seen from above, in straight overlapping rows that run
straight across the image. Some tiles broken or moss-covered.
```
`python3 tools/texture_mondo.py tetto tegole originali/mondo/tegole.png`

**12. `ardesia.png` — Ardesia**
```
Roof of dark slate shingles seen from above, in straight overlapping rows
that run straight across the image. Some shingles cracked or slightly shifted.
```
`python3 tools/texture_mondo.py tetto ardesia originali/mondo/ardesia.png`

**13. `paglia.png` — Paglia**
```
Thatched roof seen from above: thick straw bundles in straight rows that run
straight across the image, rough and uneven, a little darker and rotten in places.
```
`python3 tools/texture_mondo.py tetto paglia originali/mondo/paglia.png`

**13b. `scandole.png` — Scandole di legno** (case povere, vedi GRAFICA.md, sezione 8)
```
Roof of split wooden shingles seen from above, in straight overlapping rows that
run straight across the image. Grey weathered wood, some shingles cracked,
curled or missing, a little moss.
```
`python3 tools/texture_mondo.py tetto scandole originali/mondo/scandole.png`

## Oggetti

L'immagine poggia sull'angolo davanti della sua base. Disegna l'oggetto intero, ruotato di 45°.

**14. `torchio.png` — Il torchio** (base 2 × 2 caselle)
```
A heavy wooden printing press of the early 1500s: two tall upright posts,
a crossbeam, a big wooden screw with a long lever, the flat platen and the
bed with an inked forme of metal type.
```
`python3 tools/texture_mondo.py oggetto torchio originali/mondo/torchio.png`

**15. `pozzo.png` — Il pozzo** (1 × 1)
```
A round stone well of a town square, with two wooden posts, a small pointed
wooden roof, a rope and a wooden bucket.
```
`python3 tools/texture_mondo.py oggetto pozzo originali/mondo/pozzo.png`

**16. `bancarella.png` — La bancarella** (1 × 2)
```
A simple wooden market stall with a table, four poles and a cloth awning with
wide grey and white stripes. A few baskets and round cheeses on the table.
```
`python3 tools/texture_mondo.py oggetto bancarella originali/mondo/bancarella.png`

**17. `carro.png` — Il carro di Hans** (2 × 1)
```
A two-wheeled wooden farm cart with high spoked wheels caked with mud,
two shafts for a horse, a little straw and a rolled blanket on the bed.
No horse.
```
`python3 tools/texture_mondo.py oggetto carro originali/mondo/carro.png`

**18. `croce-grande.png` — La croce di Jüterbog** (1 × 1)
```
A very tall, plain wooden cross planted in the ground on a small wooden base.
On it hangs a shield with the papal coat of arms: two crossed keys under a
papal tiara. The ONLY colour: the shield is deep dark red (#8b1e1e), the keys
are off-white.
```
`python3 tools/texture_mondo.py oggetto croce-grande originali/mondo/croce-grande.png`

**19. `cassa-offerte.png` — La cassa delle offerte** (1 × 1)
```
A heavy wooden chest bound with thick iron bands, with two iron padlocks and
a slot in the lid for coins.
```
`python3 tools/texture_mondo.py oggetto cassa-offerte originali/mondo/cassa-offerte.png`

Altri nomi validi per gli oggetti: `casse`, `scaffale`, `scrittoio`, `leggio`, `bacheca`, `botte`, `legna`, `palco`, `casotto`, `torre`, `teca`, `scrigno`, `stendardo` (vedi `tools/texture_mondo.py`).

## Oggetti ancora disegnati nel codice

Stesso **blocco di stile degli oggetti**. Fra parentesi la base sulla mappa (caselle lungo x × lungo y): disegna l'oggetto ruotato di 45°, con il lato lungo da in alto a sinistra a in basso a destra.

✅ = immagine già nel gioco (originale in `originali/mondo/`). Senza ✅: ancora disegnato nel codice. Restano nel codice anche `folla` e `albero-corvi` (si muovono), la `torre` e i segni piatti a terra (`neve`, `foglie`, `fango`, `libro`).

| File | Dove | Descrizione per il prompt |
| :--- | :--- | :--- |
| ✅ `casse.png` (2 × 1) | Tipografia | A tall wooden type case cabinet of a 16th-century printing shop: many small shallow drawers in a grid, a sloped top with open compartments full of tiny metal letters. |
| ✅ `tavolo-mazzi.png` (1 × 1) | Tipografia | A small sturdy wooden table with two leather ink balls on wooden handles and a flat stone slab smeared with black ink. |
| ✅ `stendino.png` (2 × 1) | Tipografia | Two wooden poles with a cord between them, printed paper sheets hanging to dry on the cord. |
| ✅ `lampada.png` (1 × 1) | Tipografia | A small wooden stool with a simple iron oil lamp on it, a small flame, a little smoke. |
| ✅ `risme.png` (1 × 1) | Tipografia | A stack of paper reams wrapped in coarse paper and tied with string, on a low wooden pallet. |
| ✅ `botte.png` (1 × 1) | Tipografia, mercato | A wooden barrel with iron hoops, slightly worn. |
| ✅ `cesto.png` (1 × 1) | Mercato | A round wicker basket with a few apples and a cloth. |
| ✅ `bacheca.png` (1 × 1) | Mercato | A wooden notice board on two posts, with a small roof. Several blank paper notices nailed on it; one notice has a small deep red wax seal (#8b1e1e). |
| ✅ `albero.png` (1 × 1) | Cortile, piazze | A bare, leafless old tree in early spring, twisted branches, thick trunk. |
| ✅ `legna.png` (1 × 1) | Cortile del convento | A neat pile of split firewood logs, the cut ends facing the viewer. |
| ✅ `panca.png` (1 × 1) | Cortile del convento | A simple long wooden bench, worn smooth. |
| ✅ `scaffale.png` (1 × 1) | Cella | A tall narrow wooden bookshelf full of old leather-bound books and a few rolled papers. |
| ✅ `scrittoio.png` (1 × 1) | Cella | A small wooden writing desk with papers covered in handwriting, an inkwell and a goose quill. |
| ✅ `tavolino-candela.png` (1 × 1) | Cella | A small wooden stool with a short tallow candle in an iron holder, a small flame. |
| ✅ `leggio.png` (1 × 1) | Cella | A wooden lectern on a single post, with a large open Bible on it. |
| ✅ `scaffale-reliquie.png` (2 × 1) | Sala delle reliquie | A wooden shelf with many small silver and wooden reliquary boxes, some decorated with crosses. |
| ✅ `croce-argento.png` (1 × 1) | Sala delle reliquie | A silver processional cross on a small wooden stand. |
| ✅ `candelabro.png` (1 × 1) | Sala delle reliquie | A tall iron floor candelabrum with three lit beeswax candles. |
| ✅ `teca.png` (1 × 1) | Sala delle reliquie | A small glass reliquary case on a stone pedestal, a tiny wrapped bone inside, seen through the glass. |
| ✅ `scrigno.png` (1 × 1) | Sala delle reliquie | A small ornate wooden chest with carved saints and metal corners, closed with a padlock. |
| ✅ `tavolo-libro.png` (1 × 1) | Sala delle reliquie | A small table with a large open printed book showing woodcut pictures of relics. |
| ✅ `libro-grande.png` (1 × 1) | Sala delle reliquie | A low table with a huge closed book with metal corners and a small wooden cross on top. |
| ✅ `croce-vaso.png` (1 × 1) | Sala delle reliquie | A small table with a tall silver cross and a metal vase. |
| ✅ `stendardo.png` (1 × 1) | Jüterbog | A wooden pole with a hanging banner. The ONLY colour: the banner is deep dark red (#8b1e1e) with two crossed off-white keys. |
| ✅ `casotto.png` (2 × 2) | Confine | A small wooden guard hut at a border post: plank walls, a small door, a pyramid roof of wooden shingles. |
| ✅ `cartello.png` (1 × 1) | Prologo, strada per Erfurt | A simple wooden signpost on a country road in Germany, 1505: one rough wooden post and one arrow-shaped plank on top. The arrow points to the LOWER RIGHT. Weathered wood, wet from the rain, a little mud at the base. No letters and no text on the plank. |
| ✅ `cartello-incrocio.png` (1 × 1) | L'incrocio fuori dalle città (dopo i capitoli) | Fatto con Higgsfield (nano_banana_2, 2:3, senza immagine di riferimento). A wooden crossroads signpost, Germany, early 16th century: one rough vertical post about 1.8 m tall; near the top FOUR plain arrow-shaped planks, about 60 cm each, pointing left, right, toward the viewer and away from the viewer. Weathered wood, iron nails, grass and mud at the base. Planks blank: no letters, no text. Solid magenta background. |

Comando per ogni oggetto: `python3 tools/texture_mondo.py oggetto NOME originali/mondo/NOME.png`

Restano nel codice, perché si muovono: la sbarra del confine (si alza) e l'albero con i corvi (i corvi volano).

## Abitanti nuovi

Stesso formato dei personaggi della storia: verticale 2:3, figura intera, fondo magenta. Usa il blocco di stile di [PROMPT-PERSONAGGI.md](PROMPT-PERSONAGGI.md).

| File | Abitante | Descrizione per il prompt |
| :--- | :--- | :--- |
| `kunz.png` | Kunz il mercante | Cloth merchant, about 45, plump, fur-trimmed wool coat, flat cap, a roll of cloth under one arm. |
| `ulrich.png` | Ulrich la guardia | Town gate guard, about 35, padded jacket, simple iron kettle helmet, holding a long spear. |
| `peter.png` | Peter lo studente | University student, about 19, thin, long dark gown, small cap, a book held to his chest. |
| `margarethe.png` | Margarethe la pellegrina | Old pilgrim woman, about 65, plain grey dress, white linen headscarf, walking staff, worn shoes. |
| `scrivano.png` | Lo scrivano della cassa | Clerk, about 50, dark robe, black skullcap, an open ledger and a quill in his hands. |
| `gregor.png` | Gregor il contadino | Peasant, about 40, rough tunic with a hood, muddy boots, hands clasped, worried face. |

`python3 tools/texture_mondo.py abitante kunz originali/mondo/kunz.png`

## Comparse (abitanti che non parlano della storia)

Stesso formato degli altri personaggi: blocco di stile comune di [PROMPT-PERSONAGGI.md](PROMPT-PERSONAGGI.md), verticale 2:3, fondo magenta, il personaggio guarda a DESTRA. Persone povere e normali del 1517: vestiti di lana grezza, rattoppati, colori spenti (nel disegno: solo grigi).

| File | Dove | Descrizione per il prompt |
| :--- | :--- | :--- |
| `pellegrino-1.png` | Mercato, parte per Jüterbog | Pilgrim, about 40, thin, long hooded travelling cloak, a wooden staff, a small bundle on his back, a scallop shell on his hat brim, muddy shoes. Walking pose, eager face. |
| `pellegrina-2.png` | Mercato, parte per Jüterbog | Peasant woman, about 35, white linen headscarf, long dark wool dress, apron, a basket with bread on her arm. Walking pose, hopeful face. |
| `folla-1.png` | Folla di Jüterbog | Widow, about 50, black shawl over a white linen wimple, hands joined in prayer, worried face looking up. |
| `folla-2.png` | Folla di Jüterbog | Craftsman, about 35, felt cap, short tunic, leather apron of a cobbler, a coin held between two fingers, doubtful face. |
| `folla-3.png` | Folla di Jüterbog | Old man, about 70, bent back, hood, long patched coat, leaning on a crooked stick, tired face. |
| `folla-4.png` | Folla di Jüterbog | Young mother, about 25, headscarf, plain dress, holding a small child (about 3) on her hip. The child wears a simple wool smock. |
| `folla-5.png` | Folla di Jüterbog | Beggar, about 45, very poor but dignified, ragged cloak, bare feet wrapped in cloth, a wooden bowl in one hand. No wounds. |
| `lavandaia.png` | Pozzo del mercato | Washerwoman, about 30, sleeves rolled up, kerchief, wet apron, carrying a wooden bucket of water. |
| `garzone.png` | Mercato | Baker's boy, about 12, linen cap, short tunic, flour on his clothes, a round loaf of bread under each arm. |
| `frate.png` | Cortile del Convento Nero | Young Augustinian friar, about 25, black habit with hood down, leather belt, tonsure, a broom in his hands. |

Comando per ogni comparsa: `python3 tools/texture_mondo.py abitante NOME originali/personaggi/NOME.png`

I primi cinque nomi esistono già in `mondo/abitanti.js`. Gli altri cinque li aggiungo io nel gioco, con posto e frasi, quando arrivano le immagini.

## Capitolo 2 (Lipsia, 1519)

Fatti e fonti: `PROGETTO.md`, sezione 10. Niente texture nuove: si usano quelle di Wittenberg.

✅ = immagine pronta in `img/` (originale in `originali/`). Entra nel gioco con il codice del capitolo 2.

**Comparse.** Stesso formato delle altre comparse (verticale 2:3, figura intera, fondo magenta, guarda a DESTRA).

| File | Dove | Descrizione per il prompt |
| :--- | :--- | :--- |
| ✅ `studente-wittenberg.png` | Il viaggio, Lipsia | Wittenberg university student, about 19, in 1519. Short travelling cloak, simple cap, a long halberd held upright, a small bundle on his back. Proud, a little nervous face. |
| ✅ `studente-wittenberg-2.png` | Il viaggio, Lipsia | Wittenberg university student, about 20, in 1519. Long dark gown tucked into a belt, a wooden spear on his shoulder, a book under the other arm. Cheerful face. |
| ✅ `studente-lipsia.png` | Lipsia, mercato | Leipzig university student, about 18, in 1519. Dark gown, felt cap, arms crossed, a mocking, hostile look. No weapon. |
| ✅ `venditore-fogli.png` | Lipsia, mercato | Pamphlet seller, about 40, in 1519. Worn coat, felt hat, a wooden tray hanging from a strap at his neck full of small printed pamphlets. Calling out to buyers. |

Comando per ogni comparsa: `python3 tools/texture_mondo.py abitante NOME originali/personaggi/NOME.png`

**Oggetti.** Stesso **blocco di stile degli oggetti**. Fra parentesi la base sulla mappa (caselle lungo x × lungo y): disegna l'oggetto ruotato di 45°, con il lato lungo da in alto a sinistra a in basso a destra.

| File | Dove | Descrizione per il prompt |
| :--- | :--- | :--- |
| ✅ `cattedra-martino.png` (1 × 1) | Sala della disputa | A raised wooden debating desk (a small pulpit with two steps and a slanted reading board), covered with a heavy draped cloth with a simple woven pattern. On a wooden board fixed above it, a painted picture of Saint Martin on horseback cutting his cloak. Drawn in black and white. |
| ✅ `cattedra-giorgio.png` (1 × 1) | Sala della disputa | The same raised wooden debating desk covered with a draped cloth. On a wooden board fixed above it, a painted picture of Saint George on horseback killing the dragon with a spear. Drawn in black and white. |
| ✅ `tavolo-notai.png` (2 × 1) | Sala della disputa | A long wooden table for notaries with stacks of written sheets, ink horns, quills, a sand shaker and a candlestick. Two simple stools behind it. |
| ✅ `banchi.png` (2 × 1) | Sala della disputa | Two long wooden benches for spectators, one behind the other, covered with a simple draped cloth. |
| ✅ `seggio.png` (1 × 1) | Sala della disputa | A tall carved wooden armchair with a high back and a cushion, for a prince, on a low wooden platform. |
| ✅ `carro-rotto.png` (2 × 1) | Lipsia, Grimmaische Straße | A small covered wooden wagon tilted on one side: one wheel has come off and lies in the mud next to it. A few books and a travelling bag have fallen in the mud. |
| ✅ `bancarella-libri.png` (2 × 1) | Lipsia, mercato | A market stall of a bookseller: a wooden table under a cloth awning, with piles of small printed pamphlets and a few bound books, some sheets hung on a cord. |
| ✅ `drappo.png` (1 × 1) | Sala della disputa | A tall wooden stand with a heavy draped tapestry with a simple geometric pattern, hanging in folds. |

Comando per ogni oggetto: `python3 tools/texture_mondo.py oggetto NOME originali/mondo/NOME.png`.

## Lista di controllo

1. La texture si ripete senza righe visibili e senza una macchia che si ripete in modo evidente.
2. La luce è uguale in tutta la texture: niente lato più scuro.
3. Nel gioco, le persone si vedono bene sopra il suolo (il suolo non è troppo scuro).
4. Niente colore, tranne il rosso dello stemma del papa.
5. Niente testo, lettere o numeri.
6. Gli oggetti sono interi, ruotati di 45°, e il fondo è tutto magenta.
7. Le righe di tegole, assi e solchi vanno dritte da un lato all'altro.
