---
title: "Web stranica s Claude Codeom za jedno popodne: Netlify besplatno i domena s Cloudflarea, korak po korak"
description: "Claude Code napiše web, Netlify ga besplatno objavi, Cloudflare proda domenu po cijeni registra. Svaki klik, DNS zapisi, dopuštenja, kalkulator troška i greške."
date: 2026-12-10
translation: claude-code-netlify-cloudflare-en
image: /blog/claude-code-netlify-cloudflare/naslovna.png
imageAlt: "Vodič: web stranica s Claude Codeom, Netlifyjem i domenom s Cloudflarea"
about:
  - name: "Claude Code"
  - name: "Netlify"
    sameAs: "https://en.wikipedia.org/wiki/Netlify"
  - name: "Cloudflare"
    sameAs: "https://en.wikipedia.org/wiki/Cloudflare"
faq:
  - q: "Je li Netlify stvarno besplatan za malu web stranicu?"
    a: "Besplatni plan ima 300 kredita mjesečno i nikad se ne naplaćuje. Objava na produkciju troši 15 kredita, promet 20 kredita po GB, a 10.000 zahtjeva 2 kredita. Za malu statičnu stranicu s nekoliko tisuća posjeta to je obično dovoljno. Kad se krediti potroše, Netlify pauzira sve projekte na računu i posjetitelji vide stranicu „Site not available”."
  - q: "Treba li mi plaćeni Claude da bih koristio Claude Code?"
    a: "Da. Claude Code nije uključen u besplatni plan. Najjeftiniji plan s Claude Codeom je Pro: 20 $ mjesečno ili 17 $ mjesečno uz godišnje plaćanje."
  - q: "Mogu li na Cloudflareu kupiti .hr domenu?"
    a: "Ne. Cloudflare prodaje više od 400 nastavaka domena, ali .hr nije među njima; od nacionalnih nudi samo nekoliko, poput .uk, .us, .ca i .co. Kupite .hr domenu kod ovlaštenog .hr registrara, a DNS svejedno možete voditi na Cloudflareu (besplatni plan)."
  - q: "Zašto DNS zapisi moraju biti DNS only, a ne Proxied?"
    a: "Kad je zapis Proxied (narančasti oblak), promet prvo ide kroz Cloudflare. Netlify preporučuje da se proxy isključi, jer uz njega dolazi do problema sa SSL certifikatom i predmemorijom. Zato oba zapisa, za domenu i za www, ostavite na DNS only (sivi oblak)."
  - q: "Koliko traje dok domena proradi?"
    a: "Netlify navodi da promjena DNS-a može trajati i do jednog dana. Na Cloudflareu je obično gotovo u nekoliko minuta, a nakon toga Netlify sam izda certifikat za HTTPS."
  - q: "Smijem li Claudeu dopustiti sve bez pitanja?"
    a: "Za prvu verziju weba na računu na kojem nema ničeg drugog to ubrzava posao. Netlify preporučuje da alati koji samo čitaju rade sami, a da brisanje i izmjene traže potvrdu. U Claude Codeu način bypassPermissions koristite samo u izoliranom okruženju."
sources:
  - name: "Netlify Docs: Set up Claude for Netlify"
    url: "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/set-up-claude-for-netlify/"
  - name: "Netlify Docs: Set up Claude Code for Netlify"
    url: "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/set-up-claude-code-for-netlify/"
  - name: "Netlify Docs: Credit-based pricing plans"
    url: "https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/"
  - name: "Netlify Docs: How credits work"
    url: "https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/"
  - name: "Netlify Docs: Configure external DNS for a custom domain"
    url: "https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/"
  - name: "Netlify Support Forums: problemi kad je Cloudflare ispred Netlifyja"
    url: "https://answers.netlify.com/t/support-guide-what-problems-could-occur-when-using-cloudflare-in-front-of-netlify/138"
  - name: "Cloudflare Docs: Registrar"
    url: "https://developers.cloudflare.com/registrar/"
  - name: "Cloudflare Docs: Register a new domain"
    url: "https://developers.cloudflare.com/registrar/get-started/register-domain/"
  - name: "Cloudflare Docs: Proxy status, use cases"
    url: "https://developers.cloudflare.com/dns/proxy-status/use-cases/"
  - name: "Claude Code Docs: Overview"
    url: "https://code.claude.com/docs/en/overview"
  - name: "Claude Code Docs: Permission modes"
    url: "https://code.claude.com/docs/en/permission-modes"
  - name: "Claude: Pricing"
    url: "https://claude.com/pricing"
  - name: "Cloudflare Docs: Pages limits"
    url: "https://developers.cloudflare.com/pages/platform/limits/"
  - name: "GitHub Docs: GitHub Pages limits"
    url: "https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits"
  - name: "Vercel Docs: Hobby plan"
    url: "https://vercel.com/docs/plans/hobby"
  - name: "Render Docs: Deploy for free"
    url: "https://render.com/docs/free"
  - name: "Google Search Central: crawl budget"
    url: "https://developers.google.com/crawling/docs/crawl-budget"
  - name: "Netlify Docs: Manage multiple domains (www kao glavna domena)"
    url: "https://docs.netlify.com/manage/domains/manage-domains/manage-multiple-domains/"
  - name: "Cloudflare: TLD policies"
    url: "https://www.cloudflare.com/tld-policies/"
howto:
  name: "Kako napraviti web s Claude Codeom, objaviti ga na Netlifyju i spojiti domenu s Cloudflarea"
  anchor: "korak-1-pokrenite-claude-code"
  totalTime: "PT3H"
  steps:
    - "Pokrenite Claude Code u terminalu, desktop aplikaciji ili na claude.ai/code."
    - "Opišite web u jednom promptu i pregledajte prvu verziju u pregledniku."
    - "Spojite Netlify: u Claude Codeu naredbom npx netlify@latest init, u Claude.ai preko Customize, Connectors, Netlify."
    - "Odlučite koja dopuštenja dajete Claudeu: čitanje bez pitanja, izmjene i brisanje uz potvrdu."
    - "Objavite web na Netlify i dobijte adresu ime.netlify.app."
    - "Kupite domenu na Cloudflareu: Domain Registration, Register domains, Purchase, Complete purchase."
    - "U Netlifyju dodajte domenu, a u Cloudflareu dva CNAME zapisa sa statusom DNS only."
    - "Pričekajte da Netlify izda HTTPS certifikat i provjerite web na domeni."
---

Claude Code danas napiše cijeli web iz jednog opisa, Netlify ga objavi besplatno, a domenu kupite na Cloudflareu po cijeni koju naplaćuje registar, bez marže. Za jednostavan web tvrtke, landing stranicu ili portfolio to je jedno popodne posla, i to bez programiranja.

U ovom vodiču je svaki klik: od prvog prompta do weba na vlastitoj domeni s HTTPS-om. Na kraju su koraci koji donesu prve posjete, jer web koji nitko ne nađe ne vrijedi puno.

![Shema: Claude Code piše web, Netlify ga objavljuje, Cloudflare drži domenu i DNS](/blog/claude-code-netlify-cloudflare/shema.png)

## Ukratko

- **Trošak:** Claude Pro 20 $ mjesečno (17 $ uz godišnje plaćanje), Netlify 0 € na besplatnom planu, domena po cijeni registra. Za .com to je Verisignova cijena plus naknada ICANN-u, bez Cloudflareove marže.
- **Što dobijete:** statičan web na `vasadomena.com` s HTTPS-om, obrascem za upit, sitemapom i automatskom objavom svake izmjene.
- **Za koga nije:** webshop s plaćanjem, rezervacijski sustav ili web s korisničkim računima. To se može, ali ne za jedno popodne.

## Što vam treba

- **Claude s Claude Codeom.** Claude Code nije u besplatnom planu, treba vam najmanje Pro ([cjenik](https://claude.com/pricing)).
- **Netlify račun.** Besplatan, otvorite ga na [netlify.com](https://www.netlify.com/) e-mailom ili GitHub računom.
- **Cloudflare račun s potvrđenim e-mailom** i karticom za domenu.
- Ako radite u terminalu: Node.js 24 ili noviji (Netlify ga traži za svoj CLI).

## Koliko to košta: kalkulator

Netlify računi otvoreni od 4. rujna 2025. naplaćuju se kreditima (stariji računi ostaju na starim planovima). Besplatni plan ima **300 kredita mjesečno**, s tvrdom granicom: nikad vam ništa ne naplati, ali kad se krediti potroše, pauziraju se svi projekti na računu. Upišite svoje brojke:

<div data-embed="nf-trosak"></div>

Najviše kredita na malom webu troše objave: svaka objava na produkciju košta 15 kredita. Zato je pametno skupiti izmjene i objaviti ih odjednom, a ne nakon svake sitnice. Pregledi (Deploy Previews) i neuspjele objave ne troše kredite.

## Korak 1: pokrenite Claude Code

Claude Code radi na pet mjesta, a za ovaj vodič svejedno je koje odaberete:

| Gdje | Za koga | Kako |
|---|---|---|
| Web, claude.ai/code | Ne želite ništa instalirati | Prijavite se i otvorite novu sesiju |
| Desktop aplikacija | Želite raditi s datotekama na svom računalu | Kartica Code u aplikaciji Claude |
| Terminal | Već radite u terminalu | Instalacija jednom naredbom, pa `claude` |
| VS Code, JetBrains | Programerima | Proširenje za editor |

Instalacija za terminal na macOS-u i Linuxu:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Na Windowsima u PowerShellu: `irm https://claude.ai/install.ps1 | iex`. Zatim napravite praznu mapu za web, uđite u nju i pokrenite Claude:

```bash
mkdir moj-web && cd moj-web
claude
```

Kod prvog pokretanja Claude Code traži prijavu u vaš Claude račun.

## Korak 2: opišite web u jednom promptu

Prvi prompt odlučuje koliko ćete ispravljati. Napišite što radite, za koga, koje stranice trebate i što posjetitelj treba napraviti. Tehničke zahtjeve dodajte odmah, jer ih je kasnije teže ugurati:

<div data-embed="nf-prompt"></div>

Kad Claude završi, pokrene web lokalno i da vam adresu (najčešće `http://localhost:4321` ili slično). Otvorite je i tražite izmjene običnim jezikom: "Naslov na početnoj neka bude kraći", "Dodaj galeriju s 12 fotografija iz mape slike", "Obrazac neka ima polje za datum dolaska".

Tri stvari provjerite prije objave:

1. **Ništa izmišljeno.** Cijene, adresa, telefon i radno vrijeme moraju biti vaši. Prompt iznad traži da Claude ostavi oznaku [UPIŠI] gdje nema podatak.
2. **Mobitel.** U pregledniku otvorite alate za programere i prebacite na prikaz mobitela.
3. **Tekst u HTML-u.** Većina AI crawlera ne izvršava JavaScript. Ako je tekst generiran skriptom, ChatGPT i Perplexity vide praznu stranicu.

John Mueller iz Googlea u [pregledu novosti za prvi kvartal 2026.](https://www.youtube.com/watch?v=hBUuXgR-PSw) savjetuje isto za webove napravljene s AI-jem: web mora donijeti stvarnu vrijednost, imati ispravne kanonske linkove i Google ga mora moći prikazati i kad koristi JavaScript.

## Korak 3: spojite Netlify

Postoje dva načina, ovisno o tome gdje radite.

**U Claude Codeu (terminal, desktop, web):** u mapi projekta pokrenite

```bash
npx netlify@latest init
```

Naredba vas prijavi u Netlify (otvori se prozor za prijavu), instalira Netlifyjeve upute za AI agente, doda Netlify MCP server i poveže mapu s novim Netlify projektom. Ako želite samo MCP server, dovoljna je jedna naredba:

```bash
claude mcp add --transport http netlify https://mcp.netlify.com/mcp
```

Najkraći put je da Claudeu napišete: "fetch https://netlify.ai to get me set up with Netlify". Netlify ga onda sam vodi kroz isti postupak.

**U Claude.ai ili desktop aplikaciji (chat):**

1. Kliknite **Customize**, pa **Connectors**.
2. U pretragu upišite **Netlify** i kliknite **Connect**.
3. Prijavite se u Netlify i odobrite pristup.
4. U postavkama Claudea uključite **code execution with network access**.

U timskom ili Enterprise računu konektor prvo mora dodati administrator (Organization Settings, Connectors).

![Korak 3: spajanje Netlifyja u Claude.ai preko Customize, Connectors i Connect](/blog/claude-code-netlify-cloudflare/korak-1-netlify-konektor.png)

## Korak 4: dopuštenja, koliko pustiti Claudea

Claude pri svakom alatu pita smije li ga koristiti. Za prvi web to zna biti puno klikanja, pa mnogi sve dopuste (Always allow). Mi to radimo na Netlify računu na kojem je samo jedan novi web, jer tamo nema što pokvariti.

Netlify preporučuje srednji put, i njega savjetujemo ako na računu već imate druge webove:

| Vrsta alata | Što radi | Preporuka Netlifyja |
|---|---|---|
| Samo čitanje | Popis projekata, stanje objave, logovi | Always allow |
| Izmjene i brisanje | Objava, brisanje projekta, varijable okruženja | Needs approval |
| Ostalo | Učitavanje uputa i alata | Always allow |

U samom Claude Codeu postoje načini rada s manje pitanja. **Auto** smanjuje broj pitanja, ali Anthropic naglašava da ne jamči sigurnost. **bypassPermissions** (zastavica `--dangerously-skip-permissions`) preskače sva pitanja i Anthropic ga preporučuje samo u izoliranom okruženju, poput kontejnera ili virtualnog računala. Na računalu na kojem su vam dokumenti i lozinke ga ne koristite.

## Korak 5: objavite web

Napišite Claudeu: "Objavi ovaj projekt na Netlify." U pozadini su dvije naredbe:

```bash
netlify deploy          # probna objava s privremenom adresom
netlify deploy --prod   # objava na produkciju
```

Nakon objave web je na adresi poput `sunny-apartmani.netlify.app`. Ime možete promijeniti u Netlifyju pod **Project configuration**. Tu adresu zapišite, trebat će vam za DNS.

Jedno upozorenje iz prakse: korisnik X-a koji je na jednom Netlify računu držao više od 100 brzo napravljenih webova [napisao je](https://x.com/roi_hacks/status/2010010250108125690) da mu je Netlify suspendirao račun bez upozorenja i da su svi webovi pali odjednom. To je iskustvo jedne osobe, ali poruka vrijedi: ozbiljan web ne držite na istom računu s desecima eksperimenata, i čuvajte kod na GitHubu da ga možete objaviti bilo gdje.

Ako još nemate Netlify račun, `netlify deploy --allow-anonymous` objavi web bez prijave na adresu koja istekne za sat vremena, osim ako je preuzmete. Dobro je za brzo pokazivanje, ne za pravi web.

## Korak 6: kupite domenu na Cloudflareu

Cloudflare prodaje domene po cijeni koju plaća registru, a obnova je po istoj cijeni. Nema prve godine za 1 € pa treće za 30 €.

1. Prijavite se na [dash.cloudflare.com](https://dash.cloudflare.com/).
2. U izborniku otvorite **Domain Registration**, pa **Register domains**.
3. Upišite ime koje želite i kod slobodne domene kliknite **Purchase**.
4. U **Payment option** odaberite na koliko godina.
5. Upišite kontakt podatke i način plaćanja, pa **Complete purchase**.

![Korak 6: kupnja domene u Cloudflareu, Register domains, Purchase i Complete purchase](/blog/claude-code-netlify-cloudflare/korak-2-cloudflare-kupnja.png)

Što dobijete uz domenu:

- **Automatska obnova** je uključena za sve domene. Ostavite je uključenom.
- **Skriveni osobni podaci** u WHOIS-u, gdje to registar dopušta.
- **Cloudflare DNS.** Domene kupljene na Cloudflareu moraju koristiti Cloudflareove nameservere, pa se DNS zapisi za Netlify dodaju u Cloudflareu.

**Cloudflare ne prodaje .hr domene.** Od nacionalnih nastavaka nudi samo nekoliko (npr. .uk, .us, .ca, .co). Za .hr kupite domenu kod ovlaštenog .hr registrara, dodajte je u Cloudflare (besplatni plan) i kod registrara upišite Cloudflareove nameservere. Ostatak vodiča je isti.

## Korak 7: spojite domenu s Netlifyjem

Ovo je jedini korak u kojem ljudi zapnu. Prvo Netlify, pa Cloudflare.

**U Netlifyju:**

1. Otvorite projekt, pa **Domain management**.
2. Kliknite **Add a domain**, upišite domenu (npr. `apartmani-pula.com`) i potvrdite.
3. Netlify sam doda i inačicu s `www`. Kod domene se pojavi **Pending DNS verification**: kliknite i vidjet ćete zapise koje traži.

**U Cloudflareu**, pod **DNS**, pa **Records**, dodajte dva zapisa. Upišite svoju domenu i Netlify adresu, pa prepišite što piše:

<div data-embed="nf-dns"></div>

![Korak 7: dva CNAME zapisa u Cloudflareu, za domenu i za www, oba sa statusom DNS only](/blog/claude-code-netlify-cloudflare/korak-3-cloudflare-dns.png)

Zašto baš tako:

- **CNAME na `@` prema `apex-loadbalancer.netlify.com`.** Netlify za glavnu domenu preporučuje ALIAS, ANAME ili "spljošteni" CNAME. Cloudflare CNAME na glavnoj domeni sam spljošti, pa je ovo upravo to. Ako vam to iz bilo kojeg razloga ne radi, rezerva je A zapis prema `75.2.60.5`.
- **DNS only, ne Proxied.** Narančasti oblak znači da promet ide kroz Cloudflare. Netlify preporučuje da se to isključi, jer s proxyjem dolazi do problema sa SSL certifikatom i predmemorijom. Kliknite oblak dok ne postane siv.

## Korak 8: HTTPS i provjera

Kad DNS proradi, Netlify sam izda besplatni SSL certifikat (Let's Encrypt). Netlify navodi da promjena DNS-a može trajati do jednog dana; s Cloudflareom je DNS obično gotov za nekoliko minuta. Ako je zapis prije bio Proxied, certifikat nakon prebacivanja na DNS only zna kasniti i nekoliko dana.

Provjerite tri adrese u pregledniku: `https://vasadomena.com`, `https://www.vasadomena.com` i `http://vasadomena.com`. Sve tri moraju završiti na istoj adresi s lokotom. Za glavnu domenu (primary domain) u Netlifyju pod **Domain management** odaberite inačicu s **www**. Netlify to snažno preporučuje kad DNS nije kod njih, a adresa bez www tada samo preusmjerava na nju.

## Najčešće greške

| Što vidite | Uzrok i rješenje |
|---|---|
| HTTPS ne radi ili certifikat ne stiže | Zapis je Proxied. Prebacite ga na DNS only i pričekajte; nakon toga zna trebati i nekoliko dana. |
| www radi, glavna domena ne | Nedostaje zapis za `@`. Dodajte CNAME prema `apex-loadbalancer.netlify.com`. |
| "Site not available" na svim webovima | Potrošeno je 300 kredita i Netlify je pauzirao cijeli račun. Provjerite Usage i smanjite broj objava. |
| Netlify ne vidi domenu kao potvrđenu | Name zapisa je krivo upisan, npr. `www.vasadomena.com.vasadomena.com`. U Cloudflareu je dovoljno `www`. |
| Claude ne vidi Netlify alate | U Claude.ai nije uključen code execution s mrežom, ili konektor nije spojen u ovom računu. |

## Besplatne i jeftinije alternative Netlifyju

Netlify nije jedini besplatni hosting za statičan web. Postupak s Claude Codeom i Cloudflare domenom je isti, mijenja se samo gdje se web objavljuje:

| Hosting | Besplatno | Na što paziti |
|---|---|---|
| Netlify Free | 300 kredita mjesečno, obrasci, pregledi izmjena | Kad se krediti potroše, pauzira se cijeli račun |
| Cloudflare Pages | 500 objava mjesečno, do 100 vlastitih domena po projektu | Domena i hosting na istom mjestu; nema ugrađenih obrazaca kao Netlify |
| GitHub Pages | Web do 1 GB, meka granica 100 GB prometa mjesečno | GitHub navodi da nije za webshop, online posao ni SaaS |
| Vercel Hobby | 100 GB prometa, 100 objava dnevno | Samo za nekomercijalnu, osobnu upotrebu |
| Render, statična stranica | Statične stranice su besplatne | Besplatni **web servis** (ne statična stranica) se uspava |

**Render i uspavani server.** Besplatni web servis na Renderu se ugasi nakon 15 minuta bez posjeta, a buđenje traje oko minutu. Render sam piše da besplatne servise ne treba koristiti za produkciju. Za SEO je to loše: Google navodi da sporije odgovore i greške servera dočeka manjim brojem posjeta crawlera, a istek veze tretira kao grešku servera. Za web tvrtke zato na Renderu koristite statičnu stranicu (Static Site), koja se ne uspava.

## Sljedeći koraci: kako dovesti prve posjete

Web je objavljen, ali Google za njega još ne zna. Redoslijed koji preporučujemo:

1. **Google Search Console.** Dodajte domenu, potvrdite je TXT zapisom u Cloudflareu i pošaljite sitemap. Claude to može voditi kroz [vodič za Search Console](/blog/claude-code-google-search-console/).
2. **Bing i IndexNow.** Bingov indeks koristi i Copilot. Spajanje i automatska prijava novih stranica su u vodičima za [Bing Webmaster Tools](/blog/claude-code-bing-webmaster-tools/) i [IndexNow nakon svakog deploya](/blog/indexnow-nakon-deploya/).
3. **Google Business Profile**, ako imate lokalni posao. Postupak je u [vodiču za Business Profile](/blog/claude-code-google-business-profile/).
4. **Mjerenje.** Bez podataka ne znate što radi. [Google Analytics 4 s Claude Codeom](/blog/claude-code-google-analytics-4/).
5. **Sadržaj koji odgovara na stvarna pitanja kupaca.** Ovo donosi najviše prometa na dulji rok. Kako iz komentara na Redditu, forumima i društvenim mrežama izvući pitanja i bolne točke, i kako Claudeu dati prompt za članak s tablicama, interaktivnim alatima i slikama koje stvarno pomažu, opisali smo u vodiču [kako pisati blog koji donosi promet](/blog/blog-iz-pitanja-kupaca-claude/).

Ako želite da vam netko pregleda web prije nego što ga pustite u svijet, [javite nam se](/kontakt/).
