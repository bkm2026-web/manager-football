# Manager Fotbal 2.9.9 — Information & Responsive UX

## Instalare
- Exportă salvările înainte de actualizare. Pe GitHub Pages păstrează aceeași adresă de publicare.
- Extrage MF299.zip și înlocuiește `index.html`, `style.css`, `audio.js` și `sw.js` în același director, printr-un singur commit. Fișierul audio este identic cu 2.9.8; dacă ai deja această versiune, poți păstra `audio.js`. `sw.js` actualizează cache-ul la 2.9.9. Nu încărca arhiva ca fișier de joc.
- Pentru utilizarea offline locală într-un singur fișier: MF299.html, portabil gzip, necesită browser modern cu DecompressionStream; nu este sursă editabilă pentru GitHub.
- Cache-ul web depinde de HTTPS, de browser și de spațiul disponibil; după publicare verifică Ghid → Diagnostic și reîncarcă pagina dacă vechiul cache mai este activ. Cache-ul nu sincronizează salvări între dispozitive.

## Modificări
- Afișare compactă implicită; comutator pentru afișare extinsă în ecranele principale și Club → Setări. Preferința este locală. Listele foarte mari rămân paginate și în modul extins.
- Presă: 5 articole/pagină pe mobil, 9 pe desktop, corpul articolului la cerere (deschis implicit în modul extins).
- Națională: mandat și convocări separate; selecția manuală și AI rămân disponibile; 7/12 convocați pe pagină în modul compact. Istoric complet disponibil în secțiunea dedicată.
- Competiții, fotbal mondial, setări, sponsori, vestiar, calendar, raportul adversarului și redresare: grupuri de informații în loc de afișarea simultană. Tabelele europene și arhivele se deschid la cerere.
- Contracte, piață, academie: datele cheie vizibile, detalii și comenzi expandabile; paginare. Desktop păstrează tabelele sortabile și acțiunile, cu maximum 8 rânduri vizibile/pagină în modul compact.
- Meciul live rămâne necomprimat; mecanicile, audio, economia și formatul salvărilor sunt preluate din 2.9.8. Google Connect rămâne separat.

## Validare
- Test pe o copie a salvării S191 în Chromium, cu stocare simulată. 52 de ecrane la 393px și 1366px, plus nouă ecrane-cheie la alte cinci lățimi (149 de afișări). Verificate toate articolele și convocările, delegarea AI și manuală, filtrele, accesul la setări, comenzile meciului live.
- Măsurătorile compară înălțimea conținutului principal implicit, nu întreaga pagină cu header/dock și nici toate detaliile extinse. Nu certifică toate combinațiile de acțiuni sau performanța pe dispozitive fizice. Cache-ul HTTPS și IndexedDB real rămân de validat la publicare.
- Nu a fost modificat repository-ul Git.
