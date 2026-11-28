---
title: "Kako spojiti Claude Code s Google Search Consoleom, korak po korak"
description: "Servisni račun, jedna varijabla okruženja i Claude sam čita klikove, upite i stranice iz Search Consolea. Koraci, provjera i primjeri pitanja."
date: 2026-11-01
updated: 2026-11-28
translation: claude-code-google-search-console-en
image: /blog/claude-code-google-search-console/naslovna.png
imageAlt: "Vodič: kako spojiti Claude Code s Google Search Consoleom"
sources:
  - name: "Google Search Central: Search Analytics query (rowLimit, startRow)"
    url: "https://developers.google.com/webmaster-tools/v1/searchanalytics/query"
  - name: "Google Search Central: Getting your performance data (50.000 redova dnevno)"
    url: "https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data"
  - name: "Search Console Help: izvoz podataka iz izvještaja (1.000 redova)"
    url: "https://support.google.com/webmasters/answer/12919797?hl=en"
  - name: "Google Cloud: secure by default organizations (iam.disableServiceAccountKeyCreation)"
    url: "https://cloud.google.com/resource-manager/docs/secure-by-default-organizations"
  - name: "Google Cloud: rješavanje grešaka pravila organizacije za servisne račune"
    url: "https://docs.cloud.google.com/iam/docs/troubleshoot-org-policies"
howto:
  name: "Kako spojiti Claude Code s Google Search Consoleom"
  totalTime: "PT20M"
  steps:
    - "Napravite Google Cloud projekt i odaberite ga."
    - "Uključite Google Search Console API u tom projektu."
    - "Napravite servisni račun bez uloga."
    - "Napravite JSON ključ i kopirajte e-mail servisnog računa."
    - "U Search Consoleu dodajte e-mail kao korisnika s ovlasti Restricted."
    - "Ključ spremite kao varijablu GOOGLE_SA_KEY_B64 i upišite svojstvo u CLAUDE.md."
    - "Provjerite spajanje: zamolite Claudea da izlista dostupna svojstva."
---

Kad je Search Console spojen, Claude Code sam povuče klikove i impresije po danu, stranici ili upitu, usporedi razdoblja i odmah u kodu provjeri zašto neka stranica ne dobiva klikove. Bez izvoza u CSV i bez snimki ekrana.

Ovo je prvi od četiri vodiča uz naš [case study o Claude Codeu na portalu za osmrtnice](/blog/claude-code-case-study-osmrtnice/). Svi grafovi iz Search Consolea u tom članku napravljeni su iz podataka koje je Claude povukao na ovaj način.

## Što vam treba

- Pristup Search Consoleu s ovlastima vlasnika (Owner), da možete dodati korisnika.
- Google Cloud projekt. Besplatan je, a isti projekt koristite i za [GA4](/blog/claude-code-google-analytics-4/) i [Tag Manager](/blog/claude-code-google-tag-manager/).
- Claude Code, lokalno ili na claude.ai/code.

![Shema spajanja Claude Codea na Search Console u četiri koraka: Google Cloud, servisni račun, korisnik u Search Consoleu, varijabla okruženja](/blog/claude-code-google-search-console/gsc-shema.png)

## Prije nego krenete: dvije zamke

- **Poslovni Google račun.** Organizacije u Google Cloudu stvorene nakon 3. svibnja 2024. zadano zabranjuju stvaranje ključeva za servisne račune (pravilo `iam.disableServiceAccountKeyCreation`). Ako u koraku 4 piše da je stvaranje ključa onemogućeno, zamolite administratora da pravilo isključi za ovaj projekt ili projekt napravite na osobnom Google računu.
- **Pravo svojstvo.** Domain svojstvo (`sc-domain:vasweb.hr`) i URL svojstvo (`https://vasweb.hr/`) u Search Consoleu su dva različita svojstva. Servisni račun dodajte u ono koje ćete pitati.

Cijeli postupak traje oko 20 minuta i radi se jednom.

## Korak 1: napravite Google Cloud projekt

1. Otvorite **console.cloud.google.com**.
2. Gore lijevo kliknite izbornik projekata, pa **New project**.
3. Upišite ime, na primjer **claude-gsc**, i kliknite **Create**.
4. Pričekajte nekoliko sekundi i **odaberite novi projekt** u izborniku. Ime projekta stalno je prikazano na vrhu: provjeravajte ga u svakom sljedećem koraku.

## Korak 2: uključite Google Search Console API

1. Izbornik ☰ → **APIs & Services** → **Library**.
2. U tražilicu upišite **Google Search Console API** i otvorite ga.
3. Kliknite **Enable**.

Ako kasnije želite i Google Analytics, u istom projektu uključite i **Google Analytics Data API**. Isti servisni račun radi za oboje.

![Koraci 1 i 2: novi projekt u Google Cloudu i uključivanje Google Search Console API-ja](/blog/claude-code-google-search-console/korak-1-projekt-api.png)

## Korak 3: napravite servisni račun

Servisni račun je Google korisnik za programe. Claude se prijavljuje njime, a ne vašim osobnim računom.

1. Izbornik ☰ → **IAM & Admin** → **Service accounts**.
2. Kliknite **+ Create service account** i upišite ime, na primjer **claude-reader**.
3. Kliknite **Create and continue**, korak s ulogama preskočite i kliknite **Done**.

Puno video uputa servisnom računu daje ulogu Owner. Ne treba mu nikakva uloga u Google Cloudu: pristup podacima dobiva u Search Consoleu, u koraku 5.

## Korak 4: napravite JSON ključ i kopirajte e-mail

1. Kliknite novi servisni račun.
2. Kartica **Keys** → **Add key** → **Create new key**.
3. Odaberite **JSON** i kliknite **Create**. Preuzet će se datoteka s ključem.
4. Kopirajte e-mail servisnog računa. Izgleda kao `claude-reader@claude-gsc.iam.gserviceaccount.com`.

Datoteku s ključem nikad ne stavljajte u repozitorij, chat ili dijeljeni disk. Tko ima tu datoteku, ima i pristup koji ste dali servisnom računu.

![Koraci 3 i 4: servisni račun bez uloga i JSON ključ u kartici Keys](/blog/claude-code-google-search-console/korak-2-servisni-racun-kljuc.png)

## Korak 5: dodajte servisni račun u Search Console

1. Otvorite Search Console i odaberite **pravo svojstvo**.
2. **Settings** → **Users and permissions** → **Add user**.
3. Zalijepite e-mail iz koraka 4.
4. Za čitanje podataka odaberite **Restricted**. **Full** treba samo ako želite da Claude šalje sitemap ili radi druge promjene.

Korisnika može dodati samo vlasnik (Owner) svojstva.

![Korak 5: Settings, Users and permissions, Add user i ovlast Restricted u Search Consoleu](/blog/claude-code-google-search-console/korak-3-korisnik-search-console.png)

## Korak 6: dajte ključ Claude Codeu

Ključ pretvorite u jedan red teksta (base64), da ga lakše spremite kao varijablu:

```bash
# Linux i Claude Code na webu
base64 -w0 kljuc.json

# Mac
base64 -i kljuc.json | tr -d '\n'
```

- **Claude Code u oblaku (claude.ai/code):** u postavkama okruženja dodajte varijablu, na primjer GOOGLE_SA_KEY_B64, s tim tekstom.
- **Lokalno:** spremite je u .env datoteku i provjerite da je .env u .gitignore.

U pravila projekta (CLAUDE.md ili AGENTS.md) upišite jednu rečenicu: "Search Console čitaj servisnim računom iz GOOGLE_SA_KEY_B64, svojstvo https://vasweb.hr/". Tako Claude ne mora svaki put pitati.

## Korak 7: provjera i tri najčešće greške

Zamolite Claudea: "Izlistaj Search Console svojstva do kojih servisni račun ima pristup." Claude će napisati kratku skriptu koja zove API i ispiše popis. Ako je vaš web na popisu, spajanje radi.

Kod nas je odgovor izgledao ovako:

```json
{ "siteUrl": "https://osmrtnica.com.hr/", "permissionLevel": "siteOwner" }
```

| Što vidite | Uzrok i rješenje |
|---|---|
| Prazan popis `[]` | Servisni račun je dodan u drugo svojstvo ili još nije dodan. Ponovite korak 5. |
| `User does not have sufficient permission for site` | Pitate `https://`, a račun je dodan u `sc-domain:` (ili obrnuto). Koristite točan naziv svojstva. |
| `API has not been used in project … or it is disabled` | API je uključen u drugom projektu od onog u kojem je ključ. Ponovite korak 2 u pravom projektu. |
| Stvaranje ključa je onemogućeno | Pravilo organizacije. Javite se administratoru ili koristite osobni Google račun. |

![Korak 7: tablica najčešćih grešaka pri spajanju i kako ih riješiti](/blog/claude-code-google-search-console/korak-4-greske.png)

## Što pitati kad je spojeno

Evo kako izgleda stvarni odgovor kad Claude ima pristup. Pitanje je bilo jedna rečenica, a Claude je sam napisao upit prema API-ju za četiri razdoblja.

![Primjer odgovora u Claude Codeu: klikovi prije i poslije 19.10.2026. i isti dani 2025. za osmrtnica.com.hr](/blog/claude-code-google-search-console/gsc-odgovor.png)

- "Usporedi klikove 12 dana prije i poslije 19.10. i iste dane prošle godine." Usporedba s prošlom godinom pokazuje koliki je dio rasta sezonski.
- "Podijeli klikove po vrsti stranice prema URL-u." Kod nas: pojedinačne osmrtnice, gradovi, sprovodi, groblja, blog.
- "Nađi upite s više od 2.000 impresija na poziciji 4 do 12." To su najbrže prilike.

![Tablica upita s više od 2.000 impresija na poziciji 4 do 12 za osmrtnica.com.hr](/blog/claude-code-google-search-console/gsc-prilike.png)


U našem slučaju odgovor je bio jasan: gradske stranice su na poziciji 4 do 8 za upite s desecima tisuća impresija, a CTR je ispod 1 %. Zato su one prve u planu.

- "Nacrtaj graf klikova po tjednu od srpnja i spremi ga kao PNG za blog."

Granice koje vrijedi znati: izvoz iz sučelja Search Consolea daje najviše 1.000 redova, API vraća do 25.000 redova po upitu i najviše 50.000 redova dnevno po svojstvu i vrsti pretrage, a podaci sežu 16 mjeseci unatrag. Za velike webove Claude mora tražiti podatke u više stranica (startRow), što obično sam napravi ako mu kažete da web ima puno URL-ova. Zadnja dva do tri dana podataka su nepotpuna.

## Sljedeći korak

Isti servisni račun koristite za [Google Analytics 4](/blog/claude-code-google-analytics-4/). Treba samo uključiti još jedan API i dodati račun u GA4.
