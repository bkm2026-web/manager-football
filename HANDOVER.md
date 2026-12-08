# HANDOVER — Manager Football World

**Stadiu:** R19.1 integrat în ramura de producție peste R18, 8 decembrie 2026. Include optimizarea codec-ului R19. Rezultatele verificărilor sunt în [fișa R19.1](docs/r191-release.md).

## Decizii de păstrat

- Nu schimba cheile de salvare, codec MF177, identitățile, Drive/OAuth, aliasurile istorice sau accesul gratuit la competiții. Nu activa plăți/demo. Păstrează RO/EN și offline. Citește `AGENTS.md`.
- R16: verificări omise integrate, corecția reînnoirilor staff AI Master, documentație și 7 lecții RO/EN; nu schimba nivelurile/efectele sportive ale staffului fără audit.
- R16.1: auditul acoperă 79 asociații/174 divizii/2.590 cluburi ale universului standard. Formulele și cele 17 profiluri economice sunt intacte; nu recalibra pe baza unei singure cariere. Markerul parțial protejează trendurile după migrare. Nu inventa istoric economic.
- R16.1 a trecut 299/299 static, 6/6 teste noi, 40/40 regresie, 80/80 Master; două cariere Canada, De la zero, Accesibil, seed 2917, câte 3 sezoane, zero erori/avertismente în audit. Migrarea exactă R16 → R16.1 a trecut în Original și Master, inclusiv păstrarea istoricului economic și paritatea de gameplay la prima etapă. Toate rezultatele din `docs/r161-qa/`. Nu confunda probele Node VM cu testare browser/telefon/Drive.

- R16.2: intervenție urgentă la cererea utilizatorului după cinci capturi Android cu texte RO în modul EN. Corecția privește afișarea, nu formulele. Vezi `docs/r162-release.md` și logurile din `docs/r162-qa/`. Manualul și unele subfluxuri dinamice rămân parțial localizate.

- R16.3: audit extins RO/EN, 83 lecții, 398 câmpuri, 108 câmpuri tactice, 89 scenarii browser izolat; 299/299 static, 29/29 localizare, 3/3 community, 68/68 regresie înaintea ultimelor marcaje, Master integral timeout. Vezi `docs/r163-release.md` și `docs/r163-qa/`. Nu certifica toate stările jocului.

- R16.4: corecție responsivă carduri de carieră (Șterge/Continuă), bara de meci, linkuri de navigare cu lățime completă; localizarea metadatelor de slot. Motorul și Drive sunt identice la nivel de fișier cu R16.3. 286/286 combinații de layout, 44/44 teste Node țintite, 299/299 static. Vezi `docs/r164-release.md`.
- R17: utilizatorul a confirmat personal instalarea PWA pe mobil, funcționarea pe mobil și sincronizarea Google Drive. Nu confunda aceste confirmări cu probe de restaurare, offline, actualizare și conflict pe două dispozitive.

- R18: carierele ocupate primele, catalog secundar, configurare rapidă explicită în draft și ghid opțional pentru primul meci. 299/299 static, 54/54 regresie țintită, 286/286 layout, 8/8 grupuri de probe prin clickuri. Motor, salvări, Drive identice cu R16.4 la nivel de fișier. Vezi `docs/r18-release.md`, `docs/r18-qa/`. Ținta de onboarding cu utilizatori reali nu a fost măsurată.

- R19: prima extracție de sursă (`src/engine/save-codec.js`, bloc generat în motor), optimizare hash implicit pentru extra. 300/300 static, 5/5 codec, 50/50 regresie, 2/2 paritate după o etapă și citire încrucișată R18/R19, worker Chromium real trecut în harness izolat. Benchmark 5 probe/profil: pack -18,7% Original/-18,3% Master, unpack -11,0%/-20,6%; date compactate și expandate identice la nivel SHA-256. Încărcare simulată 1/3/6 sloturi: o probă/caz; nu sunt măsurători pe telefon. Nu s-au schimbat formulele, cheile, formatul, Drive sau UI. Vezi `docs/r19-release.md` și `docs/r19-qa/`. Profilarea RAM și dispozitivele rămân deschise.

- R19.1: hotfix înainte de R20, raport tehnic fără descriere, link GitHub real și fallback, documente juridice cu revenire relativă, RO/EN diagnostic. 300/300 static, 60/60 Node, 21/21 grupuri Chromium, download nativ cu bytes verificați, zero erori finale. Clipboard/share simulate; navigarea HTTP a fost blocată. Repository public confirmat prin conector, nicio publicare sau raport real. Motor și Drive identice cu R19. Vezi `docs/r191-release.md`.

## Priorități restante

1. Gate de stabilitate: Node 24, checkout Git complet și `npm test`, inclusiv 6 migrări istorice; Chromium/PWA update, offline și restore; Android fizic și Drive real pe două dispozitive, conturi și conflicte. Exportă carierele înainte de update; nu șterge datele browserului. Nu publica dacă apare risc de pierdere a progresului.
2. R16.5 (propunere): extinde cohortele de simulare pe 10 sezoane, apoi 25, pe ambele profiluri, seed-uri 2917/42/2026, club existent vs De la zero, dificultăți variate. Folosește `npm run audit:economy -- --country CAN --profile master --seasons 10 --seed 2917 --report /tmp/can-master-10.json`. Nu inventa rezultate nerulate. Semnale: AND|1/2, SMR|1, JPN|2/3, FRA|4; vezi `docs/r161-qa/summary.md`.
3. R19 continuare: măsurători RAM și performanță pe Android/desktop, extracții după profilare, cu paritate. În paralel, localizare în scenarii rare, validare R18 cu utilizatori reali (8–12 testeri, țintă 80% în maximum 5 minute fără ajutor) și măsurători pe mobil. Testează performanța pe dispozitive; costul JSON compact nu este consum RAM și nu este gzip.
4. Abia după cohortele multianuale: ipoteze și patch-uri de calibrare separate; reînnoiri, niveluri și efecte staff, diferențe economice, bugete și transferuri. Compară aceeași configurație înainte/după.
5. Nu extinde numărul de ligi, nu rescrie motorul și nu activa monetizarea până la închiderea riscurilor urgente.

## Prompt de continuare

„Continuăm Manager Football World. Folosește arhiva R19.1 candidat atașată ca bază exactă, citește AGENTS.md, HANDOVER.md, docs/r191-release.md, docs/r19-release.md, docs/r18-release.md, docs/r164-release.md, docs/r163-release.md, docs/r162-release.md și docs/r161-release.md. Continuă localizarea pe traseele rămase; apoi validează carierele lungi. Începe cu următorul pas prioritar: simulări reproductibile multianuale 10/25 sezoane cu audit:economy și păstrează formulele neschimbate până la replicarea semnalelor. Raportează exact probele rulate, blocajele și hash-ul motorului; livrează o arhivă separată dacă modifici proiectul. Nu face publicare sau merge și păstrează compatibilitatea cu salvările. Când estimezi aproximativ 85% din context, avertizează și actualizează HANDOVER.md. Nu pretinde că ai un contor exact.”
