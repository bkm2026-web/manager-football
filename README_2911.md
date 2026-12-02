# Manager Fotbal 2.9.11 — Final Polish

## Instalare și actualizare
- Exportă salvările înainte de actualizare. Păstrează aceeași adresă GitHub Pages: stocarea locală ține de adresă.
- Publică TOATE fișierele din arhivă în același director, într-un singur commit: `index.html`, `sw.js`, `manifest.webmanifest`, `engine2911.js`, `interface2911.js`, `style2911.css`, `audio2910.js` și cele 4 iconițe PNG. Nu redenumi fișierele. `audio2910.js` e identic cu cel din 2.9.10.
- Fișierele vechi din 2.9.10 (`engine2910.js`, `interface2910.js`, `style2910.css`) pot rămâne pentru clienții care încă au cache-ul vechi; se pot șterge după câteva zile.
- După publicare, închide toate filele jocului și redeschide pagina, ca noul service worker să se activeze. Verifică versiunea în titlu și în Ghid → Diagnostic. Nu șterge datele site-ului: îți pierzi salvările locale.

## Schimbări față de 2.9.10
- **Service worker reparat.** În 2.9.10, fișierele se serveau doar din cache. Dacă browserul golea cache-ul (lipsă de spațiu, frecvent pe iPhone), jocul nu mai pornea deloc, nici cu internet (`net::ERR_FAILED`). Acum, ce lipsește din cache se ia de pe rețea și se pune la loc în cache.
- **Instalare ca aplicație.** `manifest.webmanifest`, iconițe 192/512 px (și varianta maskable), iconiță pentru iPhone, `theme-color`. Jocul se poate adăuga pe ecranul principal și pornește fără bara browserului. Chromium nu raportează erori de instalare.
- **Bug intermitent reparat.** „Cannot read properties of null (reading 'live')” apărea când animația mingii sau un temporizator al meciului live rula după închiderea carierei. Accesele la meciul live și la ultimul meci sunt acum protejate și când nu există o carieră deschisă.
- **Iconițe distincte în hub-uri.** Fiecare cartonaș are iconița lui (contract, calendar, academie, finanțe, staff etc.); înainte, toate cartonașele unui tab aveau aceeași iconiță.
- **Desktop.** Peste 1.100 px, intrarea în Lot sau Piață din meniu deschide direct lista, fiindcă meniul lateral arată deja toate secțiunile. Butonul „‹ Înapoi” duce în continuare la hub. Pe telefon nu se schimbă nimic.
- Nicio schimbare în motorul de meci, economie sau formatul salvărilor.

## Validare (Chromium, automat)
- 85 de pagini la 390 px și 1.366 px: fără erori, fără texte stricate, fără depășiri orizontale; cea mai lungă pagină are 1.360 px.
- 900 de click-uri aleatorii, de două ori: 0 erori.
- Salvare 705 KB, reîncărcare la aceeași etapă; meci interactiv; sponsor semnat automat.
- Servit prin HTTP: cache complet (10 fișiere); pornire offline cu cariera regăsită; pornire online după golirea cache-ului.

## Ce rămâne de făcut
- Salvarea durează ~0,55 s pe un calculator; pe telefoane slabe poate fi mai mult. Soluția: salvare pe părți.
- Economia: ligile mici (ex. Maroc) au doar 2 campioane în 20 de sezoane; clubul nou din România face yo-yo între ligi. Netestate: 11 din 17 țări și inflația valorii jucătorilor.
- Testare pe GitHub Pages real (HTTPS), pe telefoane fizice și cu 5–10 testeri.
