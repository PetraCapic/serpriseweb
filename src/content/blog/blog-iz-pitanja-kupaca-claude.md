---
title: "Kako pisati blog koji donosi promet: pitanja s Reddita, foruma i komentara, bolne točke i prompt za Claude"
description: "Skupite pitanja kupaca s Reddita, foruma i društvenih mreža, izdvojite bolne točke, provjerite činjenice i dajte Claudeu prompt za članak s tablicama, alatima i slikama."
date: 2026-12-10
translation: blog-from-customer-questions-claude-en
image: /blog/blog-iz-pitanja-kupaca-claude/naslovna.png
imageAlt: "Vodič: blog iz pitanja kupaca, od komentara do članka s Claudeom"
about:
  - name: "Content marketing"
    sameAs: "https://en.wikipedia.org/wiki/Content_marketing"
  - name: "Claude"
faq:
  - q: "Zašto pisati iz pitanja kupaca, a ne iz ključnih riječi?"
    a: "Ključna riječ kaže što ljudi upisuju, a pitanje s foruma kaže što ih stvarno muči i kojim riječima to opisuju. Iz pitanja dobijete podnaslove, primjere i odgovore koje drugi članci preskaču. Ključne riječi i dalje koristite za provjeru potražnje i za naslov."
  - q: "Smijem li skupljati komentare s Reddita?"
    a: "Za nekomercijalno istraživanje Reddit nudi besplatan pristup API-ju unutar svojih ograničenja, a komercijalno korištenje podataka od 2024. traži ugovor s Redditom. Za mali broj tema pitanja možete pročitati i zapisati ručno. Prije alata za skupljanje provjerite uvjete platforme, ne prenosite tuđe rečenice i uklonite korisnička imena."
  - q: "Mogu li savjete iz komentara koristiti kao izvor?"
    a: "Ne. Komentari pokazuju što ljude muči i u što vjeruju, ali nisu činjenice. Svaka brojka, cijena i tvrdnja u članku provjerava se u izvorniku: službenoj stranici, propisu, studiji ili objavljenom cjeniku."
  - q: "Kažnjava li Google članke koje piše AI?"
    a: "Google ne kažnjava sadržaj zato što ga je napisao AI, nego sadržaj napravljen prvenstveno za manipulaciju rangiranjem. Masovno generiranje stranica bez dodane vrijednosti spada pod pravilo o zloupotrebi sadržaja u velikom opsegu (scaled content abuse)."
  - q: "Koliko članaka objaviti odjednom?"
    a: "Postupno. Bolje je nekoliko članaka tjedno koji svaki odgovaraju na stvarna pitanja nego stotine stranica odjednom. Uz to se isplati osvježavati članke koji već imaju impresije."
  - q: "Kako članak prilagoditi ChatGPT-u i Google AI odgovorima?"
    a: "Prva rečenica svakog odjeljka izravno odgovara na podnaslov, na početku je sažetak, brojke imaju izvore, a na kraju su česta pitanja. Sav tekst mora biti u HTML-u, jer većina AI crawlera ne izvršava JavaScript."
sources:
  - name: "Google Search Central: Creating helpful, reliable, people-first content"
    url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
  - name: "Google Search Central: guidance about AI-generated content (veljača 2023.)"
    url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content"
  - name: "Google Search Central: Spam policies (scaled content abuse)"
    url: "https://developers.google.com/search/docs/essentials/spam-policies"
  - name: "Google Search Central: using generative AI content"
    url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"
  - name: "TechCrunch: Reddit public content policy (svibanj 2024.)"
    url: "https://techcrunch.com/2024/05/09/reddit-locks-down-its-public-data-in-new-content-policy-says-use-now-requires-a-contract/"
  - name: "Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024)"
    url: "https://arxiv.org/abs/2311.09735"
howto:
  name: "Kako napisati članak za blog iz pitanja kupaca uz Claude"
  anchor: "korak-1-skupite-pitanja-tamo-gdje-ih-ljudi-postavljaju"
  totalTime: "PT4H"
  steps:
    - "Skupite pitanja i komentare s Reddita, foruma, Facebook grupa, YouTube komentara i recenzija."
    - "Izdvojite pitanja, bolne točke i riječi koje kupci koriste."
    - "Grupirajte ih u teme i za svaku napišite brief s pitanjima na koja članak mora odgovoriti."
    - "Provjerite potražnju u alatu za ključne riječi i pregledajte što već piše na prvoj stranici Googlea."
    - "Dajte Claudeu prompt s briefom, pravilom o izvorima i popisom vizuala."
    - "Provjerite svaku brojku u izvorniku i dodajte snimke, tablice i alat."
    - "Objavite postupno, prijavite URL tražilicama i mjerite u Search Consoleu."
---

Najbolji članci ne počinju ključnom riječi, nego pitanjem koje netko postavi na forumu u ponoć. Ta pitanja govore što ljude muči, kojim riječima to opisuju i što im drugi članci nisu objasnili. Kad ih skupite, provjerite i date Claudeu kao brief, dobijete članak koji odgovara na stvarno pitanje, ne na ključnu riječ.

U ovom vodiču je cijeli postupak koji koristimo: gdje skupiti pitanja, kako iz njih izvući bolne točke, kako provjeriti činjenice i koji prompt dati Claudeu da napiše članak s tablicama, interaktivnim alatima i slikama koje čitatelju stvarno pomažu.

![Shema: od komentara i foruma preko briefa i provjere izvora do članka s vizualima](/blog/blog-iz-pitanja-kupaca-claude/shema.png)

## Ukratko

- **Izvor tema:** pitanja s Reddita, foruma, Facebook grupa, YouTube komentara i recenzija. Ona kažu što ljude muči.
- **Izvor činjenica:** nikad komentari. Svaka brojka ide iz službene stranice, propisa, studije ili cjenika.
- **Claude piše iz briefa:** pitanja na koja mora odgovoriti, izvori koje smije koristiti i vizuali koje treba dodati.
- **Vizuali:** tablica, okvir s brojkama, interaktivni alat i snimke koraka. Ništa samo za ukras.
- **Objava:** postupno, nekoliko članaka tjedno, uz osvježavanje onih koji već imaju impresije.

## Zašto pitanja kupaca, a ne samo ključne riječi

Ključna riječ kaže što ljudi upisuju u Google. Pitanje na forumu kaže zašto to upisuju, što su već probali i gdje su zapeli. Iz toga dobijete podnaslove, primjere i odgovore koje članci na prvoj stranici obično preskaču.

Isto savjetuju ljudi koji vode sadržaj u velikim timovima. Jake Ward u [popisu strategija](https://www.linkedin.com/posts/jakezward_10-seo-strategies-id-bet-my-life-on-today-activity-7510306570161811457-IurX) na prvo mjesto stavlja "najbolju stranicu na internetu za svaku bolnu točku s jasnom namjerom kupnje koju vaš proizvod rješava", a na peto sadržaj "na jeziku kojim kupci govore u prodajnim razgovorima i podršci". Ryan Law iz Ahrefsa [piše](https://www.linkedin.com/posts/thinkingslow_if-i-was-starting-my-first-day-as-a-new-head-activity-7469755485517271040-s-vH) da bi kao novi voditelj sadržaja već prvog dana iz razgovora s kupcima (Gong, Intercom, Slack) izvukao fraze koje se ponavljaju i koristio ih kao početne teme. To su mišljenja praktičara, ne istraživanja, ali se slažu s onim što Google traži: sadržaj napravljen prvenstveno za ljude.

Ključne riječi i dalje trebate, ali za drugi posao: da provjerite traži li to dovoljno ljudi i kako formulirati naslov.

## Korak 1: skupite pitanja tamo gdje ih ljudi postavljaju

| Izvor | Što dobijete | Na što paziti |
|---|---|---|
| Reddit | Duga pitanja s kontekstom i komentari s iskustvima | Zajednice su većinom na engleskom i američke; cijene i propisi se ne prenose |
| Hrvatski forumi | Lokalna pitanja, cijene, iskustva s ustanovama | Stare teme: provjerite datum |
| Facebook grupe | Pitanja koja ljudi ne bi postavili javno na Googleu | Zatvorene grupe: samo za vlastitu analizu, ništa se ne citira |
| YouTube komentari | Što ljudima nije bilo jasno nakon videa | Puno šuma, uzmite samo pitanja |
| Recenzije (Google, trgovine) | Što kupce razočara ili oduševi | Pazite na lažne recenzije |
| Google "Ljudi također pitaju" | Pitanja koja Google povezuje s temom | Kratka, bez konteksta |
| Vaš e-mail, chat i podrška | Najtočnija pitanja vaših kupaca | Uklonite osobne podatke |

**Koliko skupiti.** Dovoljno da se pitanja počnu ponavljati. Kad isto pitanje vidite u pet različitih objava, to je tema.

**Ručno ili alatom.** Za nekoliko tema dovoljno je pročitati objave i zapisati pitanja. Za stotine objava postoje alati za skupljanje (npr. Reddit scraperi na Apifyju), ali prvo provjerite uvjete platforme. Reddit je 2024. objavio pravila prema kojima komercijalno korištenje njegovih podataka traži ugovor, a besplatan pristup API-ju ostaje za nekomercijalna istraživanja ([TechCrunch](https://techcrunch.com/2024/05/09/reddit-locks-down-its-public-data-in-new-content-policy-says-use-now-requires-a-contract/)). Što god skupite: uklonite korisnička imena, ne prenosite tuđe rečenice u članak i ne objavljujte skupljene podatke.

## Korak 2: izdvojite pitanja i bolne točke

Bolna točka je rečenica u kojoj netko kaže što ga muči: "ne znam", "nitko mi ne zna objasniti", "preskupo je", "svatko kaže nešto drugo". Pitanje je ono što bi upisao u Google. Treći sloj su riječi koje se ponavljaju, jer to su riječi koje trebaju biti u vašem naslovu i podnaslovima.

Zalijepite komentare u alat ispod i dobit ćete sva tri sloja. Klik na **Primjer** učita izmišljene komentare o cijepljenju psa:

<div data-embed="bb-bolovi"></div>

Alat je gruba pomoć: traži upitnike, upitne riječi i tipične fraze nezadovoljstva. Za stotine komentara isti posao radi Claude: zalijepite mu izvoz i tražite da pitanja grupira u teme, prebroji koliko se puta svaka javlja i navede što ljude najviše muči.

## Korak 3: od tema do briefa

Brief je kratak opis članka prije pisanja. U njemu su:

- **Radni naslov**, kao pitanje ili tvrdnja.
- **Pitanja na koja članak mora odgovoriti**, svojim riječima, ne preneseni komentari.
- **Riječi koje kupci koriste.**
- **Koliko se tema javlja** i u kojim zajednicama.
- **Što ne smije u članak:** savjeti iz komentara bez izvora, cijene iz druge države, osobni podaci.
- **Postoji li već srodan članak** na vašem webu. Ako postoji, novi mora imati drugi kut ili ga ne pišete.

Kako to izgleda u praksi: za jedan naš side projekt, vodič za vlasnike kućnih ljubimaca, skupili smo 600 objava i 4.729 komentara iz šest zajednica na Redditu. Za svaku objavu pročitani su naslov, tekst i do sedam najbolje ocijenjenih komentara. Iz toga je nastalo 192 teme; 110 ih je bilo novo, a za ostale smo već imali temu ili članak. Uz popis smo zapisali i ograničenja: zajednice su većinom američke, pa se cijene i propisi ne prenose, a broj komentara mjeri raspravu, ne potražnju u Hrvatskoj.

Prije pisanja provjerite potražnju: upišite radni naslov i dvije, tri inačice u alat za ključne riječi i pogledajte što je na prvoj stranici Googlea. Ako svi tamo odgovaraju na isto pitanje istim riječima, vaš članak treba nešto što oni nemaju: lokalne cijene, alat, tablicu ili iskustvo.

## Korak 4: provjerite svaku činjenicu u izvorniku

Komentari su iskustva pojedinaca, ne činjenice. U članak ne ide nijedna brojka, cijena ni tvrdnja koju niste vidjeli u izvorniku:

- **Cijene** iz javno objavljenih cjenika, s nazivom i datumom. Za usporedbu barem tri cjenika iz različitih mjesta.
- **Propisi** iz teksta propisa, s člankom i brojem Narodnih novina.
- **Stručne tvrdnje** iz struke: fakulteti, strukovne udruge, službene upute.
- **Što ne možete potvrditi**, izostavite ili napišite da podatka nema.

Claude ovo radi dobro ako mu to izričito zadate: da za svaku tvrdnju otvori izvor, navede link i na kraju preda popis onoga što nije uspio potvrditi. Taj popis pročitajte prije objave.

## Korak 5: prompt za Claude

Prompt ima tri dijela: što članak mora odgovoriti (brief), pravila (izvori, ton, struktura) i vizuali. Složite ga ovdje:

<div data-embed="bb-prompt"></div>

Za više članaka isplati se pravila staviti u datoteku s uputama (CLAUDE.md ili upute u projektu), a u prompt samo temu i brief. Tako je svaki članak iste strukture i istih pravila, a vi pregledavate sadržaj, ne formu.

## Korak 6: vizuali koji pomažu, ne ukrašavaju

Slika ima smisla kad čitatelju uštedi vrijeme ili mu pokaže nešto što bi teško opisali riječima. Primjer iz istog side projekta, članak o pasjim godinama:

![Primjer članka: naslov, sažetak u jednoj rečenici, datum ažuriranja i sadržaj sa sedam odjeljaka](/blog/blog-iz-pitanja-kupaca-claude/primjer-1-vrh.png)

Na vrhu je sažetak u jednoj rečenici, datum ažuriranja i sadržaj. Podnaslovi su pitanja koja vlasnici stvarno postavljaju ("Zašto pravilo puta sedam ne vrijedi?", "Kada je pas senior?").

![Primjer okvira s brojkama: četiri provjerene brojke, svaka s oznakom izvora](/blog/blog-iz-pitanja-kupaca-claude/primjer-2-brojke.png)

Okvir s brojkama skuplja 3 do 4 brojke koje čitatelj traži, svaku s oznakom izvora. Ispod je tablica, jer usporedbu po veličini psa tablica pokaže brže od teksta.

![Primjer interaktivnog alata: čitatelj upiše dob i veličinu psa i dobije procjenu u ljudskim godinama](/blog/blog-iz-pitanja-kupaca-claude/primjer-3-alat.png)

Alat odgovara na pitanje za čitateljev slučaj: upiše dob i veličinu psa i dobije rezultat, uz napomenu da je to procjena i da stvarnu procjenu daje veterinar. Takav alat se pamti, dijeli i linka, a tekst oko njega objašnjava zašto je rezultat takav.

Pravila koja koristimo:

| Vizual | Kada | Kada ne |
|---|---|---|
| Tablica | Usporedba cijena, opcija, rokova | Kad su samo dva podatka |
| Okvir s brojkama | 3 do 4 brojke s izvorom | Brojke bez izvora |
| Interaktivni alat | Izračun ili provjera za čitateljev slučaj | Kad je odgovor isti za sve |
| Snimka zaslona | Koraci u kojima čitatelj klika | Izmišljeno sučelje |
| Shema | Postupak s više koraka | Kao ukras na vrhu |

## Korak 7: prilagodite članak AI pretraživanju

ChatGPT, Perplexity i Googleovi AI odgovori čitaju iste stranice kao i ljudi, ali iz njih vade kratke odgovore. Što im olakšava posao:

- **Prva rečenica odjeljka odgovara na podnaslov.** Bez uvoda prije odgovora.
- **Sažetak na vrhu i česta pitanja na dnu**, s FAQ schemom.
- **Brojke s izvorima.** U istraživanju koje je dalo ime GEO-u, dodavanje citata, statistike i izvora povećalo je vidljivost teksta u generativnim odgovorima za oko 30 do 40 %, a gomilanje ključnih riječi ju je smanjilo ([Aggarwal i sur., KDD 2024.](https://arxiv.org/abs/2311.09735); mjereno na testnom skupu autora).
- **Tekst u HTML-u**, ne generiran JavaScriptom.

Više o tome u vodiču [LLM vidljivost](/blog/llm-vidljivost/) i u metodi [kako vidjeti što ChatGPT pretražuje](/blog/chatgpt-pretrage/).

## Korak 8: objavite postupno i mjerite

1. **Objavljujte postupno.** Nekoliko članaka tjedno, ne stotine odjednom. Google masovno generiranje stranica bez dodane vrijednosti svrstava u zloupotrebu sadržaja u velikom opsegu, bez obzira je li ih napisao AI ili čovjek ([Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)).
2. **Prijavite nove URL-ove.** Sitemap u Search Consoleu i [IndexNow nakon svakog deploya](/blog/indexnow-nakon-deploya/) za Bing.
3. **Mjerite.** Nakon 4 do 8 tjedana u [Search Consoleu](/blog/claude-code-google-search-console/) pogledajte upite po članku: na koja pitanja Google pokazuje članak, a koja u njemu nemaju odgovor.
4. **Osvježite ono što već ima impresije.** Dodajte odgovore na nova pitanja, ažurirajte cijene i datum. To je često brže od novog članka.

## Najčešće greške

| Greška | Zašto škodi |
|---|---|
| Savjet iz komentara kao činjenica | Netočan članak, a u zdravlju, pravu i novcu i štetan |
| Prenesene rečenice i korisnička imena | Tuđi tekst i osobni podaci u vašem članku |
| Američke cijene i propisi u hrvatskom članku | Čitatelj dobije pogrešan odgovor |
| Stotine članaka odjednom | Rizik od pravila o zloupotrebi sadržaja u velikom opsegu |
| Slike bez informacije | Sporija stranica, a čitatelj ništa ne dobije |
| Objava bez čitanja | Claude zna pogriješiti; popis nepotvrđenih tvrdnji je tu s razlogom |

## Sljedeći korak

Ako još nemate web na koji ćete objavljivati, u vodiču [web stranica s Claude Codeom za jedno popodne](/blog/claude-code-netlify-cloudflare/) je postupak od prvog prompta do objave na vlastitoj domeni. Ako želite da istraživanje tema i briefove napravimo mi, [javite nam se](/kontakt/).
