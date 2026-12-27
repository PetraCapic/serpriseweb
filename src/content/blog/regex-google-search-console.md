---
title: "60 regexa za Google Search Console: gotova lista s primjerima"
description: "60 testiranih regexa za Google Search Console na hrvatskom i engleskom: pitanja, cijene, usporedbe, brend i adrese. Uz alat za provjeru i zamke s č, š i ž."
date: 2026-12-27
updated: 2026-12-27
translation: google-search-console-regex
image: /blog/regex-google-search-console/naslovna.png
imageAlt: "Naslovna slika članka: regex za riječ što ne hvata upit što je seo, a ispravljeni ga hvata"
about:
  - name: "Google Search Console"
    sameAs: "https://en.wikipedia.org/wiki/Google_Search_Console"
  - name: "Regularni izraz"
    sameAs: "https://hr.wikipedia.org/wiki/Regularni_izraz"
howto:
  name: "Kako dodati regex filter u Google Search Console"
  anchor: "kako-dodati-regex-filter-u-search-console"
  totalTime: PT5M
  steps:
    - "Otvorite Performance, zatim Search results."
    - "Kliknite + Add filter, pa Query za upite ili Page za adrese."
    - "U izborniku odaberite Custom (regex)."
    - "Odaberite Matches regex ili Doesn't match regex i zalijepite regex."
    - "Kliknite Apply i tablicu poredajte po prikazima."
faq:
  - q: "Koju vrstu regexa koristi Google Search Console?"
    a: "RE2, Googleovu sintaksu. Ne podržava lookahead i lookbehind, npr. (?=...) i (?!...), ni reference poput \\1. Za isključivanje odaberite Doesn't match regex."
  - q: "Razlikuje li regex u Search Consoleu velika i mala slova?"
    a: "Ne. Ako ih želite razlikovati, na početak regexa stavite (?-i)."
  - q: "Zašto \\b ne radi s hrvatskim slovima?"
    a: "U RE2 sintaksi \\b prepoznaje samo engleska slova, brojke i podvlaku. Slova š, č, ć, ž i đ za njega nisu slova, pa \\bšto\\b ne hvata ni upit što je seo. Umjesto toga upišite (^|\\s)što(\\s|$)."
  - q: "Mogu li regexom vidjeti upite iz AI Modea i AI Overviewsa?"
    a: "Pojedinačne ne. Izvještaj o generativnom AI-ju ih ne prikazuje, ali Google od prosinca 2026. u izvještaj Insights postupno uvodi skupine sličnih upita iz AI odgovora. Dugi upiti u običnom izvještaju sliče pitanjima za AI alate, ali nisu dokaz da su iz njih došli."
  - q: "Zašto u Search Consoleu vidim upite koji izgledaju kao promptovi?"
    a: "Dio dolazi iz alata koji prate vidljivost u AI odgovorima. Agencija Seer Interactive našla je u svom Search Consoleu 138 vlastitih promptova, s oko 28.000 prikaza i 2 klika u tri mjeseca. Izdvojite ih regexom ^.{100,}$, a iz izvještaja ih izbacite uz Doesn't match regex."
  - q: "Zašto je zbroj klikova s filterom manji od ukupnog?"
    a: "Google iz tablice izostavlja rijetke, anonimizirane upite. U ukupnom zbroju su dok ne uključite filter po upitu, a s filterom nestaju."
  - q: "Koliko upita Search Console prikazuje?"
    a: "Tablica i izvoz iz sučelja imaju najviše 1.000 redaka. API vraća do 25.000 redaka po zahtjevu."
sources:
  - name: "Google Search Console Help: filtri, regex i RE2 sintaksa"
    url: "https://support.google.com/webmasters/answer/17011165?hl=en"
  - name: "Google Search Central: novi načini filtriranja podataka (7. 4. 2021.)"
    url: "https://developers.google.com/search/blog/2021/04/performance-report-data-filtering"
  - name: "Google Search Central: primjeri regexa i Doesn't match regex (2. 6. 2021.)"
    url: "https://developers.google.com/search/blog/2021/06/regex-negative-match"
  - name: "Google Search Central: anonimizirani upiti i granice podataka (19. 10. 2022.)"
    url: "https://developers.google.com/search/blog/2022/10/performance-data-deep-dive"
  - name: "Google Search Central: izvještaj o generativnom AI-ju (prosinac 2026.)"
    url: "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights"
  - name: "Google Search Console Help: kako se broje upiti u AI Modeu"
    url: "https://support.google.com/webmasters/answer/7042828?hl=en"
  - name: "Seer Interactive: vlastiti promptovi u Search Consoleu"
    url: "https://www.seerinteractive.com/insights/clis-with-google-search-console"
  - name: "Theory Road: analiza upita nalik promptovima na 25 webova (29. 10. 2026.)"
    url: "https://www.theoryroad.com/insights/ghost-prompts-ai-trackers-in-search-console"
  - name: "Google Search Central: ugrađeni filter za upite s brendom"
    url: "https://developers.google.com/search/blog/2025/11/search-console-branded-filter"
  - name: "Google Search Console API: includingRegex i excludingRegex"
    url: "https://developers.google.com/webmaster-tools/v1/searchanalytics/query"
  - name: "RE2: popis podržane sintakse"
    url: "https://code.googlesource.com/re2/+/refs/heads/main/doc/syntax.txt"
---

Regex filter u Google Search Consoleu jednim retkom izdvaja upite iste vrste: pitanja, cijene, usporedbe ili pogreške u imenu brenda. Ovdje je 60 gotovih regexa za kopiranje, na hrvatskom i engleskom. Svaki smo provjerili u RE2, sustavu za regex koji Search Console koristi, na više od 370 izmišljenih primjera.

Engleske liste na hrvatskom webu često ne rade. Regex `\bšto\b` ne hvata ni upit „što je seo“, jer oznaka `\b` (granica riječi) naše š ne vidi kao slovo. Zato ova lista ima posebne regexe za hrvatski i alat u kojem svaki možete isprobati ili složiti svoj.

## Osam filtera za početak

Ako imate deset minuta, krenite od ovih. Svaki naziv vodi na regex s gumbom za kopiranje.

| Filter | Što otkriva |
|---|---|
| [Upiti od 8 i više riječi](#rx-dugi-upiti) | Upite slične pitanjima koja ljudi pišu u ChatGPT |
| [Pitanja na hrvatskom](#rx-pitanja) | Pitanja za koja vas Google već prikazuje, pa provjerite odgovara li stranica na njih |
| [Cijena na hrvatskom](#rx-cijena) | Ljude blizu odluke (cijena, cijene, cijenu, najjeftiniji) |
| [Usporedbe na hrvatskom](#rx-usporedbe) | Ljude koji biraju između dvije opcije |
| [Hrvatski superlativi (naj-)](#rx-naj) | Sve „najbolji“, „najjeftiniji“ i „najbliži“ odjednom |
| [Problemi na hrvatskom](#rx-problemi) | Kupce koji još ne znaju kako se vaša usluga zove |
| [Varijante imena brenda (Googleov primjer)](#rx-brend) | Promet bez brenda, uz „Doesn't match regex“ |
| [Upiti dulji od 100 znakova](#rx-promptovi) | Duge promptove AI alata koji izgledaju kao kupci |

## Upiti koje možda nije upisao čovjek

Američka agencija Seer Interactive provjerila je svoj Search Console i ondje našla 138 promptova koje prati vlastitim alatom za AI vidljivost, zapisanih od riječi do riječi kao Google upiti. [Donijeli su oko 28.000 prikaza i samo 2 klika](https://www.seerinteractive.com/insights/clis-with-google-search-console) u tri mjeseca. Ako konkurencija prati promptove o vama, i njihovi mogu završiti u vašim podacima.

Druga analiza, na 25 webova, našla je [647 redaka takvih upita s 1.965 prikaza i točno jednim klikom](https://www.theoryroad.com/insights/ghost-prompts-ai-trackers-in-search-console). Udio je ondje bio malen, oko 0,3 % svih prikaza u listopadu 2026., ali je rastao. Autor pritom piše da ne može dokazati tko ih šalje.

Za vas to znači dvoje: CTR može pasti iako na stranici ništa nije krivo, a duga pitanja na popisu nisu uvijek pitanja kupaca. Provjerite svoje podatke:

1. Uključite filter [za upite dulje od 100 znakova](#rx-promptovi).
2. Poredajte po prikazima i pročitajte ih. Sumnjivi su oni koji počinju ulogom, npr. „kao voditelj marketinga u…“, i imaju puno prikaza, a nijedan klik.
3. Za izvještaj ih izbacite istim regexom uz **Doesn't match regex**.

Dug upit nije dokaz. Google ne kaže tko je pitao, a dio ljudi stvarno tako piše.

## Kako dodati regex filter u Search Console?

1. Otvorite [Search Console](https://search.google.com/search-console), zatim **Performance** i **Search results**.
2. Kliknite **+ Add filter**, pa **Query** za upite ili **Page** za adrese.
3. U izborniku odaberite **Custom (regex)**.
4. Odaberite **Matches regex** ili **Doesn't match regex** i zalijepite regex.
5. Kliknite **Apply** i tablicu poredajte po prikazima (Impressions).

![Shema pet koraka za regex filter: Performance, Add filter, Query ili Page, Custom (regex), Apply](/blog/regex-google-search-console/koraci.png)

Prije čitanja tablice namjestite dvije stvari:

- **Razdoblje.** Zadana su zadnja 3 mjeseca, a možete ići 16 mjeseci unatrag. Za [sezonske upite](#rx-sezona) uzmite svih 16, inače prošlu sezonu ne vidite.
- **Average position.** Kliknite taj okvir iznad grafikona i tablica dobiva stupac s pozicijom. Upit s puno prikaza i malo klikova na poziciji 6 traži bolji naslov ili odgovor. Isti takav na poziciji 35 gotovo nitko ne vidi, pa prvo treba ojačati stranicu.

Kad je sve namješteno, spremite stranicu u oznake preglednika. Filter i razdoblje zapisani su u adresi izvještaja, pa ih idući put ne morate slagati ispočetka. Google taj zapis ne dokumentira, zato regexe čuvajte i u bilješkama.

Google na [stranici pomoći](https://support.google.com/webmasters/answer/17011165?hl=en) navodi i tri pravila koja vrijedi zapamtiti. Regex se može podudariti bilo gdje u upitu dok ne dodate `^` za početak i `$` za kraj. Velika i mala slova ne razlikuje. Koristi RE2 sintaksu, pa dio regexa s foruma ne radi.

### Osam znakova koje vrijedi znati

S njima možete pročitati velik dio liste i prilagoditi je svojoj djelatnosti.

| Znak | Znači | Primjer | Hvata | Ne hvata |
|---|---|---|---|---|
| `\|` | ili | `krov\|fasad` | fasada cijena | parket cijena |
| `^` | početak upita | `^kako` | kako očistiti bojler | znaš li kako očistiti bojler |
| `$` | kraj upita | `cijena$` | popravak krova cijena | cijena popravka krova |
| `(^\|\s)` | početak riječi | `(^\|\s)krov` | popravak krova | pokrov za bazen |
| `[ ]` | jedno od ovih slova | `[čc]i[šs][ćc]enje` | ciscenje tepiha | čistač tepiha |
| `?` | znak ispred može i nedostajati | `t-?shirt` | tshirt | t shirt |
| `\S*` | ostatak riječi | `^krov\S*$` | krovopokrivač | krovopokrivač rijeka |
| `\` | sljedeći znak čitaj doslovno | `cjenik\.pdf` | /cjenik.pdf | /cjenik-pdf/ |

Zadnji redak lako je zaboraviti. Točka bez obrnute kose crte znači „bilo koji znak“, pa u adresama pišite `\.` i `\?`.

## Isprobajte svoj regex

Alat kreće s regexom koji izgleda ispravno, a ne radi. Zamijenite ga s `(^|\s)što(\s|$)` i pogledajte razliku.

<div data-embed="rx-tester"></div>

### Ne pišete regex? Složite ga od običnih riječi

Upišite riječi iz svoje djelatnosti. Alat složi regex koji hvata padeže i pisanje bez kvačica, a zatim ga možete isprobati iznad.

<div data-embed="rx-gradi"></div>

## Šest zamki zbog kojih filter laže

Regex može biti ispravno napisan, a svejedno hvatati krive upite. Tada nema greške: dobijete tablicu koja izgleda uredno, a dio upita nedostaje.

### 1. \b ne vidi š, č, ć, ž i đ

Oznaka `\b` znači granicu riječi, ali u RE2 vrijedi samo za engleska slova. Ako riječ počinje ili završava našim slovom, filter je promaši. A kratku riječ bez kvačica nađe i u dužoj: „za“ hvata „začini“, jer č za `\b` znači kraj riječi.

| Regex | Upit | Hvata? | Trebao bi? |
|---|---|---|---|
| `\bšto\b` | što je seo | ne | da |
| `\bčišćenje\b` | čišćenje tepiha | ne | da |
| `\bza\b` | začini | da | ne |
| `\bne\b` | nećak poklon | da | ne |
| `(^\|\s)što(\s\|$)` | znaš li što je seo | da | da |

Isto vrijedi za njemački i francuski: `\bcafé\b` ne hvata „café paris“, a hvata „cafés“. Isto vrijedi i za `\w`: regex `^\w+$` ne hvata „šešir“, a `(\w+\s){7,}` preskače velik dio dugih hrvatskih upita, npr. „kako najlakše očistiti veš mašinu od kamenca bez kupovnih sredstava“. Umjesto `\w+` pišite `\S+`.

I ispravljeni oblik ima granicu: ne hvata riječ uz upitnik ili zarez, npr. „perilica ne radi?“. Ako vaši upiti imaju interpunkciju, kraj zamijenite s `([\s?!.,]|$)`.

![Ispis testa u RE2: regex s \b promašuje upite sa š i č, a ispravljeni ih hvata](/blog/regex-google-search-console/test-re2.png)

### 2. Izrazi (?!...) i (?=...) ne rade

Kruže u mnogim vodičima, ali RE2 ih odbija. Riječ koju želite izbaciti upišite normalno i odaberite **Doesn't match regex**. Trebate li oboje, npr. pitanja bez brenda, pogledajte [kako spojiti dva uvjeta](#kako-spojiti-dva-uvjeta).

### 3. Navodnici kopirani zajedno s regexom

Neki regexi na X-u objavljeni su u navodnicima. Ako ih zalijepite s njima, filter traži i navodnike, pa ne nađe gotovo ništa.

### 4. ^/blog/ ne hvata nijednu stranicu

Filter Page gleda cijelu adresu, od `https://`. Koristite `^https?://[^/]+/blog/`.

### 5. Razmaci oko znaka | i jedan znak viška

Regex `(seo | sem | ppc)` traži i razmake, pa ne hvata upit „seo“. Točno je `(seo|sem|ppc)`.

Pazite i na [Googleovu stranicu pomoći](https://support.google.com/webmasters/answer/17011165?hl=en): predložak je ondje napisan s razmacima oko znaka `|`, pa ga nemojte doslovno prepisati.

Još gora je crta viška. Regex `seo|sem|` hvata svaki upit, a uz „Doesn't match regex“ tablica ostane prazna. To se lako dogodi kad riječi iz liste mijenjate svojima.

### 6. Riječ skrivena u drugoj riječi

„Cijen“ hvata i „pacijent“, „kvar“ hvata „kvart“, „kupi“ hvata „kupina“, a englesko „best“ hvata „asbestos“. Zato većina regexa u listi ima početak i kraj riječi.

### Tablica je prazna? Provjerite ovim redom

1. **Zalijepite regex u [alat iznad](#isprobajte-svoj-regex).** Javit će ako zapis nije ispravan ili ako su ostali navodnici i razmaci. Česta greška je upitnik bez kose crte: `?utm` ne radi, `\?utm` radi.
2. **Je li filter pravi?** Regex za upite ide na Query, a za adrese na Page. Provjerite i nije li ostalo „Doesn't match regex“.
3. **Maknite `^` i `$`.** Regex `^seo$` hvata samo upit „seo“, ne i „seo alat“.
4. **Produljite razdoblje na 16 mjeseci** i maknite filtere za zemlju i uređaj.
5. **Tražite [UTM oznake](#rx-utm) ili parametre?** Google većinu podataka upisuje uz kanonsku adresu stranice. Nula redaka zato ne znači da na te linkove nitko ne klika.
6. **Tražite [HTTP adrese](#rx-http) ili [poddomene](#rx-testne)?** Za njih treba [Domain property](https://support.google.com/webmasters/answer/34592?hl=en). URL-prefix obuhvaća samo adrese koje počinju točno onako kako ste ih upisali.

Ako je tablica i tada prazna, takvih upita vjerojatno nema ili su prerijetki da bi ih Google prikazao.

## Lista: 60 regexa za kopiranje

Svaki ima objašnjenje, jedan ili dva primjera koje hvata i jedan koji preskače. Primjeri su izmišljeni. Prije korištenja zamijenite riječi iz naših primjera onima iz svoje djelatnosti.

<div data-embed="rx-filter"></div>

### Dugi i razgovorni upiti

<div class="rx-group" data-g="ai" data-t="Dugi i razgovorni upiti">
<div class="rx-item" id="rx-dugi-upiti" data-g="ai"><p class="rx-name">Upiti od 8 i više riječi</p><code class="rx-code">^(?:\S+\s+){7,}\S+$</code><p class="rx-why">Dugi upiti nose uvjete: budžet, prostor, iskustvo. Tako ljudi pišu i AI alatima, ali dug upit nije dokaz da je došao iz AI-ja. Za 10 i više riječi upišite 9 umjesto 7. Ako popis pune upiti sa site:, koristite ^(?:[^\s:]+\s+){7,}[^\s:]+$.</p><p class="rx-ex"><i><b>Hvata:</b> <span>how do i choose a roofer for an old house</span><span>koja je najbolja perilica rublja za malu kupaonicu 2026</span></i><i><b>Ne hvata:</b> <span>best crm for small teams</span></i></p><p class="rx-src">Izvor: <a href="https://www.linkedin.com/posts/jakezward_quick-seo-ai-search-hack-1-open-google-activity-7536776215173648384-8uk-" target="_blank" rel="noopener nofollow">LinkedIn</a></p></div>
<div class="rx-item" id="rx-promptovi" data-g="ai"><p class="rx-name">Upiti dulji od 100 znakova</p><code class="rx-code">^.{100,}$</code><p class="rx-why">Često su to promptovi iz alata koji prate AI vidljivost, a ne kupci. Pročitajte ih prije nego što po njima pišete članak, a za izvještaj ih izbacite uz „Doesn't match regex“.</p><p class="rx-ex"><i><b>Hvata:</b> <span>kao vlasnik manje građevinske tvrtke u splitu tražim računovodstveni servis s iskustvom u paušalnim obrtima i eu projektima</span></i><i><b>Ne hvata:</b> <span>koliko košta popravak krova</span></i></p><p class="rx-src">Ideja: <a href="https://www.theoryroad.com/insights/ghost-prompts-ai-trackers-in-search-console" target="_blank" rel="noopener nofollow">theoryroad.com</a></p></div>
<div class="rx-item" id="rx-cetiri-rijeci" data-g="ai"><p class="rx-name">Upiti od 4 i više riječi</p><code class="rx-code">\S+(\s+\S+){3,}</code><p class="rx-why">Blaža granica za webove s manje prometa, gdje upita od osam riječi gotovo nema. Grupirajte ih po temi i tražite skupine koje dijele jednu stranicu.</p><p class="rx-ex"><i><b>Hvata:</b> <span>kako očistiti kamenac s tuša</span><span>best running shoes for women</span></i><i><b>Ne hvata:</b> <span>best running shoes</span></i></p><p class="rx-src">Izvor: <a href="https://seocrawl.ai/blog/google-search-console-regex" target="_blank" rel="noopener nofollow">seocrawl.ai</a></p></div>
<div class="rx-item" id="rx-jedna-rijec" data-g="ai"><p class="rx-name">Upiti od jedne riječi</p><code class="rx-code">^\S+$</code><p class="rx-why">Opći pojmovi i goli naziv brenda. Služe za praćenje, ne za optimizaciju.</p><p class="rx-ex"><i><b>Hvata:</b> <span>šešir</span><span>t-shirt</span></i><i><b>Ne hvata:</b> <span>crni šešir</span></i></p></div>
<div class="rx-item" id="rx-razgovorni" data-g="ai"><p class="rx-name">Razgovorni upiti na hrvatskom</p><code class="rx-code">(^|\s)(mo[žz]e[šs] li|mo[žz]ete li|daj mi|napi[šs]i mi|preporu[čc]i mi|objasni mi|pomozi mi|trebam|[žz]elim|imam)(\s|$)</code><p class="rx-why">Upiti napisani kao rečenica. Uglate zagrade hvataju i pisanje bez kvačica. Ponavljane situacije („trebam…“, „imam…“) prepišite u podnaslove.</p><p class="rx-ex"><i><b>Hvata:</b> <span>preporuči mi tihu perilicu za mali stan</span><span>trebam majstora za krov u zadru</span></i><i><b>Ne hvata:</b> <span>tiha perilica mali stan</span></i></p></div>
<div class="rx-item" id="rx-razgovorni-en" data-g="ai"><p class="rx-name">Razgovorni upiti na engleskom</p><code class="rx-code">\b(please|can you|could you|give me|show me|tell me|i want|i need|i have|i am|should i|do i need|is it worth|help me|walk me through)\b|^(what|how|why|is|does|can|will|would) (it|that|this|they)\b</code><p class="rx-why">Isto za engleski dio weba. Dodajte odlomak „za koga jest, a za koga nije“ na stranicu koja se prikazuje.</p><p class="rx-ex"><i><b>Hvata:</b> <span>give me a list of quiet dishwashers</span><span>should i repair or replace my boiler</span></i><i><b>Ne hvata:</b> <span>quiet dishwasher list</span></i></p><p class="rx-src">Izvor: <a href="https://x.com/iannuttall/status/2128841503653216735" target="_blank" rel="noopener nofollow">X</a></p></div>
<div class="rx-item" id="rx-ai-mode" data-g="ai"><p class="rx-name">Kratki odgovori iz AI Modea</p><code class="rx-code">^(da|ne|mo[žz]e|hvala|nastavi|reci mi vi[šs]e)(,? (molim|hvala|cijen[ae]))?$</code><p class="rx-why">Google potpitanje u AI Modeu broji kao novi upit, pa se u izvještaju mogu pojaviti „da“ ili „može“. Otvorite karticu Pages i vidite koja je stranica bila dio razgovora.</p><p class="rx-ex"><i><b>Hvata:</b> <span>da, molim</span><span>može</span></i><i><b>Ne hvata:</b> <span>da vinci izložba zagreb</span></i></p></div>
<div class="rx-item" id="rx-ai-mode-en" data-g="ai"><p class="rx-name">Kratki odgovori iz AI Modea (engleski)</p><code class="rx-code">^(yes|yeah|ok|okay|sure|no|thanks)(,? (please|thanks|pricing|go on))?$|^(tell me more|show me more|go on|continue)$</code><p class="rx-why">Isti obrazac za engleski: „yes please“, „tell me more“. Sam upit nema dovoljno konteksta za novi članak.</p><p class="rx-ex"><i><b>Hvata:</b> <span>yes please</span><span>yes, pricing</span></i><i><b>Ne hvata:</b> <span>yes bank login</span></i></p><p class="rx-src">Ideja: <a href="https://www.practicalecommerce.com/filter-ai-mode-prompts-in-search-console" target="_blank" rel="noopener nofollow">practicalecommerce.com</a></p></div>
</div>

### Pitanja

<div class="rx-group" data-g="pitanja" data-t="Pitanja">
<div class="rx-item" id="rx-pitanja" data-g="pitanja"><p class="rx-name">Pitanja na hrvatskom</p><code class="rx-code">^(tko|što|[šs]ta|sto (je|su|zna[čc]i)|kako|gdje|kamo|kad|kada (je|se|su|[ćc]e|treba|mogu|\S+ti)|za[šs]to|koliko|koj([aeiu]|e[mg]|im|ih|oj)|koga|kome|[čc]ij([aeiu]|e[mg]|im|ih|oj)|[čc]emu|[čc]ime|kakav|kakv([aeiou]|im|ih|oj|og))(\s|$)</code><p class="rx-why">Upitne riječi s kvačicama i bez njih. „Sto“ bez kvačice hvata samo uz je, su ili znaci, jer „sto“ može značiti i stol ili broj 100. „Kada“ traži glagol iza sebe zbog kade za kupanje. Pitanje s puno prikaza i malo klikova dodajte kao podnaslov i odgovorite u prve dvije rečenice.</p><p class="rx-ex"><i><b>Hvata:</b> <span>što učiniti kad pukne cijev</span><span>koliko traje lakiranje parketa</span></i><i><b>Ne hvata:</b> <span>sto za blagovaonicu hrast</span></i></p></div>
<div class="rx-item" id="rx-pitanja-li" data-g="pitanja"><p class="rx-name">Pitanja s „li“</p><code class="rx-code">\sli(\s|$)</code><p class="rx-why">Najkraći hrvatski filter za pitanja na koja se odgovara s da ili ne. Prva rečenica odgovora neka bude da, ne ili o čemu ovisi.</p><p class="rx-ex"><i><b>Hvata:</b> <span>može li pas jesti jabuke</span><span>isplati li se toplinska pumpa</span></i><i><b>Ne hvata:</b> <span>lipa čaj</span></i></p></div>
<div class="rx-item" id="rx-pitanja-broj" data-g="pitanja"><p class="rx-name">Pitanja koja traže brojku</p><code class="rx-code">\bhow (much|many|long|often|far|big)\b|(^|\s)koliko(\s|$)</code><p class="rx-why">Čitatelj želi cijenu, trajanje ili količinu. Raspon i uvjete stavite na vrh stranice, najbolje u malu tablicu.</p><p class="rx-ex"><i><b>Hvata:</b> <span>how long does epoxy take to dry</span><span>koliko traje lakiranje parketa</span></i><i><b>Ne hvata:</b> <span>how to paint a wall</span></i></p></div>
<div class="rx-item" id="rx-pitanja-en" data-g="pitanja"><p class="rx-name">Pitanja na engleskom</p><code class="rx-code">^(who|what|when|where|why|how|which|can|could|should|would|will|do|does|did|is|are|was|were|has|have)([\s'’-]|$)</code><p class="rx-why">Umjesto \b na kraju traži razmak ili apostrof, inače bi „do“ hvatao i „doček“ i „dođi“. I dalje hvata „can opener“ i „will smith“, pa rezultat pregledajte.</p><p class="rx-ex"><i><b>Hvata:</b> <span>how long does a boiler last</span><span>is a heat pump worth it</span></i><i><b>Ne hvata:</b> <span>boiler lifespan</span></i></p><p class="rx-src">Ideja: <a href="https://www.linkedin.com/posts/jakezward_my-seo-hack-yesterday-was-seen-by-170k-people-activity-7534241271616323584-acjs" target="_blank" rel="noopener nofollow">LinkedIn</a></p></div>
</div>

### Cijena, kupnja i traženje izvođača

<div class="rx-group" data-g="cijena" data-t="Cijena, kupnja i traženje izvođača">
<div class="rx-item" id="rx-cijena" data-g="cijena"><p class="rx-name">Cijena na hrvatskom</p><code class="rx-code">(^|\s)(cijen\S*|cen[aeu]|cjenik\S*|ko[šs]ta(ju)?|(naj)?(jeftin|povoljn)\S*)(\s|$)</code><p class="rx-why">Hvata padeže, superlative i „cena“, kako dio ljudi piše. Bez početka riječi „cijen“ hvata i „pacijent“. Na stranicu usluge dodajte dio „o čemu ovisi cijena“.</p><p class="rx-ex"><i><b>Hvata:</b> <span>lakiranje parketa cijena</span><span>koliko kosta krovopokrivač</span></i><i><b>Ne hvata:</b> <span>prava pacijenata u bolnici</span></i></p></div>
<div class="rx-item" id="rx-kupnja" data-g="cijena"><p class="rx-name">Kupnja na hrvatskom</p><code class="rx-code">(^|\s)(kupi(ti|m)?|kupnj\S*|kupovin\S*|naru[čc]i\S*|prodaj\S*|dostav\S*|na rate)(\s|$)</code><p class="rx-why">Točni oblici umjesto „kupi“ bilo gdje, jer „kupi“ hvata i „kupina“. Provjerite vodi li upit na stranicu s kupnjom, rokom i dostavom.</p><p class="rx-ex"><i><b>Hvata:</b> <span>kupiti drva za ogrjev</span><span>naručiti tortu zadar</span></i><i><b>Ne hvata:</b> <span>kupina sadnja</span></i></p></div>
<div class="rx-item" id="rx-izvodac" data-g="cijena"><p class="rx-name">Traži izvođača</p><code class="rx-code">(^|\s)(izvo[đd]a[čc]\S*|obrt\S*|agencij\S*|tvrtk[aeiu]|firm[aeiu]|majstor\S*|uslug[aeu]|servis(er|i|a)?|ponud[aeu])(\s|$)</code><p class="rx-why">Većina ovdje traži nekoga tko će posao napraviti, ali prolaze i „kako otvoriti tvrtku“ i „majstor i margarita“. Dodajte svoju djelatnost, npr. vodoinstalater. Ako se prikazuje blog, a ne usluga, pojačajte interne linkove prema usluzi.</p><p class="rx-ex"><i><b>Hvata:</b> <span>agencija za digitalni pr</span><span>majstor za pločice rijeka</span></i><i><b>Ne hvata:</b> <span>kako sam popraviti perilicu</span></i></p></div>
<div class="rx-item" id="rx-popusti" data-g="cijena"><p class="rx-name">Popusti i akcije</p><code class="rx-code">(^|\s)(popust[ia]?|kupon\S*|sni[žz]enj\S*|rasprodaj\S*|akcij[aeiu]|black friday)(\s|$)</code><p class="rx-why">Napravite jednu stalnu stranicu za akcije i osvježavajte je, umjesto nove za svaku kampanju.</p><p class="rx-ex"><i><b>Hvata:</b> <span>madrac popust</span><span>kupon za besplatnu dostavu</span></i><i><b>Ne hvata:</b> <span>popustljiv roditelj</span></i></p></div>
<div class="rx-item" id="rx-cijena-en" data-g="cijena"><p class="rx-name">Cijena na engleskom</p><code class="rx-code">\b(pric(e|es|ing)|costs?|cheap(er|est)?|how much (is|are|do|does|for|to)|quotes?|fees?)\b</code><p class="rx-why">Cijele riječi, jer „cost“ bez granica hvata i „costa rica“, a „price“ i „priceless“. „Love quotes“ i „fisher price“ i dalje prolaze.</p><p class="rx-ex"><i><b>Hvata:</b> <span>roof repair cost per square meter</span><span>crm pricing for small teams</span></i><i><b>Ne hvata:</b> <span>costa rica itinerary</span></i></p></div>
<div class="rx-item" id="rx-kupnja-en" data-g="cijena"><p class="rx-name">Kupnja na engleskom</p><code class="rx-code">\b(buy|order|purchase|for sale|in stock|delivery)\b</code><p class="rx-why">Googleov primjer buy|purchase|order s granicama riječi, da ne hvata „border“ i „recorder“. „Order“ hvata i „harry potter books in order“; ako vam to puni popis, maknite ga.</p><p class="rx-ex"><i><b>Hvata:</b> <span>buy oak flooring online</span><span>order birthday cake same day</span></i><i><b>Ne hvata:</b> <span>border collie puppies</span></i></p><p class="rx-src">Ideja: <a href="https://developers.google.com/search/blog/2021/06/regex-negative-match" target="_blank" rel="noopener nofollow">Google</a></p></div>
</div>

### Usporedbe, recenzije i „najbolje“

<div class="rx-group" data-g="usporedbe" data-t="Usporedbe, recenzije i „najbolje“">
<div class="rx-item" id="rx-usporedbe" data-g="usporedbe"><p class="rx-name">Usporedbe na hrvatskom</p><code class="rx-code">(^|\s)(ili|vs\.?|usporedb\S*|razlik[aeu]|umjesto|alternativ\S*|zamjena za)(\s|$)</code><p class="rx-why">Usporedbu u hrvatskom nose „ili“, „razlika“ i „umjesto“. Napravite dio „odaberite A ako…, odaberite B ako…“.</p><p class="rx-ex"><i><b>Hvata:</b> <span>laminat ili parket u kuhinji</span><span>razlika između toplinske pumpe i klime</span></i><i><b>Ne hvata:</b> <span>hotel ilica zagreb</span></i></p></div>
<div class="rx-item" id="rx-naj" data-g="usporedbe"><p class="rx-name">Hrvatski superlativi (naj-)</p><code class="rx-code">(^|\s)naj(\S*[jčćđžšczs][iaeu]|gor[aeiu])</code><p class="rx-why">Hrvatski superlativi počinju s „naj“, pa jedan regex zamjenjuje popis. Završetak odbacuje „najam“ i „najlon“, ali „najavljeno“ i „najmodavca“ prolaze, pa rezultat pregledajte.</p><p class="rx-ex"><i><b>Hvata:</b> <span>najbolji robot usisavač</span><span>najjeftiniji prijevoz do splita</span></i><i><b>Ne hvata:</b> <span>najam stana zadar</span></i></p></div>
<div class="rx-item" id="rx-recenzije" data-g="usporedbe"><p class="rx-name">Recenzije i iskustva</p><code class="rx-code">(^|\s)(recenzij\S*|iskustv\S*|ocjen\S*|mi[šs]ljenj\S*|forum|preporuk\S*|isplati li se)(\s|$)</code><p class="rx-why">Uz recenzije hvata i „iskustva“, „forum“ i „isplati li se“. Dodajte mane i kome proizvod ne odgovara.</p><p class="rx-ex"><i><b>Hvata:</b> <span>toplinska pumpa iskustva</span><span>robot usisavač recenzije</span></i><i><b>Ne hvata:</b> <span>toplinska pumpa cijena</span></i></p></div>
<div class="rx-item" id="rx-usporedbe-en" data-g="usporedbe"><p class="rx-name">Usporedbe i zamjene na engleskom</p><code class="rx-code">\b(vs|versus|compare[sd]?|comparing|comparisons?|alternatives?|competitors?|instead of|replacements?|better than|differences? between|switch(ing)? (from|to)|substitutes?|similar to|equivalent to)\b</code><p class="rx-why">Kruži X-om kao filter i za cijene i recenzije, ali tih riječi u njemu nema. Za usporedbe je dobar, no „replacement“ hvata i „roof replacement cost“. Ako nudite zamjenu dijelova, izbacite replacements? iz popisa.</p><p class="rx-ex"><i><b>Hvata:</b> <span>hubspot vs salesforce</span><span>alternatives to google sheets</span></i><i><b>Ne hvata:</b> <span>crm pricing</span></i></p><p class="rx-src">Izvor: <a href="https://x.com/edwardeachday/status/2129986878451466507" target="_blank" rel="noopener nofollow">X</a></p></div>
<div class="rx-item" id="rx-najbolje-en" data-g="usporedbe"><p class="rx-name">Najbolje i top liste na engleskom</p><code class="rx-code">\b(best|top \d+|top rated|worth it)\b</code><p class="rx-why">„Best“ bez granica hvata „asbestos“, a „top“ hvata „laptop“. Pogledajte tko je na listama za taj upit i možete li doći na postojeću prije nego napišete svoju.</p><p class="rx-ex"><i><b>Hvata:</b> <span>best robot vacuum for pet hair</span><span>top 10 crm tools</span></i><i><b>Ne hvata:</b> <span>asbestos removal cost</span></i></p></div>
</div>

### Problemi i pritužbe

<div class="rx-group" data-g="problemi" data-t="Problemi i pritužbe">
<div class="rx-item" id="rx-problemi" data-g="problemi"><p class="rx-name">Problemi na hrvatskom</p><code class="rx-code">(^|\s)(ne (radi|pali|mogu|grije|pere|hladi)|ne[ćc]e|problem[ia]?|(po)?gre[šs]k\S*|kvar(ovi|a)?|pokvaren\S*|curi|popravak)(\s|$)</code><p class="rx-why">Opis kvara prije nego što čovjek zna naziv usluge. Od ponovljenih kvarova složite podnaslove na stranici servisa. Hvata i „ne mogu spavati“.</p><p class="rx-ex"><i><b>Hvata:</b> <span>perilica ne radi</span><span>kvar na bojleru</span></i><i><b>Ne hvata:</b> <span>mirni kvart zagreb</span></i></p></div>
<div class="rx-item" id="rx-prituzbe" data-g="problemi"><p class="rx-name">Pritužbe i povrat</p><code class="rx-code">(^|\s)(prijevar\S*|prevar\S*|reklamacij\S*|pritu[žz]b\S*|povrat novca|jamstv\S*|garancij\S*|otkaz(ati|iva\S*|an\S*))(\s|$)</code><p class="rx-why">Nepovjerenje vidite ovdje prije nego u recenzijama. Napišite jasnu stranicu o povratu, jamstvu i otkazivanju. Goli „otkaz“ je izostavljen, jer najčešće znači otkaz na poslu.</p><p class="rx-ex"><i><b>Hvata:</b> <span>reklamacija obuće rok</span><span>povrat novca otkazan let</span></i><i><b>Ne hvata:</b> <span>povrat poreza 2026</span></i></p></div>
<div class="rx-item" id="rx-problemi-en" data-g="problemi"><p class="rx-name">Problemi na engleskom</p><code class="rx-code">\b(not working|doesn.?t work|won.?t|broken|errors?|problems?|issues?|stuck|fix(ing)?)\b</code><p class="rx-why">Točka i upitnik umjesto apostrofa hvataju oba apostrofa i oblik bez njega. „Fixed“ je izostavljen, jer hvata „fixed rate mortgage“.</p><p class="rx-ex"><i><b>Hvata:</b> <span>dishwasher error e24</span><span>printer won&#x27;t connect to wifi</span></i><i><b>Ne hvata:</b> <span>fixture list 2026</span></i></p></div>
<div class="rx-item" id="rx-otkazivanje-en" data-g="problemi"><p class="rx-name">Otkazivanje i odlazak (engleski)</p><code class="rx-code">\b(cancel(l?ing|l?ed|lation)?|refunds?|unsubscribe|switch(ing)? from|delete (my )?account|complaints?|scams?)\b</code><p class="rx-why">Uz vaš brend: popravite uputu za otkazivanje. Uz tuđi: razmislite o vodiču za prelazak.</p><p class="rx-ex"><i><b>Hvata:</b> <span>how to cancel gym membership</span><span>switch from quickbooks</span></i><i><b>Ne hvata:</b> <span>cancer awareness month</span></i></p></div>
</div>

### Brend

Prvo pogledajte nudi li vam Search Console [ugrađen filter za upite s brendom i bez njega](https://developers.google.com/search/blog/2025/11/search-console-branded-filter) (Branded i Non-branded). Google sam prepoznaje i pogreške u imenu i nazive vaših proizvoda, ali zna i pogriješiti. Filtera nema na webovima s malo prikaza ni na propertyju za jednu mapu ili poddomenu.

Regex vam treba ako taj filter nemate ili ako brojke pratite kroz vrijeme. Google je 5. prosinca 2026. [doradio razvrstavanje](https://support.google.com/webmasters/answer/6211453?hl=en), pa promet s brendom od tog dana može pasti samo zbog toga. Vaš regex ostaje isti dok ga sami ne promijenite.

<div class="rx-group" data-g="brend" data-t="Brend">
<div class="rx-item" id="rx-brend" data-g="brend"><p class="rx-name">Varijante imena brenda (Googleov primjer)</p><code class="rx-code">willow tree|wilow tree|willowtree|willowtee</code><p class="rx-why">Zamijenite svojim imenom. Isti regex uz „Doesn't match regex“ daje upite bez brenda. Kratko ime ili običnu riječ omeđite: (^|\s)ime(\s|$).</p><p class="rx-ex"><i><b>Hvata:</b> <span>willow tree opening hours</span><span>wilow tree</span></i><i><b>Ne hvata:</b> <span>willow basket</span></i></p><p class="rx-src">Izvor: <a href="https://developers.google.com/search/blog/2021/06/regex-negative-match" target="_blank" rel="noopener nofollow">Google</a></p></div>
<div class="rx-item" id="rx-brend-pogreske" data-g="brend"><p class="rx-name">Brend s pogreškama u kratkom zapisu</p><code class="rx-code">modr[oi]?[ -]?l?ist|mordolist</code><p class="rx-why">Upitnik znači da slovo može i ne mora biti tu. Prvo izvezite upite i vidite kako ljudi stvarno griješe. „Modrolist“ je izmišljen brend.</p><p class="rx-ex"><i><b>Hvata:</b> <span>modro list kontakt</span><span>mordolist</span></i><i><b>Ne hvata:</b> <span>modra galica</span></i></p></div>
<div class="rx-item" id="rx-brend-navigacija" data-g="brend"><p class="rx-name">Brend i navigacija</p><code class="rx-code">modrolist.*(prijava|login|kontakt|telefon|adresa|radno vrijeme)|(prijava|login|kontakt|telefon|adresa|radno vrijeme).*modrolist</code><p class="rx-why">Postojeći korisnici koji traže prijavu ili kontakt. To nije novi interes za brend, pa ih izdvojite iz izvještaja o rastu.</p><p class="rx-ex"><i><b>Hvata:</b> <span>modrolist prijava</span><span>modrolist zagreb radno vrijeme</span></i><i><b>Ne hvata:</b> <span>modrolist recenzije</span></i></p></div>
<div class="rx-item" id="rx-brend-ugled" data-g="brend"><p class="rx-name">Brend i ugled</p><code class="rx-code">modrolist.*(iskustv|recenzij|pr(ij)?evar|\breviews?|scam|legit)|(iskustv|recenzij|pr(ij)?evar|\breviews?|scam|legit).*modrolist</code><p class="rx-why">Ljudi koji prije kupnje provjeravaju može li vam se vjerovati. Pretražite te upite ručno i pogledajte prvu stranicu.</p><p class="rx-ex"><i><b>Hvata:</b> <span>modrolist iskustva</span><span>modrolist web shop recenzije</span></i><i><b>Ne hvata:</b> <span>modrolist prijava</span></i></p></div>
<div class="rx-item" id="rx-modeli" data-g="brend"><p class="rx-name">Oznake modela i šifre proizvoda</p><code class="rx-code">\b([a-z]+-?\d+|\d+-?[a-z]+)\w*\b</code><p class="rx-why">Riječ sa slovima i brojkama najčešće je model. Hvata i „24h“, pa pregledajte rezultat.</p><p class="rx-ex"><i><b>Hvata:</b> <span>samsung q80t cijena</span><span>sony wh-1000xm5 slušalice</span></i><i><b>Ne hvata:</b> <span>samsung televizor cijena</span></i></p><p class="rx-src">Ideja: <a href="https://getbutterfly.com/regular-expressions-regex-in-google-search-console/" target="_blank" rel="noopener nofollow">getbutterfly.com</a></p></div>
</div>

### Lokalno i sezona

<div class="rx-group" data-g="lokalno" data-t="Lokalno i sezona">
<div class="rx-item" id="rx-blizu" data-g="lokalno"><p class="rx-name">U blizini na hrvatskom</p><code class="rx-code">(^|\s)(blizu|blizini|najbli[žz]\S*|otvoreno|radno vrijeme|adresa)(\s|$)</code><p class="rx-why">Uz „u blizini“ hvata i adresu i radno vrijeme. Na stranicu lokacije stavite ih kao običan tekst.</p><p class="rx-ex"><i><b>Hvata:</b> <span>ljekarna u blizini</span><span>najbliža benzinska</span></i><i><b>Ne hvata:</b> <span>blizanci horoskop</span></i></p></div>
<div class="rx-item" id="rx-gradovi" data-g="lokalno"><p class="rx-name">Hrvatski gradovi u padežima</p><code class="rx-code">(^|\s)(zagreb([aue]|om|a[čc]k\S*)?|splitsk\S*|split[ua]|split$|rije([čc]k\S*|ka|ke|ku|kom|ci)|osijek\S*|osje[čc]k\S*|zadar\S*|zadr(a|u|om))(\s|$)</code><p class="rx-why">Rijeka, iz Rijeke, u Rijeci, riječki. Goli „split“ hvata samo na kraju upita, da ne uđe „split klima“, ali „klima split“ prolazi. Napravite tablicu grad × usluga.</p><p class="rx-ex"><i><b>Hvata:</b> <span>vodoinstalater split</span><span>krovopokrivač u rijeci</span></i><i><b>Ne hvata:</b> <span>split klima ugradnja</span></i></p></div>
<div class="rx-item" id="rx-blizu-en" data-g="lokalno"><p class="rx-name">U blizini na engleskom</p><code class="rx-code">\b(near (me|by)|nearby|nearest|closest|open now|in my area)\b</code><p class="rx-why">Usporedite mobitel i računalo i provjerite Google Business profil.</p><p class="rx-ex"><i><b>Hvata:</b> <span>pizza near me</span><span>closest pharmacy open now</span></i><i><b>Ne hvata:</b> <span>nearsighted glasses</span></i></p><p class="rx-src">Ideja: <a href="https://www.brightlocal.com/learn/advanced-google-search-console-local/" target="_blank" rel="noopener nofollow">brightlocal.com</a></p></div>
<div class="rx-item" id="rx-stranci" data-g="lokalno"><p class="rx-name">Stranci koji traže Hrvatsku</p><code class="rx-code">\b(croatian?|zagreb|dubrovnik|istria|dalmatia|adriatic)\b</code><p class="rx-why">U filteru Country odaberite zemlje iz kojih dolaze vaši kupci, jer se ondje zemlja može samo odabrati, ne isključiti. Zatim provjerite vodi li upit na englesku verziju stranice.</p><p class="rx-ex"><i><b>Hvata:</b> <span>pr agency croatia</span><span>croatian tax advisor for foreigners</span></i><i><b>Ne hvata:</b> <span>krovopokrivač rijeka</span></i></p></div>
<div class="rx-item" id="rx-sezona" data-g="lokalno"><p class="rx-name">Blagdani i sezona</p><code class="rx-code">(^|\s)(bo(žić|zic)\S*|advent\S*|uskr[sš]\S*|nov[aeu] godin[aeu]|maturaln\S*|ljetovanj\S*)(\s|$)</code><p class="rx-why">Zapišite tjedan kad su prikazi lani krenuli rasti i ove godine osvježite stranicu prije toga.</p><p class="rx-ex"><i><b>Hvata:</b> <span>božićni pokloni za kolege</span><span>doček nove godine zadar</span></i><i><b>Ne hvata:</b> <span>božica atena mit</span></i></p></div>
<div class="rx-item" id="rx-godina" data-g="lokalno"><p class="rx-name">Ova i iduća godina</p><code class="rx-code">\b202[67]\b</code><p class="rx-why">Osvježite podatke pa tek onda godinu u naslovu. Brojke u regexu promijenite svake godine.</p><p class="rx-ex"><i><b>Hvata:</b> <span>best crm 2026</span><span>minimalna plaća 2027</span></i><i><b>Ne hvata:</b> <span>best crm 2024</span></i></p></div>
<div class="rx-item" id="rx-stare-godine" data-g="lokalno"><p class="rx-name">Stare godine u upitu</p><code class="rx-code">\b20(1\d|2[0-5])\b</code><p class="rx-why">Ako stranica ima staru godinu u naslovu, osvježite je na istoj adresi.</p><p class="rx-ex"><i><b>Hvata:</b> <span>porez na dohodak 2024</span><span>best laptops 2023</span></i><i><b>Ne hvata:</b> <span>minimalna plaća 2027</span></i></p></div>
</div>

### Jezik i pismo

<div class="rx-group" data-g="jezik" data-t="Jezik i pismo">
<div class="rx-item" id="rx-kvacice" data-g="jezik"><p class="rx-name">Upiti s hrvatskim slovima</p><code class="rx-code">[čćžšđ]</code><p class="rx-why">Izdvaja upite napisane s kvačicama. Za usporedbu uzmite jedan pojam u oba oblika, npr. [čc]i[šs][ćc]enje tepiha. Ako se prikazuju različite stranice, provjerite natječu li se.</p><p class="rx-ex"><i><b>Hvata:</b> <span>čišćenje tepiha</span><span>šibenik parking</span></i><i><b>Ne hvata:</b> <span>ciscenje tepiha</span></i></p></div>
<div class="rx-item" id="rx-njemacki" data-g="jezik"><p class="rx-name">Upiti na njemačkom</p><code class="rx-code">[äöüß]|\b(kroatien|ferienwohnung(en)?|\w*kosten|(rechts)?anwalt|zahnarzt)\b</code><p class="rx-why">Njemačka slova i nekoliko riječi iz djelatnosti, koje zamijenite svojima. Uz Country za Njemačku i Austriju provjerite hreflang. Slova ä, ö i ü hvataju i „müller katalog“ te turske i mađarske upite.</p><p class="rx-ex"><i><b>Hvata:</b> <span>ferienwohnung istrien mit hund</span><span>zahnarzt zagreb kosten</span></i><i><b>Ne hvata:</b> <span>apartman istra pas</span></i></p></div>
<div class="rx-item" id="rx-cirilica" data-g="jezik"><p class="rx-name">Upiti na ćirilici</p><code class="rx-code">\p{Cyrillic}</code><p class="rx-why">Hvata ruski, ukrajinski, srpski i druge jezike na ćirilici.</p><p class="rx-ex"><i><b>Hvata:</b> <span>аренда квартиры сплит</span><span>шта је дигитални маркетинг</span></i><i><b>Ne hvata:</b> <span>iznajmljivanje stana split</span></i></p></div>
<div class="rx-item" id="rx-kineski" data-g="jezik"><p class="rx-name">Kineska, japanska i korejska slova</p><code class="rx-code">[\p{Han}\p{Hiragana}\p{Katakana}\p{Hangul}]</code><p class="rx-why">Na webu bez tih jezika takvi upiti mogu biti znak hakiranih stranica. Otvorite Pages i potražite adrese koje niste napravili.</p><p class="rx-ex"><i><b>Hvata:</b> <span>クロアチア 旅行</span><span>激安 時計 通販</span></i><i><b>Ne hvata:</b> <span>japanski restoran zagreb</span></i></p></div>
</div>

### Čišćenje podataka

<div class="rx-group" data-g="ciscenje" data-t="Čišćenje podataka">
<div class="rx-item" id="rx-operatori" data-g="ciscenje"><p class="rx-name">Operatori pretrage</p><code class="rx-code">(^|\s)-?(site|(all)?in(url|title|text|anchor)|filetype|related|cache):</code><p class="rx-why">Upiti sa site: i inurl: više liče na alate nego na kupce, a kvare CTR. Isključite ih prije usporedbe razdoblja, ali ih prvo pročitajte: riječi iza site: pokazuju <a href="/blog/chatgpt-pretrage/">što AI alati traže na vašem webu</a>.</p><p class="rx-ex"><i><b>Hvata:</b> <span>site:example.com cjenik</span><span>&quot;crm&quot; -site:reddit.com</span></i><i><b>Ne hvata:</b> <span>web site design cost</span></i></p><p class="rx-src">Ideja: <a href="https://contextbolt.com/blog/ai-search-prompts-search-console/" target="_blank" rel="noopener nofollow">contextbolt.com</a></p></div>
<div class="rx-item" id="rx-navodnici" data-g="ciscenje"><p class="rx-name">Navodnici i isključene riječi</p><code class="rx-code">["“”„]|(^|\s)-\S</code><p class="rx-why">Rečenica iz vašeg teksta u navodnicima može značiti da netko provjerava kopirani sadržaj.</p><p class="rx-ex"><i><b>Hvata:</b> <span>&quot;digitalni pr&quot; agencija</span><span>crm alternative -salesforce</span></i><i><b>Ne hvata:</b> <span>t-shirt zagreb</span></i></p></div>
<div class="rx-item" id="rx-url-upit" data-g="ciscenje"><p class="rx-name">Adresa upisana u tražilicu</p><code class="rx-code">^(https?:|www\.)|\S\.(com|hr|eu|net|org)(/|\s|$)</code><p class="rx-why">Navigacija, a ne novi interes. Svoju domenu dodajte u brend filter.</p><p class="rx-ex"><i><b>Hvata:</b> <span>www.example.com</span><span>example.hr prijava</span></i><i><b>Ne hvata:</b> <span>kako registrirati hr domenu</span></i></p></div>
<div class="rx-item" id="rx-spam" data-g="ciscenje"><p class="rx-name">Spam pojmovi u upitu ili adresi</p><code class="rx-code">(^|[^a-z])(viagra|cialis|levitra|casinos?|porno?|payday)([^a-z]|$)</code><p class="rx-why">Brza provjera je li web hakiran. Pokrenite ga i na Query i na Page. Ako ne pišete o tim temama, očekujte nula redaka. Nula nije dokaz da je web čist, pa provjerite i Security issues.</p><p class="rx-ex"><i><b>Hvata:</b> <span>cialis online cheap</span><span>https://www.example.com/casino-bonus/</span></i><i><b>Ne hvata:</b> <span>seo specialist salary</span></i></p><p class="rx-src">Ideja: <a href="https://getbutterfly.com/regular-expressions-regex-in-google-search-console/" target="_blank" rel="noopener nofollow">getbutterfly.com</a></p></div>
</div>

### Adrese stranica (filter Page)

<div class="rx-group" data-g="stranice" data-t="Adrese stranica (filter Page)">
<div class="rx-item" id="rx-mapa" data-g="stranice"><p class="rx-name">Jedna mapa weba</p><code class="rx-code">^https?://[^/]+/(blog|vodici)/</code><p class="rx-why">Filter Page gleda cijelu adresu, pa ^/blog/ ne hvata ništa. Zatim otvorite Queries i vidite upite koje donosi samo blog.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/blog/</span><span>https://www.example.com/blog/kako-odabrati-krov/</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/usluge/blog-dizajn/</span></i></p></div>
<div class="rx-item" id="rx-mapa-sredina" data-g="stranice"><p class="rx-name">Mapa i zadnja razina (Googleov primjer)</p><code class="rx-code">shoes/.*/green</code><p class="rx-why">Oznaka .* preskače sve između kategorije i atributa.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/shoes/acme/42/green</span><span>https://www.example.com/shoes/acme/green</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/shoes/green</span></i></p><p class="rx-src">Izvor: <a href="https://developers.google.com/search/blog/2021/06/regex-negative-match" target="_blank" rel="noopener nofollow">Google</a></p></div>
<div class="rx-item" id="rx-utm" data-g="stranice"><p class="rx-name">UTM oznake u adresi</p><code class="rx-code">[?&amp;]utm_[a-z]+=</code><p class="rx-why">Promet s označenih linkova, najčešće s Google Business profila.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/?utm_source=gbp&amp;utm_medium=organic</span><span>https://www.example.com/kontakt/?id=7&amp;utm_source=gbp</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/kontakt/?id=7</span></i></p><p class="rx-src">Ideja: <a href="https://www.brightlocal.com/learn/advanced-google-search-console-local/" target="_blank" rel="noopener nofollow">brightlocal.com</a></p></div>
<div class="rx-item" id="rx-parametri" data-g="stranice"><p class="rx-name">Filteri, sortiranje i straničenje</p><code class="rx-code">[?&amp;](page|paged|sort|orderby|filter[^=]*|color|size|q|s)=|/page/\d+/?$</code><p class="rx-why">Adrese koje web stvara sam. Ako imaju prikaze, provjerite canonical i interne linkove.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/tenisice/?sort=price</span><span>https://www.example.com/tenisice/?color=green&amp;page=2</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/tenisice/</span></i></p></div>
<div class="rx-item" id="rx-duboke" data-g="stranice"><p class="rx-name">Duboke stranice (4 i više razina)</p><code class="rx-code">^https?://[^/]+(/[^/?#]+){4,}</code><p class="rx-why">Broji razine u adresi, ne klikove od naslovnice. Duboku stranicu s puno prikaza povežite s viših razina.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/shop/kuhinja/lonci/inox/</span><span>https://www.example.com/a/b/c/d/e</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/shop/kuhinja/lonci/</span></i></p></div>
<div class="rx-item" id="rx-jezicne-mape" data-g="stranice"><p class="rx-name">Jezične mape</p><code class="rx-code">^https?://[^/]+/(en|de|it|sl)(-[a-z]{2})?(/|$)</code><p class="rx-why">Hvata i regionalne mape poput /en-gb/ i /de-at/. Hrvatski dio dobijete istim regexom uz „Doesn't match regex“. Ako su jezici na poddomenama, upišite ^https?://(en|de|it|sl)\. na Domain propertyju.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/en/</span><span>https://www.example.com/de/preise/</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/enciklopedija/</span></i></p></div>
<div class="rx-item" id="rx-pdf" data-g="stranice"><p class="rx-name">PDF i drugi dokumenti</p><code class="rx-code">\.(pdf|docx?|xlsx?|pptx?)($|\?)</code><p class="rx-why">PDF nema navigaciju ni kontakt. Za onaj s puno prikaza napravite običnu stranicu.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/cjenik.pdf</span><span>https://www.example.com/upute/bojler.pdf?v=2</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/pdf-u-word/</span></i></p><p class="rx-src">Ideja: <a href="https://getbutterfly.com/regular-expressions-regex-in-google-search-console/" target="_blank" rel="noopener nofollow">getbutterfly.com</a></p></div>
<div class="rx-item" id="rx-http" data-g="stranice"><p class="rx-name">Stare HTTP adrese</p><code class="rx-code">^http:</code><p class="rx-why">Na webu s HTTPS-om ne bi trebalo biti redaka. Radi na Domain propertyju.</p><p class="rx-ex"><i><b>Hvata:</b> <span>http://www.example.com/</span><span>http://example.com/blog/</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/</span></i></p></div>
<div class="rx-item" id="rx-testne" data-g="stranice"><p class="rx-name">Testne poddomene u Googleu</p><code class="rx-code">^https?://(dev|test|staging|beta|demo|stari)[.-]</code><p class="rx-why">Zaboravljene kopije weba. Zaključajte ih lozinkom. Radi na Domain propertyju.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://staging.example.com/</span><span>https://dev-2.example.com/blog/</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/test/</span></i></p></div>
<div class="rx-item" id="rx-velika-slova" data-g="stranice"><p class="rx-name">Velika slova u adresi</p><code class="rx-code">(?-i)^https?://[^/]+/[^?#]*[A-Z]</code><p class="rx-why">Search Console ne razlikuje velika i mala slova dok na početak ne stavite (?-i).</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/Usluge/</span><span>https://www.example.com/blog/Kako-Odabrati-Krov</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/usluge/</span></i></p><p class="rx-src">Ideja: <a href="https://support.google.com/webmasters/answer/17011165?hl=en" target="_blank" rel="noopener nofollow">Google</a></p></div>
<div class="rx-item" id="rx-bez-kose-crte" data-g="stranice"><p class="rx-name">Adrese bez kose crte na kraju</p><code class="rx-code">/[^/.?#]+$</code><p class="rx-why">Pokazuje miješa li web adrese s kosom crtom i bez nje. Odaberite jedan oblik.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/usluge</span><span>https://www.example.com/blog/kako-odabrati-krov</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/usluge/</span></i></p></div>
<div class="rx-item" id="rx-datum" data-g="stranice"><p class="rx-name">Članci s datumom u adresi</p><code class="rx-code">/20\d\d/\d{1,2}(/|$)</code><p class="rx-why">Odvaja vijesti od trajnih vodiča. Koristan i u izvještaju Discover, gdje upita nema.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/2026/11/otvorenje-trgovine/</span><span>https://www.example.com/vijesti/2026/9/14/natjecaj</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/vodici/kako-odabrati-krov/</span></i></p></div>
<div class="rx-item" id="rx-liste" data-g="stranice"><p class="rx-name">Članci kojima zadnji dio adrese počinje brojem</p><code class="rx-code">/\d{1,2}-[a-z][^/]*/?$</code><p class="rx-why">Liste tipa „7 grešaka“ mjerite kao zaseban format. Ako vaš sustav u adresu stavlja ID, npr. /12-naziv, hvata i te stranice.</p><p class="rx-ex"><i><b>Hvata:</b> <span>https://www.example.com/blog/7-gresaka-kod-lakiranja/</span><span>https://www.example.com/10-ideja-za-vrt</span></i><i><b>Ne hvata:</b> <span>https://www.example.com/blog/kako-lakirati-parket/</span></i></p></div>
</div>


## Što napraviti s rezultatom?

Ovim redom od popisa upita dođete do promjene na stranici:

1. **Poredajte po prikazima** i potražite upite s puno prikaza, a malo klikova.
2. **Kliknite upit i otvorite karticu Pages.** Vidite koju stranicu Google već prikazuje za njega.
3. **Odgovara li ta stranica na upit?** Ako je tema ista, dodajte podnaslov i odgovor u prve dvije rečenice ispod njega.
4. **Nova stranica samo ako je namjera drukčija.** Dvije stranice na istu temu natječu se jedna s drugom.
5. **Zapišite datum i usporedite nakon 28 dana.** Desnim klikom na grafikon dodajte bilješku na dan izmjene. Kad prođe 28 dana, pričekajte još dva do tri, jer toliko podaci kasne. Zatim kliknite filter s datumom, odaberite **Compare** i usporedite 28 dana nakon izmjene s 28 dana prije nje, uz isti regex. Prikaze, klikove i poziciju gledajte zajedno. Bilješka se u usporedbi ne vidi, pa datum provjerite prije toga.

Primjer s izmišljenim podacima: stranica o krovovima ima 900 prikaza i 4 klika za „koliko košta popravak krova“. Cijena se u tekstu ne spominje. Dodate podnaslov s tim pitanjem, raspon i tri stvari o kojima ovisi, i ne pišete novi članak.

![Primjer s izmišljenim podacima: od upita s 900 prikaza i 4 klika do podnaslova s odgovorom na postojećoj stranici](/blog/regex-google-search-console/upit-u-promjenu.png)

### Kako spojiti dva uvjeta?

- **Pitanja za jedan dio weba.** Dodajte dva filtera: regex za [pitanja](#rx-pitanja) na Query i `^https?://[^/]+/usluge/` na Page. Ostaju samo pitanja uz koja se prikazuju stranice usluga.
- **Dvije riječi u bilo kojem redoslijedu.** Napišite oba: `cijena.*zagreb|zagreb.*cijena`. Oznaka `.*` znači „bilo što između“.
- **Pitanja bez brenda.** Jedan regex to ne može. U Search Consoleu filtrirajte pitanja i izvezite tablicu. Stupac s upitima zalijepite u [alat](#isprobajte-svoj-regex), upišite regex za brend i odaberite „Doesn't match regex“. Gumb „Kopiraj pogođene“ daje čist popis.

Ako isti posao radite svaki tjedan, [spojite Search Console s Claude Codeom](/blog/claude-code-google-search-console/) i regexe mu zadajte jednom. Za pitanja kupaca izvan Googlea pogledajte kako [blog nastaje iz komentara](/blog/blog-iz-pitanja-kupaca-claude/).

## Radi li isti regex izvan Search Consolea?

Radi, uz male prilagodbe. Search Console traži bilo gdje u upitu i ne razlikuje velika i mala slova. Drugi alati često rade suprotno i pritom ne jave grešku, nego prikažu premalo redaka. U tablici REGEX zamijenite filterom s liste. Oznaka `(?i)` isključuje razliku između velikih i malih slova.

| Alat | Što upisati | Na što paziti |
|---|---|---|
| Search Console API | operator `includingRegex` ili `excludingRegex` | Najviše 4.096 znakova. U JSON-u svaku obrnutu kosu crtu pišite dvaput: `\\s` |
| Google Analytics 4 | **matches partial regex** | **matches regex** traži cijelu vrijednost. Najviše 250 znakova. Page path nema domenu, pa pišite `^/blog/` |
| Google Sheets | `=REGEXMATCH(A2; "(?i)REGEX")` | `\p{Cyrillic}` i slične skupine ne rade |
| Excel (Microsoft 365) | `=REGEXTEST(A2; "REGEX"; 1)` | Broj 1 isključuje razliku velikih i malih slova. Sintaksa nije RE2, pa nešto što ovdje radi Search Console može odbiti |
| Data Studio (bivši Looker Studio) | **Regexp Contains** i `(?i)REGEX` | **Regexp Match** traži cijelu vrijednost |
| BigQuery | `REGEXP_CONTAINS(query, r"""(?i)REGEX""")` | Anonimizirani upiti ondje su prazan tekst, pa ih izbacite s `query != ''` |

Ako Sheets ili Excel javi grešku u formuli, točku sa zarezom zamijenite zarezom. Ako neki alat traži cijelu vrijednost, napišite `.*(REGEX).*`.

Kroz API oba uvjeta, npr. pitanja i „bez brenda“, stanu u jedan zahtjev. Ako ste [spojili Claude Code sa Search Consoleom](/blog/claude-code-google-search-console/), zadajte mu ovako:

```text
Iz Search Consolea preko API-ja povuci upite za zadnjih 28 dana.
Dva filtera na dimenziji query:
includingRegex: ^(kako|što|koliko)(\s|$)
excludingRegex: modrolist|mordolist
Regexe prepiši točno ovako. Uz svaki upit napiši stranicu, prikaze, klikove i poziciju.
Prvo mi pokaži poslani filter i 10 redaka, da vidim hvata li nešto krivo.
```

## Što regex filter ne može pokazati?

**Rijetke upite.** Google skriva upite koje je u dva do tri mjeseca postavilo manje od nekoliko desetaka ljudi. U ukupnom zbroju su dok ne uključite filter po upitu, a onda nestanu. Googleov vlastiti primjer s 550 klikova izgleda ovako:

<div class="rx-loss"><div class="rx-loss__bar" aria-hidden="true"><span style="width:31.82%;background:#ba2525"></span><span style="width:50.00%;background:#102b43"></span><span style="width:18.18%;background:#9aa7b6"></span></div><ul><li><i style="background:#ba2525"></i>upiti koji sadrže „fiction“: <strong>175</strong> klikova</li><li><i style="background:#102b43"></i>ostali vidljivi upiti: <strong>275</strong> klikova</li><li><i style="background:#9aa7b6"></i>anonimizirani upiti: <strong>100</strong> klikova</li></ul></div>

Zbog tih 100 klikova zbroj „hvata“ i „ne hvata“ nije jednak ukupnom broju. To nije greška u regexu.

**Upite iz AI odgovora.** Izvještaj o generativnom AI-ju od prosinca 2026. ima klikove i CTR, ali ne i upite. Google zato u izvještaj Insights postupno uvodi skupine sličnih upita. Regex za duge upite daje dobre ideje za sadržaj, ne popis onoga što su ljudi pitali AI. Kako do stvarnih pretraga iz ChatGPT-a, piše u vodiču o [ChatGPT pretragama](/blog/chatgpt-pretrage/).

**Više od 1.000 redaka.** Toliko prikazuju i tablica i izvoz. Suzite filter ili koristite [API](#radi-li-isti-regex-izvan-search-consolea), koji vraća do 25.000 redaka po zahtjevu.
