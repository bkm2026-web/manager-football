# PRIV-01 — Politica de confidențialitate

Build `2.9.5-priv01-policy-rc1` · candidat TEST · instalat peste UX-01 (`97d42be675ddd9c432777a7ce790a45cd54d3120`). Data: 6 decembrie 2026.

## Livrare

- `privacy.html`: pagină în limba română, responsive, fără scripturi, formulare, beacon sau alte resurse externe încărcate automat. Accesibilă înaintea deschiderii unei cariere, din Joc → Despre joc, Contul meu și dialogul de feedback. Se deschide separat pentru a nu întrerupe cariera. Inclusă în inventarul PWA verificat și în rutele de navigare offline.
- Politica descrie datele din carieră, preferințele, cele șase sloturi locale (doar primele trei sincronizabile), jurnalul local de diagnostic și erorile, exporturile, Google OAuth/Drive, găzduirea, Cloudflare Web Analytics, rapoartele publice și edițiile demo. Identitatea și contactul operatorului sunt marcate explicit pentru completare. Este un proiect pentru TEST, nu o certificare juridică.
- Nu sunt modificate formulele motorului, schema salvărilor, accesul PRO, permisiunea OAuth, tokenul Cloudflare sau comportamentul existent al analiticelor. `engine.js` SHA-256 `d6dcafdd14467c4731b1af35e2b233b3181858551a8dd8943ed47ff5d1c9834c`.

## Bază factuală și referințe

- `docs/data-safety.md` (inventar istoric), actualizat prin inspecția `index.html`, `start.html`, `js/cloud-save.js`, `js/ui.js`, `js/engine.js`, `js/launch-hq.js`, `sw.js` din baza UX-01. OAuth: `drive.appdata`; API `about?fields=user(permissionId,emailAddress,displayName)`; token în memoria sesiunii; metadate locale; trei revizii confirmate pe lanț unic când curățarea reușește. Logout nu revocă accesul Google. Rapoartele GitHub primesc textul voluntar în URL înainte de publicare; detaliile tehnice sunt exportate separat.
- [RGPD — art. 13 și drepturile persoanelor](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=ro), [ANSPDCP](https://www.dataprotection.ro/).
- [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), [OAuth privacy policy requirements](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification).
- [GitHub Pages data collection](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection), [Cloudflare RUM privacy](https://developers.cloudflare.com/web-analytics/get-started/rum-beacon/), [Cloudflare Web Analytics FAQ](https://developers.cloudflare.com/web-analytics/faq/).

## Probe executate

- `npm run check:static`: 170/170 PASS; inventar PWA cu 26 de resurse și hashuri regenerate.
- `npm run test:privacy`: 5/5 PASS; verificări de structură, inventar, linkuri, fluxuri declarate și protecția motorului/configurației.
- `npm run test:hq`: 11/11 PASS; `npm run test:launch`: 3/3 PASS. `node --check tests/browser.test.mjs`: PASS.
- Chromium cu HTML și resurse încărcate inline, stocare simulată: pagina standalone nu a inițiat nicio cerere externă, fără depășire orizontală la 320/390/768/1536 px; linkurile din pornire, Joc, Despre joc și dialogul de feedback există, zero erori JavaScript. Nu s-au efectuat autentificare Google, navigarea HTTP reală a linkului, instalarea PWA sau testul offline real. Proba browser CI este inclusă, nu a fost executată local prin HTTP.

## Verificări la instalarea în Cloud

- Site-ul privat de test oferă `privacy.html` direct. Chromium a deschis politica din pornire și a verificat linkurile din Joc, Despre joc, Contul meu și dialogul de feedback.
- Pagina separată a fost încărcată online și reîncărcată offline din service worker. La 320, 390, 768 și 1536 px nu s-au observat cereri externe automate sau depășirea lățimii paginii.
- Din baza UX-01 au fost păstrate scurtătura de finanțe din Centrul de comandă și testul de simulare din meniul compact.

## Condiții obligatorii înainte de publicarea politicii

1. Proprietarul confirmă numele juridic al operatorului (persoană fizică sau entitate), contactul privat funcțional și adresa de contact/datele necesare. Completează câmpurile din secțiunea 1 și elimină avertismentul TEST numai după finalizare. Nu folosi issue public drept canal pentru cereri GDPR.
2. Confirmă temeiurile juridice pentru fiecare flux, interesul legitim și evaluarea sa, după caz, retenția corespondenței de suport, rolurile furnizorilor, transferurile internaționale și garanțiile. Verifică în Cloudflare setările efective de regiuni, retenție și acces; beaconul existent pornește automat, fără un comutator în joc. Decide dacă este necesară o alegere de analitice înainte de încărcare; nu presupune că lipsa cookie-urilor înseamnă conformitate automată.
3. Confirmă publicul țintă și cerințele privind minorii. Evaluează textul final juridic pentru România/UE și eventualele jurisdicții în care jocul va fi distribuit.
4. Testează linkul HTTPS public (fără cont), accesul din joc și contul Google Drive; după aprobarea politicii, înregistrează URL-ul public în configurația OAuth Google Cloud. Pentru Play Store, folosește o versiune finală, publică, actualizată și corelată cu Data safety pentru aplicația construită.
5. Revizuiește politica înainte de introducerea oricărei plăți, licențe, autentificări comerciale sau noi servicii. Nu publica pe main înainte de aprobare.
