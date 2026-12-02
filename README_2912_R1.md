# Revizie cumulativă 2.9.12-r1

Aceeași versiune de joc și format de salvare 2.9.12, cu un identificator distinct pentru cache și resursele JS active (engine2912r1.js, interface2912r1.js). Diagnosticul offline verifică toate cele 10 resurse, inclusiv manifestul și iconițele. Fișierele 2.9.11 și 2.9.12 fără sufix r1 sunt păstrate numai pentru tranziție. Publică toate fișierele într-un singur commit. Nu șterge datele site-ului.

## Verificare independentă a reviziei r1

- Sintaxa tuturor fișierelor JS, manifestul, referințele și integritatea arhivei: OK.
- Chromium izolat: 14 accesări ale meniurilor principale și 78 ale submeniurilor (desktop 1366×768 și mobil 393×852); carieră nouă, meci în curs, export gzip și import în alt slot, finalizare meci, fără erori JavaScript neprevăzute.
- Fișier JSON corupt, salvare dintr-o versiune mai nouă și suprascriere fără confirmare: refuzate. Eșec de cotă simulat: vechiul slot și cariera activă păstrate.
- Carieră generată în 2.9.11: migrare a stocării simulate și import JSON; păstrarea clubului, bugetului, lotului, minutului și scorului. Reîncărcare după meci și progres prin workerul de simulare: OK.
- Service worker executat cu API-uri simulate: instalare incompletă respinsă fără ștergerea cache-ului anterior, instalare 10 resurse, activare, servire offline, reparare online și răspuns 503 la lipsa intrării offline: OK.

Limitări: mediul blochează navigarea la origini locale. Testele Chromium au injectat codul și au folosit localStorage simulat; descărcarea și importul de fișiere și Web Workers au fost executate efectiv. IndexedDB real, instalarea PWA reală pe GitHub Pages, sunetul, partajarea nativă, telefoanele fizice și simulările multisezon nu au fost validate independent. Nu există garanția absenței tuturor bugurilor. Păstrează un export al fiecărei cariere înainte de actualizare.

# Patch complet cumulativ 2.9.12 (2.9.11 + 2.9.12)

Publică toate fișierele din arhivă într-un singur commit, în același director și la aceeași adresă. Exportă carierele înainte de actualizare. Resursele vechi 2.9.11 sunt incluse pentru tranziție; nu sunt încărcate de noua versiune.

Integrare: manifest și iconițe PWA restaurate, 10 resurse în cache, iconițe distincte în hub-uri, navigare desktop Lot/Piață și protecții null ale versiunii 2.9.11, cu transferul și protecțiile de salvare 2.9.12. Vezi README_2911.md pentru istoricul anterior.

Validare a integrării: sintaxă JS, manifest JSON, referințe locale și integritatea ZIP. Testele de browser descrise mai jos provin din arhivele originale, nu dintr-o testare a pachetului combinat.

# Manager Fotbal 2.9.12 — Career Transfer

Patch cumulativ peste 2.9.11. Fără mecanici sportive sau economice noi. Google Connect rămâne separat și neactivat.

## Transferul carierei între Android și desktop
1. Actualizează jocul pe ambele dispozitive la 2.9.12. În carieră: Club → Setări → Salvare de rezervă → Exportă / partajează. Din meniul inițial: Transfer între dispozitive → Exportă un slot.
2. Alege slotul, apoi Pregătește fișierul. Jocul afișează clubul, sezonul, bugetul și, dacă există, minutul/scorul meciului. Alege fișierul comprimat `.json.gz` (recomandat) sau JSON necomprimat (pentru browsere fără decomprimare gzip). Apasă efectiv Descarcă fișierul. Partajează fișierul apare dacă browserul permite partajarea de fișiere. Exportul nu șterge cariera locală.
3. Mută fișierul prin cablu, Bluetooth, e-mail, Google Drive sau altă aplicație de transfer. Nu extrage fișierul gzip înainte de import; dacă este deja extras, JSON este acceptat. Nu este necesar cont Google în joc.
4. Pe celălalt dispozitiv, în meniul inițial sau Club → Setări, apasă Importă cariera. Selectează fișierul. Așteaptă previzualizarea. Alege un slot liber (recomandat). Pentru un slot ocupat, exportă întâi copia existentă și confirmă explicit înlocuirea.
5. Apasă Importă și continuă. Confirmarea apare după scrierea în stocare, nu înainte. Închide dialogul și continuă. Dacă importul eșuează, păstrează fișierul și vechea carieră; încearcă un slot liber sau eliberează spațiu fără să ștergi datele jocului.

### Compatibilitate și protecție
- Fișierele gzip/JSON existente, inclusiv MF177, sunt acceptate după verificarea conținutului; numele fișierului nu determină formatul. Codurile vechi Base64 și MFZ1 rămân opțiuni secundare. Salvările din versiuni mai noi sunt refuzate de noua interfață, pentru a evita retrogradarea formatului.
- Transferul capturează cariera curentă din memorie (inclusiv starea live), ori cariera unui slot ales. Jocul oprește avansarea automată înainte de captură. Fișierul este pregătit separat de gestul de descărcare/partajare, pentru compatibilitate mobilă. Dacă browserul nu suportă partajarea de fișiere, rămâne descărcarea.
- Migrarea și validarea au loc pe copia candidat înaintea înlocuirii; scrierea importului este confirmată de IndexedDB sau localStorage. Dacă ambele scrieri eșuează, jocul nu activează copia importată. Pentru browserul fără API gzip, utilizează JSON; limita de 64 MiB a formatului/stocării existente rămâne.
- Transferul este manual, nu sincronizare. Nu juca aceeași carieră simultan pe două dispozitive sau file și nu importa o copie mai veche peste progres mai nou. Păstrează arhivele originale în afara browserului. Nu șterge datele site-ului.

## Instalare pe GitHub Pages
Înlocuiește index.html și sw.js și adaugă toate resursele active engine2912r1.js, interface2912r1.js, style2912.css, audio2912.js, manifestul și iconițele în același director, printr-un singur commit. Păstrează resursele vechi până când clienții vechi au trecut la noua versiune. Închide toate filele jocului și redeschide pentru activarea cache-ului. Nu șterge datele site-ului. Pentru ediția portabilă folosește browser modern și exportă/importă fișierul între originile diferite.

## QA
Două contexte Chromium separate, 393×852 și 1366×768: import S191, export gzip de pe mobil la minutul 5, import pe desktop, avansare până la minutul 10, export JSON de pe desktop și import în alt slot mobil. Descărcările au fost capturate de browser, iar amprentele stării canonice au coincis după ambele transferuri. Verificări: slotul original păstrat; fișier corupt refuzat; confirmare la înlocuire; eroare de cotă simulată fără modificarea stării sau a copiei anterioare; reîncărcare din stocare simulată. Stocarea, partajarea nativă, Android/iOS fizice și GitHub Pages reale necesită validare suplimentară; navigarea la origini de test a fost blocată în mediu. Nu s-au efectuat schimbări în repository-ul utilizatorului.
