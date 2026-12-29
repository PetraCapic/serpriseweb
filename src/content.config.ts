import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Članci bloga: jedna .md datoteka po članku u src/content/blog/. Ime datoteke je URL (/blog/ime-datoteke/).
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // Kraći naslov za <title> i og:title kad je H1 predug (do ~50 znakova, dodaje se " | SERPRise").
    metaTitle: z.string().max(60).optional(),
    description: z.string().max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Jure Kljajić'),
    // Slika iz public/ (npr. /blog/ime-clanka/naslovna.png), koristi se za og:image i na vrhu članka.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // Ista slika s većim slovima za ekrane do 620 px (samo prikaz na vrhu članka, ne og:image).
    imageMobile: z.string().optional(),
    // Jedna rečenica ispod datuma, npr. kad je podatak u članku ispravljen ili zamijenjen.
    note: z.string().max(200).optional(),
    draft: z.boolean().default(false),
    // Članak s budućim datumom prikazuje se odmah (inače se pojavi tek u prvom buildu nakon datuma).
    showBeforeDate: z.boolean().default(false),
    // Kategorija bloga (zasad samo case study): popis /blog/case-study/, oznaka u članku i na naslovnici.
    category: z.enum(['case-study']).optional(),
    // Ključne brojke na vrhu članka (case study): 2 – 4 pločice, prva se prikazuje i na kartici na naslovnici.
    stats: z.array(z.object({ value: z.string(), label: z.string() })).max(4).optional(),
    // Vrijeme čitanja u minutama kad je tekst u komponenti, a ne u Markdownu (inače se računa iz teksta).
    minutes: z.number().int().positive().optional(),
    // Jezik članka. Engleski članci nisu na hrvatskom popisu /blog/, nego na /en/blog/.
    lang: z.enum(['hr', 'en']).default('hr'),
    // Vlastiti URL (npr. stari URL s WordPress weba koji ima promet i linkove), umjesto /blog/<ime-datoteke>/.
    path: z.string().regex(/^\/.+\/$/).optional(),
    // Ime datoteke istog članka na drugom jeziku (hreflang i prekidač HR/EN).
    translation: z.string().optional(),
    // Istraživanje s javnim podacima: dodaje Dataset schemu i linkove na CSV datoteke (iz public/).
    dataset: z
      .object({
        name: z.string(),
        description: z.string(),
        measured: z.coerce.date(),
        // Prvi dan mjerenja, kad je trajalo dulje (schema temporalCoverage kao raspon).
        measuredFrom: z.coerce.date().optional(),
        method: z.string(),
        license: z.string().url(),
        files: z.array(z.object({ name: z.string(), url: z.string() })),
        keywords: z.array(z.string()).default([]),
        // Zemlje koje podaci pokrivaju (schema spatialCoverage); zadano samo Hrvatska.
        places: z.array(z.string()).min(1).optional(),
      })
      .optional(),
    // Pillar/hub članci: teme (schema "about"), članci clustera (schema "hasPart", slugovi) i FAQ (FAQPage + vidljiv blok na dnu).
    about: z.array(z.object({ name: z.string(), sameAs: z.string().url().optional() })).optional(),
    hasPart: z.array(z.string()).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    // Izvori na dnu članka (vidljiv popis + schema "citation").
    sources: z.array(z.object({ name: z.string(), url: z.string().url() })).optional(),
    // Koraci za HowTo schemu (isti koraci moraju biti i vidljivi u članku).
    howto: z
      .object({
        name: z.string(),
        steps: z.array(z.string()),
        // Sidro vidljivog postupka u članku (HowToStep url) i trajanje u ISO 8601 (npr. PT45M).
        anchor: z.string().optional(),
        totalTime: z.string().optional(),
      })
      .optional(),
    // Bilješke "Što se promijenilo": osvježeni podaci (refresh) i ispravci grešaka (correction). Redoslijed upisa nije bitan.
    // before/after kao brojevi dobivaju izračunatu razliku, kao tekst se samo prikazuju.
    changes: z
      .array(
        z.strictObject({
          date: z.coerce.date(),
          kind: z.enum(['refresh', 'correction']),
          text: z.string().min(1),
          rows: z
            .array(
              z.strictObject({
                label: z.string().min(1),
                before: z.union([z.string().min(1), z.number()]),
                after: z.union([z.string().min(1), z.number()]),
              }),
            )
            .min(1)
            .optional(),
        }),
      )
      .min(1)
      .optional(),
  }).refine(
    // `updated` je datum na vrhu članka i dateModified u schemi, pa ne smije biti stariji od najnovije bilješke.
    ({ date, updated, changes }) => !changes || (updated && changes.every((c) => c.date >= date && c.date <= updated)),
    { path: ['changes'], message: 'Datum svake bilješke mora biti između `date` i `updated`.' },
  ),
});

export const collections = { blog };
