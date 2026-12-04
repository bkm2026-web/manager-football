# v2.9.17 – World Expansion Stable

Preview 1 are 79 de asociații jucabile și 1.604 denumiri provizorii. Milestone-ul vizează verificarea catalogului, stabilitatea salvărilor și completarea testelor înainte de lansarea stabilă.

| ID | Sarcină | Dependențe |
| --- | --- | --- |
| MF-001 | Protecția salvărilor | — |
| MF-002 | Google Drive | MF-001 |
| MF-003 | Performanță | MF-013 |
| MF-004 | Actualizări PWA | MF-001, MF-013 |
| MF-005 | Catalog geografic complet | — |
| MF-006 | Regulamentele campionatelor · [patch publicat și criterii deschise](mf-006.md) | MF-005 |
| MF-007 | Echilibru economic · [patch publicat și criterii deschise](mf-007-008.md) | MF-006, MF-003 |
| MF-008 | Competiții internaționale · [patch publicat și criterii deschise](mf-007-008.md) | MF-006 |
| MF-009 | Inteligența artificială · [recrutarea cluburilor și criterii deschise](mf-009.md) | MF-007 |
| MF-010 | Dezvoltarea jucătorilor · [progresul la antrenament și criterii deschise](mf-010-011.md) | MF-009 |
| MF-011 | Interfață mobil și desktop · [navigare, acces cu tastatura și criterii deschise](mf-010-011.md) | MF-004 |
| MF-012 | Editor PRO · [previzualizare, resetare individuală și criterii deschise](mf-012.md) | MF-001, MF-011 |
| MF-013 | Infrastructură GitHub și teste de bază | — |
| MF-014 | Testare finală | MF-001–MF-013 |
| MF-015 | [Rapoarte, triere și recuperare](mf-015.md) · adăugat separat | MF-001, MF-013 |

Începem cu MF-013, apoi MF-001 și MF-004. MF-003 poate porni după CI. MF-005 poate porni după inventarierea ID-urilor. MF-014 încheie acceptarea cu teste pe toate asociațiile, cariere lungi și verificări pe dispozitive și conturi de test.

Pachetul MF-002, MF-003 și MF-005 este inclus în build-ul Preview 1 `2.9.17-preview1-mf002-003-005`. [Implementare, măsurători și criterii încă deschise](mf-002-003-005.md)


## Lansare în Google Play

Există șase etape pentru distribuția Android, cu sarcinile PLAY-01–PLAY-16. Pregătirea jocului și clarificarea contului și a domeniului pot începe în paralel. Validarea pe telefon și cerințele din Play Console stabilesc când se poate cere acces la producție. [Roadmap Google Play](play-store.md) · [Evaluarea externă 2.9.2 beta](evaluare-2.9.2-beta.md)
