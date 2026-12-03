# Dezvoltare și lansare

## Verificări locale

Folosește Node.js 24 și npm din rădăcina repository-ului. Playwright descarcă un Chromium compatibil. Pe Linux, folosește `--with-deps` dacă lipsesc bibliotecile de sistem.

```sh
npm ci
npx playwright-core install chromium
npm test
```

Dacă ai deja Chromium instalat, folosește `CHROMIUM_EXECUTABLE=/cale/către/chromium npm test`.

| Comandă | Acoperire |
| --- | --- |
| `npm run check:static` | Fișiere și legături locale, sintaxă JS, manifest, identificatori de versiune, liste offline și integritatea fișierelor protejate. |
| `npm run test:unit` | Validarea unei cariere sintetice, ID-uri duplicate, vârstă invalidă și penalizare în clasament. |
| `npm run test:engine` | Node VM cu stocare simulată. Un sezon complet în România, Anglia și Canada. Seed 2917, dificultate Accesibil. |
| `npm run test:browser` | Chromium cu server HTTP local și date sintetice. Aliasul Preview 1 pe mobil, creare carieră pe desktop, salvare în IndexedDB și restaurare după reîncărcare. |

Browserul blochează cererile externe și service workers. Testul IndexedDB folosește implementarea browserului. Instalarea și actualizarea PWA, Android fizic și Google OAuth/Drive real necesită validare separată cu proprietarul. Notează rezultatele pe SHA-ul verificat, folosind **PASS**, **FAIL**, **BLOCKED** sau **NOT RUN**.

Pentru extinderea auditului de motor poți genera un raport JSON separat de repository:

```sh
node scripts/check-engine.mjs --countries all --seasons 1 --seed 2917 --report /tmp/mf-audit.json
```

## PR și publicare

1. Pornește de la `main` și deschide un PR separat pentru issue. Notează SHA-ul de bază, impactul asupra salvărilor și verificările executate.
2. Verifică rezultatele **MF checks** pe commit-ul candidat înainte de merge. Proprietarul poate face obligatoriu jobul **Static, engine and browser checks** în regulile pentru `main`, după prima rulare. Starea actuală a workflow-ului nu configurează acea regulă.
3. Verifică matricea de acceptare a milestone-ului, actualizează changelog-ul și înregistrează SHA-ul versiunii anterioare. Exportă carierele care vor fi folosite în verificări manuale. Păstrează fișierele exportate în afara Git.
4. După aprobarea proprietarului, GitHub Pages preia jocul din rădăcina ramurii `main`. CI de PR nu publică. Verifică deploymentul și lansarea pe o carieră de test. Proprietarul aprobă și tag-ul de release.

## Revenire la versiunea anterioară

Deschide un PR de revert pentru commitul de release, verifică din nou CI și caută eventuale incompatibilități de salvare între versiuni. Dacă o versiune anterioară nu poate deschide o salvare nouă, păstrează exportul nou și folosește backup-ul compatibil într-un slot liber. După aprobare, verifică rularea Pages și versiunea servită. Păstrează datele din browser.
