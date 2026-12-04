---
title: "Mjesečni SEO izvještaj za klijenta u PDF-u s Claudeom, korak po korak"
description: "Isti izvori kao dnevni izvještaj, HTML predložak s grafom, Claudeov sažetak samo iz brojki, PDF s Playwrightom i slanje početkom mjeseca. Primjer na stvarnim podacima."
date: 2026-12-04
translation: monthly-seo-report-pdf-claude-en
image: /blog/mjesecni-seo-izvjestaj-pdf-claude/naslovna.png
imageAlt: "Vodič: mjesečni SEO izvještaj za klijenta u PDF-u s Claudeom"
about:
  - name: "Google Search Console"
  - name: "Playwright"
  - name: "Claude Code"
faq:
  - q: "Kojeg dana u mjesecu poslati izvještaj?"
    a: "Search Console zadnja dva do tri dana prikazuje kao privremene podatke, a GA4 obrađuje podatke 24 do 48 sati. Zato je najbolje 1. u mjesecu napraviti nacrt za sebe, a klijentu poslati 3. ili 4., kad su brojke za zadnje dane konačne."
  - q: "Smije li Claude sam pisati tekst za klijenta?"
    a: "Smije, ali samo iz brojki u datoteci s podacima tog klijenta. U upitu zadajte da svaka brojka mora biti iz datoteke, a prva dva-tri mjeseca pročitajte sažetak prije slanja."
  - q: "Zašto Playwright, a ne alat za izvještaje?"
    a: "Jer predložak ostaje vaš: HTML i CSS koje Claude mijenja u kodu, isti izgled svaki mjesec i bez pretplate. Playwright pretvara stranicu u PDF u Chromiumu (metoda page.pdf radi samo u Chromiumu)."
  - q: "Što ne smije ući u izvještaj?"
    a: "Interni podaci agencije (budžeti, marže, satnice), podaci drugih klijenata, promptovi iz alata za praćenje AI vidljivosti, interne bilješke i sirovi izvozi. Claude za izvještaj dobiva samo datoteku s podacima tog klijenta."
sources:
  - name: "Playwright: page.pdf()"
    url: "https://playwright.dev/docs/api/class-page#page-pdf"
  - name: "Google: Search Console Performance report (svježi i konačni podaci)"
    url: "https://support.google.com/webmasters/answer/7576553"
  - name: "Claude Code: zakazani zadaci"
    url: "https://code.claude.com/docs/en/routines"
howto:
  name: "Kako napraviti mjesečni SEO izvještaj u PDF-u s Claudeom"
  totalTime: "PT45M"
  steps:
    - "Povucite podatke za prošli i pretprošli mjesec u jednu datoteku po klijentu."
    - "Napravite HTML predložak s brojkama, grafom i tablicama."
    - "Neka Claude napiše sažetak i sljedeće korake samo iz brojki u datoteci."
    - "Pretvorite HTML u PDF s Playwrightom."
    - "Zakažite nacrt za 1. u mjesecu, a slanje klijentu nakon vaše provjere."
---

Dnevni izvještaj je za vas: kratak e-mail svako jutro, da primijetite problem dok je mali. Klijentu treba nešto drugo: jednom mjesečno, dvije stranice, jasno što je poraslo, što donosi klikove i što radimo sljedeće. U PDF-u, jer ga proslijedi direktoru.

Ovdje je cijeli postupak s Claude Codeom, a primjer je napravljen na **stvarnim podacima Search Consolea za serprise.agency za studeni 2026.** (bez ijednog klijenta).

![Shema: podaci, predložak, Claudeov sažetak, PDF i slanje početkom mjeseca](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-shema.png)

## Kako izgleda rezultat

Dvije stranice A4. Prva: tri ključne brojke uz usporedbu s prošlim mjesecom, graf po danima i sažetak u tri rečenice. Druga: stranice i upiti s najviše klikova, prilike i sljedeći koraci.

![Prva stranica izvještaja: klikovi, impresije, CTR, graf i sažetak za studeni 2026.](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-stranica-1.png)

![Druga stranica izvještaja: stranice, upiti, prilike i sljedeći koraci](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-stranica-2.png)

Brojke iz primjera (Search Console, serprise.agency):

| | Listopad 2026. | Studeni 2026. |
|---|---|---|
| Klikovi | 31 | 86 |
| Impresije | 3.282 | 7.905 |
| Prosječni CTR | 0,94 % | 1,09 % |

U drugoj polovici studenog web je imao u prosjeku 355 impresija dnevno, naspram 172 u prvoj. Takve stvari izvještaj mora reći jednom rečenicom, a graf ih mora pokazati bez objašnjavanja.

## Što vam treba

- Claude Code spojen na izvore koje već koristite za dnevni izvještaj: Search Console, GA4, po potrebi Google Business Profile i Bing. Postupak je u vodiču [Dnevni SEO izvještaj e-mailom s Claudeom](/blog/dnevni-seo-izvjestaj-claude/).
- Node.js i Playwright (`npm i playwright`, pa `npx playwright install chromium`).
- 45 minuta za prvi izvještaj, poslije nekoliko minuta mjesečno.

## Korak 1: podaci u jednu datoteku po klijentu

Prvo pravilo: **jedan klijent, jedna datoteka**. Claude za izvještaj nikad ne dobiva cijelu mapu s podacima svih klijenata.

Zamolite Claudea:

```text
Napiši scripts/fetch-month.mjs: za klijenta iz clients/<ime>.json povuci prošli i pretprošli mjesec
iz Search Consolea (klikovi i impresije po danu, top 10 stranica, top 10 upita, upiti na poziciji 5-20
s barem 30 impresija), iz GA4 sesije i ključne događaje, i spremi sve u reports/<ime>/<mjesec>/data.json.
```

U primjeru su samo podaci Search Consolea. GA4, Business Profile i Bing dodaju se kao novi blokovi u istu datoteku.

## Korak 2: HTML predložak

Predložak je obična HTML stranica s CSS-om za ispis. Graf je SVG koji skripta nacrta iz brojki, bez vanjskih biblioteka, pa PDF izgleda isto svaki mjesec.

Što ide na prvu stranicu:

1. Tri brojke s usporedbom: klikovi, impresije, prosječni CTR (u postocima i apsolutno).
2. Graf po danima za dva mjeseca, s crtom gdje počinje novi mjesec.
3. Sažetak u tri rečenice.

Na drugu: top stranice, top upiti, prilike (pozicija 5 do 20, malo ili nimalo klikova) i tri sljedeća koraka.

## Korak 3: Claudeov sažetak, samo iz brojki

![Korak 3: upit za sažetak i odgovor iz primjera](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-korak-1-sazetak.png)

Upit je isti svaki mjesec:

```text
Napiši 3 rečenice za klijenta iz data.json: što je poraslo, što donosi klikove, gdje je prilika.
Svaka brojka mora biti iz datoteke, bez zaokruživanja i pogađanja. Zatim 3 sljedeća koraka.
Bez stručnih kratica koje klijent ne zna. Bez riječi "značajno" i "drastično".
```

Iz primjera za studeni Claude je izvukao:

- Najviše klikova (32) donosi vodič o isteklim domenama, iako je u prosjeku na 16. poziciji.
- Novi vodiči o Claude Codeu (Search Console i GA4) imaju zajedno 927 impresija i 10 klikova: rastu u prikazima, još ne u klikovima.
- Prilika: upit "how do i get my business in chatgpt?" ima 90 impresija na prosječnoj poziciji 5,9 i nijedan klik, pa je prvi korak novi naslov i opis te stranice.

Te rečenice su korisne jer svaka vodi do odluke. Rečenica "promet je porastao" ne vodi nikamo.

## Korak 4: HTML u PDF s Playwrightom

![Korak 4: HTML u PDF s Playwrightom i CSS za A4](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-korak-2-pdf.png)

Srž skripte je nekoliko redaka:

```js
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html);                 // predložak s brojkama, grafom i sažetkom
await page.pdf({ path: 'reports/klijent/2026-11/izvjestaj.pdf', format: 'A4', printBackground: true });
await browser.close();
```

I u CSS-u:

```css
@page { size: A4; margin: 16mm 14mm }
.pb { page-break-before: always }   /* druga stranica počinje tablicama */
```

`page.pdf()` radi samo u Chromiumu, pa skripta mora pokretati baš njega.

## Korak 5: slanje i zakazivanje

![Korak 5: zakazani zadatak u Claude Codeu, GitHub Actions ili ručno](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-korak-3-slanje.png)

Search Console zadnja dva do tri dana u mjesecu prikazuje kao privremene podatke. Zato predlažemo dva koraka:

1. **1. u mjesecu**: zakazani zadatak u Claude Codeu napravi nacrt i pošalje ga vama.
2. **3. ili 4. u mjesecu**: kad su podaci konačni, Claude ponovno povuče brojke, vi pročitate sažetak i tek onda ide klijentu.

Zakazati se može kao zakazani zadatak u Claude Codeu u oblaku, preko GitHub Actionsa ili cronom na vlastitom serveru. Sve tri opcije i načini slanja e-maila (Resend, Gmail) opisani su u [vodiču za dnevni izvještaj](/blog/dnevni-seo-izvjestaj-claude/).

Prvih nekoliko mjeseci PDF neka uvijek ide prvo vama.

## Što nikad ne ide u PDF klijentu

![Što ne ide u izvještaj: interni podaci, drugi klijenti, promptovi za praćenje, bilješke, ključevi](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-sto-ne-ide.png)

- **Budžeti, marže i satnice.** To su podaci agencije, ne klijenta.
- **Drugi klijenti.** Ni kao "anonimni primjer": u maloj niši se prepozna.
- **Promptovi iz alata za praćenje AI vidljivosti.** Ulaze u Search Console kao upiti i kvare CTR; prije izvještaja ih izbacite.
- **Interne bilješke i planovi za ponudu.** To je razgovor s klijentom, ne izvještaj.
- **Sirovi izvozi i ključevi.** U PDF idu samo tablice i sažeci.

U `CLAUDE.md` je dovoljno jedno pravilo:

```text
Mjesečni izvještaj: čitaj samo reports/<klijent>/<mjesec>/data.json. Svaka brojka iz te datoteke.
Nikad ne uključuj budžete, druge klijente, interne bilješke ni promptove za praćenje.
```

## Najčešće greške

- **Izvještaj 1. u mjesecu s privremenim podacima.** Brojke za zadnje dane kasnije se promijene, a klijent ima stari PDF.
- **Previše tablica.** Dvije stranice su dovoljne; ostalo je prilog na zahtjev.
- **Sažetak bez odluke.** Svaka rečenica treba voditi do koraka.
- **Prosjeci bez usporedbe.** Brojka bez prošlog mjeseca klijentu ne govori ništa.
