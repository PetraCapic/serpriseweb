---
title: "Mjesečni SEO izvještaj za klijenta u PDF-u s Claudeom: predložak i 10 promptova"
description: "Redoslijed koji klijent stvarno čita, predložak za preuzimanje, 10 promptova, popis rada iz pull requestova, AI vidljivost i kontrolni popis prije slanja."
date: 2026-12-06
translation: monthly-seo-report-pdf-claude-en
image: /blog/mjesecni-seo-izvjestaj-pdf-claude/naslovna.png
imageAlt: "Vodič: mjesečni SEO izvještaj za klijenta u PDF-u s Claudeom, predložak i promptovi"
about:
  - name: "Google Search Console"
  - name: "Google Analytics 4"
  - name: "Claude Code"
faq:
  - q: "Kojeg dana u mjesecu poslati izvještaj?"
    a: "Search Console zadnje dane prikazuje kao privremene podatke, a GA4 obrađuje podatke 24 do 48 sati. Zato nacrt napravite 1. u mjesecu za sebe, a klijentu pošaljite 3. ili 4., kad su podaci konačni."
  - q: "Što ide na prvu stranicu?"
    a: "Sažetak u tri rečenice za upravu i poslovni rezultati: upiti, pozivi i prodaja. Klikovi i impresije idu iza toga, a tehnički detalji na kraj ili u prilog."
  - q: "Kako prikazati AI vidljivost?"
    a: "Kao zaseban dio: AI impresije i klikovi iz Search Consolea, posjete s ChatGPT-a i sličnih alata iz GA4 i ručna provjera desetak pitanja. Bez jednog zbrojnog AI rezultata i bez tvrdnje da je AI vidljivost donijela upite."
  - q: "Je li Claude jeftiniji od alata za izvještaje?"
    a: "Ako već plaćate Claude, predložak i skripta ne koštaju ništa dodatno. AgencyAnalytics na službenoj stranici navodi 20 dolara po klijentu mjesečno uz godišnju naplatu, a Googleov Data Studio (bivši Looker Studio) ima besplatnu osnovnu verziju. Alati daju gotove nadzorne ploče; Claude daje sažetak i popis rada napisan za klijenta."
  - q: "Smiju li se u primjerima koristiti stvarni podaci?"
    a: "Ne. Svi primjeri u ovom članku i u predlošku su izmišljeni. Podaci klijenta ostaju u njegovoj mapi i nikad ne idu u javne primjere."
sources:
  - name: "Nightwatch: predložak mjesečnog SEO izvještaja"
    url: "https://nightwatch.io/blog/monthly-seo-report-template/"
  - name: "AgencyAnalytics: najčešće greške u izvještajima za klijente"
    url: "https://agencyanalytics.com/blog/client-reporting-mistakes"
  - name: "Conductor: SEO izvještaji za upravu"
    url: "https://www.conductor.com/academy/seo-reporting/"
  - name: "Search Engine Land: SEO izvještaji za upravu"
    url: "https://searchengineland.com/make-better-seo-reports-for-c-suite-393922"
  - name: "Google: Generative AI performance report u Search Consoleu"
    url: "https://support.google.com/webmasters/answer/16984139"
  - name: "AgencyAnalytics: cijene"
    url: "https://agencyanalytics.com/pricing"
  - name: "Google Cloud: Data Studio cijene"
    url: "https://cloud.google.com/looker-studio"
  - name: "Playwright: page.pdf()"
    url: "https://playwright.dev/docs/api/class-page#page-pdf"
howto:
  name: "Kako napraviti mjesečni SEO izvještaj u PDF-u s Claudeom"
  totalTime: "PT60M"
  steps:
    - "Povucite podatke klijenta za prošli i pretprošli mjesec u jednu datoteku."
    - "Preuzmite predložak i prilagodite sekcije klijentu."
    - "Neka Claude iz pull requestova napiše popis rada."
    - "Promptovima napravite sažetak, objašnjenje padova i sljedeće korake."
    - "Pretvorite HTML u PDF s Playwrightom."
    - "Prođite kontrolni popis i pošaljite 3. ili 4. u mjesecu."
---

Većina SEO izvještaja ne prođe prvu stranicu. Klijent pogleda brojku na vrhu, ne zna je li dobra, i zatvori PDF. Vodiči agencija i alata za izvještaje slažu se oko istog: prva stranica mora se pročitati za dvije minute, poslovni rezultati idu prije klikova, a uz rezultate mora pisati što je agencija radila.

U ovom vodiču su redoslijed, predložak za preuzimanje, 10 promptova koje Claude koristi svaki mjesec, popis rada koji Claude složi sam iz pull requestova i kontrolni popis prije slanja.

**Sve brojke u primjerima i u predlošku su izmišljene.** Podaci klijenta nikad ne idu u javne primjere, a ni vaši.

![Redoslijed izvještaja: sažetak, poslovni rezultati, vidljivost, AI vidljivost, rad i sljedeći koraci](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-redoslijed.png)

## Kako izgleda (primjer s izmišljenim podacima)

![Prva stranica primjera: sažetak za upravu, poslovni rezultati, vidljivost i AI vidljivost (izmišljeni podaci)](/blog/mjesecni-seo-izvjestaj-pdf-claude/primjer-stranica-1.png)

![Druga stranica primjera: što smo napravili, novi linkovi i sljedeći koraci (izmišljeni podaci)](/blog/mjesecni-seo-izvjestaj-pdf-claude/primjer-stranica-2.png)

[Preuzmite predložak (HTML)](/blog/mjesecni-seo-izvjestaj-pdf-claude/predlozak-izvjestaja.html). Otvorite ga u pregledniku, a Claude u njega upiše podatke klijenta umjesto primjera.

## Redoslijed koji klijent stvarno čita

1. **Sažetak za upravu, tri rečenice.** Piše se zadnji, kad znate što je najvažnije. Najjači rezultat ide u prvu rečenicu.
2. **Poslovni rezultati.** Upiti s obrazaca, pozivi iz Google Business Profilea, prodaja iz organskog prometa. Uvijek uz prošli mjesec.
3. **Vidljivost u Googleu.** Klikovi i impresije. Ako nešto pada, jedna rečenica zašto, npr. "impresije za brend pale su jer je završila sezonska kampanja".
4. **AI vidljivost, zasebno.** Detalji su u dijelu ispod.
5. **Što smo napravili.** Pet stavki razumljivih klijentu.
6. **Novi linkovi.** Gdje, kakav autoritet, vrsta linka. Uvijek s pravim URL-ovima u prilogu, nikad samo broj.
7. **Tri sljedeća koraka.** Svaki mora proizlaziti iz nečega u izvještaju.

Ono što ne ide u izvještaj: metrike koje ne možete povezati s upitima, prodajom ili uštedom. Ako ih klijent traži, idu u prilog.

## Korak 1: podaci u jednu datoteku po klijentu

Jedan klijent, jedna datoteka. Claude za izvještaj nikad ne dobiva cijelu mapu svih klijenata.

```text
Napiši scripts/fetch-month.mjs: za klijenta iz clients/<ime>.json povuci prošli i pretprošli mjesec:
Search Console (klikovi, impresije, top stranice, Generative AI izvještaj ako je dostupan),
GA4 (sesije po kanalu, ključni događaji, prodaja, sesije s izvora chatgpt.com, perplexity.ai i sličnih),
Business Profile (pozivi, upute, klikovi na web). Spremi u reports/<ime>/<mjesec>/data.json.
```

Kako spojiti izvore opisano je u vodičima za [Search Console](/blog/claude-code-google-search-console/), [GA4](/blog/claude-code-google-analytics-4/) i [Business Profile](/blog/claude-code-google-business-profile/).

## Korak 2: popis rada iz pull requestova

Klijent rijetko zna što je agencija radila cijeli mjesec. Ako sve promjene na webu idu kroz Claude Code i GitHub, popis već postoji.

![Popis rada: Claude grupira spojene pull requestove u pet stavki za klijenta](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-popis-rada.png)

```text
Izlistaj spojene pull requestove u repozitoriju klijenta od 1. do 30. u mjesecu.
Grupiraj ih u najviše 5 stavki razumljivih klijentu. Bez naziva grana i tehničkih izraza.
Uz svaku stavku jedna brojka ako postoji (npr. LCP prije i poslije).
```

To je dio koji najviše štedi vremena na sastanku: odgovor na "što ste radili" je već u PDF-u.

## Korak 3: AI vidljivost kao zaseban dio

![AI vidljivost: Search Console Generative AI, GA4 i ručna provjera pitanja](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-ai-vidljivost.png)

- **Search Console, Generative AI izvještaj:** AI impresije i klikovi po stranici. Google ga je uveo 2026., a dostupnost se razlikuje od weba do weba, pa ga provjerite za svakog klijenta.
- **GA4:** posjete s izvora poput chatgpt.com i perplexity.ai.
- **Ručna provjera desetak pitanja** koja kupci postavljaju: spominje li AI klijenta i koga još.

Dva pravila: AI vidljivost ne zbrajajte s klasičnim SEO-om u jedan rezultat, i ne tvrdite da je ona donijela upite. Pokažite ih jedno uz drugo.

## Korak 4: 10 promptova

![10 promptova za mjesečni izvještaj](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-promptovi.png)

Svi čitaju samo `reports/<klijent>/<mjesec>/data.json`.

1. **Sažetak za upravu:** "Napiši 3 rečenice za upravu: najjači poslovni rezultat, što ga je donijelo, gdje je prilika. Svaka brojka iz data.json, bez zaokruživanja."
2. **Objasni pad:** "Za svaku metriku s padom većim od 10 % napiši jednu rečenicu uzroka iz podataka. Ako uzrok nije u podacima, napiši 'uzrok još istražujemo'."
3. **Nađi anomalije:** "Izlistaj stranice s padom klikova većim od 20 % i stranice s rastom impresija bez rasta klikova."
4. **Popis rada:** prompt iz koraka 2.
5. **Novi linkovi:** "Iz links.csv izlistaj nove linkove ovog mjeseca s URL-om, domenom i vrstom. Ne izmišljaj autoritet ako ga nema u datoteci."
6. **AI vidljivost:** "Napiši dvije rečenice o AI impresijama, AI klikovima i posjetama s AI asistenata. Bez tvrdnje o uzročnosti."
7. **Sljedeći koraci:** "Predloži 3 koraka; svaki mora proizlaziti iz konkretne brojke u izvještaju. Navedi koju."
8. **Ton za klijenta:** "Prepiši sažetak za vlasnika malog poduzeća: bez kratica (CTR, LCP), s objašnjenjem u zagradi ako je kratica nužna."
9. **Prijevod:** "Prevedi izvještaj na engleski. Brojke i nazivi stranica ostaju isti."
10. **Provjera brojki:** "Za svaku brojku u izvještaju pokaži gdje je u data.json. Izlistaj brojke koje ne nađeš."

Zadnji prompt pokrenite uvijek, prije slanja.

## Korak 5: HTML u PDF

Predložak je HTML s CSS-om za ispis. Playwright ga pretvara u PDF u Chromiumu (`page.pdf()` radi samo u Chromiumu):

```js
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html);
await page.pdf({ path: 'reports/klijent/2026-11/izvjestaj.pdf', format: 'A4', printBackground: true });
await browser.close();
```

U predlošku je `@page { size: A4 }` i prijelom stranice prije popisa rada, pa izvještaj uvijek ima dvije stranice.

## Korak 6: kontrolni popis prije slanja

![Kontrolni popis prije slanja izvještaja](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-provjera.png)

- Svaka brojka postoji u data.json (prompt 10).
- U izvještaju nema drugih klijenata, ni kao "anonimni primjer".
- Nema internih bilješki, budžeta, marži ni planova za ponudu.
- Promptovi iz alata za praćenje AI vidljivosti izbačeni su iz podataka, jer ulaze u Search Console kao upiti i kvare AI CTR.
- Podaci za zadnje dane mjeseca su konačni: šalje se 3. ili 4. u mjesecu.

Zakazati se može kao zakazani zadatak u Claude Codeu, preko GitHub Actionsa ili cronom; svi načini i slanje e-maila opisani su u vodiču [Dnevni SEO izvještaj e-mailom s Claudeom](/blog/dnevni-seo-izvjestaj-claude/). Prvih nekoliko mjeseci neka PDF uvijek ide prvo vama.

## Claude ili alat za izvještaje?

![Usporedba: AgencyAnalytics, Google Data Studio i Claude Code s predloškom](/blog/mjesecni-seo-izvjestaj-pdf-claude/izvjestaj-alati.png)

| | Cijena (provjereno 6. 12. 2026.) | Što dobijete |
|---|---|---|
| AgencyAnalytics | 20 $ po klijentu mjesečno, godišnja naplata | Gotove nadzorne ploče i više od 90 integracija |
| Google Data Studio (bivši Looker Studio) | Osnovna verzija besplatna | Nadzorne ploče; sažetak pišete sami |
| Claude Code + predložak | Pretplata koju već imate | Vaš predložak, sažetak i popis rada iz koda |

Ako klijent želi nadzornu ploču koju otvara kad hoće, alat ima smisla. Ako želi dvije stranice koje proslijedi direktoru, s objašnjenjem što se dogodilo i što slijedi, predložak i Claude rade bolje.

## Najčešće greške

- **Brojke bez usporedbe.** Brojka bez prošlog mjeseca klijentu ne govori ništa.
- **Sažetak bez odluke.** Svaka rečenica treba voditi do koraka.
- **Linkovi samo kao broj.** Uvijek s URL-ovima.
- **Pad bez objašnjenja.** Jedna rečenica je dovoljna, i "još istražujemo" je bolje od ničega.
- **Jedan AI rezultat za sve.** AI vidljivost ide odvojeno od SEO-a.
