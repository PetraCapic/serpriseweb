---
title: "Kako spojiti Claude Code s Google Business Profileom, korak po korak"
description: "Zahtjev za API pristup, OAuth klijent i refresh token: Claude zatim čita pozive, klikove i ključne riječi profila i priprema odgovore na recenzije."
date: 2026-11-30
translation: claude-code-google-business-profile-en
image: /blog/claude-code-google-business-profile/naslovna.png
imageAlt: "Vodič: kako spojiti Claude Code s Google Business Profileom"
about:
  - name: "Google Business Profile"
    sameAs: "https://en.wikipedia.org/wiki/Google_Business_Profile"
faq:
  - q: "Može li se Google Business Profile spojiti s Claudeom bez odobrenja Googlea?"
    a: "Ne preko API-ja. Google svakom projektu daje kvotu 0 dok ne odobri zahtjev za pristup. Zahtjev traži profil koji je potvrđen i aktivan barem 60 dana i web stranicu na profilu."
  - q: "Kako znam je li moj zahtjev za GBP API odobren?"
    a: "U Google Cloud Consoleu pogledajte kvote za Business Profile API-je. Kvota 0 upita u minuti znači da projekt još nije odobren, a 300 da jest. Google šalje i e-mail nakon pregleda."
  - q: "Može li servisni račun pristupiti Google Business Profileu?"
    a: "Google za Business Profile API-je traži OAuth 2.0 klijent i prijavu korisnika koji upravlja profilom. Zato u ovom vodiču koristimo OAuth klijent i refresh token, a ne servisni račun kao za Search Console."
  - q: "Smije li Claude sam odgovarati na recenzije?"
    a: "Tehnički može, preko metode updateReply. Preporučujemo da Claude samo priprema odgovore, a vi ih odobravate, jer je odgovor javan i potpisan imenom tvrtke."
sources:
  - name: "Google Business Profile APIs: preduvjeti i zahtjev za pristup"
    url: "https://developers.google.com/my-business/content/prereqs"
  - name: "Google Business Profile APIs: osnovno postavljanje (API-ji, OAuth klijent)"
    url: "https://developers.google.com/my-business/content/basic-setup"
  - name: "Google Business Profile APIs: ograničenja kvota"
    url: "https://developers.google.com/my-business/content/limits"
  - name: "Business Profile Performance API: DailyMetric"
    url: "https://developers.google.com/my-business/reference/performance/rest/v1/DailyMetric"
  - name: "Business Profile Performance API: mjesečne ključne riječi"
    url: "https://developers.google.com/my-business/reference/performance/rest/v1/locations.searchkeywords.impressions.monthly/list"
  - name: "Google Business Profile APIs: recenzije"
    url: "https://developers.google.com/my-business/content/review-data"
  - name: "Google Identity: OAuth 2.0 (refresh token u statusu Testing vrijedi 7 dana)"
    url: "https://developers.google.com/identity/protocols/oauth2"
  - name: "BrightLocal: Local AI Visibility Study"
    url: "https://www.brightlocal.com/research/local-ai-visibility-study/"
howto:
  name: "Kako spojiti Claude Code s Google Business Profileom"
  totalTime: "PT40M"
  steps:
    - "U Google Cloud projektu pronađite broj projekta (Project number)."
    - "Pošaljite zahtjev Application for Basic API Access preko obrasca za GBP API."
    - "Kad kvota postane 300 upita u minuti, uključite Business Profile API-je."
    - "Napravite OAuth zaslon za pristanak i OAuth klijent tipa Desktop app."
    - "Jednom se prijavite i spremite refresh token kao tajnu GBP_REFRESH_TOKEN."
    - "Provjerite spajanje: zamolite Claudea da izlista račune i lokacije."
---

Kad je Google Business Profile spojen s Claude Codeom, Claude sam povuče koliko je ljudi zvalo, kliknulo na web ili tražilo upute do vas, na koje ste ključne riječi prikazani i koje recenzije čekaju odgovor. Odgovore na recenzije pripremi u vašem stilu, a vi ih samo odobrite.

Zašto je to važno baš sada: BrightLocal je analizirao 200.085 lokalnih pretraga u ChatGPT-u, Google AI Modeu i AI Overviewsima za 1.300 lokacija. **Google Business Profile je najčešće citirani izvor, s 28,6 % svih citata**, a citiran je za 94 % analiziranih tvrtki. Googleovi AI alati se na njega najviše oslanjaju. ChatGPT ga gotovo ne koristi i više gleda Yelp i vaš web.

Ovo je nastavak našeg [vodiča za Search Console](/blog/claude-code-google-search-console/). Isti Google Cloud projekt koristite i ovdje, ali je postupak drukčiji: Google za ove API-je traži odobrenje i prijavu korisnika, a ne servisni račun.

![Shema spajanja Claude Codea na Google Business Profile: zahtjev, API-ji, OAuth klijent, refresh token i provjera](/blog/claude-code-google-business-profile/gbp-shema.png)

## Što vam treba

- Google Business Profile koji je **potvrđen i aktivan barem 60 dana**. Može biti vaš ili od klijenta kojim upravljate.
- **Web stranicu upisanu na profilu**.
- E-mail koji je **vlasnik ili upravitelj** na tom profilu.
- Google Cloud projekt (isti kao za Search Console).
- 40 minuta rada i nekoliko dana čekanja na odobrenje.

## Prije nego krenete: dvije zamke

1. **Bez odobrenja kvota je 0.** API-ji postoje u Cloud Consoleu, ali svaki poziv vraća grešku dok Google ne odobri zahtjev. Prvo pošaljite zahtjev (korak 2), pa dok čekate, napravite ostale korake.
2. **Google Workspace može blokirati profil.** Ako koristite Workspace račun, administrator mora imati uključen Google Business Profile za vaš račun. Inače API vraća `403 PERMISSION_DENIED`.

## Korak 1: pronađite broj projekta

1. Otvorite [console.cloud.google.com](https://console.cloud.google.com/) i odaberite projekt.
2. Na **Dashboardu**, u kartici **Project info**, kopirajte **Project number** (samo brojke, npr. 123456789012). To nije Project ID.

## Korak 2: pošaljite zahtjev za pristup API-ju

1. Otvorite Googleov obrazac za kontakt za Business Profile API (link je na stranici [Prerequisites](https://developers.google.com/my-business/content/prereqs)).
2. U padajućem izborniku odaberite **Application for Basic API Access**.
3. Upišite broj projekta, naziv tvrtke, web i e-mail. **E-mail mora biti vlasnik ili upravitelj na profilu**, inače zahtjev pada.
4. Pošaljite i pričekajte e-mail od Googlea.

![Korak 2: obrazac Application for Basic API Access, broj projekta i provjera kvote 0 ili 300 upita u minuti](/blog/claude-code-google-business-profile/gbp-korak-1-zahtjev.png)

**Kako provjeriti status bez čekanja e-maila:** u Cloud Consoleu otvorite **APIs & Services** → **Enabled APIs & services** → bilo koji Business Profile API → **Quotas**. Ako piše **0** upita u minuti, zahtjev još nije odobren. Ako piše **300**, odobren je. Ako bude odbijen, Google traži da prvo ispunite sve uvjete, pa pošaljete ponovno.

## Korak 3: uključite Business Profile API-je

Nakon odobrenja, u **APIs & Services** → **Library** uključite:

- **Google My Business API** (recenzije i objave; vidljiv tek nakon odobrenja),
- **My Business Account Management API** (računi),
- **My Business Business Information API** (lokacije, radno vrijeme, kategorije),
- **Business Profile Performance API** (pozivi, klikovi, upute, ključne riječi),
- po potrebi Verifications, Notifications, Place Actions i Lodging API.

## Korak 4: napravite OAuth klijent

1. **APIs & Services** → **OAuth consent screen**. Odaberite tip **External** (ili Internal ako ste u Workspaceu) i upišite naziv aplikacije i e-mail.
2. Kad ste gotovi s testiranjem, kliknite **Publish app** (status **In production**). Razlog je u koraku 5.
3. **APIs & Services** → **Credentials** → **Create credentials** → **OAuth client ID**.
4. Tip aplikacije: **Desktop app**. Kliknite **Create** i preuzmite JSON s Client ID-jem i Client secretom.

![Korak 4: OAuth consent screen, Publish app i OAuth client ID tipa Desktop app](/blog/claude-code-google-business-profile/gbp-korak-2-oauth.png)

## Korak 5: jedna prijava i refresh token

Claude Code ne može kliknuti "Allow" umjesto vas, pa se jednom prijavite sami. Zamolite Claudea:

```text
Napiši skriptu scripts/gbp-token.mjs koja s OAuth klijentom iz client_secret.json
otvori prijavu za opseg https://www.googleapis.com/auth/business.manage,
primi kod na localhostu i ispiše refresh token. Ništa ne sprema u repozitorij.
```

Pokrenite je na svom računalu, prijavite se e-mailom koji upravlja profilom i kliknite **Allow**. Ako Google upozori da aplikacija nije provjerena, za vlastitu aplikaciju kliknite **Advanced** i nastavite. Dobiveni refresh token spremite kao tajnu, zajedno s klijentom:

```bash
GBP_CLIENT_ID=...apps.googleusercontent.com
GBP_CLIENT_SECRET=...
GBP_REFRESH_TOKEN=1//0g...
```

![Korak 5: skripta za refresh token, prijava s opsegom business.manage i spremanje tri tajne](/blog/claude-code-google-business-profile/gbp-korak-3-token.png)

**Zamka od 7 dana:** ako je OAuth zaslon ostao u statusu **Testing**, Google izdaje refresh token koji istječe nakon 7 dana. Izvještaji tada tjedan dana rade, pa prestanu s greškom `invalid_grant`. Zato u koraku 4 objavite aplikaciju.

## Korak 6: provjera

U CLAUDE.md dodajte: "Google Business Profile: OAuth tajne su u GBP_CLIENT_ID, GBP_CLIENT_SECRET i GBP_REFRESH_TOKEN." Zatim pitajte:

1. "Izlistaj moje Business Profile račune." (poziv `GET https://mybusinessaccountmanagement.googleapis.com/v1/accounts`)
2. "Izlistaj lokacije za taj račun, s nazivom i adresom." (Business Information API, polje `readMask=name,title,storefrontAddress`)

Ako dobijete popis lokacija, spajanje radi. Broj lokacije (`locations/1234567890`) upišite u CLAUDE.md.

## Što Claude može povući i napraviti

![Metrike iz Business Profile Performance API-ja: prikazi na Mapama i Pretrazi, pozivi, klikovi na web, upute, poruke i rezervacije](/blog/claude-code-google-business-profile/gbp-metrike.png)

| Podatak | Metoda | Što dobijete |
|---|---|---|
| Prikazi profila | fetchMultiDailyMetricsTimeSeries | Prikazi na Google Mapama i Pretrazi, odvojeno za mobitel i računalo, po danu |
| Akcije | isto | Klikovi na poziv (CALL_CLICKS), na web (WEBSITE_CLICKS), upute (BUSINESS_DIRECTION_REQUESTS), poruke, rezervacije |
| Ključne riječi | searchkeywords.impressions.monthly | Upiti po kojima ste prikazani, po mjesecu (za rijetke upite Google vraća prag umjesto točnog broja) |
| Recenzije | accounts.locations.reviews | Popis recenzija s ocjenom i tekstom, i odgovor preko updateReply |
| Podaci profila | Business Information API | Radno vrijeme, kategorije, opis, atributi |
| Objave | accounts.locations.localPosts | Nove objave na profilu (ponude, događaji, novosti) |

Jedan prikaz znači jednog korisnika na dan: ako vas ista osoba vidi više puta istog dana, Google broji jedan prikaz.

Pitanja koja se isplati postaviti:

- "Usporedi pozive i klikove na web po tjednu za zadnja 3 mjeseca. Kad su pali i je li se tada nešto promijenilo na profilu?"
- "Koje ključne riječi donose prikaze na profilu, a nemamo ih kao temu na webu?"
- "Izlistaj recenzije bez odgovora iz zadnjih 30 dana i pripremi odgovor za svaku, kratko i bez šablona."

## Recenzije: Claude piše, vi odobravate

![Tok odgovora na recenzije: Claude povuče recenzije bez odgovora, pripremi nacrte, vi odobrite, Claude objavi](/blog/claude-code-google-business-profile/gbp-recenzije.png)

Jedan korisnik Reddita napisao je da njegovom timu popravci podataka u imenicima i odgovori na recenzije oduzimaju oko 6 sati tjedno, i da svaki odgovor mora prvo odobriti netko iz tima. Isti tok preporučujemo i s Claudeom:

1. Claude jednom dnevno povuče recenzije bez odgovora.
2. Za svaku pripremi nacrt: zahvala s konkretnim detaljem iz recenzije, za negativne isprika i poziv na kontakt, bez obećanja koja ne možete ispuniti.
3. Vi pregledate tablicu nacrta i napišete "objavi 1, 3 i 4".
4. Claude objavi odabrane preko `updateReply`.

U CLAUDE.md zapišite pravilo: "Odgovori na recenzije objavljuju se samo nakon moje potvrde, nikad automatski."

## Ograničenja

| Ograničenje | Vrijednost |
|---|---|
| Upiti po API-ju, nakon odobrenja | 300 u minuti |
| Izmjene jednog profila | 10 u minuti, ne može se povećati |
| Izrada lokacija | 300 dnevno |
| Izmjene lokacija | 10.000 dnevno |

Za jedan ili nekoliko profila nećete se približiti granicama. Bitno je samo ograničenje od 10 izmjena u minuti po profilu: ako Claude mijenja radno vrijeme za blagdane na 20 lokacija, neka radi pauze.

## Najčešće greške

![Tablica najčešćih grešaka pri spajanju Google Business Profilea i kako ih riješiti](/blog/claude-code-google-business-profile/gbp-korak-4-greske.png)

| Greška | Uzrok i rješenje |
|---|---|
| Kvota 0 ili greška o kvoti na svaki poziv | Zahtjev za pristup još nije odobren. Provjerite Quotas (korak 2). |
| Google My Business API se ne vidi u Libraryju | Vidljiv je tek nakon odobrenja zahtjeva. |
| 403 PERMISSION_DENIED | Workspace administrator nije uključio Google Business Profile za vaš račun, ili prijavljeni e-mail ne upravlja profilom. |
| invalid_grant nakon tjedan dana | OAuth zaslon je u statusu Testing pa refresh token istječe za 7 dana. Objavite aplikaciju i ponovite korak 5. |
| Prazan popis lokacija | Prijavljen je drugi Google račun ili nije zadan `readMask`. |

## Dok čekate odobrenje

Odobrenje može potrajati. U međuvremenu Claude može raditi s podacima koje izvezete iz sučelja profila ili snimkama ekrana statistike, a vi već možete napisati pravila za recenzije u CLAUDE.md.

## Sljedeći korak

Kad je profil spojen, pozivi i klikovi s profila mogu ući u [dnevni SEO izvještaj e-mailom](/blog/dnevni-seo-izvjestaj-claude/), uz Search Console, GA4 i Bing.
