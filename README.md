# Passa blicken

Sällskapsspel om kroppsspråk för 2–8 spelare runt en mobil. Tecknade 3D-figurer spelar scener utan ord,
och bordet tolkar, gissar forskningen, gör charader och utmaningar. Syskon till Passa tecknet, vars motor
(`motor/`, MIT-licens) används oförändrad.

Två lägen:

- **Kidsläge, 10–14 år:** kompisar, släkten, familjen, skolan och idrotten. Ingen romantik.
- **Vuxenläge:** dessutom kärlek, jobbet och gymmet, med vassare skämt. Inget explicit.

## Filer

| Fil | Vad |
| --- | --- |
| `index.html` | Spelet: vyerna och flödet. |
| `spel.js` | Logiken utan skärm: kortlekar, poäng och priser. |
| `kort.js` | Ämnen, fakta med källor, faktakort, charader, Vem i rummet och utmaningar. |
| `kort-bank.js` | Kortbanken: fler fakta, Prata om, Gissa mig och saker att prova. |
| `scener.js`, `scener-karlek.js`, `scener-missar.js` | De animerade scenerna, som ren data. |
| `gester.js` | Färdiga handposer att bygga scener av. |
| `scen3d.js` | Ställer en till tre figurer i samma scen, med rekvisita. |
| `bana.js` | Lägger händernas väg mellan poserna: runt kroppen, med armbågen och handleden inom sitt rörelseomfång och i lagom fart. |
| `kontroll.js`, `kontroll.html` | Mäter alla klipp bild för bild: armar genom kroppar, handledsvinkel, axelns omfång och fart. |
| `roller.js` | Vilka som är barn och vuxna, och reglerna för vad som får visas i vilket läge. |
| `test.mjs` | Regeltester: `node test.mjs`. |
| `prov.html` | Testsida som ritar enskilda ögonblick ur en scen. |

Kör lokalt: `python3 -m http.server 8000`.

## Regler som koden håller

- Barn och tonåringar (`BARNNAMN` i `roller.js`) får aldrig vara med i vuxenläget eller i ämnet kärlek. `losScen` kastar fel annars.
- Kidsläget visar bara kort märkta `kids`. Testet söker också igenom alla kidstexter efter vuxenord.
- Varje faktatext i `kort.js` har en källa med länk. Spelet säger själv att tolkningarna inte har några rätta svar.

## Publicering

Varje push till `main` kör `.github/workflows/pages.yml`: först `node test.mjs`, sedan läggs spelets filer upp på GitHub Pages.
I repots inställningar ska Pages ha källan **GitHub Actions**.
