---
title: "Koje hrvatske portale citiraju ChatGPT i Google AI: istraživanje na 1.779 odgovora"
description: "Postavili smo 302 pitanja ChatGPT-u i Googleovom AI-ju, dvaput. Index.hr je prvi, Net.hr zadnji. Promet i linkovi s drugih webova podjednako prate AI vidljivost."
date: 2026-12-11
updated: 2026-12-28
image: /blog/ai-vidljivost-hrvatskih-portala/naslovna.png
imageAlt: "Ljestvica 20 hrvatskih portala po broju AI odgovora u kojima su citirani"
about:
  - name: "AI vidljivost"
  - name: "ChatGPT"
    sameAs: "https://en.wikipedia.org/wiki/ChatGPT"
  - name: "Google AI Overviews"
dataset:
  name: "AI vidljivost 20 najvećih hrvatskih portala (prosinac 2026.)"
  description: "Za 302 pitanja na hrvatskom zabilježili smo koje izvore citiraju ChatGPT, Google AI pregled i Google AI Mode (dva kruga, 1.779 AI odgovora), te za 20 portala promet, Domain Rating, broj domena koje linkaju i pravila u robots.txt."
  measured: 2026-12-11
  method: "302 pitanja (159 iz Ahrefsa, upiti za koje je barem jedan od 20 portala u Google top 10 i Google prikazuje AI pregled; 143 sastavljena ručno po temama) postavljena 10. i 11. prosinca 2026. preko DataForSEO-a: ChatGPT (chatgpt.com), Google AI pregled i Google AI Mode, lokacija Hrvatska, jezik hrvatski. Brojimo u koliko je odgovora portal citiran. Promet i Domain Rating iz Ahrefsa, domene koje linkaju iz DataForSEO-a."
  license: "https://creativecommons.org/licenses/by/4.0/"
  keywords: ["AI vidljivost", "ChatGPT", "Google AI pregled", "AI Mode", "hrvatski portali", "mediji", "citati"]
  files:
    - name: "Ljestvica portala (CSV)"
      url: /data/istrazivanja/ai-vidljivost-portala-ljestvica.csv
    - name: "Svi AI odgovori s citiranim izvorima (CSV)"
      url: /data/istrazivanja/ai-vidljivost-portala-odgovori.csv
faq:
  - q: "Koji hrvatski portal AI alati najčešće citiraju?"
    a: "Index.hr. U našem testu bio je citiran u 198 od 1.779 AI odgovora (ChatGPT, Google AI pregled i AI Mode zajedno), ispred Jutarnjeg lista (127) i tportala (126). Mjereno 10. i 11. prosinca 2026. na 302 pitanja."
  - q: "Je li najčitaniji portal i najcitiraniji u AI odgovorima?"
    a: "Ne nužno. 24sata je prvi po prometu, a četvrti po AI citatima. Net.hr je treći po prometu, a zadnji od 20 portala sa 6 citata. Story je 13. po prometu, a 6. po citatima."
  - q: "Što najbolje prati AI vidljivost portala?"
    a: "Nijedna mjera nije jasno bolja od druge. Na svih 335 portala iz naše baze AI citate podjednako prate promet (Spearman 0,51), Domain Rating (0,48) i broj domena koje linkaju na portal (0,46). To je povezanost, ne dokaz uzroka."
  - q: "Izbacuje li blokiranje GPTBota portal iz ChatGPT-a?"
    a: "Ne. HRT u robots.txt blokira GPTBot i ChatGPT-User, a u ChatGPT-u je citiran u 45 odgovora, drugi od 20 portala. OpenAI piše da su postavke za GPTBot i OAI-SearchBot neovisne; za ChatGPT pretragu važan je OAI-SearchBot."
  - q: "Kako ste mjerili AI odgovore?"
    a: "Preko DataForSEO-a smo 302 pitanja postavili ChatGPT-u, Google AI pregledu i Google AI Modeu, s lokacijom Hrvatska i hrvatskim jezikom, dva dana zaredom. Za svaki odgovor zabilježili smo sve citirane izvore. Svi odgovori su u CSV-u ispod članka."
sources:
  - name: "OpenAI: Overview of OpenAI Crawlers"
    url: "https://developers.openai.com/api/docs/bots"
  - name: "Google: Google-Extended"
    url: "https://developers.google.com/crawling/docs/google-extended"
  - name: "Google: kontrole za generativni AI u pretrazi"
    url: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls"
  - name: "Muck Rack: Generative AI relies heavily on earned media and journalism (srpanj 2025.)"
    url: "https://markets.financialcontent.com/thepilotnews/article/gnwcq-2025-7-23-muck-rack-study-generative-ai-relies-heavily-on-earned-media-and-journalism"
  - name: "BuzzStream i Citation Labs: News publications and AI citations"
    url: "https://www.buzzstream.com/blog/news-publications-ai-citations/"
  - name: "Ahrefs: AI brand visibility correlations"
    url: "https://ahrefs.com/blog/ai-brand-visibility-correlations/"
  - name: "Cloudflare: Content Independence Day, AI options (srpanj 2026.)"
    url: "https://blog.cloudflare.com/content-independence-day-ai-options/"
  - name: "SparkToro: AIs are highly inconsistent when recommending brands"
    url: "https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/"
changes:
  - date: 2026-12-28
    kind: correction
    text: "Napisali smo da linkovi s drugih webova prate AI vidljivost bolje od prometa. To smo zaključili iz samo 20 portala i nije točno. Na svih 335 portala iz naše baze promet i linkovi podjednako su povezani s brojem AI citata. Ispravili smo i podatak o vlasništvu: Net.hr i Dnevnik.hr ne pripadaju istoj medijskoj kući. Ljestvica portala nije se promijenila."
    rows:
      - { label: "Promet", before: "0,58 (20 portala)", after: "0,51 (335 portala)" }
      - { label: "Domene koje linkaju", before: "0,69 (20 portala)", after: "0,46 (335 portala)" }
  - date: 2026-12-27
    kind: correction
    text: "Kod podatka koliko često AI drugi dan citira isti skup portala nismo napisali na koliko se pitanja postotak odnosi. Postoci su ostali isti, a sada piše da brojimo samo pitanja kod kojih je barem jednom citiran neki od 20 portala."
    rows:
      - { label: "ChatGPT", before: "29 %", after: "29 % (27 od 94 pitanja)" }
      - { label: "AI pregled", before: "44 %", after: "44 % (89 od 201 pitanja)" }
      - { label: "AI Mode", before: "24 %", after: "24 % (39 od 161 pitanja)" }
---

U 1.779 odgovora ChatGPT-a i Googleovog AI-ja na 302 pitanja o hrvatskim temama najčešće citirani portal je **Index.hr** (198 odgovora). Najčitaniji portal, 24sata, tek je četvrti, a treći najčitaniji, Net.hr, zadnji je od 20 portala sa 6 citata. Veličina portala, dakle, nije dovoljna. Portali s više prometa i portali na koje linka više webova češće su citirani, ali nijedna od te dvije mjere nije jasno bolja.

Pitanje je važno i izvan medija. Kad AI odgovara, većinom se oslanja na tuđe tekstove: prema Muck Racku više od 95 % citata u AI odgovorima dolazi iz neplaćenih izvora, a otprilike četvrtina iz novinarskih tekstova (srpanj 2025.) [4]. BuzzStream i Citation Labs izmjerili su da članci s news portala čine 14 % od oko 4 milijuna citata koje su skupili za 3.600 upita (siječanj 2026.) [5]. Za hrvatsko tržište takvih podataka nije bilo, pa smo ih skupili.

## Ukratko

- **Ljestvica:** Index.hr (198), Jutarnji list (127), tportal (126), 24sata (116) i Večernji list (108) čine vrh. Net.hr (6), Gol.hr (15) i Hercegovina.info (16) su na dnu.
- **Teza nije potvrđena:** očekivali smo da linkovi s drugih webova prate AI vidljivost bolje od prometa. Na 20 najvećih portala tako je izgledalo (0,69 prema 0,58), ali na svih 335 iz naše baze podjednako su povezani: promet 0,51, linkovi 0,46.
- **ChatGPT i Google ne biraju iste portale:** HRT je drugi u ChatGPT-u, a 13. u AI pregledu. Kreni zdravo, Telegram, Dnevno, MojTV i Direktno u 604 ChatGPT odgovora nisu citirani nijednom, a u Googleovim jesu.
- **Portali nisu glavni izvor:** ChatGPT je nekog od 20 portala citirao u 27 % odgovora, institucije u 37 %, a u 29 % odgovora nije naveo nijedan izvor.
- **Blokiranje GPTBota ne izbacuje iz ChatGPT-a:** HRT ga blokira, a u ChatGPT-u ima 45 citata.

## Kako smo mjerili

- **Portali:** 20 najvećih po organskom prometu s našeg popisa od [335 hrvatskih portala](/portali/) (Ahrefs, listopad 2026.). Dnevnik.hr mjerimo bez poddomena Kreni zdravo i Gol.hr, koji su na popisu posebno.
- **Pitanja:** 302 pitanja na hrvatskom u 15 tema, od recepata i mirovina do sporta i TV programa.
  - 159 je iz Ahrefsa: stvarni upiti za koje je barem jedan od 20 portala u Google top 10 i za koje Google prikazuje AI pregled.
  - 143 smo sastavili ručno, da teme budu ravnomjernije zastupljene. Pitanja o osmrtnicama smo izostavili.
- **Alati:** ChatGPT (chatgpt.com s web pretragom), Google AI pregled i Google AI Mode, lokacija Hrvatska, jezik hrvatski, preko DataForSEO-a.
- **Dva kruga:** sva pitanja postavili smo 10. i 11. prosinca 2026. Google je AI pregled prikazao za 571 od 604 pretrage, pa je ukupno 1.779 AI odgovora.
- **Što brojimo:** u koliko je odgovora portal naveden kao izvor. Pozicija unutar odgovora se stalno mijenja, a prisutnost u odgovoru je stabilnija mjera [8].
- **Druga provjera:** naš broj citata usporedili smo s Ahrefsovim brojem AI citata za Hrvatsku. Poredak se poklapa (korelacija 0,87), pa rezultat nije slučajnost naših pitanja.

## Nalaz 1: Index.hr je prvi, a treći najčitaniji portal gotovo ne postoji

<div data-embed="aip-ljestvica"></div>

| Portal | Mjesto po prometu | ChatGPT | AI pregled | AI Mode | Ukupno | Na 100.000 posjeta |
| --- | --- | --- | --- | --- | --- | --- |
| Index.hr | 2 | 48 | 88 | 62 | 198 | 3,4 |
| Jutarnji list | 5 | 30 | 65 | 32 | 127 | 6,3 |
| tportal | 7 | 32 | 57 | 37 | 126 | 10,9 |
| 24sata | 1 | 23 | 55 | 38 | 116 | 1,9 |
| Večernji list | 6 | 18 | 67 | 23 | 108 | 5,4 |
| Story | 13 | 20 | 32 | 31 | 83 | 15,7 |
| HRT | 10 | 45 | 18 | 15 | 78 | 9,0 |
| Slobodna Dalmacija | 8 | 15 | 35 | 22 | 72 | 6,6 |
| Kreni zdravo | 11 | 0 | 43 | 28 | 71 | 9,1 |
| Telegram | 9 | 0 | 35 | 11 | 46 | 4,6 |
| N1 | 17 | 9 | 23 | 13 | 45 | 13,4 |
| RTL | 15 | 20 | 12 | 12 | 44 | 11,1 |
| Dnevnik.hr | 4 | 8 | 21 | 7 | 36 | 1,4 |
| Dnevno | 16 | 0 | 24 | 11 | 35 | 9,2 |
| MojTV | 12 | 0 | 12 | 8 | 20 | 3,5 |
| Novi list | 14 | 7 | 7 | 6 | 20 | 4,8 |
| Direktno | 20 | 0 | 12 | 8 | 20 | 9,1 |
| Hercegovina.info | 18 | 2 | 10 | 4 | 16 | 5,3 |
| Gol.hr | 19 | 2 | 12 | 1 | 15 | 5,1 |
| Net.hr | 3 | 4 | 2 | 0 | 6 | 0,2 |

Tri stvari se ističu:

- **Net.hr je iznimka.** Po prometu je treći, a u 1.779 odgovora citiran je 6 puta. Dnevnik.hr, četvrti po prometu, 13. je po citatima, ali dio citata odlazi na njegovu poddomenu: Kreni zdravo ima 71 citat, dvostruko više od samog Dnevnika (36).
- **Manji portali koji vrijede više nego što su veliki.** Na 100.000 posjeta najviše citata ima Story (15,7), zatim N1 (13,4) i tportal (10,9). 24sata ima 1,9, a Net.hr 0,2.
- **Poredak je stabilan, pojedinačni odgovori nisu.** Ljestvica iz prvog i drugog kruga gotovo je ista (korelacija 0,99). Ali kad isto pitanje postavite drugi dan, isti skup portala ponovi se rijetko: u ChatGPT-u kod 29 % pitanja (27 od 94), u AI pregledu kod 44 % (89 od 201), a u AI Modeu kod 24 % (39 od 161). Brojimo samo pitanja kod kojih je barem jednom citiran neki od 20 portala. Jedno pitanje ne govori ništa; ljestvica od stotina pitanja govori.

## Nalaz 2: promet i linkovi podjednako prate AI vidljivost

Naša teza bila je da AI citira portale kojima „vjeruje” ostatak weba, a ne samo najveće. Podaci je nisu potvrdili. Za svih 20 portala izmjerili smo promet, broj ključnih riječi, Domain Rating i broj domena koje linkaju (bez spama), a posebno i domene koje linkaju i same imaju barem 1.000 posjeta mjesečno.

<div data-embed="aip-scatter"></div>

| Mjera | Korelacija s AI citatima | Kad se izuzme utjecaj prometa |
| --- | --- | --- |
| Domene koje linkaju (DataForSEO, bez spama) | 0,69 | 0,47 |
| Domene koje linkaju i imaju 1.000+ posjeta | 0,63 | 0,40 |
| Promet (Ahrefs) | 0,58 | |
| Broj ključnih riječi | 0,56 | 0,05 |
| Domene koje linkaju (Ahrefs) | 0,55 | 0,19 |
| Domain Rating | 0,47 | 0,19 |

Što to znači:

- **Veliki portal ima više citata jer je velik, ali ne samo zato.** Net.hr je treći po prometu, a zadnji po citatima. Kad se kod ovih 20 portala izuzme utjecaj prometa, broj ključnih riječi više ne govori ništa (0,05).
- **Domain Rating ne govori više od prometa.** Ahrefs je na 75.000 brendova izmjerio još slabiju vezu DR-a i AI vidljivosti (0,27 do 0,33). Najjača je ondje bila veza sa spominjanjima brenda na drugim webovima (0,66 do 0,71) [6].
- **„Kvalitetni” linkovi nisu jači od svih linkova.** Očekivali smo da će domene s 1.000+ posjeta biti bolji pokazatelj. Nisu (0,63 prema 0,69). Na 20 portala razlika je premala da bi išta značila.

Na samo 20 portala razlika između 0,69 i 0,58 nije pouzdana: s nešto drukčijim izborom portala lako bi ispala obrnuta. Ovisi i o alatu, jer su s Ahrefsovim brojem domena linkovi (0,55) iza prometa (0,58).

Zato smo isto izračunali za svih 335 portala iz [naše baze](/portali/), odnosno 311 domena kad se poddomene spoje:

| Mjera (Ahrefs) | Korelacija s AI citatima, svi portali |
| --- | --- |
| Promet | 0,51 |
| Domain Rating | 0,48 |
| Domene koje linkaju | 0,46 |

Razlike su premale da bi se išta proglasilo boljim (raspon razlike između prometa i linkova: od −0,03 do 0,13, uz 95 % pouzdanosti). Sve tri mjere uglavnom govore isto: veći i poznatiji portali češće su citirani. Što je uzrok, iz ovih podataka ne znamo.

## Nalaz 3: ChatGPT i Google ne citiraju iste portale

| Portal | ChatGPT | AI pregled | AI Mode |
| --- | --- | --- | --- |
| HRT | 45 | 18 | 15 |
| RTL | 20 | 12 | 12 |
| Kreni zdravo | 0 | 43 | 28 |
| Telegram | 0 | 35 | 11 |
| Dnevno | 0 | 24 | 11 |
| MojTV | 0 | 12 | 8 |
| Direktno | 0 | 12 | 8 |

- **HRT** je u ChatGPT-u drugi, odmah iza Index.hr (45 prema 48), a u Googleovom AI pregledu tek 13.
- **Pet portala ChatGPT nije citirao nijednom** u 604 odgovora: Kreni zdravo, Telegram, Dnevno, MojTV i Direktno. U Googleovim AI odgovorima zajedno imaju 192 citata.
- Zajednički tehnički razlog nismo našli. Telegram, Dnevno i Direktno u robots.txt puštaju sve crawlere, a Kreni zdravo blokira GPTBot, ali ne i OAI-SearchBot, koji je za ChatGPT pretragu važan. Što ChatGPT odvaja od ovih pet portala, iz naših podataka ne možemo reći.

Za portal to znači da „AI vidljivost” nije jedna brojka. Treba je mjeriti posebno za ChatGPT i posebno za Google.

## Nalaz 4: portali su manjina izvora, institucije i Facebook nisu

<div data-embed="aip-izvori"></div>

- **ChatGPT** u 29 % odgovora nije naveo nijedan izvor. Kad jest, češće su to institucije (vlada.gov.hr, HZMO, HZZO, Narodne novine i slično, u 37 % odgovora) nego portali (27 %).
- **Google AI pregled** najviše se oslanja na portale: nekog od 20 portala citira u 60 % odgovora. Ali u 27 % odgovora citira i društvene mreže, najčešće Facebook (u 97 odgovora).
- **AI Mode** je između: portali u 42 % odgovora, institucije u 31 %.

## Nalaz 5: svaka tema ima svog vlasnika

<div data-embed="aip-teme"></div>

- **Zdravlje:** Kreni zdravo je citiran u 55 od 173 odgovora, više od svih ostalih portala zajedno.
- **TV i zabava:** RTL (30) i MojTV (19) vode, jer imaju program i stranice emisija.
- **Lifestyle i poznati:** tportal (57) i Story (53).
- **Recepti i sport:** Index.hr (42 i 30).
- **Financije i mirovine:** portali gube. Institucije su citirane u 69 % odgovora, a 20 portala u 22 %.

Specijalizirana rubrika ili poddomena dobiva citate za svoju temu, čak i kad je matični portal u AI odgovorima slab.

<div data-embed="aip-pitanja"></div>

## Dodatno: što smo otkrili usput

**Blokiranje GPTBota ne izbacuje portal iz ChatGPT-a.** HRT u robots.txt blokira GPTBot i ChatGPT-User, a u ChatGPT-u je drugi od 20 portala. To se slaže s OpenAI-jevom dokumentacijom: GPTBot skuplja sadržaj za treniranje modela, OAI-SearchBot stranice za ChatGPT pretragu, a postavke su neovisne [1]. Dnevnik.hr, Kreni zdravo i Gol.hr blokiraju GPTBot, Google-Extended, ClaudeBot i CCBot.

**Google-Extended ne odlučuje o AI pregledu.** Google piše da Google-Extended ne utječe na prikazivanje u Google pretrazi [2]. Za AI pregled i AI Mode stranica mora biti dostupna Googlebotu, a izlazak iz njih uređuje se u Search Consoleu ili oznakama nosnippet i max-snippet [3].

**Vatrozid može blokirati i kad robots.txt pušta.** Kad smo s poslužitelja u podatkovnom centru otvorili naslovnice, Dnevnik.hr, Slobodna Dalmacija, Kreni zdravo i Gol.hr vratili su Cloudflareovu provjeru „Just a moment”, a MojTV grešku 403. Slobodna Dalmacija ipak ima 72 citata, pa iz toga ne zaključujemo ništa o AI crawlerima. Ali Cloudflare od 15. rujna 2026. novim domenama na stranicama s oglasima zadano blokira crawlere za treniranje i AI agente, dok crawlere za pretragu pušta [7]. Svaki portal na Cloudflareu trebao bi provjeriti što mu je uključeno.

<div data-embed="aip-robots"></div>

## Zaključci: što portal može napraviti

1. **Provjeriti robots.txt i vatrozid.** OAI-SearchBot i Googlebot moraju moći čitati stranice; GPTBot i Google-Extended može blokirati tko ne želi da mu se sadržaj koristi za treniranje, bez gubitka u pretrazi [1][2].
2. **Mjeriti posebno ChatGPT i posebno Google.** Rezultati se razlikuju toliko da jedan alat ne govori ništa o drugom.
3. **Ulagati u teme koje portal može „posjedovati”.** Kreni zdravo u zdravlju, RTL i MojTV u TV programu, Story u lifestyleu: specijalizirani sadržaj dobiva citate i kad matični portal ne dobiva.
4. **Biti izvor za druge webove.** Portali na koje linka više domena češće su u AI odgovorima. Vlastita istraživanja, podaci i servisne stranice (cijene, rokovi, upute) stvari su na koje drugi linkaju.
5. **Mjeriti na stotinama pitanja, ne na jednom.** Isti odgovor sutra izgleda drukčije; tek ljestvica preko mnogo pitanja pokazuje stvarno stanje.

Ako uređujete jedan od ovih portala, javite nam se i poslat ćemo vam popis pitanja za koja je vaš portal citiran i za koja nije. Za tvrtke koje žele isti test za svoja pitanja, pogledajte [AI vidljivost](/ai-vidljivost/).

## Ograničenja

- Ljestvica obuhvaća 20 najvećih portala. Korelacije smo provjerili na svih 335, ali one pokazuju povezanost, ne uzrok.
- Kod dijela odgovora Google prikazuje samo naziv izvora, bez adrese. Te izvore u računu za 335 portala nismo mogli pripisati portalu.
- Mjerili smo dva dana u prosincu, s jedne lokacije, bez prijavljenog korisnika. Stvarni korisnici mogu dobiti drukčije odgovore.
- Pitanja iz Ahrefsa biraju upite za koje portali već rangiraju, što ide u korist velikim portalima. Zato smo dodali 143 ručna pitanja.
- Domene s 1.000+ posjeta računali smo na 3.000 najjačih domena koje linkaju na svaki portal, jer bi sve domene za velike portale bile preskupe. Za velike portale taj broj je zato nešto niži od stvarnog.
- Razvrstavanje izvora (institucije, mediji, društvene mreže) je strojno i približno.

## Podaci za preuzimanje

Podaci su slobodni za korištenje uz navođenje izvora (CC BY 4.0): [ljestvica portala (CSV)](/data/istrazivanja/ai-vidljivost-portala-ljestvica.csv) i [svih 1.779 odgovora s citiranim izvorima (CSV)](/data/istrazivanja/ai-vidljivost-portala-odgovori.csv).

Vezani članci: [Koje stranice ChatGPT citira kad netko traži agenciju u Hrvatskoj](/blog/chatgpt-citati-hrvatska/), [Digitalni PR i AI vidljivost](/blog/digitalni-pr-ai-vidljivost/) i [LLM vidljivost: vodič za hrvatske tvrtke](/blog/llm-vidljivost/).
