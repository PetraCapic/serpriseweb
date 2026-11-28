---
title: "Meta oglasi s Claude Codeom: izrada, pokretanje i praćenje, i glasom s mobitela"
description: "Službeni Meta Ads MCP ili token sustavnog korisnika: kako Claude priprema kampanje, oglase i budžete, prati rezultate i prima naredbe diktiranjem s mobitela."
date: 2026-11-28
translation: claude-code-meta-ads-en
image: /blog/claude-code-meta-oglasi/naslovna.png
imageAlt: "Vodič: Meta oglasi s Claude Codeom, od izrade do praćenja s mobitela"
about:
  - name: "Meta Marketing API"
  - name: "Model Context Protocol"
    sameAs: "https://en.wikipedia.org/wiki/Model_Context_Protocol"
faq:
  - q: "Postoji li službeni Meta Ads konektor za Claude?"
    a: "Da. Meta ima Ads MCP server na adresi https://mcp.facebook.com/ads i u dokumentaciji navodi naredbu za Claude Code: claude mcp add --transport http --client-id <META_APP_ID> meta-ads https://mcp.facebook.com/ads. Prijava ide preko Facebook Login for Business."
  - q: "Može li Claude sam pokrenuti oglas i potrošiti novac?"
    a: "Može ako mu to dopustite, zato preporučujemo pravilo da se sve kampanje, setovi oglasa i oglasi prave sa statusom PAUSED, a aktiviraju tek nakon vaše izričite potvrde u razgovoru."
  - q: "Mogu li Claudeu davati naredbe glasom?"
    a: "U Claude Code sesijama radi diktiranje, ali ne i glasovni razgovor (voice mode). Na mobitelu otvorite Code karticu u Claude aplikaciji i diktirajte naredbu preko mikrofona na tipkovnici."
  - q: "U kojoj valuti se upisuje budžet preko API-ja?"
    a: "U najmanjoj jedinici valute oglasnog računa, za euro u centima. daily_budget 1000 znači 10 eura dnevno, a Meta neke dane smije potrošiti do 25 % više od dnevnog budžeta."
sources:
  - name: "Meta for Developers: Ads MCP server, početak"
    url: "https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-get-started"
  - name: "Meta for Developers: Marketing API, autorizacija (standard access za vlastiti račun)"
    url: "https://developers.facebook.com/docs/marketing-api/get-started/authorization"
  - name: "Meta for Developers: sustavni korisnici, tokeni koji istječu i ne istječu"
    url: "https://developers.facebook.com/docs/marketing-api/system-users/install-apps-and-generate-tokens"
  - name: "Meta for Developers: budžeti (najmanja jedinica valute, do 25 % više dnevno)"
    url: "https://developers.facebook.com/docs/marketing-api/bidding/overview/budgets"
  - name: "Meta for Developers: Special Ad Categories"
    url: "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category"
  - name: "Meta for Developers: Insights API"
    url: "https://developers.facebook.com/docs/marketing-api/insights"
  - name: "Claude Help Center: voice mode i diktiranje"
    url: "https://support.claude.com/en/articles/11101966-use-voice-mode"
  - name: "Claude Code: zakazani zadaci u oblaku"
    url: "https://code.claude.com/docs/en/routines"
howto:
  name: "Kako spojiti Claude Code s Meta oglasima"
  totalTime: "PT30M"
  steps:
    - "Napravite ili otvorite Meta developer aplikaciju i dodajte joj slučaj korištenja za Ads MCP server."
    - "Dodajte Meta Ads MCP u Claude Code naredbom claude mcp add i prijavite se preko Facebook Login for Business."
    - "Za skripte i zakazane zadatke napravite sustavnog korisnika, dodijelite mu oglasni račun i generirajte token."
    - "U CLAUDE.md upišite pravila: sve se pravi kao PAUSED, budžet ima gornju granicu, aktivacija samo uz potvrdu."
    - "Zatražite prvu kampanju kao nacrt, pregledajte je i potvrdite aktivaciju."
---

Meta oglase Claude Code danas može pripremiti od jedne rečenice: kampanju, set oglasa s publikom i budžetom, kreativu i oglas. Može i svako jutro provjeriti potrošnju i cijenu klika i javiti kad nešto odstupa. Naredbu mu možete izdiktirati s mobitela dok ste na terenu.

Ovaj vodič pokazuje kako to postaviti tako da Claude nikad ne potroši novac bez vaše potvrde. Kako se postavljaju Meta Pixel i Conversions API, opisano je u [vodiču za Meta Pixel i CAPI](/blog/claude-code-meta-pixel-capi/).

![Shema: Claude Code, Meta Ads MCP ili Marketing API, oglasni račun i Claude aplikacija na mobitelu](/blog/claude-code-meta-oglasi/meta-shema.png)

## Prvo pravila, onda pristup

Prije nego Claude dobije pristup oglasnom računu, upišite ova pravila u CLAUDE.md projekta:

```text
Meta oglasi:
- Kampanje, setovi oglasa i oglasi prave se uvijek sa statusom PAUSED.
- Aktivacija, povećanje budžeta i brisanje samo nakon moje izričite potvrde u razgovoru.
- Najveći dnevni budžet po setu oglasa: 20 EUR (daily_budget 2000).
- Prije svake promjene prikaži tablicu: što se mijenja, staro, novo.
```

Budžet se preko API-ja upisuje u najmanjoj jedinici valute, za euro u centima: `daily_budget: 1000` je 10 eura. Meta neke dane smije potrošiti do 25 % više od dnevnog budžeta, pa granicu postavite s tom rezervom.

## Način A: službeni Meta Ads MCP server

Meta ima vlastiti MCP server na adresi `https://mcp.facebook.com/ads`. Claude preko njega dobije gotove alate za čitanje i izradu kampanja.

![Korak 1: Meta developer aplikacija, naredba claude mcp add i prijava preko Facebook Login for Business](/blog/claude-code-meta-oglasi/meta-korak-1-mcp.png)

1. Otvorite [developers.facebook.com/apps](https://developers.facebook.com/apps) i napravite novu aplikaciju ili otvorite postojeću.
2. Dodajte joj slučaj korištenja **Create & manage ads with ads MCP server**.
3. U postavkama **Facebook Login for Business** upišite redirect URL koji traži vaš MCP klijent.
4. Kopirajte **App ID** i u terminalu pokrenite:

```bash
claude mcp add --transport http --client-id <META_APP_ID> meta-ads https://mcp.facebook.com/ads
```

5. U Claude Codeu upišite `/mcp`, odaberite **meta-ads** i prijavite se Facebook računom. Odobrite dozvole: najmanje `ads_mcp_management` i `ads_read` (za izradu i `ads_management`).
6. Provjera: "Izlistaj moje oglasne račune."

Meta navodi da vlastita aplikacija nije nužna i za taj slučaj upućuje na vodič za Meta ads AI connectors. Vlastita aplikacija ima prednost što sami birate i kontrolirate dozvole.

## Način B: token sustavnog korisnika (za skripte i zakazane zadatke)

MCP s prijavom preko preglednika je odličan za razgovor. Za automatske provjere koje rade bez vas treba token koji ne ovisi o vašoj prijavi.

![Korak 2: Business Settings, System users, dodjela oglasnog računa i generiranje tokena](/blog/claude-code-meta-oglasi/meta-korak-2-token.png)

1. U **Business Settings** otvorite **Users** → **System users** → **Add**. Odaberite ulogu **Employee** (Metin Ads MCP ne prihvaća tokene sustavnog korisnika s ulogom Admin).
2. Kliknite **Assign assets**, odaberite oglasni račun i dajte mu dozvolu za upravljanje kampanjama.
3. Kliknite **Generate new token**, odaberite svoju aplikaciju i dozvole `ads_read`, `ads_management` i `business_management`.
4. Odaberite trajanje. Meta nudi token koji ne istječe i token koji vrijedi 60 dana, a preporučuje tokene koji istječu. Mi preporučujemo 60 dana i podsjetnik za obnovu.
5. Token spremite kao tajnu, npr. `META_ACCESS_TOKEN`. Nikad u kod ni u CLAUDE.md.

Za vlastiti oglasni račun dovoljan je **standard access** za `ads_read` i `ads_management`. Advanced access treba tek ako aplikacija upravlja tuđim računima.

## Kako Claude pravi kampanju, korak po korak

Kad napišete "Napravi kampanju za promet na blog o expired domenama, 10 eura dnevno, Hrvatska, 25 do 55 godina", Claude prolazi kroz četiri razine Metine strukture. Sve nastaje pauzirano:

![Korak 3: kampanja, set oglasa, kreativa i oglas, sve sa statusom PAUSED dok ne potvrdite](/blog/claude-code-meta-oglasi/meta-korak-3-kampanja.png)

1. **Kampanja** s ciljem, npr. `OUTCOME_TRAFFIC`. Polje `special_ad_categories` je obavezno; ako oglas nije za zapošljavanje, stanovanje, financije ili politiku, šalje se prazan popis `[]`.
2. **Set oglasa**: budžet (`daily_budget` u centima), publika (zemlja, dob, interesi), cilj optimizacije (npr. klikovi na link) i raspored.
3. **Kreativa**: slika ili video, tekst, naslov i link.
4. **Oglas** koji spaja set oglasa i kreativu.

Ovako izgleda prvi poziv preko Marketing API-ja (način B):

```bash
curl -X POST "https://graph.facebook.com/v27.0/act_<ID_RACUNA>/campaigns" \
  -F "name=Blog - expired domene - promet" \
  -F "objective=OUTCOME_TRAFFIC" \
  -F "special_ad_categories=[]" \
  -F "status=PAUSED" \
  -F "access_token=$META_ACCESS_TOKEN"
```

Nakon izrade Claude vam pokaže sažetak: naziv, cilj, publiku, budžet i pregled teksta. Tek kad napišete "aktiviraj", mijenja status u ACTIVE. Meta zatim oglas pregledava prije prikazivanja.

## Praćenje: što pitati i što tražiti svaki dan

Rezultate Claude čita iz Insights API-ja: potrošnja, impresije, klikovi, CTR, cijena klika i konverzije po kampanji, setu ili oglasu, za bilo koje razdoblje. Brojke su u vremenskoj zoni oglasnog računa.

Pitanja koja se isplati postaviti:

- "Koliko smo jučer potrošili po kampanji i koliki je CPC u odnosu na prosjek zadnjih 7 dana?"
- "Koji oglas ima CTR ispod 0,5 % nakon 1.000 impresija? Predloži novi tekst."
- "Usporedi konverzije iz Mete s događajima u GA4 za isti tjedan."

Stvarni primjer odgovora na pitanje o kampanjama portala za osmrtnice je u [vodiču za Meta Pixel i CAPI](/blog/claude-code-meta-pixel-capi/).

## S mobitela i glasom

![Korak 4: Code kartica u Claude aplikaciji, diktiranje naredbe i potvrda prije promjene](/blog/claude-code-meta-oglasi/meta-korak-4-mobitel.png)

1. Na mobitelu otvorite Claude aplikaciju i karticu **Code**. Tamo su vaše Claude Code sesije u oblaku; rade i kad je laptop zatvoren.
2. Otvorite sesiju projekta u kojem je Meta spojena.
3. Dodirnite mikrofon na tipkovnici mobitela i izdiktirajte naredbu, npr. "Pauziraj kampanju za e-book i pokaži mi potrošnju od jučer."
4. Claude pokaže što će promijeniti. Potvrdite jednom riječju.

Važno ograničenje: Claudeov **voice mode** (razgovor glasom) ne radi u Claude Code sesijama, radi samo **diktiranje**. To je za naredbe sasvim dovoljno.

**Automatska jutarnja provjera.** Claude Code u oblaku ima zakazane zadatke. Zadatak "svaki dan u 8:00 provjeri potrošnju i CPC, i javi ako je neka kampanja 30 % iznad prosjeka" radi bez vas, a rezultat vidite u aplikaciji. Najkraći razmak između pokretanja je jedan sat. Za takav zadatak treba način B (token), a host `graph.facebook.com` mora biti dopušten u mrežnim postavkama okruženja.

## Najčešće greške

![Tablica najčešćih grešaka pri radu s Meta Marketing API-jem i kako ih riješiti](/blog/claude-code-meta-oglasi/meta-korak-5-greske.png)

| Greška | Uzrok i rješenje |
|---|---|
| Nedostaje special_ad_categories | Polje je obavezno pri izradi kampanje. Pošaljite `[]` ako oglas nije u posebnoj kategoriji. |
| Budžet je premali | Upisan je iznos u eurima umjesto u centima, ili je ispod minimuma. Minimum vraća `/act_<ID>/minimum_budgets`. |
| Nema dozvole za oglasni račun | Sustavnom korisniku nije dodijeljen račun (Assign assets) ili token nema `ads_management`. |
| Token je istekao | Token od 60 dana treba obnoviti. Generirajte novi i zamijenite tajnu. |
| Previše poziva | Meta ograničava broj poziva po oglasnom računu. Zaglavlje odgovora `X-Business-Use-Case-Usage` kaže kad možete nastaviti. |

## Sljedeći korak

Isti jutarnji izvještaj može uključiti i SEO: Search Console, GA4 i Bing u jednom e-mailu. Postupak je u vodiču [dnevni SEO izvještaj e-mailom s Claudeom](/blog/dnevni-seo-izvjestaj-claude/).
