---
title: "Kako spojiti Claude Code s Google Ads API-jem, korak po korak"
description: "Bez developer tokena i bez MCC računa: Cloud projekt, Explorer pristup i servisni račun. Claude čita kampanje i upite i predlaže negativne ključne riječi."
date: 2026-12-01
translation: claude-code-google-ads-api-en
image: /blog/claude-code-google-ads-api/naslovna.png
imageAlt: "Vodič: kako spojiti Claude Code s Google Ads API-jem"
about:
  - name: "Google Ads"
    sameAs: "https://en.wikipedia.org/wiki/Google_Ads"
faq:
  - q: "Treba li mi developer token za Google Ads API?"
    a: "Ne. Google je developer tokene ugasio 9. rujna 2026. Pristup API-ju sada se dodjeljuje Google Cloud projektu: uključivanjem API-ja dobijete Test pristup, a na stranici Google Ads API Overview prijavite se za Explorer pristup. Ne treba ni manager (MCC) račun."
  - q: "Koliko poziva dopušta Explorer pristup?"
    a: "Do 2.880 operacija dnevno na pravim (produkcijskim) računima i 15.000 na testnim, u kliznom razdoblju od 24 sata. Basic dopušta 15.000, a Standard neograničeno."
  - q: "Postoji li službeni Google Ads MCP server za Claude?"
    a: "Da. Google objavljuje google-ads-mcp, Python server koji se pokreće preko pipx-a i u Claude Code dodaje naredbom claude mcp add. Čita podatke, a od promjena podržava samo stvaranje asseta, učitavanje videa i oznake, uz potvrdu."
  - q: "Može li servisni račun pristupiti Google Ads računu?"
    a: "Može. E-mail servisnog računa dodajte u Google Adsu pod Admin, Access and security, Users, s odgovarajućom razinom pristupa. Razina Email only ne radi, a jedan e-mail može imati pristup najviše 20 računa."
sources:
  - name: "Google Ads API: razine pristupa (Test, Explorer, Basic, Standard)"
    url: "https://developers.google.com/google-ads/api/docs/access-levels"
  - name: "Google Ads API: gašenje developer tokena (9. rujna 2026.)"
    url: "https://developers.google.com/google-ads/api/docs/get-started/dev-token"
  - name: "Google Ads API: servisni računi"
    url: "https://developers.google.com/google-ads/api/docs/oauth/service-accounts"
  - name: "Google Ads API: Google Ads MCP server"
    url: "https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server"
  - name: "Google Ads API: struktura poziva (login-customer-id)"
    url: "https://developers.google.com/google-ads/api/docs/concepts/call-structure"
  - name: "Google Ads API: kvote"
    url: "https://developers.google.com/google-ads/api/docs/best-practices/quotas"
  - name: "Google Ads API: česte greške"
    url: "https://developers.google.com/google-ads/api/docs/common-errors"
howto:
  name: "Kako spojiti Claude Code s Google Ads API-jem"
  totalTime: "PT20M"
  steps:
    - "U Google Cloud projektu uključite Google Ads API (dobijete Test pristup)."
    - "Na stranici Google Ads API Overview prijavite se za Explorer pristup."
    - "U Google Adsu pod Admin, Access and security dodajte e-mail servisnog računa."
    - "Zapišite Customer ID (i ID manager računa ako pristupate preko njega)."
    - "Dodajte službeni Google Ads MCP ili neka Claude piše GAQL skripte."
    - "Provjerite spajanje: zamolite Claudea da izlista dostupne račune."
---

Kad je Google Ads spojen s Claude Codeom, Claude sam povuče potrošnju, klikove i konverzije po kampanji, pregleda upite po kojima su se oglasi prikazali i predloži negativne ključne riječi. Promjene radi tek kad ih potvrdite.

**Ako ste čitali starije vodiče, zaboravite developer token.** Google ga je ugasio 9. rujna 2026. Ne treba vam ni manager (MCC) račun ni obrazac u API Centeru. Pristup se sada dodjeljuje Google Cloud projektu, pa je spajanje kraće nego ikad.

Ovo je nastavak [vodiča za Search Console](/blog/claude-code-google-search-console/): koristite isti Cloud projekt i isti servisni račun.

![Shema spajanja Claude Codea na Google Ads API: Cloud projekt, Explorer pristup, servisni račun, Customer ID i MCP ili skripta](/blog/claude-code-google-ads-api/gads-shema.png)

## Što vam treba

- Google Ads račun u kojem ste **administrator** (samo admin dodaje korisnike).
- Google Cloud projekt i servisni račun s JSON ključem. Ako ste spojili Search Console po našem vodiču, već ih imate.
- 20 minuta.

## Prije nego krenete: tri zamke

1. **Stari vodiči.** Ako vas neki vodič šalje u API Center po developer token, preskočite to. Google prijave iz API Centera više ne obrađuje (osim za App Conversion Tracking API).
2. **Explorer nema Keyword Planner.** Explorer pristup ne uključuje planiranje ključnih riječi (KeywordPlanIdeaService), upravljanje korisnicima ni naplatu. Za ideje ključnih riječi preko API-ja treba Basic pristup.
3. **2.880 operacija dnevno.** Toliko Explorer dopušta na pravim računima, u kliznom razdoblju od 24 sata. Za izvještaje i povremene promjene to je dovoljno; za skriptu koja svaki sat vrti stotine upita nije.

## Korak 1: uključite Google Ads API

1. Otvorite [console.cloud.google.com](https://console.cloud.google.com/) i gore lijevo provjerite da je odabran pravi projekt.
2. ☰ → **APIs & Services** → **Library**.
3. Upišite **Google Ads API** → **Enable**.

Projekt time automatski dobiva **Test** pristup: 15.000 operacija dnevno, ali samo na testnim računima koji ne prikazuju oglase.

## Korak 2: prijavite se za Explorer pristup

1. U Cloud Consoleu otvorite stranicu **Google Ads API Overview** (APIs & Services → Google Ads API).
2. Provjerite da trenutna razina piše **Test**.
3. Otvorite odjeljak **Upgrade access level**. Sljedeća razina treba biti **Explorer**.
4. Kliknite **Apply for access**.

Google prijavu za Explorer u većini slučajeva odobri automatski. Basic i Standard traže ručni pregled, za koji Google navodi oko 10 radnih dana.

![Korak 2: Google Ads API Overview u Cloud Consoleu, Upgrade access level i Apply for access za Explorer](/blog/claude-code-google-ads-api/gads-korak-1-pristup.png)

| Razina | Pravi računi | Operacije dnevno | Kako |
|---|---|---|---|
| Test | Ne | 15.000 (samo testni računi) | Automatski, kad uključite API |
| Explorer | Da | 2.880 na pravim, 15.000 na testnim | Prijava u Cloud Consoleu, najčešće automatski |
| Basic | Da | 15.000 | Prijava, pregled |
| Standard | Da | Neograničeno | Prijava, pregled |

## Korak 3: dodajte servisni račun u Google Ads

1. Prijavite se u Google Ads kao administrator.
2. **Admin** → **Access and security**.
3. Na kartici **Users** kliknite **+**.
4. Upišite e-mail servisnog računa (`…@…iam.gserviceaccount.com`).
5. Odaberite razinu pristupa:
   - **Read only** ako Claude samo čita izvještaje,
   - **Standard** ako smije dodavati negativne ključne riječi i pauzirati kampanje.
   Razina **Email only** ne radi sa servisnim računom, a Admin mu ne dajte ako ne treba.
6. Kliknite **Add account**.

![Korak 3: Admin, Access and security, Users i razina pristupa za servisni račun u Google Adsu](/blog/claude-code-google-ads-api/gads-korak-2-servisni-racun.png)

Jedan e-mail može imati pristup najviše 20 Google Ads računa. Ako upravljate s više, dodajte servisni račun u manager račun i povežite račune ispod njega.

## Korak 4: zapišite Customer ID

Customer ID je broj od 10 znamenki gore desno u Google Adsu (npr. 123-456-7890). U API-ju se piše **bez crtica**: `1234567890`.

Ako servisni račun pristupa preko manager računa, svaki poziv mora imati i zaglavlje `login-customer-id` s ID-om manager računa, također bez crtica. Bez njega API vraća `USER_PERMISSION_DENIED`.

U CLAUDE.md upišite:

```text
Google Ads: račun 1234567890 (login-customer-id 9876543210 ako idemo preko MCC-a).
Pristup sa servisnim računom iz GOOGLE_SA_KEY_B64, opseg https://www.googleapis.com/auth/adwords.
Promjene (negativne ključne riječi, pauziranje) samo nakon moje potvrde.
```

## Korak 5: spojite Claude Code

**Način A, službeni Google Ads MCP server.** Google ga objavljuje kao paket `google-ads-mcp` (Python 3.10+, pipx). U Claude Code ga dodajte jednom naredbom:

```bash
claude mcp add google-ads-mcp \
  -e GOOGLE_CLOUD_PROJECT=vas-projekt \
  -e GOOGLE_APPLICATION_CREDENTIALS=/putanja/do/kljuca-servisnog-racuna.json \
  -- pipx run --spec google-ads-mcp==0.0.6 google-ads-mcp
```

Googleova dokumentacija istu konfiguraciju navodi i kao JSON blok `mcpServers` za postavke MCP klijenta. Verziju paketa (0.0.6) provjerite na stranici servera jer se brzo mijenja.

Server čita sve izvještaje (GAQL upite gradi sam iz parametara), a od promjena podržava samo stvaranje asseta, učitavanje videa i oznake, uz potvrdu prije izvršenja. Može se postaviti i samo za čitanje.

**Način B, skripte.** Za negativne ključne riječi i pauziranje Claude piše vlastitu skriptu s istim servisnim računom. Upit izgleda ovako:

```bash
curl -X POST "https://googleads.googleapis.com/v26/customers/1234567890/googleAds:search" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "login-customer-id: 9876543210" \
  -H "Content-Type: application/json" \
  -d '{"query": "SELECT campaign.name, metrics.clicks, metrics.cost_micros, metrics.conversions FROM campaign WHERE segments.date DURING LAST_30_DAYS"}'
```

Broj verzije (v26) provjerite u release notes jer Google izdaje nove verzije više puta godišnje.

![Korak 5: naredba za službeni Google Ads MCP server i GAQL upit preko skripte](/blog/claude-code-google-ads-api/gads-korak-3-mcp.png)

## Korak 6: provjera

Pitajte Claudea: "Izlistaj Google Ads račune kojima imam pristup." (MCP alat `list_accessible_customers`.) Ako vidite svoj Customer ID, spajanje radi.

## Što pitati kad je spojeno

GAQL je jezik upita za Google Ads: izgleda kao SQL, a Claude ga piše sam. Iznosi dolaze u **mikrojedinicama**: `cost_micros` 12.340.000 znači 12,34 € (podijelite s milijun).

- "Potrošnja, klikovi, konverzije i cijena konverzije po kampanji za zadnjih 30 dana, poredano po potrošnji."
- "Koji upiti (search terms) su potrošili više od 20 € bez ijedne konverzije u zadnjih 90 dana?"
- "Usporedi konverzije iz Google Adsa s ključnim događajima u GA4 za isti tjedan."

## Negativne ključne riječi iz stvarnih upita, korak po korak

![Tok: Claude povuče upite bez konverzija, predloži negativne ključne riječi, vi potvrdite, Claude ih doda](/blog/claude-code-google-ads-api/gads-negativne.png)

Ovo je posao koji se najviše isplati automatizirati:

1. Claude povuče `search_term_view` za zadnjih 90 dana: upit, klikovi, trošak, konverzije.
2. Izdvoji upite s troškom iznad praga i bez konverzija, i grupira ih po temi (npr. "besplatno", "posao", nazivi konkurenata).
3. Pokaže tablicu prijedloga: upit, trošak, predložena negativna ključna riječ i vrsta podudaranja.
4. Vi napišete koje odobravate, npr. "dodaj 1, 2 i 5 kao phrase match na razini kampanje".
5. Claude ih doda preko skripte i na kraju ispiše što je dodano.

Isto vrijedi za pauziranje: Claude predloži kampanju za pauziranje s brojkama, vi potvrdite, Claude promijeni status u PAUSED. Pravilo u CLAUDE.md da se promjene rade samo nakon potvrde je obavezno.

## Ograničenja

| Ograničenje | Vrijednost |
|---|---|
| Explorer, pravi računi | 2.880 operacija u 24 sata |
| Basic | 15.000 operacija u 24 sata |
| Jedan zahtjev za promjenu (mutate) | Najviše 10.000 operacija |
| Veličina odgovora | 64 MB |
| Računi po jednom e-mailu | 20 |

## Najčešće greške

![Tablica najčešćih grešaka pri spajanju Google Ads API-ja i kako ih riješiti](/blog/claude-code-google-ads-api/gads-korak-4-greske.png)

| Greška | Uzrok i rješenje |
|---|---|
| PROJECT_NOT_APPROVED_FOR_PRODUCTION | Projekt ima samo Test pristup. Prijavite se za Explorer (korak 2). |
| USER_PERMISSION_DENIED | Pristupate preko manager računa bez zaglavlja `login-customer-id`. Dodajte ID manager računa bez crtica. |
| NOT_ADS_USER | Google račun nije povezan ni s jednim Google Ads računom. Dodajte servisni račun u Google Ads (korak 3). |
| CUSTOMER_NOT_ENABLED | Račun nije dovršio registraciju ili je deaktiviran. Provjerite ga u sučelju Google Adsa. |
| RESOURCE_EXHAUSTED | Previše zahtjeva u kratkom vremenu. Pauze između poziva ili više operacija u manje zahtjeva. |

## Sljedeći korak

Potrošnja i konverzije iz Google Adsa mogu ući u [dnevni SEO izvještaj e-mailom](/blog/dnevni-seo-izvjestaj-claude/), uz Search Console i GA4. Za Meta oglase pogledajte [Meta oglasi s Claude Codeom](/blog/claude-code-meta-oglasi/).
