---
title: "Kako spojiti Claude Code s Bing Webmaster Toolsom, korak po korak"
description: "API ključ u dva klika, upiti, stranice, crawl i IndexNow iz Claude Codea. Točni koraci, metode API-ja koje se isplate, ograničenja i najčešće greške."
date: 2026-11-28
translation: claude-code-bing-webmaster-tools-en
image: /blog/claude-code-bing-webmaster-tools/naslovna.png
imageAlt: "Vodič: kako spojiti Claude Code s Bing Webmaster Toolsom"
about:
  - name: "Bing Webmaster Tools"
  - name: "IndexNow"
    sameAs: "https://en.wikipedia.org/wiki/IndexNow"
faq:
  - q: "Kako dobiti Bing Webmaster Tools API ključ?"
    a: "U Bing Webmaster Toolsu kliknite Settings gore desno, otvorite API Access, prihvatite uvjete, kliknite API Key pa Generate API Key. Svaki korisnik ima samo jedan ključ i on vrijedi za sve njegove potvrđene webove."
  - q: "Koliko je svježe podatke o upitima iz Bing API-ja?"
    a: "Statistika upita (GetQueryStats) osvježava se jednom tjedno. Ukupni klikovi i impresije (GetRankAndTrafficStats) i statistika crawla osvježavaju se dnevno."
  - q: "Mogu li preko API-ja dobiti Copilot citate iz izvještaja AI Performance?"
    a: "Nismo našli takvu metodu u službenom popisu metoda API-ja. Izvještaj AI Performance za sada se gleda u sučelju Bing Webmaster Toolsa."
  - q: "Šalje li IndexNow URL-ove i Googleu?"
    a: "Ne. IndexNow dijeli prijavu sa svim tražilicama koje ga podržavaju, a na službenom popisu su Bing, Yandex, Seznam, Naver, Yep i drugi. Google nije na popisu."
sources:
  - name: "Microsoft Learn: Bing Webmaster API, pristup (API ključ i OAuth)"
    url: "https://learn.microsoft.com/en-us/bingwebmaster/getting-access"
  - name: "Microsoft Learn: Bing Webmaster API, protokoli (JSON)"
    url: "https://learn.microsoft.com/en-us/bingwebmaster/api-protocols"
  - name: "Microsoft Learn: popis metoda IWebmasterApi"
    url: "https://learn.microsoft.com/en-us/dotnet/api/microsoft.bing.webmaster.api.interfaces.iwebmasterapi"
  - name: "Bing Webmaster Blog: uvoz webova iz Search Consolea"
    url: "https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools"
  - name: "Bing Webmaster Blog: AI Performance u Bing Webmaster Toolsu (veljača 2026.)"
    url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview"
  - name: "IndexNow: dokumentacija"
    url: "https://www.indexnow.org/documentation"
  - name: "IndexNow: FAQ"
    url: "https://www.indexnow.org/faq"
howto:
  name: "Kako spojiti Claude Code s Bing Webmaster Toolsom"
  totalTime: "PT10M"
  steps:
    - "Dodajte web u Bing Webmaster Tools, najlakše uvozom iz Google Search Consolea."
    - "Otvorite Settings, API Access, prihvatite uvjete i kliknite Generate API Key."
    - "Spremite ključ kao varijablu okruženja BING_WEBMASTER_API_KEY."
    - "U CLAUDE.md upišite adresu weba i pravilo da se za Bing koristi JSON API."
    - "Provjerite spajanje: zamolite Claudea da pozove GetUserSites."
---

Bing Webmaster Tools je Search Console za Bing, a Bingov indeks koristi i Microsoftov Copilot. Kad je spojen s Claude Codeom, Claude u istom razgovoru vidi upite i stranice iz Binga, statistiku crawla i kvotu za slanje URL-ova, i može nove stranice odmah prijaviti preko IndexNowa.

Spajanje je jednostavnije nego za Google: nema servisnog računa ni Cloud projekta, samo jedan API ključ.

![Shema spajanja Claude Codea na Bing Webmaster Tools u četiri koraka](/blog/claude-code-bing-webmaster-tools/bing-shema.png)

## Što vam treba

- Web potvrđen u [Bing Webmaster Toolsu](https://www.bing.com/webmasters/). Ako ga još nemate, korak 1 to riješi za dvije minute.
- Claude Code s pristupom terminalu (lokalno ili u oblaku).
- 10 minuta.

## Korak 1: dodajte web uvozom iz Search Consolea

1. Prijavite se na bing.com/webmasters.
2. Na stranici **My Sites** kliknite **Import**.
3. Prijavite se Google računom koji ima pristup Search Consoleu i kliknite **Allow**.
4. Označite webove i potvrdite uvoz.

Uvezeni webovi su odmah potvrđeni, a Bing vlasništvo povremeno ponovno provjerava preko Search Consolea. Odjednom se može uvesti do 100 webova. Za novi web podaci o prometu mogu se pojaviti tek nakon 48 sati.

## Korak 2: napravite API ključ

1. U Bing Webmaster Toolsu kliknite **Settings** (zupčanik gore desno).
2. Otvorite **API Access**.
3. Ako ga otvarate prvi put, pročitajte i prihvatite uvjete korištenja.
4. Kliknite **API Key**, pa **Generate API Key**.
5. Kopirajte ključ.

![Korak 2: Settings, API Access i Generate API Key u Bing Webmaster Toolsu](/blog/claude-code-bing-webmaster-tools/bing-korak-1-api-kljuc.png)

Dvije stvari koje morate znati o ključu:

- **Jedan ključ po korisniku, za sve webove.** Ključ nije vezan za web nego za vaš račun, pa daje pristup svim webovima koje ste potvrdili. Čuvajte ga kao lozinku.
- **Nova verzija ključa gasi staru.** Ako ključ procuri, na istoj stranici kliknite **Delete**, pa **Generate**. Sve što je koristilo stari ključ prestaje raditi.

Microsoft preporučuje OAuth 2.0 za aplikacije koje rade u ime drugih korisnika. Za vlastite webove i Claude Code dovoljan je API ključ.

## Korak 3: dajte ključ Claude Codeu

Ključ nikad ne ide u kod ni u CLAUDE.md. Spremite ga kao varijablu okruženja:

```bash
export BING_WEBMASTER_API_KEY="vaš-ključ"
```

U Claude Codeu u oblaku dodajte ga kao tajnu okruženja, a ne kao običnu varijablu. U CLAUDE.md projekta dovoljne su dvije rečenice:

```text
Bing Webmaster Tools: web https://www.vasweb.hr/, ključ u BING_WEBMASTER_API_KEY.
Koristi JSON API: https://ssl.bing.com/webmaster/api.svc/json/IME_METODE?apikey=...
```

Microsoft je stare SOAP i POX inačice API-ja ugasio 31. kolovoza 2026., pa koristite samo JSON.

## Korak 4: provjera

Pitajte Claudea: "Pozovi Bing GetUserSites i izlistaj moje webove." Iza toga je jedan poziv:

```bash
curl "https://ssl.bing.com/webmaster/api.svc/json/GetUserSites?apikey=$BING_WEBMASTER_API_KEY"
```

Adresu weba kopirajte točno kako je vraćena (s https, www i kosom crtom na kraju) i koristite je kao `siteUrl` u svim ostalim pozivima. Tako izbjegnete najčešću grešku.

## Što Claude može povući iz Binga

![Korak 5: metode Bing Webmaster API-ja koje se isplate i koliko su svježi podaci](/blog/claude-code-bing-webmaster-tools/bing-korak-2-metode.png)

| Metoda | Što vraća | Svježina |
|---|---|---|
| GetQueryStats | Upiti: impresije, klikovi, prosječna pozicija | Jednom tjedno |
| GetPageStats | Isto, po stranicama | Jednom tjedno |
| GetRankAndTrafficStats | Ukupne impresije i klikovi po danu, uključujući Chat (Copilot), vijesti i slike | Dnevno |
| GetCrawlStats | Odgovori 2xx, 301, 4xx, 5xx, blokirano robots.txt-om, broj stranica u indeksu, zadnjih 6 mjeseci | Dnevno |
| GetUrlSubmissionQuota | Koliko URL-ova danas i ovaj mjesec još smijete poslati | Odmah |
| SubmitUrlBatch | Šalje do 500 URL-ova odjednom, unutar dnevne kvote | Odmah |
| GetLinkCounts | Vaše stranice s vanjskim linkovima i njihov broj | Nije navedeno |
| GetKeywordStats | Povijest impresija za ključnu riječ u Bingu (bez vašeg weba) | Nije navedeno |

Pitanja koja se isplati postaviti:

- "Usporedi top 20 upita u Bingu i u Search Consoleu za zadnjih 28 dana. Koji upiti donose klikove u Bingu, a u Googleu ne?"
- "Koliko je stranica s greškom 4xx i 5xx u Bing crawlu ovaj tjedan u odnosu na prošli?"
- "Koje stranice imaju impresije u Bingu, a nijedan klik? Predloži bolji naslov za svaku."

Datumi u odgovorima dolaze u starom formatu `/Date(1316156400000-0700)/` (milisekunde od 1970. i vremenska zona). Claude ih zna pretvoriti, ali mu to jednom napišite u CLAUDE.md da ne bi krivo čitao tjedne.

## Korak 5: IndexNow, nove stranice u Bingu za nekoliko minuta

IndexNow je otvoreni protokol: jednom prijavite URL i prijava se dijeli sa svim tražilicama koje ga podržavaju (Bing, Yandex, Seznam, Naver, Yep i druge). Google nije među njima.

![Korak 6: IndexNow u tri koraka, ključ, datoteka u korijenu weba i POST nakon deploya](/blog/claude-code-bing-webmaster-tools/bing-korak-3-indexnow.png)

1. **Ključ.** Smislite ključ od 8 do 128 heksadecimalnih znakova (Claude ga može generirati).
2. **Datoteka.** U korijen weba stavite datoteku `{ključ}.txt` kojoj je sadržaj taj isti ključ, npr. `https://www.vasweb.hr/a1b2c3d4e5f6.txt`.
3. **Prijava.** Nakon svakog deploya pošaljite promijenjene URL-ove. Jedan zahtjev može sadržavati do 10.000 URL-ova:

```bash
curl -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d '{"host":"www.vasweb.hr","key":"a1b2c3d4e5f6","urlList":["https://www.vasweb.hr/blog/novi-clanak/"]}'
```

Preporučujemo da Claudeu u CLAUDE.md zadate pravilo: kad objavi novi članak ili promijeni postojeći, na kraju zadatka pošalje te URL-ove na IndexNow. Odgovor 200 znači da je prijava primljena, 202 da je primljena, ali se ključ još provjerava; 422 znači da URL-ovi ne pripadaju hostu ili da ključ ne odgovara datoteci; 429 znači previše zahtjeva.

## Copilot citati: izvještaj AI Performance

Od veljače 2026. Bing Webmaster Tools ima izvještaj **AI Performance**: koliko puta je vaš sadržaj citiran u Microsoft Copilotu i AI sažecima u Bingu, koje stranice i na koje upite (grounding queries). U lipnju 2026. dodani su namjere, teme i udio citata.

Te metode nismo našli u službenom popisu metoda API-ja, pa ih Claude za sada ne može povući sam. Zato predlažemo da jednom mjesečno izvezete izvještaj iz sučelja i date ga Claudeu da ga usporedi s upitima iz Search Consolea.

## Najčešće greške

![Tablica najčešćih grešaka pri radu s Bing Webmaster API-jem i kako ih riješiti](/blog/claude-code-bing-webmaster-tools/bing-korak-4-greske.png)

| Greška | Uzrok i rješenje |
|---|---|
| 400 s `"ErrorCode":3,"Message":"InvalidApiKey"` | Ključ je krivo kopiran ili je u međuvremenu generiran novi. Kopirajte ga ponovno iz Settings → API Access. |
| Prazan odgovor ili greška za web | `siteUrl` se ne poklapa s potvrđenim webom (http/https, www, kosa crta). Kopirajte adresu iz GetUserSites. |
| Brojke u upitima se ne mijenjaju danima | GetQueryStats i GetPageStats osvježavaju se tjedno. Za dnevni trend koristite GetRankAndTrafficStats. |
| SubmitUrlBatch odbijen | Potrošena je dnevna kvota. Provjerite GetUrlSubmissionQuota ili koristite IndexNow. |

**MCP server?** Microsoft službeni MCP server za Bing Webmaster Tools nije objavio. Postoje serveri zajednice (npr. mcp-server-bwt), ali za par poziva iz ovog vodiča ne trebaju vam: Claude Code ih radi sam.

## Sljedeći korak

Bing, Search Console i GA4 mogu svako jutro završiti u jednom e-mailu. Postupak je u vodiču [dnevni SEO izvještaj e-mailom s Claudeom](/blog/dnevni-seo-izvjestaj-claude/). Kako spojiti Google, opisano je u vodičima za [Search Console](/blog/claude-code-google-search-console/) i [Google Analytics 4](/blog/claude-code-google-analytics-4/).
