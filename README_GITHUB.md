# Manager Fotbal 2.9.7 - editie pentru GitHub

Aceeasi versiune 2.9.7, cu resursele audio separate, fara schimbari in motorul sportiv, economic sau formatul salvarilor. Mostrele PCM originale sunt pastrate fara pierderi. Fiecare fisier are sub 1 MB.

## Publicare

1. Exporta carierele existente inainte de actualizare.
2. Dezarhiveaza pachetul. In repository, in directorul din care GitHub Pages serveste jocul (radacina sau /docs), inlocuieste index.html si incarca celelalte patru fisiere, in acelasi director. Nu incarca doar ZIP-ul.
3. Fa commit impreuna pentru toate cele cinci fisiere. Pastreaza adresa site-ului si sursa GitHub Pages existente. Daca pagina de intrare are alt nume, inlocuieste acel fisier cu index.html din pachet pastrand numele folosit de site.
4. Deschide jocul de la adresa GitHub Pages, nu din previzualizarea de cod. La nevoie, reincarca pagina fara cache.

## Local / offline

Deschide index.html din dosarul dezarhivat, cu toate celelalte fisiere alaturi. Nu necesita CDN sau server pentru resursele audio. Pe Android, unele aplicatii care deschid un singur document nu acorda acces la fisierele vecine; in acest caz foloseste GitHub Pages sau un browser care poate deschide dosarul local. Exportul/importul carierei ramane disponibil. Schimbarea originii sau a caii locale poate schimba zona de stocare accesibila browserului.

## Ce editezi

- index.html: interfata HTML si motorul JavaScript, inclusiv logica de simulare in fundal (pastreaza scriptul inline).
- style.css: design mobil si desktop.
- audio-voice.js: comentator; audio-crowd-01.js si audio-crowd-02.js: banca de sunete a tribunelor. Sunt resurse generate, nu trebuie editate manual.

Nu combina din nou bancile audio cu index.html. Nu este necesar Git LFS. Conectarea Google nu este inclusa.

## Dimensiuni exacte

- `index.html`: 900,603 bytes
- `style.css`: 101,974 bytes
- `audio-voice.js`: 811,587 bytes
- `audio-crowd-01.js`: 751,725 bytes
- `audio-crowd-02.js`: 751,769 bytes
