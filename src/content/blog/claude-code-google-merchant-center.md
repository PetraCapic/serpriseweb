---
title: "Kako spojiti Claude Code s Google Merchant Centerom, korak po korak"
description: "Merchant API umjesto ugašenog Content API-ja: servisni račun, registracija projekta, službeni MCP, odbijeni proizvodi i popravak u kodu, kvote i greške."
date: 2026-12-03
translation: claude-code-google-merchant-center-en
image: /blog/claude-code-google-merchant-center/naslovna.png
imageAlt: "Vodič: kako spojiti Claude Code s Google Merchant Centerom"
about:
  - name: "Google Merchant Center"
    sameAs: "https://en.wikipedia.org/wiki/Google_Merchant_Center"
  - name: "Merchant API"
  - name: "Model Context Protocol"
faq:
  - q: "Radi li još Content API for Shopping?"
    a: "Ne bi se trebao koristiti. Google ga je ugasio 18. kolovoza 2026., a od 1. rujna 2026. zahtjevi dobivaju sve više grešaka. Tko treba još vremena, može zatražiti produženi pristup, a sve novo radi se na Merchant API-ju."
  - q: "Mogu li za Merchant API koristiti API ključ?"
    a: "Ne. Merchant API ne podržava API ključeve; takav zahtjev vraća 401 UNAUTHENTICATED s razlogom CREDENTIALS_MISSING. Koristite servisni račun za vlastiti račun ili OAuth 2.0 kad radite za klijente."
  - q: "Zašto dobivam 401 iako servisni račun ima pristup?"
    a: "Najčešće zato što Cloud projekt nije registriran s Merchant Center računom. Registracija (registerGcp) je obavezna, radi se jednom po projektu, a nakon nje treba pričekati oko 5 minuta."
  - q: "Smije li Claude sam mijenjati proizvode preko MCP-a?"
    a: "Službeni Merchant API MCP je u alfa fazi i dopušta samo čitanje i nekoliko izmjena niskog rizika, poput izrade izvora podataka. Proizvode Claude popravlja u izvoru (CMS, skripta za feed, strukturirani podaci), uz vašu potvrdu."
sources:
  - name: "Google: Merchant API, pregled (gašenje Content API-ja)"
    url: "https://developers.google.com/merchant/api/overview"
  - name: "Google: autentifikacija za Merchant API"
    url: "https://developers.google.com/merchant/api/guides/quickstart/authentication"
  - name: "Google: servisni račun za vlastiti Merchant Center račun"
    url: "https://developers.google.com/merchant/api/guides/authorization/access-your-account"
  - name: "Google: registracija developera (registerGcp)"
    url: "https://developers.google.com/merchant/api/guides/quickstart/registration"
  - name: "Google: Merchant API MCP Access Service"
    url: "https://developers.google.com/merchant/api/guides/agentic-tools/merchant-data-mcp"
  - name: "Google: popis proizvoda i problema s podacima"
    url: "https://developers.google.com/merchant/api/guides/products/list-products-data-issues"
  - name: "Google: zbirni statusi proizvoda"
    url: "https://developers.google.com/merchant/api/guides/accounts/aggregate-product-statuses"
  - name: "Google: kvote Merchant API-ja"
    url: "https://developers.google.com/merchant/api/guides/quotas-limits/quotas"
howto:
  name: "Kako spojiti Claude Code s Google Merchant Centerom"
  totalTime: "PT30M"
  steps:
    - "U Google Cloud projektu uključite Merchant API."
    - "Napravite servisni račun i preuzmite JSON ključ."
    - "U Merchant Centeru dodajte servisni račun kao korisnika (Settings, Access and services, Add person)."
    - "Registrirajte Cloud projekt pozivom registerGcp."
    - "Dodajte službeni Merchant API MCP u Claude Code ili koristite skriptu."
    - "Povucite odbijene proizvode i razloge, pa neka Claude popravi izvor u kodu."
---

Google Merchant Center odlučuje hoće li se proizvodi webshopa pojaviti u Shopping oglasima i besplatnim oglasima na Googleu. Kad je spojen s Claude Codeom, Claude u istom razgovoru vidi koji su proizvodi odbijeni i zašto, i može popraviti uzrok tamo gdje nastaje: u CMS-u, skripti za feed ili strukturiranim podacima na stranici.

Prvo važna promjena: **Content API for Shopping je ugašen 18. kolovoza 2026.**, a od 1. rujna 2026. zahtjevi dobivaju sve više grešaka. Stari vodiči i skripte koji koriste Content API više nisu dobar početak. Ovdje sve ide preko **Merchant API-ja**.

![Shema: Cloud projekt, servisni račun, korisnik u Merchant Centeru, registracija i Claude](/blog/claude-code-google-merchant-center/mc-shema.png)

## Što vam treba

- Merchant Center račun s **potvrđenim webom** (bez toga registracija ne prolazi).
- Google Cloud projekt.
- Admin pristup Merchant Centeru.
- Claude Code s pristupom terminalu.
- 30 minuta.

## Servisni račun ili OAuth?

Google to dijeli jasno:

- **Servisni račun** ako radite za vlastiti posao i vlastiti Merchant Center: automatizacija bez prijave, ključ pripada aplikaciji.
- **OAuth 2.0** ako ste agencija ili alat koji radi s više klijentskih računa: klijent se prijavi i klikne Allow.

API ključevi ne rade. Zahtjev s API ključem vraća `401 UNAUTHENTICATED` s razlogom `CREDENTIALS_MISSING`.

U nastavku je servisni račun, jer je za vlastiti webshop najjednostavniji.

## Korak 1: Merchant API u Cloud projektu

1. Otvorite Google Cloud Console i odaberite projekt (ili napravite novi).
2. Pronađite **Merchant API** i kliknite **Enable**.

## Korak 2: servisni račun i ključ

1. U istom projektu otvorite **Credentials**, pa **Create credentials** i **Service account**.
2. Upišite ime i spremite cijelu e-mail adresu servisnog računa.
3. Uloga u Cloudu ne utječe na Merchant API. Ako ne znate što odabrati, Google predlaže **Project > Viewer**.
4. Otvorite servisni račun, karticu **Keys**, pa **Add key**, **Create new key**, **JSON**.

Ključ se može preuzeti samo u trenutku izrade. Spremite ga izvan repozitorija i Claudeu dajte samo putanju preko varijable okruženja.

## Korak 3: servisni račun kao korisnik u Merchant Centeru

![Korak 3: Settings, Access and services, Add person u Merchant Centeru](/blog/claude-code-google-merchant-center/mc-korak-1-korisnik.png)

1. Prijavite se u Merchant Center.
2. Kliknite **Settings** (zupčanik), pa **Access and services**.
3. Na kartici **People and access** kliknite **Add person**.
4. Upišite e-mail servisnog računa i odaberite razinu pristupa.

Za čitanje proizvoda i izvještaja dovoljan je standardni pristup, a za postavke računa i registraciju u koraku 4 treba **Admin**. Servisni račun se ne može prijaviti u sučelje Merchant Centera, služi samo za API.

Ako radite za klijenta, klijent dodaje vaš servisni račun u svoj Merchant Center. Google za takav rad ipak preporučuje OAuth.

## Korak 4: registracija projekta (jednom)

Ovo je korak koji većina starih vodiča nema. Prije prvog pravog poziva Cloud projekt mora biti registriran s Merchant Center računom:

```bash
curl -X POST \
  "https://merchantapi.googleapis.com/accounts/v1/accounts/VAS_MERCHANT_ID/developerRegistration:registerGcp" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"developerEmail": "dev@vasweb.hr"}'
```

![Korak 4: poziv registerGcp i greška koju dobijete bez njega](/blog/claude-code-google-merchant-center/mc-korak-2-registracija.png)

Pravila iz dokumentacije:

- Radi se **jednom po Cloud projektu**, za sve korisnike i servisne račune u njemu.
- Račun koji poziva registraciju mora imati **Admin** pristup.
- Radi samo na **produkcijskim** računima, ne na testnim.
- `developerEmail` je neobavezan, ali ne smije biti e-mail servisnog računa. Na njega Google šalje obavijesti o API-ju.
- Jedan projekt može biti vezan samo za **jedan** Merchant Center račun; drugi pokušaj vraća `ALREADY_REGISTERED`.
- Agencija registrira svoj glavni račun, ne svaki podračun.

Bez registracije svaki poziv vraća `401` s porukom da projekt nije registriran. Nakon registracije pričekajte oko 5 minuta.

Token za poziv dobijete iz JSON ključa, npr. ovako (Python, paket `google-auth`):

```bash
export TOKEN=$(python3 -c "from google.oauth2 import service_account as s; import google.auth.transport.requests as r; c=s.Credentials.from_service_account_file('$GOOGLE_APPLICATION_CREDENTIALS', scopes=['https://www.googleapis.com/auth/content']); c.refresh(r.Request()); print(c.token)")
```

Token vrijedi sat vremena.

## Korak 5: službeni Merchant API MCP u Claude Codeu

Google ima vlastiti MCP server za Merchant Center, a u dokumentaciji je i naredba za Claude Code:

```bash
claude mcp add --transport http merchant-api https://merchantapi.googleapis.com/mcp --scope local \
  --header "Authorization: Bearer $TOKEN" \
  --header "X-Goog-User-Project: VAS_CLOUD_PROJEKT"
```

![Korak 5: naredba claude mcp add za Merchant API MCP i alati koje Claude dobije](/blog/claude-code-google-merchant-center/mc-korak-3-mcp.png)

Što Claude dobije: `list_products`, `get_product_by_name`, `report_search` (izvještaji i statusi), `list_account_issues`, popis i izradu izvora podataka, programe i automatska poboljšanja.

Prije nego što se oslonite na njega, četiri stvari iz Googleove dokumentacije:

- **Alfa je.** Može se promijeniti bez najave.
- **Samo čitanje i izmjene niskog rizika** (npr. izrada izvora podataka). Proizvode ne mijenja.
- **Dijeli kvotu s API-jem.** Agent koji se zavrti može potrošiti dnevnu kvotu, pa Google preporučuje probu na testnom računu.
- **Token istekne za sat vremena.** Za svakodnevni rad zato je praktičnija mala skripta koja sama osvježava token, a MCP za istraživanje.

## Korak 6: odbijeni proizvodi i razlog

Za pregled cijelog računa jedan upit u izvještaju vraća sve proizvode koji nisu prihvaćeni:

```bash
curl -X POST "https://merchantapi.googleapis.com/reports/v1/accounts/VAS_MERCHANT_ID/reports:search" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d "{\"query\": \"SELECT offer_id, id, title FROM product_view WHERE aggregated_reporting_context_status = 'NOT_ELIGIBLE_OR_DISAPPROVED'\"}"
```

![Korak 6: upit za odbijene proizvode i razlog za svaki](/blog/claude-code-google-merchant-center/mc-korak-4-odbijeni.png)

Razlog za svaki proizvod je u `productStatus.itemLevelIssues` (metoda `products.list` ili `products.get`): kod problema (npr. `invalid_gtin`), težina, atribut na koji se odnosi, je li potrebna vaša akcija i link na pomoć.

Za brzu sliku zdravlja cijelog računa postoji `aggregateProductStatuses.list`: broj aktivnih, onih kojima ističe rok, onih na čekanju i odbijenih, s najčešćim problemima.

Pitanja koja se isplati postaviti Claudeu:

- "Koji su proizvodi odbijeni u Shopping oglasima i koji je najčešći razlog?"
- "Grupiraj probleme po atributu (cijena, GTIN, dostava, slika) i pokaži koliko proizvoda pogađa svaki."
- "Za problem s cijenom provjeri odgovara li cijena u feedu cijeni u strukturiranim podacima na stranici proizvoda."

Dvije napomene o kašnjenju: promjena proizvoda vidi se tek nakon nekoliko minuta, a zbirne brojke tek nakon više od 30 minuta. Proizvodi bez ijednog odredišta automatski se brišu nakon otprilike tjedan dana, pa i to vrijedi provjeriti.

## Korak 7: Claude popravlja izvor, ne samo feed

![Tok popravka: problem, izvor u kodu, prijedlog, vaša potvrda, provjera](/blog/claude-code-google-merchant-center/mc-popravak.png)

Najveća vrijednost nije u čitanju problema nego u tome što Claude vidi i kod weba. Za svaki problem pronađe gdje nastaje:

- **GTIN, brend, MPN**: polje u CMS-u ili predlošku feeda koje je prazno ili krivo.
- **Cijena**: razlika između feeda i cijene na stranici, često u strukturiranim podacima (`Offer`, `price`, `priceCurrency`).
- **Dostava**: postavke računa ili nedostajući atribut u feedu.

U `CLAUDE.md` je dovoljno ovo:

```text
Merchant Center: račun VAS_MERCHANT_ID, ključ u GOOGLE_APPLICATION_CREDENTIALS, samo Merchant API (Content API je ugašen).
Za odbijene proizvode: pronađi uzrok u kodu, pokaži diff i čekaj potvrdu. Ne šalji izmjene proizvoda preko API-ja više od dva puta dnevno.
```

Zadana kvota dopušta ažuriranje svakog proizvoda najviše dva puta dnevno, pa je bolje popraviti izvor jednom nego slati ispravke stalno.

## Kvote

- Svaka metoda pripada grupi kvota s dnevnim i minutnim ograničenjem.
- Dnevna kvota se resetira u **12:00 UTC**, a minutna je pomični prozor od prvog poziva.
- Popis od 250 proizvoda troši jedan poziv, ali svaki zahtjev u batchu broji se zasebno.
- MCP troši istu kvotu kao API.

## Najčešće greške

![Najčešće greške s Merchant API-jem i rješenja](/blog/claude-code-google-merchant-center/mc-greske.png)

| Greška | Uzrok i rješenje |
|---|---|
| 401 CREDENTIALS_MISSING | Korišten je API ključ. Treba servisni račun ili OAuth. |
| 401 "not registered with the merchant account" | Projekt nije registriran. Pozovite registerGcp i pričekajte 5 minuta. |
| ALREADY_REGISTERED | Projekt je već vezan za drugi Merchant Center račun. |
| 403 | Servisni račun nije dodan kao korisnik ili nema potrebnu razinu pristupa. |
| 429 | Potrošena minutna ili dnevna kvota. Dnevna se resetira u 12:00 UTC. |

Ako vam treba i ostatak Googleovih alata, postupak za Search Console je u vodiču [Kako spojiti Claude Code s Google Search Consoleom](/blog/claude-code-google-search-console/), a za oglase u vodiču [Kako spojiti Claude Code s Google Ads API-jem](/blog/claude-code-google-ads-api/).
