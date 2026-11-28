---
title: "Kako spojiti Claude Code s Google Tag Managerom, korak po korak"
description: "Claude mijenja kod i oznake u Tag Manageru u istom zadatku. Točni klikovi, razine ovlasti, tok API-ja do objave, kvote i tablica najčešćih grešaka."
date: 2026-11-01
updated: 2026-11-28
translation: claude-code-google-tag-manager-en
image: /blog/claude-code-google-tag-manager/naslovna.png
imageAlt: "Vodič: kako spojiti Claude Code s Google Tag Managerom"
faq:
  - q: "Koju ovlast u Tag Manageru dati Claudeu?"
    a: "Read ako samo čita postavke, Edit ako priprema promjene u radnom prostoru, Approve ako smije napraviti verziju, a Publish samo ako smije i objaviti. Za početak preporučujemo Approve: Claude priprema verziju, a vi je objavite nakon pregleda."
  - q: "Postoji li službeni Tag Manager MCP server?"
    a: "Google ga nije objavio. Postoji MCP server tvrtke Stape (otvoreni kod), a Claude Code može raditi i izravno s Tag Manager API-jem preko servisnog računa, kako opisujemo u ovom vodiču."
  - q: "Zašto Tag Manager API vraća grešku 403 kad Claude radi puno promjena?"
    a: "API dopušta 10.000 zahtjeva dnevno, ali samo 0,25 zahtjeva u sekundi po projektu, odnosno jedan zahtjev svake četiri sekunde. Claude mora raditi pauze između poziva ili grupirati promjene."
sources:
  - name: "Tag Manager API: ograničenja i kvote"
    url: "https://developers.google.com/tag-platform/tag-manager/api/v2/limits-quotas"
  - name: "Tag Manager API: autorizacija i opsezi"
    url: "https://developers.google.com/tag-platform/tag-manager/api/v2/authorization"
  - name: "Tag Manager Help: korisnici i ovlasti"
    url: "https://support.google.com/tagmanager/answer/6107011?hl=en"
  - name: "Tag Manager Help: radni prostori"
    url: "https://support.google.com/tagmanager/answer/7059647?hl=en"
  - name: "Tag Manager API: create_version"
    url: "https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.workspaces/create_version"
  - name: "Tag Manager API: publish"
    url: "https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.versions/publish"
  - name: "Tag Manager Help: Preview i Tag Assistant"
    url: "https://support.google.com/tagmanager/answer/10039345?hl=en"
howto:
  name: "Kako spojiti Claude Code s Google Tag Managerom"
  totalTime: "PT15M"
  steps:
    - "U Google Cloud projektu servisnog računa uključite Tag Manager API."
    - "U Tag Manageru otvorite Admin, User Management i dodajte e-mail servisnog računa."
    - "Za spremnik odaberite ovlast: Read, Edit, Approve ili Publish."
    - "U CLAUDE.md upišite ID računa i spremnika te pravila za objavu."
    - "Provjerite spajanje: zamolite Claudea da izlista oznake u spremniku."
---

Najčešći problem s praćenjem konverzija je raskorak između koda i Tag Managera. Programer promijeni formu, a oznaka u Tag Manageru i dalje čeka stari događaj. Kad Claude Code ima pristup i kodu i Tag Manageru, oboje mijenja u istom zadatku.

Ovo je treći od naših vodiča uz naš [case study o Claude Codeu na portalu za osmrtnice](/blog/claude-code-case-study-osmrtnice/). Servisni račun iz [vodiča za Search Console](/blog/claude-code-google-search-console/) koristite i ovdje.

## Što vam treba

- Ulogu **Administrator** na Tag Manager računu (samo administrator dodaje korisnike).
- Servisni račun iz [vodiča za Search Console](/blog/claude-code-google-search-console/) ili novi, napravljen na isti način.
- ID računa i spremnika. Vidite ih u adresi kad otvorite spremnik: `tagmanager.google.com/#/container/accounts/`**ID računa**`/containers/`**ID spremnika**.

## Korak 1: uključite Tag Manager API

1. Otvorite [console.cloud.google.com](https://console.cloud.google.com/) i provjerite da je odabran projekt u kojem je servisni račun.
2. ☰ → **APIs & Services** → **Library**.
3. Upišite **Tag Manager API** → **Enable**.

## Korak 2: dodajte servisni račun u Tag Manager

1. U Tag Manageru otvorite karticu **Admin**.
2. U stupcu računa kliknite **User Management**.
3. Gore desno **+** → **Add users**.
4. Upišite e-mail servisnog računa. Ovlast na razini računa ostavite **User** (ne Administrator).
5. Ispod, u **Container permissions**, uz svoj spremnik odaberite razinu i kliknite **Invite**.

![Korak 2: razine ovlasti u Tag Manageru i što svaka dopušta Claudeu](/blog/claude-code-google-tag-manager/gtm-korak-1-ovlasti.png)

| Ovlast | Što Claude smije |
|---|---|
| **Read** | Samo čitati oznake, okidače i varijable. |
| **Edit** | Mijenjati radni prostor, ali ne praviti verzije ni objavljivati. |
| **Approve** | Napraviti verziju, ali ne objaviti je. |
| **Publish** | Napraviti i objaviti verziju. |

Mi koristimo Publish, uz pravilo da Claude svaku verziju objavljuje s imenom i opisom i tek nakon što je promjena u kodu spojena. Za prvi mjesec preporučujemo **Approve**: Claude pripremi verziju, a vi je pogledate u Previewu i objavite sami.

## Korak 3: upišite pravila u CLAUDE.md

Tri rečenice u CLAUDE.md projekta štede puno objašnjavanja:

```text
Tag Manager: račun 6012345678, spremnik 187654321 (GTM-XXXXXXX).
Pristup preko Tag Manager API-ja sa servisnim računom iz GOOGLE_SA_KEY_B64.
Svaka verzija ima ime i opis; objava tek nakon spojenog PR-a i provjere u Previewu.
```

Provjera: pitajte "Izlistaj oznake i okidače u spremniku." Ako dobijete popis, spajanje radi.

## Korak 4: dogovorite kako se šalju događaji

Kod gura događaje u dataLayer, Tag Manager ih čita i šalje dalje u GA4, Metu i Google Ads. Na portalu za osmrtnice to izgleda ovako:

```js
window.dataLayer.push({ ecommerce: null });
window.dataLayer.push({
  event: 'begin_checkout',
  ecommerce: { currency: 'EUR', value: 39, items: [{ item_id: 'digitalni-memorijal' }] }
});
```

U Tag Manageru za svaki takav događaj postoji okidač "Custom Event" i oznaka koja ga šalje dalje. Za grupe događaja koristimo jedan okidač s regexom, pa novi događaj iz iste grupe ne traži novu oznaku.

![Tok događaja od dataLayer.push u kodu preko okidača u Tag Manageru do oznaka za GA4 i Google Ads, stvarni nazivi iz spremnika](/blog/claude-code-google-tag-manager/gtm-tok.png)

## Korak 5: kako Claude mijenja spremnik

Preko API-ja Claude radi isto što biste vi radili u sučelju:

1. napravi radni prostor (workspace),
2. doda ili promijeni oznake, okidače i varijable,
3. napravi verziju s imenom i opisom,
4. objavi je.

Od 16. listopada na portalu je tako objavljeno 9 verzija:

![Povijest verzija Tag Manager spremnika od v7 do v15 s datumima i opisima](/blog/claude-code-google-tag-manager/gtm-verzije.png)

Opisi su važni. Kad za mjesec dana netko pita zašto se konverzije razlikuju, u povijesti verzija piše što je promijenjeno i zašto.

### Tok preko API-ja, korak po korak

![Tok promjene preko Tag Manager API-ja: radni prostor, promjene, verzija, Preview i objava](/blog/claude-code-google-tag-manager/gtm-korak-2-api-tok.png)

1. **Radni prostor.** Besplatni Tag Manager dopušta najviše tri istovremena radna prostora (zadani i dva vlastita). Claude zato radi u jednom imenovanom prostoru, npr. "claude-checkout", a ne otvara novi za svaku sitnicu.
2. **Promjene.** Oznake, okidači i varijable mijenjaju se kao u sučelju, samo preko API-ja.
3. **Verzija.** Poziv `create_version` od radnog prostora napravi verziju i taj radni prostor obriše. Ime i opis upisuju se ovdje.
4. **Preview.** U Tag Manageru kliknite **Preview**; otvara se Tag Assistant (tagassistant.google.com) u kojem vidite koje su se oznake okinule na vašem webu.
5. **Objava.** Poziv `publish` na verziji. Traži ovlast Publish i opseg `tagmanager.publish`.

## Na što paziti

- **Dupli događaji.** Ako isti događaj šalje i kod i oznaka u Tag Manageru, brojat će se dvaput. Kod nas se to dogodilo s Meta StartMemorial: oznaku smo pauzirali, vratili jer je kampanja optimizirala na nju, pa opet pauzirali kad je kod počeo slati ispravan događaj.
- **Pregled prije objave.** Za veće promjene tražite od Claudea da napravi verziju bez objave, pa je pogledajte u Preview načinu.
- **Pristanak na kolačiće.** Oznake moraju poštovati pristanak. Kod nas kod ne gura događaje bez pristanka, pa Tag Manager ni nema što poslati.

## Ograničenja i najčešće greške

Tag Manager API ima dvije kvote po Google Cloud projektu: **10.000 zahtjeva dnevno** i **0,25 zahtjeva u sekundi**, odnosno jedan zahtjev svake četiri sekunde. Dnevna kvota se rijetko dosegne. Brzina se dosegne odmah ako Claude u petlji mijenja dvadeset oznaka, pa mu u CLAUDE.md napišite da između poziva čeka pet sekundi.

![Tablica najčešćih grešaka pri radu s Tag Manager API-jem i kako ih riješiti](/blog/claude-code-google-tag-manager/gtm-korak-3-greske.png)

| Greška | Uzrok i rješenje |
|---|---|
| 403 s porukom o kvoti (rate limit) | Više od jednog zahtjeva u četiri sekunde. Pauze između poziva. |
| 403 insufficient permissions | Servisni račun nema dovoljnu ovlast na spremniku (npr. Edit, a pokušava napraviti verziju). Podignite ovlast u User Management. |
| Tag Manager API has not been used in project … | API je uključen u drugom projektu. Ponovite korak 1 u projektu servisnog računa. |
| Greška pri izradi radnog prostora | Već postoje tri radna prostora. Objavite ili obrišite jedan. |

**Alternativa bez vlastitog koda:** Stape je objavio otvoreni MCP server za Tag Manager. Nije Googleov proizvod, pa prije spajanja pogledajte koje ovlasti traži.

## Sljedeći korak

Meta događaji idu i iz preglednika i sa servera. Kako to spojiti bez duplih konverzija, opisano je u [vodiču za Meta Pixel, Conversions API i Meta Ads](/blog/claude-code-meta-pixel-capi/).
