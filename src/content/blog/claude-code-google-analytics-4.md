---
title: "Kako spojiti Claude Code s Google Analyticsom 4, korak po korak"
description: "Dva načina: Googleov službeni GA MCP ili servisni račun. Točni klikovi u Cloudu i GA4, kvote Data API-ja, provjera i tablica najčešćih grešaka."
date: 2026-11-01
updated: 2026-11-28
translation: claude-code-google-analytics-4-en
image: /blog/claude-code-google-analytics-4/naslovna.png
imageAlt: "Vodič: kako spojiti Claude Code s Google Analyticsom 4"
faq:
  - q: "Postoji li službeni Google Analytics konektor za Claude?"
    a: "Google održava otvoreni Google Analytics MCP server (googleanalytics/google-analytics-mcp). Dodaje se u Claude Code jednom naredbom i prijavljuje vašim Google računom ili servisnim računom. Bez dodatne zastavice samo čita podatke."
  - q: "Koja uloga u GA4 treba servisnom računu?"
    a: "Za čitanje izvještaja dovoljna je uloga Viewer. Editor treba samo ako Claude preko Admin API-ja postavlja ključne događaje ili prilagođene dimenzije."
  - q: "Koliko upita Claude smije poslati GA4 Data API-ju?"
    a: "Standardno svojstvo ima 200.000 tokena dnevno i 40.000 na sat, a jedan projekt najviše 14.000 na sat po svojstvu. Većina upita troši 10 tokena ili manje, pa je to za svakodnevni rad i dnevne izvještaje više nego dovoljno."
  - q: "Zašto GA4 pokazuje manje posjeta od Search Consolea?"
    a: "GA4 ne bilježi posjetitelje koji odbiju kolačiće, a obrada podataka traje 24 do 48 sati. Search Console broji sve klikove iz Googlea. Razlika je normalna; velika nagla razlika obično znači da praćenje ne radi."
sources:
  - name: "Google Analytics Data API: kvote"
    url: "https://developers.google.com/analytics/devguides/reporting/data/v1/quotas"
  - name: "Google Analytics Data API: quickstart (servisni račun, uloga Viewer)"
    url: "https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart"
  - name: "Analytics Help: dodavanje korisnika i uloge"
    url: "https://support.google.com/analytics/answer/9305788?hl=en"
  - name: "Analytics Help: svježina podataka (24 do 48 sati)"
    url: "https://support.google.com/analytics/answer/11198161?hl=en"
  - name: "Google Analytics MCP server (GitHub)"
    url: "https://github.com/googleanalytics/google-analytics-mcp"
  - name: "Measurement Protocol (GA4): referenca"
    url: "https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference"
howto:
  name: "Kako spojiti Claude Code s Google Analyticsom 4"
  totalTime: "PT15M"
  steps:
    - "U Google Cloud projektu uključite Google Analytics Data API i Admin API."
    - "Napravite servisni račun i JSON ključ ili koristite postojeći iz vodiča za Search Console."
    - "U GA4 otvorite Admin, Property access management i dodajte e-mail servisnog računa s ulogom Viewer."
    - "Pronađite brojčani ID svojstva i upišite ga u CLAUDE.md ili varijablu GA4_PROPERTY_ID."
    - "Provjerite spajanje: zamolite Claudea da izlista svojstva i povuče sesije za zadnjih 7 dana."
---

GA4 spojen s Claude Codeom znači dvije stvari. Claude čita izvještaje (sesije po izvoru, događaje, prodaju) i u istom razgovoru mijenja kod koji te događaje šalje. Kad se promijeni forma ili koraci kupnje, praćenje se promijeni u istom pull requestu.

Ovo je drugi od naših vodiča uz naš [case study o Claude Codeu na portalu za osmrtnice](/blog/claude-code-case-study-osmrtnice/). Servisni račun koji ovdje koristimo napravljen je u [vodiču za Search Console](/blog/claude-code-google-search-console/).

![Sesije po izvoru na osmrtnica.com.hr od 19. do 31.10.2026. iz GA4 Data API-ja](/blog/claude-code-google-analytics-4/ga4-izvori.png)

Gornji graf je prvi izvještaj koji smo tražili nakon spajanja: sesije po izvoru za zadnjih 13 dana. Bez otvaranja GA4 vidi se da ChatGPT već donosi više posjeta od DuckDuckGoa i Ecosije zajedno.

## Što vam treba

- GA4 svojstvo u kojem imate ulogu **Administrator** (samo administrator smije dodavati korisnike).
- Google Cloud projekt. Ako ste već spojili Search Console po [našem vodiču](/blog/claude-code-google-search-console/), koristite isti projekt i isti servisni račun.
- 15 minuta.

## Dva načina spajanja

![Dva načina: službeni Google Analytics MCP ili servisni račun i Data API](/blog/claude-code-google-analytics-4/ga4-dva-nacina.png)

1. **Službeni Google Analytics MCP server.** Google ga održava na GitHubu. Claude dobije gotove alate (izvještaji, lijevci, izvještaj u stvarnom vremenu, popis ključnih događaja). Najbrži put ako GA4 trebate samo u razgovoru.
2. **Servisni račun i Data API.** Claude piše vlastite skripte koje zovu API. Ovaj put koristimo za automatske dnevne izvještaje i kad isti ključ već služi za Search Console i Tag Manager.

Oba puta trebaju korake 1 i 2. Razlika je samo u koraku 4.

## Korak 1: uključite oba GA4 API-ja

1. Otvorite [console.cloud.google.com](https://console.cloud.google.com/) i gore lijevo **provjerite da je odabran pravi projekt**.
2. Izbornik ☰ → **APIs & Services** → **Library**.
3. Upišite **Google Analytics Data API** → **Enable**. To je API za čitanje izvještaja.
4. Vratite se u Library, upišite **Google Analytics Admin API** → **Enable**. On služi za popis svojstava i postavljanje ključnih događaja.

![Korak 1: Google Analytics Data API i Admin API uključeni u Google Cloud projektu](/blog/claude-code-google-analytics-4/ga4-korak-1-api.png)

## Korak 2: dodajte servisni račun u GA4

1. U GA4 kliknite **Admin** (zupčanik dolje lijevo).
2. U stupcu **Property** kliknite **Property access management**. Za sva svojstva na računu koristite **Account access management**.
3. Gore desno kliknite **+** → **Add users**.
4. Upišite e-mail servisnog računa (polje `client_email` u JSON ključu, završava na `iam.gserviceaccount.com`).
5. Isključite "Notify new users by email" (servisni račun nema sandučić).
6. Odaberite ulogu i kliknite **Add**:
   - **Viewer** za čitanje izvještaja,
   - **Editor** ako Claude smije postavljati ključne događaje i prilagođene dimenzije.

![Korak 2: Admin, Property access management, Add users i uloga Viewer u GA4](/blog/claude-code-google-analytics-4/ga4-korak-2-korisnik.png)

Na portalu za osmrtnice servisni račun ima ulogu Editor. Claude je 16. listopada preko Admin API-ja označio memorial_started i obituary_memorial_click kao ključne događaje, odmah nakon što ih je dodao u kod.

## Korak 3: pronađite ID svojstva

Izvještaji se traže po **brojčanom ID-u svojstva** (npr. 412345678), ne po oznaci mjerenja G-XXXX. Nalazi se u **Admin** → **Property details**, gore desno. Još je lakše pitati Claudea nakon koraka 4: "Izlistaj GA4 račune i svojstva do kojih imam pristup."

ID upišite u CLAUDE.md projekta ili u varijablu okruženja `GA4_PROPERTY_ID`, da ga Claude ne mora tražiti svaki put.

## Korak 4: spojite Claude Code

**Način A, službeni MCP.** Na računalu prijavite Google račun s pravom čitanja GA4 (ili servisni račun) i dodajte server:

```bash
gcloud auth application-default login \
  --scopes https://www.googleapis.com/auth/analytics.readonly,https://www.googleapis.com/auth/cloud-platform

claude mcp add analytics-mcp -- pipx run analytics-mcp
```

Ako gcloud ne pronađe projekt, dodajte `-e GOOGLE_CLOUD_PROJECT=vas-projekt` u naredbu `claude mcp add`. Alati za pisanje (ključni događaji, prilagođene dimenzije, bilješke) rade tek uz zastavicu `--allow-write` i opseg `analytics.edit`, pa je zadana postavka sigurna: Claude samo čita.

![Korak 4: naredbe za službeni Google Analytics MCP i prvo pitanje u Claude Codeu](/blog/claude-code-google-analytics-4/ga4-korak-3-mcp.png)

**Način B, servisni račun.** Isti JSON ključ kao za Search Console, spremljen kao varijabla `GOOGLE_SA_KEY_B64`. U CLAUDE.md dodajte jednu rečenicu: "GA4 svojstvo je 412345678, za izvještaje koristi Google Analytics Data API (runReport) sa servisnim računom iz GOOGLE_SA_KEY_B64." Claude će sam napisati skriptu.

## Korak 5: provjera

Pitajte: "Povuci sesije po izvoru za zadnjih 7 dana." Ako dobijete tablicu, spajanje radi. Ako ne, greška je gotovo uvijek jedna od četiri iz tablice na kraju.

## Kako slati događaje iz koda

GA4 događaje šaljemo preko Tag Managera, ne direktno. Kod samo gura događaj u dataLayer, a Tag Manager ga prosljeđuje u GA4. Za prodaju koristimo GA4 ecommerce nazive (begin_checkout, purchase), da se prihod vidi u standardnim izvještajima.

Pravila koja smo dali Claudeu, i koja preporučujemo:

- događaji se šalju samo s produkcijske domene, da testovi i pregledi ne kvare podatke,
- samo uz pristanak na analitičke kolačiće,
- purchase ima transaction_id, da GA4 ne broji istu kupnju dvaput,
- prije svakog ecommerce događaja ecommerce objekt se očisti, da vrijednosti ne prelaze s jednog događaja na drugi.

Ovako to izgleda u brojkama. Pregled osmrtnice, klik na memorijal i klik na svijeću su događaji koje je Claude dodao u kod 16. listopada:

![Broj događaja obituary_view, obituary_memorial_click i obituary_candle_click u GA4 od 19. do 31.10.2026.](/blog/claude-code-google-analytics-4/ga4-dogadaji.png)

Kako se postavljaju oznake u Tag Manageru, opisano je u [vodiču za Tag Manager](/blog/claude-code-google-tag-manager/).

## Što pitati kad je spojeno

- "Koliko je sesija s chatgpt.com bilo po danu u listopadu?"
- "Prikaži lijevak: pretraga osobe, odabir osobe, početak izrade, plaćanje."
- "Usporedi GA4 sesije s klikovima iz Search Consolea po danu i reci gdje se ne slažu."

Zadnje pitanje nam je otkrilo da je GA4 od 1. do 18. listopada bilježio otprilike četvrtinu posjeta, iako su klikovi u Search Consoleu bili normalni. Taj period smo u statistici označili kao neusporediv.

![Klikovi iz Search Consolea i organske sesije iz GA4 po danu, rujan i listopad 2026., s rupom od 1. do 18.10.](/blog/claude-code-google-analytics-4/ga4-vs-gsc.png)

Razlika postoji i poslije 19. listopada, ali manja. Dio nje je očekivan: GA4 ne bilježi posjetitelje koji ne prihvate kolačiće, a Search Console broji sve klikove.

## Ograničenja koja trebate znati

| Ograničenje | Standardni GA4 | GA4 360 |
|---|---|---|
| Tokeni po svojstvu dnevno | 200.000 | 2.000.000 |
| Tokeni po svojstvu na sat | 40.000 | 400.000 |
| Tokeni po projektu i svojstvu na sat | 14.000 | 140.000 |
| Istovremeni upiti | 10 | 50 |

Većina upita troši 10 tokena ili manje, pa ćete granicu dotaknuti samo ako Claude u petlji vuče stotine izvještaja. Važnije je drugo ograničenje: **GA4 obrađuje podatke 24 do 48 sati**. Jučerašnji brojevi u jutarnjem izvještaju još nisu konačni, pa uspoređujte dane stare barem dva dana.

## Najčešće greške

![Tablica najčešćih grešaka pri spajanju GA4 i kako ih riješiti](/blog/claude-code-google-analytics-4/ga4-korak-4-greske.png)

| Poruka | Uzrok i rješenje |
|---|---|
| User does not have sufficient permissions for this property | Servisni račun nije dodan u ovo svojstvo ili je dodan u drugo. Ponovite korak 2 na pravom svojstvu. |
| Google Analytics Data API has not been used in project … or it is disabled | API je uključen u drugom projektu od onog u kojem je ključ. Uključite ga u pravom projektu (korak 1). |
| Greška koja spominje property ili neispravan ID | Poslana je oznaka G-XXXX ili ID toka podataka. Treba brojčani ID svojstva (korak 3). |
| Greška o potrošenoj kvoti tokena (quota) | Previše upita u sat vremena. Neka Claude spoji upite u jedan izvještaj s više dimenzija. |

**Promet s AI alata** GA4 djelomično svrstava u Referral i Unassigned. Rješenje je u članku [GA4 skriva više od polovice posjeta s ChatGPT-a](/blog/ga4-ai-kanal/).

## Sljedeći korak

Kad su Search Console i GA4 spojeni, Claude ih može svako jutro spojiti u jedan izvještaj. Postupak je u vodiču [dnevni SEO izvještaj e-mailom s Claudeom](/blog/dnevni-seo-izvjestaj-claude/).
