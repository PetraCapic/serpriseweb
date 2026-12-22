// Ponuda uz članak: kratka poveznica na početku i poziv na dnu, prema temi članka.
// Članak koji nije na popisu dobiva zadanu ponudu svog jezika.
export type Ponuda = {
  /** Oznaka za mjerenje klikova. */
  id: string;
  href: string;
  /** Rečenica ispod naslova i tekst poveznice u njoj. */
  lead: string;
  link: string;
  title: string;
  text: string;
  button: string;
};

const portali: Ponuda = {
  id: 'portali',
  href: '/portali/',
  lead: 'Tražite portal za svoju objavu?',
  link: 'Popis 335 hrvatskih portala s prometom i temama',
  title: 'Odaberite portale za svoju objavu',
  text: 'Na popisu je 335 hrvatskih portala s prometom, DR-om i temama. Označite one koji vas zanimaju i pošaljite upit, a mi vam šaljemo ponudu i prijedlog teme.',
  button: 'Otvori popis portala',
};
const vodic: Ponuda = {
  id: 'vodic',
  href: '/vodic-llm-vidljivost/',
  lead: 'Želite cijeli postupak na jednom mjestu?',
  link: 'Besplatni PDF vodič: kampanja za AI vidljivost u 9 koraka',
  title: 'Cijela AI kampanja u jednom vodiču',
  text: 'Besplatni PDF od 33 stranice: pitanja i ključne riječi, analiza konkurenata, imenici, objave na portalima, praćenje i mjerenje. Klik po klik, za hrvatsko tržište.',
  button: 'Preuzmi besplatni vodič',
};
const kviz: Ponuda = {
  id: 'kviz',
  href: '/blog/llm-vidljivost/#kviz',
  lead: 'Zna li ChatGPT za vašu firmu?',
  link: 'Kviz od 10 pitanja, traje 2 minute',
  title: 'Koliko je vaš web spreman za AI odgovore?',
  text: 'Deset pitanja s da ili ne. Dobit ćete ocjenu i tri sljedeća koraka za svoj web.',
  button: 'Riješi kviz',
};
const publishers: Ponuda = {
  id: 'publishers',
  href: '/en/publishers/',
  lead: 'Looking for real sites to be published on?',
  link: 'Browse our publishers by country',
  title: 'Pick the sites you want to be on',
  text: 'Publishers in the UK, US, Germany, other EU markets and Croatia, with DR and organic traffic. Tick the ones you like and we reply with rates and topic ideas.',
  button: 'Browse publishers',
};
const agencies: Ponuda = {
  id: 'white-label',
  href: '/en/white-label-link-building/',
  lead: 'Doing this for clients?',
  link: 'We build links and digital PR under your agency’s name',
  title: 'Your clients, our link building',
  text: 'White-label link building and digital PR for SEO agencies: 15,000+ publishers, unbranded reports and agency rates. You keep the client relationship and the margin.',
  button: 'See how it works for agencies',
};
const llmVisibility: Ponuda = {
  id: 'llm-visibility',
  href: '/en/llm-visibility/',
  lead: 'Want this done for you or your clients?',
  link: 'How we get brands into AI answers',
  title: 'Get your brand into AI answers',
  text: 'We measure how ChatGPT, Gemini, Perplexity and Google AI Overviews mention you, find the sources they rely on, and earn mentions there. For brands and for agencies’ clients.',
  button: 'See the LLM visibility service',
};

const PO_CLANKU: Record<string, Ponuda> = Object.fromEntries(
  (
    [
      [portali, [
        'portali-za-pr-objave', 'ai-vidljivost-hrvatskih-portala', 'digitalni-pr-ai-vidljivost', 'provjera-emaila-novinara',
        'write-for-us-link-building', 'expired-domene-link-building', 'advent-hrvatska-2026-istrazivanje',
      ]],
      [vodic, [
        'llm-vidljivost', 'provjera-ai-vidljivosti', 'chatgpt-citati-hrvatska', 'chatgpt-pretrage', 'chatgpt-business-hub-vodic',
        'case-study-ai-vidljivost-osmrtnice', 'ga4-ai-kanal', 'ai-sadrzaj-seo-eksperiment',
      ]],
      [publishers, [
        'croatian-news-sites-for-pr', 'digital-pr-ai-visibility', 'verify-journalist-email', 'write-for-us-guest-posts',
        'expired-domains-backlink-building',
      ]],
      [llmVisibility, [
        'llm-visibility', 'ai-visibility-check', 'chatgpt-citations-croatia', 'chatgpt-searches', 'chatgpt-business-hub-guide',
        'ai-visibility-case-study-obituaries', 'ga4-ai-channel', 'ai-content-seo-experiment',
      ]],
    ] as [Ponuda, string[]][]
  ).flatMap(([ponuda, clanci]) => clanci.map((id) => [id, ponuda])),
);

export const ponudaZaClanak = (id: string, lang: 'hr' | 'en'): Ponuda =>
  PO_CLANKU[id] ?? (lang === 'en' ? agencies : kviz);
