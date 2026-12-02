---
title: "IndexNow automatski nakon svakog deploya, korak po korak"
description: "Ključ, datoteka, Netlify plugin koji šalje samo nove i promijenjene stranice, pravilo za Claude Code, kodovi odgovora i provjera u Bing Webmaster Toolsu."
date: 2026-12-02
translation: indexnow-after-deploy-en
image: /blog/indexnow-nakon-deploya/naslovna.png
imageAlt: "Vodič: IndexNow automatski nakon svakog deploya"
about:
  - name: "IndexNow"
    sameAs: "https://en.wikipedia.org/wiki/IndexNow"
  - name: "Netlify"
  - name: "Bing Webmaster Tools"
faq:
  - q: "Šalje li IndexNow URL-ove Googleu?"
    a: "Ne. Prijava se dijeli sa svim tražilicama koje podržavaju IndexNow (Bing, Yandex, Seznam, Naver, Yep i druge). Google nije na službenom popisu. Za Google i dalje vrijede sitemap i Search Console."
  - q: "Koliko URL-ova smijem poslati odjednom?"
    a: "Do 10.000 URL-ova u jednom POST zahtjevu. Isti URL ne šaljite više puta dnevno bez stvarne promjene; za stranice koje se često mijenjaju IndexNow savjetuje barem 5 minuta razmaka."
  - q: "Znači li odgovor 200 da je stranica indeksirana?"
    a: "Ne. 200 znači samo da je prijava primljena. Tražilica i dalje odlučuje hoće li stranicu indeksirati, ovisno o kvaliteti, kvoti crawla i tehničkim greškama poput noindexa ili 404."
  - q: "Trebam li slati sve stranice nakon svakog deploya?"
    a: "Ne. Šaljite samo nove, promijenjene i obrisane stranice. Sve stranice odjednom IndexNow dopušta nakon migracije ili redizajna, a za potpuni popis služi sitemap."
sources:
  - name: "IndexNow: dokumentacija (ključ, datoteka, 10.000 URL-ova, kodovi odgovora)"
    url: "https://www.indexnow.org/documentation"
  - name: "IndexNow: FAQ (učestalost, sitemap, popis endpointa)"
    url: "https://www.indexnow.org/faq"
  - name: "IndexNow: popis tražilica"
    url: "https://www.indexnow.org/searchengines.json"
  - name: "Netlify: izrada build pluginova (onPostBuild, onSuccess)"
    url: "https://docs.netlify.com/extend/develop-and-share/develop-build-plugins/"
  - name: "Bing Webmaster Blog: IndexNow Insights"
    url: "https://blogs.bing.com/webmaster/March-2024/Optimize-your-Impact-with-IndexNow-Insights"
  - name: "Search Engine Land: nova verzija izvještaja IndexNow Insights"
    url: "https://searchengineland.com/bing-webmaster-tools-gains-new-indexnow-insights-top-seo-insights-report-438100"
howto:
  name: "Kako automatski slati IndexNow nakon svakog deploya"
  totalTime: "PT20M"
  steps:
    - "Generirajte ključ i stavite datoteku {ključ}.txt u korijen weba."
    - "Spremite ključ u Netlify varijablu INDEXNOW_KEY."
    - "Dodajte lokalni build plugin koji uspoređuje sadržaj stranica iz sitemapa s prošlim buildom."
    - "U onSuccess pošaljite samo razliku na api.indexnow.org, samo u produkciji."
    - "Provjerite log deploya i izvještaj IndexNow u Bing Webmaster Toolsu."
---

IndexNow javlja tražilicama da se stranica promijenila, pa ne moraju čekati da je crawler sam pronađe. Jedna prijava ide svim tražilicama koje ga podržavaju: Bingu (a time i Copilotu), Yandexu, Seznamu, Naveru, Yepu i drugima. Google nije među njima.

Najčešća greška je slati sve stranice nakon svakog deploya. IndexNow to ne voli (odgovor 429), a ni korisno nije. Ovdje je postupak koji šalje samo ono što se stvarno promijenilo, i to tek kad je deploy uspio.

![Shema: ključ, datoteka, hash sadržaja u buildu, uspješan deploy i slanje samo razlike](/blog/indexnow-nakon-deploya/indexnow-shema.png)

## Što vam treba

- Statičan web na Netlifyju (primjer je Astro, ali radi za svaki generator koji pravi sitemap).
- Sitemap u buildu (`@astrojs/sitemap` napravi `sitemap-0.xml`).
- Pristup postavkama weba na Netlifyju (varijable okruženja).
- 20 minuta.

## Korak 1: ključ i datoteka

Ključ dokazuje da je web vaš. Prema dokumentaciji ima 8 do 128 znakova, a smije sadržavati mala i velika slova, brojke i crticu.

1. Generirajte ključ, npr. `uuidgen` u terminalu ili zamolite Claudea.
2. Napravite datoteku `{ključ}.txt` kojoj je sadržaj samo taj ključ, u UTF-8.
3. U Astru je stavite u mapu `public/`, pa će biti na `https://vasweb.hr/{ključ}.txt`.
4. Otvorite taj URL u pregledniku. Mora se prikazati samo ključ.

![Korak 1: datoteka s ključem u korijenu weba](/blog/indexnow-nakon-deploya/indexnow-korak-1-kljuc.png)

Datoteka može biti i u podmapi, ali tada u svakom zahtjevu morate poslati `keyLocation`, a ključ vrijedi samo za URL-ove u toj mapi. Dokumentacija izričito preporučuje korijen weba.

## Korak 2: ključ u Netlify

U Netlifyju otvorite **Site configuration**, pa **Environment variables** i dodajte `INDEXNOW_KEY` s istom vrijednošću. Ključ tako nije u kodu, a plugin ga čita tek u produkcijskom deployu.

## Korak 3: lokalni build plugin

Netlify build plugin ima događaje za svaku fazu builda. Za IndexNow su važna dva:

- **onPostBuild** se pokreće kad je build gotov, prije deploya. Tu izračunamo što se promijenilo.
- **onSuccess** se pokreće kad deploy uspije. Tek tada šaljemo, jer bi inače tražilica mogla doći na staru verziju stranice.

Kako plugin zna što se promijenilo? Za svaku stranicu iz sitemapa izračuna hash sadržaja unutar `<main>` i usporedi ga s hashom iz prošlog builda, koji čuva u Netlifyjevom build cacheu. Navigacija, footer i nazivi CSS datoteka ne ulaze u usporedbu, pa promjena izbornika ne šalje cijeli web.

![Korak 2: netlify.toml i dvije funkcije plugina](/blog/indexnow-nakon-deploya/indexnow-korak-2-plugin.png)

U repozitoriju napravite mapu `plugins/indexnow` s tri datoteke.

`plugins/indexnow/manifest.yml`:

```yaml
name: indexnow-changed-pages
inputs:
  - name: host
```

`plugins/indexnow/package.json`:

```json
{ "type": "module" }
```

`plugins/indexnow/index.js`:

```js
// Netlify build plugin: after a successful production deploy, send only new, changed and removed pages to IndexNow.
// Key: env INDEXNOW_KEY (8-128 chars: a-z, A-Z, 0-9, -), key file at https://<host>/<key>.txt
// Changed = the text inside <main> differs from the previous build (hashes kept in Netlify's build cache).
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const CACHE_FILE = '.indexnow-hashes.json';
const SEND_FILE = '.indexnow-send.json';   // handed from onPostBuild to onSuccess

async function htmlFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name === 'index.html') out.push(p);
  }
  return out;
}

async function sitemapUrls(publishDir) {
  const urls = new Set();
  for (const f of await readdir(publishDir)) {
    if (!/^sitemap-\d+\.xml$/.test(f)) continue;
    const xml = await readFile(join(publishDir, f), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(m[1]);
  }
  return urls;
}

function urlOf(file, publishDir, host) {
  const path = file.slice(publishDir.length).replace(/index\.html$/, '').replaceAll('\\', '/');
  return `https://${host}${path.startsWith('/') ? path : '/' + path}`;
}

export const onPostBuild = async ({ constants, inputs, utils }) => {
  const dir = constants.PUBLISH_DIR;
  const host = inputs.host;
  const inSitemap = await sitemapUrls(dir);
  const now = {};
  for (const f of await htmlFiles(dir)) {
    const url = urlOf(f, dir, host);
    if (!inSitemap.has(url)) continue;               // only pages we want indexed
    const html = await readFile(f, 'utf8');
    const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0];
    now[url] = createHash('sha256').update(main).digest('hex').slice(0, 16);
  }
  const restored = await utils.cache.restore(CACHE_FILE);
  let toSend;
  const before = restored ? JSON.parse(await readFile(CACHE_FILE, 'utf8')) : null;
  if (!before) {
    toSend = Object.keys(now);                        // first run: everything once
  } else {
    const changed = Object.keys(now).filter((u) => now[u] !== before[u]);
    const removed = Object.keys(before).filter((u) => !(u in now));
    toSend = [...changed, ...removed];
  }
  await writeFile(SEND_FILE, JSON.stringify(toSend));
  await writeFile(CACHE_FILE, JSON.stringify(now));
  await utils.cache.save(CACHE_FILE);
  console.log(`IndexNow: ${toSend.length} of ${Object.keys(now).length} sitemap URLs new, changed or removed`);
};

export const onSuccess = async ({ inputs }) => {
  const key = process.env.INDEXNOW_KEY;
  const toSend = JSON.parse(await readFile(SEND_FILE, 'utf8').catch(() => '[]'));
  if (process.env.CONTEXT !== 'production' || !key || toSend.length === 0) {
    console.log(`IndexNow: nothing sent (context ${process.env.CONTEXT}, ${toSend.length} URLs)`);
    return;
  }
  for (let i = 0; i < toSend.length; i += 10000) {     // protocol limit: 10,000 URLs per POST
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: inputs.host, key, urlList: toSend.slice(i, i + 10000) }),
    });
    console.log(`IndexNow: HTTP ${res.status} for ${Math.min(10000, toSend.length - i)} URLs`);
  }
};
```

I u `netlify.toml`:

```toml
[[plugins]]
  package = "/plugins/indexnow"
  [plugins.inputs]
    host = "vasweb.hr"
```

Tri stvari koje plugin namjerno radi:

- **Samo URL-ovi iz sitemapa.** Stranice zahvale, noindex stranice i sve što ne želite u indeksu ne idu na IndexNow.
- **Obrisane stranice se šalju.** Dokumentacija traži prijavu i za obrisani sadržaj, da ga tražilica brže makne.
- **Prvi build šalje sve jednom.** Nema prošlog hasha, pa je sve "novo". IndexNow to dopušta za prvu prijavu i nakon migracije.

Ograničenje koje treba znati: ako build prođe, a deploy padne, ta razlika se ne pošalje. Sljedeća promjena iste stranice ide normalno.

## Korak 4: test bez slanja

Prije uključivanja plugin smo pokrenuli na buildu serprise.agency, s lažnim cacheom i bez ključa, pa ništa nije otišlo tražilicama:

![Korak 3: test na našem buildu, prvi put 67 URL-ova, zatim samo promijenjena stranica](/blog/indexnow-nakon-deploya/indexnow-korak-3-test.png)

- Prvi build: 67 od 67 URL-ova iz sitemapa označeno za slanje (nema cachea).
- Dva builda istog koda: 0 promjena. Hash je stabilan, nema lažnih promjena zbog builda.
- Ručno promijenjena jedna stranica: 1 URL za slanje.
- U kontekstu deploy previewa: ništa poslano.

## Korak 5: pravilo za Claude Code

Kad Claude Code piše i objavljuje sadržaj, dvije rečenice u `CLAUDE.md` sprječavaju dvostruko slanje i ručne pozive:

```text
IndexNow šalje Netlify plugin (plugins/indexnow) nakon uspješnog produkcijskog deploya.
Ne zovi IndexNow ručno; nakon objave samo provjeri u logu deploya red "IndexNow: HTTP 200".
```

Ako web nije na Netlifyju, pravilo okrenite: nakon deploya Claude šalje samo URL-ove koje je u tom zadatku dodao, promijenio ili obrisao, jednim POST zahtjevom:

```bash
curl -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d '{"host":"vasweb.hr","key":"'"$INDEXNOW_KEY"'","urlList":["https://vasweb.hr/blog/novi-clanak/"]}'
```

## Kodovi odgovora

![Kodovi odgovora IndexNowa i što znače](/blog/indexnow-nakon-deploya/indexnow-kodovi.png)

| Kod | Značenje | Što napraviti |
|---|---|---|
| 200 | URL-ovi primljeni | Ništa. |
| 202 | Primljeno, ključ se još provjerava | Pričekajte; provjerite da je datoteka s ključem javna. |
| 400 | Krivi format zahtjeva | Provjerite JSON i zaglavlje Content-Type. |
| 403 | Ključ nije valjan | Datoteke nema ili u njoj nije isti ključ. |
| 422 | URL-ovi ne pripadaju hostu ili ključ ne odgovara pravilima | Host u JSON-u i u URL-ovima mora biti isti, npr. s www ili bez. |
| 429 | Previše zahtjeva | Šaljete prečesto ili previše istih URL-ova. |

Odgovor 200 znači samo da je prijava primljena. FAQ IndexNowa navodi razloge zašto stranica ipak ne bude indeksirana: kvota crawla, tanak ili dupli sadržaj, 404, noindex i blokada u robots.txt-u.

## Korak 6: provjera u Bing Webmaster Toolsu

![Korak 4: izvještaj IndexNow u Bing Webmaster Toolsu](/blog/indexnow-nakon-deploya/indexnow-korak-4-bing.png)

1. Otvorite web u [Bing Webmaster Toolsu](https://www.bing.com/webmasters/).
2. Otvorite izvještaj **IndexNow** (IndexNow Insights).
3. Usporedite URL-ove sa svojim logom deploya. Moraju biti baš one stranice koje ste mijenjali.
4. Za URL koji nije indeksiran pogledajte razlog.

Prema Search Engine Landu, nova verzija izvještaja prikazuje zadnjih 1.000 poslanih URL-ova sa statusom indeksa i datumom prvog indeksiranja. Ako izvještaj ostane prazan, prvo provjerite log deploya: tamo mora pisati `IndexNow: HTTP 200 for N URLs`.

Ako Bing Webmaster Tools još nije spojen s Claude Codeom, postupak je u našem vodiču [Kako spojiti Claude Code s Bing Webmaster Toolsom](/blog/claude-code-bing-webmaster-tools/).

## Najčešće greške

- **Slanje cijelog sitemapa nakon svakog deploya.** Brzo dovodi do 429, a ne ubrzava ništa.
- **Slanje prije nego što je deploy gotov.** Tražilica dođe na staru verziju. Zato `onSuccess`, a ne `onPostBuild`.
- **Host s www, a URL-ovi bez www.** Odgovor 422.
- **Ključ u repozitoriju.** Ključ nije lozinka, ali bolje ga je držati u varijabli okruženja.
- **Očekivanje da IndexNow ubrzava Google.** Ne ubrzava. Za Google ostaju sitemap, interni linkovi i Search Console.
