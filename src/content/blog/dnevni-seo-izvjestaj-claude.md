---
title: "Dnevni SEO izvještaj e-mailom s Claudeom: Search Console, GA4, Tag Manager i Bing"
description: "Svako jutro jedan e-mail: klikovi, sesije, nove verzije Tag Managera i Bing crawl, uz Claudeov komentar što se promijenilo. Koraci, zakazivanje i slanje."
date: 2026-11-28
translation: daily-seo-report-claude-en
image: /blog/dnevni-seo-izvjestaj-claude/naslovna.png
imageAlt: "Vodič: dnevni SEO izvještaj e-mailom s Claudeom"
faq:
  - q: "Može li Claude sam slati dnevni izvještaj bez mog računala?"
    a: "Može. Claude Code u oblaku ima zakazane zadatke koji se pokreću po rasporedu, a izvještaj se može slati i iz GitHub Actionsa s Claude Code akcijom. Računalo ne mora biti uključeno."
  - q: "Zašto jučerašnji podaci u izvještaju nisu konačni?"
    a: "Search Console svježe podatke kasnije zamijeni konačnima, a GA4 obrađuje podatke 24 do 48 sati. Zato izvještaj uspoređuje i dan od prije dva dana, a jučerašnje brojke označava kao privremene."
  - q: "Kako poslati e-mail iz skripte bez Google Workspacea?"
    a: "Najjednostavnije preko servisa za transakcijske e-mailove. Resend ima besplatan plan od 100 e-mailova dnevno i 3.000 mjesečno. Gmail s lozinkom aplikacije radi samo uz uključenu potvrdu u dva koraka i Google ga ne preporučuje."
  - q: "Koliko često se zakazani zadatak u Claude Codeu može pokretati?"
    a: "Najčešće jednom na sat. Rasporedi koji bi se pokretali češće se odbijaju, a vremena su u UTC-u osim ako ne zadate vremensku zonu."
sources:
  - name: "Claude Code: zakazani zadaci u oblaku"
    url: "https://code.claude.com/docs/en/routines"
  - name: "Claude Code: GitHub Actions"
    url: "https://code.claude.com/docs/en/github-actions"
  - name: "Claude Code: pokretanje bez sučelja (claude -p)"
    url: "https://code.claude.com/docs/en/headless"
  - name: "Search Console API: Search Analytics query (dataState)"
    url: "https://developers.google.com/webmaster-tools/v1/searchanalytics/query"
  - name: "Analytics Help: svježina podataka (24 do 48 sati)"
    url: "https://support.google.com/analytics/answer/11198161?hl=en"
  - name: "Microsoft Learn: Bing Webmaster API, metode"
    url: "https://learn.microsoft.com/en-us/dotnet/api/microsoft.bing.webmaster.api.interfaces.iwebmasterapi"
  - name: "Resend: kvote besplatnog plana"
    url: "https://resend.com/docs/knowledge-base/account-quotas-and-limits"
  - name: "Google Account Help: lozinke aplikacija"
    url: "https://support.google.com/accounts/answer/185833?hl=en"
howto:
  name: "Kako postaviti dnevni SEO izvještaj e-mailom s Claudeom"
  totalTime: "PT45M"
  steps:
    - "Spojite Search Console, GA4, Tag Manager i Bing Webmaster Tools s Claude Codeom."
    - "Zamolite Claudea da napiše skriptu koja povlači podatke i složi e-mail."
    - "Odaberite način slanja: Resend, Gmail s lozinkom aplikacije ili Gmail API u Workspaceu."
    - "Zakažite pokretanje: zakazani zadatak u Claude Codeu, GitHub Actions ili cron."
    - "Pustite izvještaj tjedan dana i prilagodite pragove upozorenja."
---

Svako jutro otvaranje četiri alata traje dvadeset minuta, a najvažnije se ipak propusti: pad klikova na jednoj stranici, nova verzija Tag Managera koja je slučajno ugasila GA4 oznaku ili val grešaka 5xx u Bingovom crawlu. Dnevni izvještaj to skupi u jedan e-mail, a Claude doda dvije rečenice o tome što se promijenilo i zašto.

Ovaj vodič pretpostavlja da su izvori već spojeni. Ako nisu, krenite od vodiča za [Search Console](/blog/claude-code-google-search-console/), [GA4](/blog/claude-code-google-analytics-4/), [Tag Manager](/blog/claude-code-google-tag-manager/) i [Bing Webmaster Tools](/blog/claude-code-bing-webmaster-tools/).

![Shema dnevnog izvještaja: četiri izvora, skripta, Claudeov komentar i e-mail u 7:30](/blog/dnevni-seo-izvjestaj-claude/izvjestaj-shema.png)

## Što je u izvještaju

| Izvor | Što izvještaj pokazuje | Zašto |
|---|---|---|
| Search Console | Klikovi i impresije za jučer i prošli tjedan, stranice i upiti s najvećim padom i rastom | Prvi znak problema s rangiranjem |
| GA4 | Sesije po kanalu i ključni događaji za dan od prije dva dana | GA4 obrađuje podatke 24 do 48 sati |
| Tag Manager | Je li od jučer objavljena nova verzija, s imenom i opisom | Objašnjava nagle promjene u GA4 |
| Bing Webmaster Tools | Klikovi i impresije po danu, greške 4xx i 5xx u crawlu | Bing i Copilot, i rani znak tehničkih problema |

Na kraju je Claudeov komentar: tri stavke koje treba pogledati danas, svaka s brojkom i linkom.

![Primjer dnevnog izvještaja: stvarne brojke iz Search Consolea za serprise.agency i ilustrativni podaci za ostale izvore](/blog/dnevni-seo-izvjestaj-claude/izvjestaj-primjer.png)

Brojke iz Search Consolea na slici su stvarne za naš web: od 20. do 26. studenoga 23 klika i 2.601 impresija, u odnosu na 12 klikova i 1.797 impresija tjedan prije. Podaci za GA4, Tag Manager i Bing na slici su ilustracija formata.

## Korak 1: provjerite da Claude vidi sve izvore

U Claude Codeu pitajte redom:

1. "Povuci klikove iz Search Consolea za zadnjih 7 dana."
2. "Povuci GA4 sesije po kanalu za isto razdoblje."
3. "Koja je zadnja objavljena verzija Tag Manager spremnika i kada?"
4. "Pozovi Bing GetRankAndTrafficStats i GetCrawlStats."

Ako sva četiri odgovora stignu, možete dalje. Svi ključevi moraju biti varijable okruženja (npr. `GOOGLE_SA_KEY_B64` i `BING_WEBMASTER_API_KEY`), nikad u kodu.

## Korak 2: neka Claude napiše skriptu

Zalijepite ovaj zadatak:

```text
Napiši skriptu scripts/daily-report.mjs koja:
1. iz Search Consolea povuče klikove i impresije po danu za zadnjih 14 dana
   (dataState: all) i top 10 stranica s najvećom promjenom klikova tjedan na tjedan;
2. iz GA4 povuče sesije po kanalu i ključne događaje za dan od prije 2 dana i isti dan tjedan ranije;
3. iz Tag Managera provjeri je li u zadnja 24 sata objavljena nova verzija (ime, opis);
4. iz Binga povuče GetRankAndTrafficStats i GetCrawlStats (4xx, 5xx);
5. složi HTML e-mail s tablicama i označi promjene veće od 30 %;
6. ne šalje ništa ako je pozvana s --dry-run, nego ispiše e-mail.
Ključeve čitaj samo iz varijabli okruženja.
```

Pokrenite je s `--dry-run` i pregledajte e-mail prije prvog slanja. Pragove (30 %, top 10) promijenite kasnije, kad vidite koliko je izvještaj "bučan".

**Zašto skripta, a ne samo Claude?** Skripta povlači i slaže brojke uvijek na isti način i ništa ne izmišlja. Claude dolazi na kraju: pročita gotove tablice i napiše komentar. Tako je izvještaj pouzdan, a komentar koristan.

## Korak 3: odaberite način slanja

![Korak 3: tri načina slanja e-maila iz skripte i kada koji odabrati](/blog/dnevni-seo-izvjestaj-claude/izvjestaj-slanje.png)

| Način | Za koga | Na što paziti |
|---|---|---|
| **Resend** (ili sličan transakcijski servis) | Svi | Besplatan plan: 100 e-mailova dnevno, 3.000 mjesečno. Domenu pošiljatelja treba potvrditi, inače e-mail završi u spamu. |
| **Gmail s lozinkom aplikacije** (SMTP) | Osobni Gmail | Radi samo uz uključenu potvrdu u dva koraka. Google lozinke aplikacija ne preporučuje i poništava ih kad promijenite lozinku računa. |
| **Gmail API sa servisnim računom** | Google Workspace | Treba domain-wide delegation koju odobrava super administrator Workspacea. |

Za jedan izvještaj dnevno mi preporučujemo Resend: ključ ide u varijablu `RESEND_API_KEY`, a skripta šalje jednim pozivom.

## Korak 4: zakažite pokretanje

![Korak 4: zakazani zadatak u Claude Codeu, GitHub Actions ili cron, usporedba](/blog/dnevni-seo-izvjestaj-claude/izvjestaj-zakazivanje.png)

**A. Zakazani zadatak u Claude Codeu (oblak).** Na claude.ai/code ili naredbom `/schedule` u Claude Codeu napravite zadatak: "Svaki dan u 7:30 pokreni scripts/daily-report.mjs, pročitaj rezultat i dodaj komentar s tri najvažnije stavke, pa pošalji e-mail." Radi bez vašeg računala. Ograničenja:

- najčešće jednom na sat (češći rasporedi se odbijaju),
- vremena su u UTC-u, osim ako ne zadate vremensku zonu (`CRON_TZ=Europe/Zagreb`),
- termin točno na puni sat može kasniti nekoliko minuta, pa odaberite npr. 7:32,
- hostovi API-ja (Google, Bing, Resend) moraju biti dopušteni u mrežnim postavkama okruženja,
- značajka je trenutno u istraživačkom pregledu (research preview).

**B. GitHub Actions.** Ako je projekt na GitHubu, akcija `anthropics/claude-code-action@v1` s rasporedom `cron` pokreće Claudea svako jutro. Ključevi idu u GitHub tajne. GitHub gasi zakazana pokretanja nakon 60 dana bez aktivnosti u javnom repozitoriju.

**C. Vlastiti server i cron.** Naredba `claude -p "..."` pokreće Claude Code bez sučelja. Najjeftinije ako već imate server.

## Korak 5: tjedan dana testa

Prvi tjedan izvještaj šaljite samo sebi. Svaki dan zapišite je li upozorenje bilo stvarno ili lažno. Nakon tjedan dana zamolite Claudea da prilagodi pragove: obično se podigne prag za male stranice (npr. promjena tek iznad 20 klikova) da izvještaj ne viče zbog pada s 2 na 1 klik.

## Na što paziti

- **Jučerašnji podaci nisu konačni.** Search Console svježe podatke kasnije zamijeni konačnima, a GA4 treba 24 do 48 sati. U izvještaju ih označite kao privremene i uspoređujte dan od prije dva dana.
- **Bing upiti se osvježavaju tjedno.** Za dnevni trend koristite GetRankAndTrafficStats, a GetQueryStats samo ponedjeljkom.
- **Isti dan u tjednu.** Uspoređujte utorak s prošlim utorkom, ne s ponedjeljkom. Promet radnim danom i vikendom se jako razlikuje.
- **Trošak.** Skripta sama ne košta ništa. Claudeov komentar troši dio vašeg Claude plana, pa ga držite kratkim: tri stavke, ne esej.

## Sljedeći korak

U isti izvještaj može ući i potrošnja na Meta oglase. Kako se Meta spaja, opisano je u vodiču [Meta oglasi s Claude Codeom](/blog/claude-code-meta-oglasi/).
