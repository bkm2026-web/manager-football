# Changelog

Istoricul patch-urilor pentru Manager Fotbal, cu modificările, testele executate și linkurile GitHub.

## MON-07 RC2 · Magazin fără prețuri afișate · 6 decembrie 2026

Build `2.9.5-mon07-complete-rc2`, patch TEST peste MON-07 RC1 (`5071e644`).

- Elimină afișarea prețurilor comerciale din cardurile tuturor categoriilor MF Store, pachetele tematice, centrul provocărilor și antetul World Studio. Catalogul, valorile interne și drepturile demo rămân neschimbate; plățile sunt dezactivate. Nu este o ascundere a valorilor din codul-sursă sau istoricul Git.
- Au trecut 186/186 verificări statice, 10/10 teste Studio, două verificări de catalog și drepturi și patru teste Chromium. Actualizarea PWA din RC1 a păstrat cele trei sloturi de test. Motorul este identic cu RC1.

## MON-05–07 · Complete Edition · 6 decembrie 2026

Build `2.9.5-mon07-complete-rc1`, candidat cumulativ TEST pe baza PRIV-01 (`64c34ce28`), cu MON-04 inclus.

- World Builder: cluburi noi în ligi regulate, 2/4 manșe, fond de premiere, cupă și promovări directe configurabile în sistemele eligibile. Validare, preview și Sandbox; fără ligi noi sau formate arbitrare.
- Profil global local al carierelor confirmate: UUID, deduplicare, statistici și trofee separate autentic/Sandbox, export/import, ștergere separată. Fără clasament online.
- Șase sloturi Drive pentru PRO/ULTIMATE/COMPLETE, marcaje compatibile 1–3 și 4–6, conflicte și legături existente protejate. Contract de verificare a licențelor semnate, prototip neconectat la joc. Nicio plată reală.
- Static 186/186, teste noi 8/8, regresii 39/39. Sezon Canada extins complet și sezon următor; Chromium inline și Drive simulat. QA-FINAL real rămâne necesar. [Raport](docs/mon05-07-complete.md).

## MON-04 · Full Control & Challenges · 6 decembrie 2026

Build `2.9.5-mon04-full-control-rc1`, candidat TEST pe baza `64c34ce28` (PRIV-01).

- Drepturi separate: PRO 49,99 lei, ULTIMATE 89,99 lei, World Studio Full Control 139,99 lei, Complete Edition 179,99 lei. Colecții vizuale 4,99 lei fiecare, cinci variante premium; pachete tematice și pachet complet de provocări. Exclusiv demo.
- 20 de provocări cu progres persistat, obiective măsurabile, centru și palmares local. Hook-uri comune pagină/Worker, fără modificarea formulelor sportive/economice. Editările artificiale invalidează certificarea.
- Editor extins: sponsori, cluburi și contracte AI. Formatele ligilor și limitele de integritate sunt păstrate.
- Static 178/178; MON-04 10/10 (inclusiv sezon real U23 și editor extins), regresii 29/29; cinci etape identice cu PRIV-01 fără provocare. Chromium inline, stocare simulată, Worker real; testele publice complete rămân necesare. [Detalii](docs/mon04-full-control.md).

## PRIV-01 · Politica de confidențialitate · 6 decembrie 2026

Build `2.9.5-priv01-policy-rc1`, candidat TEST instalat peste UX-01 (`97d42be`).

- Pagină în română, adaptată pentru mobil și desktop, disponibilă offline și accesibilă fără cont de joc. Acces din ecranul de pornire, Joc, Despre joc, Contul meu și formularul de feedback.
- Descrie stocarea locală, sincronizarea Drive, Cloudflare Web Analytics, GitHub Pages/Issues, exportul și ștergerea datelor, edițiile demo și drepturile RGPD. Nu modifică motorul, salvările sau configurarea OAuth și Cloudflare.
- Proiect TEST: identitatea operatorului, contactul privat, temeiurile juridice și condițiile de retenție/transfer rămân de confirmat înainte de publicare. Vezi `docs/priv01-policy.md`.
- Static 170/170. Chromium a verificat accesul direct online și offline, precum și afișarea la patru lățimi, fără cereri externe de pe pagina politicii.

## UX-01 · Centru de comandă compact · 6 decembrie 2026

Build `2.9.5-ux01-centru-rc1` · candidat TEST pe baza `b80dfd09` (MON-03).

- Patru panouri: următorul meci, necesită atenție, clubul tău și centrul meciului.
- O singură listă de priorități, cu maximum trei alerte vizibile și acces la restul prin extindere. Elimină dublurile de contracte și oferte, păstrează avertismentele de lot și deciziile staffului.
- Antet mobil compact; păstrează accesul la ghid, meniul Joc și secțiunile meciului. Provocările premium și identitatea vizuală sunt grupate în rezumatul clubului.
- Motorul, salvările și monetizarea rămân neschimbate. Inventarul PWA actualizat. Detalii și limite: [UX-01](docs/ux01-centru.md).

## MON-03 · Pregătirea produsului · 6 decembrie 2026

Build `2.9.5-mon03-launch-rc1` · candidat TEST pe baza `a73efe21`.

- Editor Sandbox: club AI nou prin înlocuirea unui loc, schimbarea componenței ligilor inferioare și mutări de jucători fără taxe de transfer.
- PRO/ULTIMATE: șase sloturi locale, cu acces la carierele existente și după revenirea la FREE.
- Tutorial, recorduri, obiective de 50/100 sezoane, identitate Club HQ și suport. Fără plăți.
- Detalii și limite: [MON-03](docs/mon03-launch.md).

## MON-02 · Produse premium funcționale · 5 decembrie 2026

Build `2.9.5-mon02-products-rc1`, candidat TEST pe baza MON-01 (`4fd3a53`).

- Toate cele 12 pachete individuale din catalog pot fi activate și folosite: 4 provocări, 4 colecții vizuale și 4 pachete de capital Sandbox. Fără plăți reale.
- PRO: editare în masă, analiză istorică/CSV, simulare avansată; ULTIMATE: PRO plus provocările și colecțiile. Motorul și funcțiile normale rămân gratuite.
- Metadate validate în salvare, confirmare și registru financiar. Motor identic. Detalii și verificări: [MON-02](docs/mon02-products.md).

## MON-01 · World Studio PRO și MF Store · 5 decembrie 2026

Build `2.9.5-mon01-studio-rc1`, candidat pentru testare, bazat pe `d4146a0`.

- Magazin Club HQ cu ediții demonstrative și catalog de extensii; fără plăți reale.
- Editor extins, șabloane Sandbox, analiză, jurnal și anularea ultimei editări în condiții sigure.
- Motor identic cu baza; inventar PWA cu 23 de resurse.
- Detalii, validări și limitări: [MON-01 Studio](docs/mon01-studio.md).

## Curățenie în repository · 5 decembrie 2026

- Eliminate 27 de capturi de validare DES-00–DES-08 din copia curentă. Capturile rămân accesibile în [istoricul Git](https://github.com/bkm2026-web/manager-football/tree/eaa7ed1851eaf6468b05a4978191093005098ca8/docs/codex/evidence).
- Verificările statice confirmă integritatea fișierelor jocului și a inventarului PWA pentru `2.9.5-lw33-hq-rc1`.

## LW33 HQ RC1 · Club HQ · 5 decembrie 2026

Build `2.9.5-lw33-hq-rc1`, pe baza `09b9c25` (LW32 RC5). [Jocul pe GitHub Pages](https://bkm2026-web.github.io/manager-football/).

- Temă Club HQ pentru desktop și mobil; centru de comandă cu datele carierei, priorități, clasament, calendar, presă și mesaje.
- Meniu complet și 1–5 scurtături ordonabile, stocate separat de carieră. Ajutorul contextual RC5 și acțiunile existente rămân disponibile.
- Cardul „Clubul tău” din Centrul de comandă oferă acces la bugetul echipei și Finanțe detaliate.
- Verificări statice 137/137, opt teste unitare Club HQ, simulări în România, Anglia și Canada și verificări Chromium pe mobil și desktop. Vezi [validarea LW33](docs/lw33-club-hq.md).

## LW32 RC5 · Buget pe înțelesul jucătorului · 5 decembrie 2026

Build `2.9.5-lw32-rc5`, pe baza `2.9.5-lw32-rc4`.

- Club și Finanțe arată soldul de azi al echipei, identic cu suma din antet.
- În Finanțe detaliate, fila Sold explică variațiile din registru. Prognoza, rezerva, creditele și registrul extins se deschid separat.

## LW32 RC4 · Clasament, lot și coeficienți · 5 decembrie 2026

Build `2.9.5-lw32-rc4`, pe baza `2.9.5-lw32-rc3`.

- Clasamentul mobil afișează meciurile și punctele. Finanțele clubului sunt accesibile din Club.
- Antrenamentul afișează fiecare jucător din lot și situația dezvoltării lui.
- Coeficienții europeni afișează calculele sezonului și ale clasamentului cu valorile din carieră.

## LW32 RC3 · Ajutor lângă acțiuni · 5 decembrie 2026

Build `2.9.5-lw32-rc3`, pe baza `2.9.5-lw32-rc2`.

- Recomandările de tactică, finanțare, transferuri și investiții se deschid din butonul „?” de lângă decizie.
- La o ofertă sau o lucrare, dialogul arată costul și datele pentru opțiunea selectată.

## LW32 RC2 · Motor și sprijin pentru decizie · 5 decembrie 2026

Build `2.9.5-lw32-rc2`. Bază GitHub `dd8c055e0fe99881a9eab50aa6e5c961b5e6085d` (DES-08).

- Integrează motorul LW31-D3 și păstrează designul din main, fonturile și inventarul PWA actual. Fără resetarea reputației, încrederii sau carierei existente; clubul fondat nu mai poate demite utilizatorul. Obiectivele, retrogradarea și FFP rămân active.
- Reputație și încredere de început după scenariu/dificultate; De la zero are reputație 0. Stafful superior poate compara planuri tactice fezabile, fără bonusuri noi de putere.
- Priorități vizibile la meci; comparație atac/apărare, energie, plan și mandat; necesarul lotului și expirări; costul estimat al transferului pe 52 săptămâni; spațiu salarial și rezervă; costul staffului; priorități de investiții și academie. Nicio decizie nu este executată automat de panourile de informare.
- Simularea sezonului în PRO folosește noul motor în fundal. Anularea păstrează cariera la etapa curentă.
- Importul pe baza GitHub a verificat hashurile pachetului și a regenerat inventarul PWA. Au trecut 122 de verificări statice, 22 de probe LW31, 6 probe LW32 și câte un sezon simulat în România, Anglia și Canada cu seed 2917.
- Actualizarea PWA din DES-08 a păstrat trei cariere sintetice. Testul Chromium a verificat panourile și navigarea la dimensiuni de mobil și desktop. Verificarea pe un telefon fizic și Google Drive real rămâne separată. Validarea LW30 de 100 de sezoane precedă D3. Vezi `docs/lw32-release.md` și `docs/lw32-checklist.md`.

## DES-08 · Fonturi incluse · 4 decembrie 2026

Build `2.9.5-des08-beta`.

- Big Shoulders și Barlow sunt incluse cu licența OFL și se încarcă inclusiv offline.

## DES-07 · Facilități · 4 decembrie 2026

Build `2.9.5-des07-beta`.

- Stadionul are un plan cu extinderea marcată. Facilitățile sunt grupate, iar lucrările, treptele și motivele blocării sunt afișate lângă acțiuni.

## DES-06 · Club și finanțe · 4 decembrie 2026

Build `2.9.5-des06-beta`.

- Clubul arată conducerea, prognoza pe un an și limita salarială din aceleași calcule ca Finanțe. Toate secțiunile sunt disponibile într-o listă.

## DES-05 · Clasament · 4 decembrie 2026

Build `2.9.5-des05-beta`.

- Clasamentul evidențiază clubul, locurile de promovare directă și obiectivul conducerii. Pe mobil apar cele patru coloane esențiale.

## DES-04 · Meci live · 4 decembrie 2026

Build `2.9.5-des04-beta`.

- Ecranul live mobil prioritizează tabela, terenul, cele trei faze recente și comenzile existente. Viteza, vizualizările și raportul complet sunt în panoul de detalii.

## DES-03 · Echipa · 4 decembrie 2026

Build `2.9.5-des03-beta`.

- Primul 11 apare pe teren pe formația curentă, cu posturile adaptate și cele fixate. Fișele jucătorilor se deschid din teren sau din liste.

## DES-02 · Centrul de comandă · 4 decembrie 2026

Build `2.9.5-des02-beta`.

- Cardul meciului are o comandă principală. Lista de pregătire se bazează pe situația carierei și duce direct la secțiunile relevante.

## DES-01 · Navigare pe mobil · 4 decembrie 2026

Build `2.9.5-des01-beta`.

- Bara mobilă are cinci secțiuni. Mesajele cu insignă și Ghidul sunt în antet. Desktop păstrează bara laterală completă.

## 2.9.5 beta · Tema „Nocturnă de stadion” · 4 decembrie 2026

Build `2.9.5-beta`, bază `2.9.4-beta`. Doar stil, în `css/game.css`: structura paginilor, datele și salvările nu se schimbă.

- Culori noi pentru modul întunecat (gazon închis, text „cretă”) și pentru modul luminos.
- Un singur accent, galbenul reflectoarelor, pentru acțiunea principală: bara „Intră în meci”, butoanele principale și rândul clubului tău în clasament.
- Antetul nu mai e o bară verde plină; navigarea de jos și bara laterală de pe desktop marchează secțiunea activă.
- Font condensat pentru cifre și titluri, cu fonturi de sistem ca rezervă; jocul nu încarcă fonturi din rețea.
- [Tokenii, fonturile și fazele următoare (DES-01–DES-08)](docs/design.md)

## 2.9.4 beta · Pornirea meciului · 4 decembrie 2026

Build `2.9.4-beta`.

- PLAY-04 ignoră o comandă de pornire a meciului dacă între timp cariera a fost închisă. Ecranul cu sloturi și asistentul de carieră rămân disponibile.
- PLAY-02 este documentat în [inventarul datelor pentru Google Play](docs/data-safety.md).

## Planificare Google Play · 4 decembrie 2026

- Roadmap-ul Android include șase etape, sarcinile PLAY-01–PLAY-16 și evaluarea externă a build-ului 2.9.2 beta. [Planul Google Play](docs/play-store.md) · [Evaluarea](docs/evaluare-2.9.2-beta.md)
- PLAY-02 documentează datele locale și fluxurile către GitHub Pages, Google Drive, Cloudflare și GitHub Issues. [Inventarul datelor](docs/data-safety.md)

## 2.9.3 beta · Primul 11 · 4 decembrie 2026

Build `2.9.3-beta`, bază `c78d2a5` (2.9.2 beta).

- În modul **Manual**, jucătorii aleși și disponibili au prioritate la locurile rămase după fixările din Tactică. Pot juca și în afara postului. Locurile libere se completează automat.
- Titularii păstrează postul natural de la meciul precedent, dacă formația și fixările permit. Jocul memorează posturile efective la primul fluier.
- Pozițiile fixate în **Tactică → Primul 11** nu mai sunt șterse când stafful alege titularii.
- **Lot → Lot principal** arată când Primul 11 este delegat staffului și ce jucători sunt în afara postului.
- Teste noi în `tests/lineup.test.mjs`. Salvările vechi se încarcă fără modificări. [Detalii și limite](docs/primul-11.md)

## 2.9.2 beta · Interfață și navigare · 4 decembrie 2026

Build `2.9.2-beta`, bază `c7f0cd3`.

- Opțiunile din Antrenament și Patrimoniu se așază pe mai multe rânduri pe ecrane înguste. Numele lungi ale cluburilor au spațiu pentru două rânduri pe mobil.
- Meniurile, fișele, ghidul și legăturile din mesaje deschid direct informația indicată. Bugetul duce la Finanțe, iar indicatorii de pe desktop duc la clasament, finanțe, conducere și rezultate. Adresele pot fi copiate. Fișele jucătorilor folosesc datele carierei selectate.
- Auditul Chromium acoperă 59 de destinații la patru dimensiuni, inclusiv emulare Android. Un dispozitiv Android fizic rămâne de verificat.

## 2.9.17 Preview 1 · MF-015 hotfix 1 · 4 decembrie 2026

Build `2.9.17-preview1-mf015-hotfix1`, bază `d11004c`.

- **Sezon încheiat → Trofee** afișează Supercupa câștigată în sezonul curent, inclusiv în cariere deja salvate la final de sezon. Trofeul apare o singură dată. [Issue #14](https://github.com/bkm2026-web/manager-football/issues/14)
- Regresia a fost verificată cu și fără trofeul în sezonul curent. Suita de motor a încheiat câte un sezon în România, Anglia și Canada cu seed 2917.

## 2.9.17 Preview 1 · MF-015 — Rapoarte și recuperare · 4 decembrie 2026

Build `2.9.17-preview1-mf015`, commitul codului de joc `d68669d`.

- **Raportează o problemă** deschide un raport public precompletat pe GitHub cu descrierea, rezultatul așteptat, tipul și versiunea build-ului. Trimiterea se confirmă în GitHub.
- GitHub Actions etichetează și confirmă primirea. Retrimiterile identice de la același autor pot fi închise automat când raportul inițial este deschis.
- PR-urile marcate ca gata de aprobare trimit proprietarului o mențiune GitHub, disponibilă și prin e-mail conform preferințelor contului.
- Dacă scrierea locală a carierei curente a eșuat, formularul oferă reîncercarea și confirmă rezultatul după recitire.

[Detalii și verificări](docs/mf-015.md) · [Publicare GitHub Pages](https://github.com/bkm2026-web/manager-football/deployments/github-pages)

## 2.9.17 Preview 1 · MF-012 — Editor PRO · 4 decembrie 2026

Build `2.9.17-preview1-mf012`, commitul codului de joc `3f39218`.

- **Joc → Editor carieră → PRO demo** arată valorile actuale și propuse înainte să salvezi numele unui club sau al unei competiții, ori datele unui jucător.
- Poți reveni la denumirea implicită pentru clubul sau competiția selectată. Căutarea combină țara și numele clubului și acceptă termeni fără diacritice.
- Editorul confirmă salvarea după recitirea copiei locale. Dacă scrierea eșuează, o poți reîncerca în aceeași carieră.

[Teste și limite](docs/mf-012.md) · [PR #12](https://github.com/bkm2026-web/manager-football/pull/12) · [Publicare GitHub Pages](https://github.com/bkm2026-web/manager-football/deployments/github-pages)

## 2.9.17 Preview 1 · MF-010 și MF-011 · 4 decembrie 2026

Build `2.9.17-preview1-mf010-011`, commitul codului de joc `babfbb8`.

- **MF-010** adaugă progresul către următorul punct de rating în fișa jucătorului și la **Lot → Antrenament**. La meciurile de campionat, minutele jucate influențează progresul. Facilitățile, accentul pe juniori și mentorii contribuie în continuare.
- **MF-011** deschide același meniu **Lot** și **Piață** pe mobil și desktop. Navigarea cu tastatura mută focalizarea la conținutul destinației. Numele de club lungi și cardurile de progres se adaptează la ecrane înguste.

[Teste și limite](docs/mf-010-011.md) · [PR #11](https://github.com/bkm2026-web/manager-football/pull/11) · [Publicare GitHub Pages](https://github.com/bkm2026-web/manager-football/deployments/github-pages)

## 2.9.17 Preview 1 · MF-009 hotfix 1 · 4 decembrie 2026

Build `2.9.17-preview1-mf009-hotfix1`, bază `a90dae1`.

- Simularea până la finalul sezonului este în **Joc → Editor carieră → PRO demo → Simulare sezon**. Simularea unui singur meci rămâne disponibilă în **Meci**.
- Cele 2.362 de cluburi din catalogul GeoNames folosesc denumiri scurte, precum **FC Șirnea** și **FC Port Hood**. **AFC** diferențiază etichetele care altfel s-ar repeta. Localitățile, cheile interne și denumirile personalizate din cariere sunt păstrate.
- În Chromium au fost verificate numele în carieră, accesul FREE și PRO și anularea simulării fără avansarea carierei. Verificarea motorului a încheiat câte un sezon în România, Anglia și Canada cu seed 2917. Accesul PRO folosește modul demo existent.

[PR #10](https://github.com/bkm2026-web/manager-football/pull/10) · [Catalog și surse](catalog/README.md) · [Publicare GitHub Pages](https://github.com/bkm2026-web/manager-football/deployments/github-pages)

## 2.9.17 Preview 1 · MF-009 — Transferurile AI · 3 decembrie 2026

Build `2.9.17-preview1-mf009`, commitul codului de joc `764e6fa`.

- Cluburile AI caută întăriri pe toate posturile, în funcție de formație. Pot alege un titular, o rezervă mai bună sau un jucător de perspectivă.
- Un club AI păstrează titularul dacă prima rezervă este prea slabă. Achizițiile respectă bugetul, rezerva de numerar și plafonul salarial.
- Motivul apare în **Piață → Transferuri AI**, în detaliile tranzacției. Patru cariere de test au încheiat câte trei sezoane fără erori. [Teste și limite](docs/mf-009.md)

[PR #9](https://github.com/bkm2026-web/manager-football/pull/9) · [Publicare GitHub Pages](https://github.com/bkm2026-web/manager-football/deployments/github-pages)

## 2.9.17 Preview 1 · MF-007 și MF-008 · 3 decembrie 2026

Build `2.9.17-preview1-mf007-008`, commitul codului de joc `f786768`.

- Economia folosește venituri și costuri mai apropiate de calendarul clubului. Abonamentele se încasează o singură dată, iar cluburile AI foarte îndatorate pot trece prin restructurare.
- Cupele folosesc confederațiile sportive în carierele noi. Australia concurează în Asia, iar Mondialul fictiv are locuri rezervate tuturor celor șase confederații.
- **Joc → Despre joc** afișează versiunea patch-ului și un rezumat scurt. Auditul a comparat 79 de asociații și a încheiat o carieră completă de 100 de sezoane. Proba de 500 de ani izolează modelul financiar AI. [Teste și limite](docs/mf-007-008.md)

[PR #8](https://github.com/bkm2026-web/manager-football/pull/8) · [Publicare GitHub Pages](https://github.com/bkm2026-web/manager-football/deployments/github-pages)

## 2.9.17 Preview 1 · MF-006 — Regulamentele campionatelor · 3 decembrie 2026

Build `2.9.17-preview1-mf006`, commitul codului de joc `7b24a37`.

- În carierele noi, Liga 1 folosește play-off de șase și play-out de zece, cu punctele înjumătățite. Liga 2 are un sezon regulat de 21 de etape, play-off și două grupe de play-out. Barajele se joacă tur-retur, iar România păstrează patru niveluri.
- Calendarele pot programa etape libere, iar clasamentele explică formatul și regulile de promovare. Carierele existente păstrează regulile anterioare. Catalogul are 79 de asociații, 155 de ligi și 2.362 de cluburi.
- Auditul a trecut din sezonul 1 în sezonul 2 pentru toate cele 79 de asociații. Verificarea sezonieră a regulamentelor reale rămâne deschisă pentru 60 de asociații. [Teste și limite](docs/mf-006.md) · [Matrice și surse](docs/league-rules.md)

[PR #7](https://github.com/bkm2026-web/manager-football/pull/7) · [Publicare GitHub Pages](https://github.com/bkm2026-web/manager-football/deployments/github-pages)

## 2.9.17 Preview 1 · MF-002, MF-003 și MF-005 · 3 decembrie 2026

Build `2.9.17-preview1-mf002-003-005`, commitul codului de joc `673a8fa`.

- **MF-002** afișează starea Drive pentru fiecare slot și validează răspunsul înainte să confirme o copie. Limita de 4 MiB include corpul cererii multipart. Erorile temporare amână cererile următoare și divergențele păstrează ambele copii.
- **MF-003** reutilizează cariera deja validată la pornire și rezumatele sloturilor. Benchmarkul urmărește crearea, citirea, filtrarea transferurilor, avansarea, simularea, salvarea și exportul.
- **MF-005** adaugă 2.362 de nume de club fictive, legate de localități GeoNames, pentru carierele noi. Numele proprii și carierele existente își păstrează identitatea.
- Proprietarul a confirmat salvarea în Google Drive și transferul carierei între două dispozitive reale. Testele automate au verificat și sincronizarea celor trei sloturi, restaurarea și păstrarea copiilor divergente. Măsurătorile pe Android și după 100 și 500 de sezoane simulate integral, precum și confirmarea rurală a celor 152 de localități marcate, rămân deschise. [Dovezi și limite](docs/mf-002-003-005.md)

[PR #6](https://github.com/bkm2026-web/manager-football/pull/6) · [Publicare GitHub Pages](https://github.com/bkm2026-web/manager-football/deployments/github-pages)

## 2.9.17 Preview 1 · MF-004 — Actualizări PWA · 3 decembrie 2026

Build `2.9.17-preview1-mf004`, commit de producție `d22b256`.

- Service worker-ul verifică amprentele SHA-256 ale celor 14 resurse înainte să ofere actualizarea. Păstrează o copie offline completă a versiunii anterioare și o poate folosi când cache-ul curent este incomplet.
- Activarea din joc așteaptă confirmarea salvărilor locale. Comanda **Joc → Salvări și sloturi → Verifică actualizările** permite reîncercarea după reconectare.
- Verificat în Chromium cu service worker și IndexedDB reale. Au trecut instalarea curată, actualizarea lentă, respingerea resurselor lipsă sau din altă versiune, intrarea veche offline și păstrarea celor trei sloturi la actualizare. În producție, toate cele 14 resurse au corespuns amprentelor așteptate. Instalarea și actualizarea pe Android fizic rămân de validat.

[PR #4](https://github.com/bkm2026-web/manager-football/pull/4) · [Teste CI](https://github.com/bkm2026-web/manager-football/actions/runs/47123525249) · [Publicare](https://github.com/bkm2026-web/manager-football/actions/runs/47124804278)

## 2.9.17 Preview 1 · Meniul Joc · 3 decembrie 2026

Build `2.9.17-preview1-menu1`, commit de producție `9143a6f`.

- Meniul **Joc** este disponibil din ecranul cu sloturi și din bara de sus a carierei. Aici se deschid **Contul meu**, **Editor carieră**, **Salvări și sloturi**, **Afișare** și **Despre joc**. Raportarea problemelor este la **Despre joc** și în **Ghid → Ajutor și feedback**. Jucătorul partajează, copiază sau descarcă raportul și îl trimite către dezvoltator.
- **Club → Identitatea clubului** grupează numele și culorile. Pentru a fonda un club, deschide un slot liber și parcurge **Carieră nouă → Carieră liberă → Alege clubul → Fondează**. Dacă ești într-o carieră, ajungi la sloturi din **Joc → Salvări și sloturi → Schimbă cariera**.
- Verificat în Chromium pe desktop și pe mobil la 320 px. Un test separat la 390 px a confirmat că noul club se salvează în slotul ales și că prima carieră rămâne în slotul ei. Conectarea la un cont Google real nu a fost verificată în acest patch.

[PR #3](https://github.com/bkm2026-web/manager-football/pull/3) · [Teste CI](https://github.com/bkm2026-web/manager-football/actions/runs/47100548066) · [Publicare](https://github.com/bkm2026-web/manager-football/actions/runs/47102714772)

## 2.9.17 Preview 1 · MF-001 — Protecția salvărilor · 3 decembrie 2026

Build `2.9.17-preview1-mf001`, commit de producție `224fc9f`.

- Jocul validează datele și limitele de decomprimare la import. Confirmă scrierea după recitirea copiei stocate și permite reîncercarea în caz de eroare.
- IndexedDB păstrează o copie confirmată anterioară și permite recuperarea ei când copia principală este deteriorată. Testele au acoperit întreruperea scrierii, spațiul insuficient, recitirea eșuată, importul trunchiat, exportul gzip și blocarea scrierii simultane din două file.
- Migrarea a fost verificată cu cariere sintetice din 2.9.15 S1, 2.9.16 R2 și 2.9.17 Preview 1. Compatibilitatea cu 2.9.16 R3 rămâne de verificat cu sursa exactă.

[PR #2](https://github.com/bkm2026-web/manager-football/pull/2) · [Teste CI](https://github.com/bkm2026-web/manager-football/actions/runs/47095012275) · [Publicare](https://github.com/bkm2026-web/manager-football/actions/runs/47095549569)

## 2.9.17 Preview 1 · MF-013 — Infrastructură GitHub · 3 decembrie 2026

Build `2.9.17-preview1-repo1`, commit de producție `61af821`.

- A introdus verificări statice, de motor și de browser, un workflow CI pentru PR-uri și documentație de dezvoltare, lansare și rollback.
- Au trecut 89 de verificări statice, 3 teste unitare, câte un sezon în România, Anglia și Canada și 2 teste Chromium. Verificarea de browser a inclus salvarea unei cariere sintetice în IndexedDB și restaurarea după reîncărcare.

[PR #1](https://github.com/bkm2026-web/manager-football/pull/1) · [Teste CI](https://github.com/bkm2026-web/manager-football/actions/runs/47090888140) · [Publicare](https://github.com/bkm2026-web/manager-football/actions/runs/47091687116)

## 2.9.17 Preview 1 — Catalogul extins

- Carierele noi au 79 de țări și 155 de ligi, numărând toate diviziile. Lista **Străine** afișează 78 de țări, deoarece țara în care joci are propria secțiune. Carierele începute în catalogul anterior păstrează acel univers.
- Catalogul de preview conține 1.604 denumiri provizorii. Detaliile versiunii și limitele testelor anterioare sunt documentate separat. [README](README.md) · [Teste istorice](docs/tests.md)
