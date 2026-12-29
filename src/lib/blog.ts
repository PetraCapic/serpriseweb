import { getCollection } from 'astro:content';

// Objavljeni članci, najnoviji prvi. Članci s draft: true ili datumom u budućnosti se ne prikazuju,
// osim kad imaju showBeforeDate: true (vidljivi odmah, s budućim datumom).
// Zadano samo hrvatski članci (popis /blog/, izbornik, sitemap bloga); 'all' za sve jezike.
export const getPosts = async (lang: 'hr' | 'en' | 'all' = 'hr') =>
  (
    await getCollection(
      'blog',
      ({ data }) => !data.draft && (data.date <= new Date() || data.showBeforeDate) && (lang === 'all' || data.lang === lang),
    )
  ).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

type Post = Awaited<ReturnType<typeof getPosts>>[number];

// URL članka: vlastiti path iz frontmattera ili /blog/<ime-datoteke>/.
export const postUrl = (post: Post) => post.data.path ?? `/blog/${post.id}/`;

export const formatDate = (d: Date, lang: 'hr' | 'en' = 'hr') =>
  d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'hr-HR', { day: 'numeric', month: 'long', year: 'numeric' });

// Okvirno vrijeme čitanja (200 riječi u minuti).
export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
export const postMinutes = (post: Post) => post.data.minutes ?? readingTime(post.body);

// Kategorije bloga po jeziku: naziv, URL popisa i opis (stranice /blog/<kategorija>/ i /en/blog/<kategorija>/).
export const categories = {
  'case-study': {
    hr: {
      name: 'Case study',
      url: '/blog/case-study/',
      title: 'Case study: stvarni projekti, stvarne brojke',
      description: 'Case studyji SERPRise: što smo radili na webovima klijenata i vlastitim projektima, s brojkama iz Search Consolea, Ahrefsa i GA4 i s onim što nije išlo po planu.',
    },
    en: {
      name: 'Case studies',
      url: '/en/blog/case-study/',
      title: 'SEO case studies: real projects, real numbers',
      description: 'SERPRise case studies: what we did on client sites and our own projects, with numbers from Search Console, Ahrefs and GA4, including what did not go to plan.',
    },
  },
} as const;
export type Category = keyof typeof categories;
export const categoryList = (lang: 'hr' | 'en') => Object.values(categories).map((c) => c[lang]);
