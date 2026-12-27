---
title: "Google Search Console Regex: 54 Tested Filters to Copy"
description: "54 Google Search Console regex filters, tested in RE2: questions, prices, comparisons, brand typos, other languages and URLs. With a free tester."
date: 2026-12-27
updated: 2026-12-27
lang: en
path: /en/blog/google-search-console-regex/
translation: regex-google-search-console
image: /blog/google-search-console-regex/cover.png
imageAlt: "Cover image: the regex for café misses the query café paris, and the corrected version catches it"
about:
  - name: "Google Search Console"
    sameAs: "https://en.wikipedia.org/wiki/Google_Search_Console"
  - name: "Regular expression"
    sameAs: "https://en.wikipedia.org/wiki/Regular_expression"
howto:
  name: "How to add a regex filter in Google Search Console"
  anchor: "how-do-you-add-a-regex-filter-in-search-console"
  totalTime: PT5M
  steps:
    - "Open Performance, then Search results."
    - "Click + Add filter, then Query for searches or Page for URLs."
    - "Choose Custom (regex) in the dropdown."
    - "Pick Matches regex or Doesn't match regex and paste the regex."
    - "Click Apply and sort the table by impressions."
faq:
  - q: "Which regex syntax does Google Search Console use?"
    a: "RE2, Google's own syntax. It does not support lookahead or lookbehind, such as (?=...) and (?!...), or references such as \\1. To exclude something, choose Doesn't match regex."
  - q: "Is regex in Search Console case-sensitive?"
    a: "No. To make it case-sensitive, put (?-i) at the start of the regex."
  - q: "Why does \\b fail with accented letters?"
    a: "In RE2, \\b only recognises English letters, digits and the underscore. Letters such as é, ü and č do not count, so \\bcafé\\b misses café paris. Use (^|\\s)café(\\s|$) instead."
  - q: "Can regex show me queries from AI Mode and AI Overviews?"
    a: "Not individual ones. The generative AI report does not list queries, but since December 2026 Google has been gradually adding groups of similar AI queries to the Insights report. Long queries in the standard report resemble AI prompts, but they are not proof that they came from an AI tool."
  - q: "Why do I see queries in Search Console that look like AI prompts?"
    a: "Some come from tools that track visibility in AI answers. Seer Interactive found 138 of its own prompts in its Search Console, with about 28,000 impressions and 2 clicks in three months. Isolate them with the regex ^.{100,}$ and remove them from reports with Doesn't match regex."
  - q: "Why do filtered clicks add up to less than the total?"
    a: "Google leaves rare, anonymised queries out of the table. They are part of the total until you apply a query filter, and then they disappear."
  - q: "How many queries does Search Console show?"
    a: "The table and the export in the interface stop at 1,000 rows. The API returns up to 25,000 rows per request."
sources:
  - name: "Google Search Console Help: filters, regex and RE2 syntax"
    url: "https://support.google.com/webmasters/answer/17011165?hl=en"
  - name: "Google Search Central: new ways to filter data (7 April 2021)"
    url: "https://developers.google.com/search/blog/2021/04/performance-report-data-filtering"
  - name: "Google Search Central: regex examples and Doesn't match regex (2 June 2021)"
    url: "https://developers.google.com/search/blog/2021/06/regex-negative-match"
  - name: "Google Search Central: anonymised queries and data limits (19 October 2022)"
    url: "https://developers.google.com/search/blog/2022/10/performance-data-deep-dive"
  - name: "Google Search Central: generative AI report (December 2026)"
    url: "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights"
  - name: "Google Search Console Help: how AI Mode queries are counted"
    url: "https://support.google.com/webmasters/answer/7042828?hl=en"
  - name: "Seer Interactive: its own prompts in Search Console"
    url: "https://www.seerinteractive.com/insights/clis-with-google-search-console"
  - name: "Theory Road: prompt-like queries across 25 sites (29 October 2026)"
    url: "https://www.theoryroad.com/insights/ghost-prompts-ai-trackers-in-search-console"
  - name: "Google Search Central: built-in branded queries filter"
    url: "https://developers.google.com/search/blog/2025/11/search-console-branded-filter"
  - name: "Google Search Console API: includingRegex and excludingRegex"
    url: "https://developers.google.com/webmaster-tools/v1/searchanalytics/query"
  - name: "RE2: supported syntax"
    url: "https://code.googlesource.com/re2/+/refs/heads/main/doc/syntax.txt"
---

A regex filter in Google Search Console pulls out queries of the same kind in one line: questions, prices, comparisons or misspellings of your brand. Below are 54 filters to copy. We tested each one in RE2, the regex engine Search Console uses, against 197 made-up examples.

Most lists you will find assume your customers search in plain English. Paste `\bcafé\b` into the filter and it misses "café paris", because RE2 does not treat é as a letter. We work in Croatian, where this breaks many of the filters people share, so this list also covers other languages and comes with a tester and a builder.

## Eight filters to start with

If you have ten minutes, start here. Each name jumps to the regex with a copy button.

| Filter | What it shows |
|---|---|
| [Queries with 8 or more words](#rx-long-queries) | Queries that read like ChatGPT prompts |
| [All question words](#rx-questions) | Questions Google already shows you for, so check whether the page answers them |
| [Price](#rx-price) | People close to a decision |
| [Comparisons and alternatives](#rx-compare) | People choosing between two options |
| [Something is not working](#rx-problems) | Customers who do not know the name of your service yet |
| [Brand spellings (Google's example)](#rx-brand) | Non-brand traffic, with "Doesn't match regex" |
| [Any letter outside plain English](#rx-non-ascii) | Which other languages already find you |
| [Queries longer than 100 characters](#rx-prompts) | Long AI prompts that look like customers |

## Queries that may not come from a person

Seer Interactive, a US agency, checked its own Search Console and found 138 prompts from its AI tracking tool in there, word for word, listed as Google queries. [They produced about 28,000 impressions and only 2 clicks](https://www.seerinteractive.com/insights/clis-with-google-search-console) in three months. If competitors track prompts about you, theirs can land in your data too.

A second analysis, across 25 sites, found [647 rows of such queries with 1,965 impressions and exactly one click](https://www.theoryroad.com/insights/ghost-prompts-ai-trackers-in-search-console). Their share was small, about 0.3% of all impressions in October 2026, but it was growing. The author also says they cannot prove who sends them.

For you this means two things: CTR can drop although nothing is wrong with the page, and long questions on your list are not always questions from customers. To check your own data:

1. Apply the filter for [queries longer than 100 characters](#rx-prompts).
2. Sort by impressions and read them. Be suspicious of those that open with a role, such as "as a marketing manager at…", and have many impressions but no clicks.
3. For reports, remove them with the same regex and **Doesn't match regex**.

A long query is not proof. Google does not say who asked, and some people really do write like that.

## How do you add a regex filter in Search Console?

1. Open [Search Console](https://search.google.com/search-console), then **Performance** and **Search results**.
2. Click **+ Add filter**, then **Query** for searches or **Page** for URLs.
3. Choose **Custom (regex)** in the dropdown.
4. Pick **Matches regex** or **Doesn't match regex** and paste the regex.
5. Click **Apply** and sort the table by impressions.

![Diagram of the five steps: Performance, Add filter, Query or Page, Custom (regex), Apply](/blog/google-search-console-regex/steps.png)

Set two things before you read the table:

- **Date range.** The default is the last 3 months, and you can go back 16. For [seasonal queries](#rx-season) use all 16, otherwise last season is not there.
- **Average position.** Click that box above the chart to add a position column to the table. A query with many impressions and few clicks at position 6 needs a better title or answer. The same query at position 35 is barely seen by anyone, so the page has to get stronger first.

Once everything is set, bookmark the page. The filter and the date range are stored in the report's web address, so you do not have to build them again next time. Google does not document that format, so keep your regexes in a note as well.

Google's [help page](https://support.google.com/webmasters/answer/17011165?hl=en) lists three rules worth remembering. A regex can match anywhere in the query until you add `^` for the start and `$` for the end. It ignores upper and lower case. And it uses RE2 syntax, so some patterns copied from forums will not run.

### Eight symbols worth knowing

With these you can read a good part of the list and adapt it to your own business.

| Symbol | Means | Example | Catches | Skips |
|---|---|---|---|---|
| `\|` | or | `roof\|gutter` | gutter cleaning | window cleaning |
| `^` | start of the query | `^how` | how to fix a tap | find out how to fix a tap |
| `$` | end of the query | `cost$` | roof repair cost | cost of roof repair |
| `\b` | edge of an English word | `\bcost\b` | roof cost calculator | costa rica itinerary |
| `( )` | a group of options | `pric(e\|ing)` | crm pricing | priority mail |
| `?` | the character before it is optional | `colou?r` | color chart | collar size |
| `\S+` | one or more characters without a space | `^\S+$` | flooring | oak flooring |
| `\` | read the next character literally | `pricing\.pdf` | /pricing.pdf | /pricing-pdf/ |

The last one is easy to forget. A dot without a backslash means "any character", so in URLs write `\.` and `\?`.

## Test your regex

The tool starts with a regex that looks right and does not work. Replace it with `(^|\s)café(\s|$)` and watch the difference.

<div data-embed="rx-tester"></div>

### No regex yet? Build one from plain words

Type the words your business uses. The tool writes a regex with proper word edges and accented letters, and you can test it above.

<div data-embed="rx-gradi"></div>

## Six traps that make a filter lie

A regex can be valid and still catch the wrong queries. There is no error when that happens: you get a tidy table with some of the queries missing.

### 1. \b does not see accented letters

`\b` marks the edge of a word, but in RE2 it only works for English letters. When a word starts or ends with an accented letter, the filter misses it or catches the wrong word:

| Regex | Query | Caught? | Should it be? |
|---|---|---|---|
| `\bcafé\b` | café paris | no | yes |
| `\bcafé\b` | cafés | yes | no |
| `\böffnungszeiten\b` | öffnungszeiten ikea | no | yes |
| `\boù\b` | où acheter un canapé | no | yes |
| `(^\|\s)café(\s\|$)` | café paris | yes | yes |

The same goes for `\w`: `^\w+$` misses "café". Use `\S+` instead of `\w+`.

The corrected form has a limit too. It misses a word followed by punctuation, such as "what is a café?". If your queries contain question marks, end it with `([\s?!.,]|$)`.

![Output of the RE2 test: the regex with \b misses accented queries, the corrected one catches them](/blog/google-search-console-regex/re2-test.png)

### 2. (?!...) and (?=...) do not work

They appear in many guides, but RE2 rejects them. Type the word you want to exclude and choose **Doesn't match regex**. If you need both, such as questions without your brand, see [how to combine two conditions](#how-do-you-combine-two-conditions).

### 3. Quotes copied along with the regex

Some regexes on X are posted inside quotation marks. Paste them as they are and the filter looks for the quotes too, so it finds almost nothing.

### 4. ^/blog/ matches no page at all

The Page filter reads the full URL, starting with `https://`. Use `^https?://[^/]+/blog/`.

### 5. Spaces around | and one | too many

`(seo | sem | ppc)` looks for the spaces too, so it misses the query "seo". Write `(seo|sem|ppc)`.

Watch out for [Google's own help page](https://support.google.com/webmasters/answer/17011165?hl=en) too: its template has spaces around the `|` sign, so do not copy it literally.

A leftover sign is worse. `seo|sem|` matches every query, and with "Doesn't match regex" the table is empty. It happens easily when you swap in your own words.

### 6. Half a word inside another word

"Best" catches "asbestos", "vs" catches "tvs", "review" catches "preview" and "top" catches "laptop". That is why most regexes below have word boundaries.

### Empty table? Check in this order

1. **Paste the regex into the [tool above](#test-your-regex).** It tells you if the syntax is wrong or if quotes and spaces came along. A question mark without a backslash is a common mistake: `?utm` fails, `\?utm` works.
2. **Is it the right filter?** Query regexes go on Query, URL regexes go on Page. Check that "Doesn't match regex" is not still selected.
3. **Remove `^` and `$`.** The regex `^seo$` matches only the query "seo", not "seo tools".
4. **Extend the date range to 16 months** and remove country and device filters.
5. **Looking for [UTM tags](#rx-utm) or parameters?** Google assigns most of the data to a page's canonical URL. Zero rows does not mean nobody clicks those links.
6. **Looking for [HTTP URLs](#rx-http) or [subdomains](#rx-staging)?** You need a [Domain property](https://support.google.com/webmasters/answer/34592?hl=en). A URL-prefix property covers only addresses that start exactly as you typed them.

If the table is still empty, you probably have no such queries, or they are too rare for Google to show.

## The list: 54 regexes to copy

Each one comes with an explanation, one or two examples it catches and at least one it skips. The examples are made up. Swap in the words of your own industry before you use them.

<div data-embed="rx-filter"></div>

### Long and conversational queries

<div class="rx-group" data-g="ai" data-t="Long and conversational queries">
<div class="rx-item" id="rx-long-queries" data-g="ai"><p class="rx-name">Queries with 8 or more words</p><code class="rx-code">^(?:\S+\s+){7,}\S+$</code><p class="rx-why">Long queries carry conditions: budget, space, experience. People write to AI tools the same way, but a long query is not proof it came from AI. For 10 or more words, change 7 to 9. If queries with site: fill the list, use ^(?:[^\s:]+\s+){7,}[^\s:]+$ instead.</p><p class="rx-ex"><i><b>Catches:</b> <span>how do i choose a roofer for an old house</span><span>best crm for a small team without a salesperson</span></i><i><b>Skips:</b> <span>best crm for small teams</span></i></p><p class="rx-src">Source: <a href="https://www.linkedin.com/posts/jakezward_quick-seo-ai-search-hack-1-open-google-activity-7536776215173648384-8uk-" target="_blank" rel="noopener nofollow">LinkedIn</a></p></div>
<div class="rx-item" id="rx-prompts" data-g="ai"><p class="rx-name">Queries longer than 100 characters</p><code class="rx-code">^.{100,}$</code><p class="rx-why">Often these are prompts from tools that track AI visibility, not customers. Read them before you write an article for them, and remove them from reports with "Doesn't match regex".</p><p class="rx-ex"><i><b>Catches:</b> <span>as a marketing manager at a mid-sized dental clinic in leeds, which agencies should i shortlist for local seo in 2027</span></i><i><b>Skips:</b> <span>how much does a roof repair cost</span></i></p><p class="rx-src">Idea: <a href="https://www.theoryroad.com/insights/ghost-prompts-ai-trackers-in-search-console" target="_blank" rel="noopener nofollow">theoryroad.com</a></p></div>
<div class="rx-item" id="rx-four-words" data-g="ai"><p class="rx-name">Queries with 4 or more words</p><code class="rx-code">\S+(\s+\S+){3,}</code><p class="rx-why">A softer limit for smaller sites that barely get eight-word queries. Group them by topic and look for clusters that share one page.</p><p class="rx-ex"><i><b>Catches:</b> <span>best running shoes for women</span><span>laminate or parquet in kitchen</span></i><i><b>Skips:</b> <span>best running shoes</span></i></p><p class="rx-src">Source: <a href="https://seocrawl.ai/blog/google-search-console-regex" target="_blank" rel="noopener nofollow">seocrawl.ai</a></p></div>
<div class="rx-item" id="rx-one-word" data-g="ai"><p class="rx-name">One-word queries</p><code class="rx-code">^\S+$</code><p class="rx-why">Broad terms and your bare brand name. Use it for tracking, not for optimisation.</p><p class="rx-ex"><i><b>Catches:</b> <span>parquet</span><span>t-shirt</span></i><i><b>Skips:</b> <span>t shirt</span></i></p></div>
<div class="rx-item" id="rx-conversational" data-g="ai"><p class="rx-name">Conversational queries</p><code class="rx-code">\b(please|can you|could you|give me|show me|tell me|i want|i need|i have|i am|should i|do i need|is it worth|help me|walk me through)\b|^(what|how|why|is|does|can|will|would) (it|that|this|they)\b</code><p class="rx-why">Queries written as a sentence. Add a "who this is for, and who it is not for" paragraph to the page that shows up.</p><p class="rx-ex"><i><b>Catches:</b> <span>give me a list of quiet dishwashers</span><span>should i repair or replace my boiler</span></i><i><b>Skips:</b> <span>quiet dishwasher list</span></i></p><p class="rx-src">Source: <a href="https://x.com/iannuttall/status/2128841503653216735" target="_blank" rel="noopener nofollow">X</a></p></div>
<div class="rx-item" id="rx-ai-mode" data-g="ai"><p class="rx-name">Short AI Mode follow-ups</p><code class="rx-code">^(yes|yeah|ok|okay|sure|no|thanks)(,? (please|thanks|pricing|go on))?$|^(tell me more|show me more|go on|continue)$</code><p class="rx-why">Google counts a follow-up in AI Mode as a new query, so "yes please" can appear in your report. Open the Pages tab to see which page was part of the conversation.</p><p class="rx-ex"><i><b>Catches:</b> <span>yes please</span><span>tell me more</span></i><i><b>Skips:</b> <span>yes bank login</span></i></p><p class="rx-src">Idea: <a href="https://www.practicalecommerce.com/filter-ai-mode-prompts-in-search-console" target="_blank" rel="noopener nofollow">practicalecommerce.com</a></p></div>
</div>

### Questions

<div class="rx-group" data-g="questions" data-t="Questions">
<div class="rx-item" id="rx-questions" data-g="questions"><p class="rx-name">All question words</p><code class="rx-code">^(who|what|when|where|why|how|which|can|could|should|would|will|do|does|did|is|are|was|were|has|have)([\s'’-]|$)</code><p class="rx-why">Take a question with many impressions and few clicks, add it as a subheading and answer it in the first two sentences. It also catches "can opener" and "will smith", so skim the result.</p><p class="rx-ex"><i><b>Catches:</b> <span>how long does a boiler last</span><span>is a heat pump worth it</span></i><i><b>Skips:</b> <span>boiler lifespan</span></i></p><p class="rx-src">Idea: <a href="https://www.linkedin.com/posts/jakezward_my-seo-hack-yesterday-was-seen-by-170k-people-activity-7534241271616323584-acjs" target="_blank" rel="noopener nofollow">LinkedIn</a></p></div>
<div class="rx-item" id="rx-yes-no" data-g="questions"><p class="rx-name">Yes or no questions</p><code class="rx-code">^(is|are|can|do|does|did|should|will|would|has|have)\s</code><p class="rx-why">Start the answer with yes, no or what it depends on. Everything else comes second.</p><p class="rx-ex"><i><b>Catches:</b> <span>is a heat pump worth it</span><span>can dogs eat apples</span></i><i><b>Skips:</b> <span>how to paint a wall</span><span>island hopping greece</span></i></p></div>
<div class="rx-item" id="rx-number-questions" data-g="questions"><p class="rx-name">Questions that want a number</p><code class="rx-code">\bhow (much|many|long|often|far|big|old|fast|tall)\b</code><p class="rx-why">The reader wants a price, a duration or a quantity. Put the range and what changes it at the top, ideally in a small table.</p><p class="rx-ex"><i><b>Catches:</b> <span>how long does epoxy take to dry</span><span>how much does a roof cost</span></i><i><b>Skips:</b> <span>how to paint a wall</span></i></p></div>
</div>

### Price, buying and hiring

<div class="rx-group" data-g="price" data-t="Price, buying and hiring">
<div class="rx-item" id="rx-price" data-g="price"><p class="rx-name">Price</p><code class="rx-code">\b(pric(e|es|ing)|costs?|cheap(er|est)?|how much (is|are|do|does|for|to)|quotes?|fees?)\b</code><p class="rx-why">Whole words, because "cost" without boundaries also catches "costa rica" and "price" catches "priceless". It still lets in "love quotes" and "fisher price", so skim the result.</p><p class="rx-ex"><i><b>Catches:</b> <span>roof repair cost per square meter</span><span>cheapest way to ship a sofa</span></i><i><b>Skips:</b> <span>costa rica itinerary</span><span>priceless movie cast</span></i></p></div>
<div class="rx-item" id="rx-buy" data-g="price"><p class="rx-name">Buying intent</p><code class="rx-code">\b(buy|order|purchase|for sale|in stock|delivery)\b</code><p class="rx-why">Google's own buy|purchase|order example with word boundaries, so it skips "border" and "recorder". These queries should land on a product or category. "Order" also catches "harry potter books in order"; if that floods your list, remove it.</p><p class="rx-ex"><i><b>Catches:</b> <span>buy oak flooring online</span><span>used vans for sale</span></i><i><b>Skips:</b> <span>border collie puppies</span></i></p><p class="rx-src">Idea: <a href="https://developers.google.com/search/blog/2021/06/regex-negative-match" target="_blank" rel="noopener nofollow">Google</a></p></div>
<div class="rx-item" id="rx-hire" data-g="price"><p class="rx-name">Looking for a provider</p><code class="rx-code">\b(agency|agencies|company|companies|contractors?|consultants?|freelancers?|services?|hire|hiring)\b</code><p class="rx-why">Most people here want someone to do the job, but "how to start a company" matches too. Add your own trade, such as plumber or roofer. If a blog post shows up instead of your service page, strengthen the internal links to the service.</p><p class="rx-ex"><i><b>Catches:</b> <span>roofing company leeds</span><span>hire a link building agency</span></i><i><b>Skips:</b> <span>how to repair a roof</span></i></p></div>
<div class="rx-item" id="rx-deals" data-g="price"><p class="rx-name">Discounts and deals</p><code class="rx-code">\b(discounts?|coupons?|promo codes?|vouchers?|deals?|black friday)\b</code><p class="rx-why">Keep one permanent deals page and update it, instead of a new page for every campaign.</p><p class="rx-ex"><i><b>Catches:</b> <span>mattress discount</span><span>black friday dishwasher</span></i><i><b>Skips:</b> <span>ideal kitchen height</span></i></p></div>
</div>

### Comparisons, reviews and "best"

<div class="rx-group" data-g="compare" data-t="Comparisons, reviews and &quot;best&quot;">
<div class="rx-item" id="rx-compare" data-g="compare"><p class="rx-name">Comparisons and alternatives</p><code class="rx-code">\b(vs|versus|compare[sd]?|comparing|comparisons?|alternatives?|competitors?|instead of|replacements?|better than|differences? between|switch(ing)? (from|to)|substitutes?|similar to|equivalent to)\b</code><p class="rx-why">Shared on X as a filter for prices and reviews too, but those words are not in it. For comparisons it is good, but "replacement" also catches "roof replacement cost". If you replace things for a living, delete replacements? from the list.</p><p class="rx-ex"><i><b>Catches:</b> <span>hubspot vs salesforce</span><span>alternatives to google sheets</span></i><i><b>Skips:</b> <span>crm pricing</span></i></p><p class="rx-src">Source: <a href="https://x.com/edwardeachday/status/2129986878451466507" target="_blank" rel="noopener nofollow">X</a></p></div>
<div class="rx-item" id="rx-best" data-g="compare"><p class="rx-name">Best and top lists</p><code class="rx-code">\b(best|top \d+|top rated|worth it)\b</code><p class="rx-why">"Best" without boundaries catches "asbestos" and "top" catches "laptop". Check who is on the lists that rank and see if you can get onto one before you write your own.</p><p class="rx-ex"><i><b>Catches:</b> <span>best robot vacuum for pet hair</span><span>top 10 crm tools</span></i><i><b>Skips:</b> <span>asbestos removal cost</span><span>laptop stand</span></i></p></div>
</div>

### Problems and complaints

<div class="rx-group" data-g="problems" data-t="Problems and complaints">
<div class="rx-item" id="rx-problems" data-g="problems"><p class="rx-name">Something is not working</p><code class="rx-code">\b(not working|doesn.?t work|won.?t|broken|errors?|problems?|issues?|stuck|fix(ing)?)\b</code><p class="rx-why">People describe the fault before they know the name of the service. The dot and question mark replace the apostrophe, so all three spellings match. "Fixed" is left out because it catches "fixed rate mortgage".</p><p class="rx-ex"><i><b>Catches:</b> <span>dishwasher error e24</span><span>printer won&#x27;t connect to wifi</span></i><i><b>Skips:</b> <span>fixture list 2026</span></i></p></div>
<div class="rx-item" id="rx-cancel" data-g="problems"><p class="rx-name">Cancelling and leaving</p><code class="rx-code">\b(cancel(l?ing|l?ed|lation)?|refunds?|unsubscribe|switch(ing)? from|delete (my )?account|complaints?|scams?)\b</code><p class="rx-why">With your brand: fix your cancellation page. With someone else's: consider a switching guide.</p><p class="rx-ex"><i><b>Catches:</b> <span>how to cancel gym membership</span><span>switch from quickbooks</span></i><i><b>Skips:</b> <span>cancer awareness month</span></i></p></div>
</div>

### Brand

First check whether Search Console offers you the [built-in filter for branded and non-branded queries](https://developers.google.com/search/blog/2025/11/search-console-branded-filter). Google recognises misspellings and your product names by itself, although it can get some queries wrong. Sites with few impressions do not get the filter, and neither do properties for a single folder or subdomain.

You need the regex if the filter is missing, or if you track the numbers over time. Google [refined the classification](https://support.google.com/webmasters/answer/6211453?hl=en) on 5 December 2026, so branded traffic can drop from that day for that reason alone. Your own regex stays the same until you change it.

<div class="rx-group" data-g="brand" data-t="Brand">
<div class="rx-item" id="rx-brand" data-g="brand"><p class="rx-name">Brand spellings (Google&#x27;s example)</p><code class="rx-code">willow tree|wilow tree|willowtree|willowtee</code><p class="rx-why">Swap in your own name. The same regex with "Doesn't match regex" gives you non-brand queries. If your name is short or an everyday word, add edges: (^|\s)name(\s|$).</p><p class="rx-ex"><i><b>Catches:</b> <span>willow tree opening hours</span><span>wilow tree</span></i><i><b>Skips:</b> <span>pine tree nursery</span></i></p><p class="rx-src">Source: <a href="https://developers.google.com/search/blog/2021/06/regex-negative-match" target="_blank" rel="noopener nofollow">Google</a></p></div>
<div class="rx-item" id="rx-brand-typos" data-g="brand"><p class="rx-name">Brand typos in short form</p><code class="rx-code">modr[oi]?[ -]?l?ist|mordolist</code><p class="rx-why">A question mark means the character may be missing. Export your queries first and see how people really misspell you. "Modrolist" is a made-up brand.</p><p class="rx-ex"><i><b>Catches:</b> <span>modro list contact</span><span>mordolist</span></i><i><b>Skips:</b> <span>modern art list</span></i></p></div>
<div class="rx-item" id="rx-brand-navigation" data-g="brand"><p class="rx-name">Brand navigation</p><code class="rx-code">modrolist.*(login|sign in|contact|phone|address|opening hours)|(login|sign in|contact|phone|address|opening hours).*modrolist</code><p class="rx-why">Existing customers looking for a login or a phone number. That is not new interest in the brand, so keep it out of growth reports.</p><p class="rx-ex"><i><b>Catches:</b> <span>modrolist login</span><span>modrolist london opening hours</span></i><i><b>Skips:</b> <span>modrolist reviews</span></i></p></div>
<div class="rx-item" id="rx-brand-reputation" data-g="brand"><p class="rx-name">Brand reputation</p><code class="rx-code">modrolist.*\b(reviews?|scam|legit|complaints?)|\b(reviews?|scam|legit|complaints?).*modrolist</code><p class="rx-why">People checking whether they can trust you before they buy. Search these by hand and look at page one.</p><p class="rx-ex"><i><b>Catches:</b> <span>modrolist reviews</span><span>modrolist complaints</span></i><i><b>Skips:</b> <span>modrolist login</span></i></p></div>
<div class="rx-item" id="rx-models" data-g="brand"><p class="rx-name">Model numbers and product codes</p><code class="rx-code">\b([a-z]+-?\d+|\d+-?[a-z]+)\w*\b</code><p class="rx-why">A word that mixes letters and digits is usually a model. It also catches "24h", so skim the result.</p><p class="rx-ex"><i><b>Catches:</b> <span>sony wh-1000xm5 case</span><span>bosch gsr12v charger</span></i><i><b>Skips:</b> <span>samsung tv price</span></i></p><p class="rx-src">Idea: <a href="https://getbutterfly.com/regular-expressions-regex-in-google-search-console/" target="_blank" rel="noopener nofollow">getbutterfly.com</a></p></div>
</div>

### Local and seasonal

<div class="rx-group" data-g="local" data-t="Local and seasonal">
<div class="rx-item" id="rx-near-me" data-g="local"><p class="rx-name">Near me</p><code class="rx-code">\b(near (me|by)|nearby|nearest|closest|open now|in my area)\b</code><p class="rx-why">Compare mobile with desktop, then check opening hours and category in your Google Business Profile.</p><p class="rx-ex"><i><b>Catches:</b> <span>pizza near me</span><span>closest pharmacy open now</span></i><i><b>Skips:</b> <span>linear algebra course</span></i></p><p class="rx-src">Idea: <a href="https://www.brightlocal.com/learn/advanced-google-search-console-local/" target="_blank" rel="noopener nofollow">brightlocal.com</a></p></div>
<div class="rx-item" id="rx-market" data-g="local"><p class="rx-name">One market, searched from abroad</p><code class="rx-code">\b(croatian?|zagreb|dubrovnik|istria|dalmatia|adriatic)\b</code><p class="rx-why">Example for Croatia: replace the names with your market, then use the Country filter to select the countries your customers live in. You can only select countries there, not exclude one.</p><p class="rx-ex"><i><b>Catches:</b> <span>pr agency croatia</span><span>moving company zagreb english speaking</span></i><i><b>Skips:</b> <span>pr agency slovenia</span></i></p></div>
<div class="rx-item" id="rx-season" data-g="local"><p class="rx-name">Holidays and season</p><code class="rx-code">\b(christmas|xmas|easter|black friday|halloween|valentine.?s?|new year.?s?|summer holidays?)\b</code><p class="rx-why">Note the week impressions started to climb last year and update the page before that.</p><p class="rx-ex"><i><b>Catches:</b> <span>christmas gifts for colleagues</span><span>new years eve zadar</span></i><i><b>Skips:</b> <span>northeastern university</span></i></p></div>
<div class="rx-item" id="rx-year" data-g="local"><p class="rx-name">This year and next</p><code class="rx-code">\b202[67]\b</code><p class="rx-why">Update the facts first, then the year in the title. Change the digits in the regex every year.</p><p class="rx-ex"><i><b>Catches:</b> <span>best crm 2026</span><span>minimum wage 2027</span></i><i><b>Skips:</b> <span>best crm 2024</span></i></p></div>
<div class="rx-item" id="rx-old-years" data-g="local"><p class="rx-name">Old years in the query</p><code class="rx-code">\b20(1\d|2[0-5])\b</code><p class="rx-why">If a page still has an old year in the title, refresh it on the same URL.</p><p class="rx-ex"><i><b>Catches:</b> <span>best laptops 2023</span><span>tax rates 2024</span></i><i><b>Skips:</b> <span>minimum wage 2027</span></i></p></div>
</div>

### Other languages and scripts

<div class="rx-group" data-g="languages" data-t="Other languages and scripts">
<div class="rx-item" id="rx-non-ascii" data-g="languages"><p class="rx-name">Any letter outside plain English</p><code class="rx-code">[^\x00-\x7F]</code><p class="rx-why">Catches é, ü, ñ, č and every other script, plus curly quotes and emoji. A fast way to see which languages find you.</p><p class="rx-ex"><i><b>Catches:</b> <span>café paris</span><span>öffnungszeiten ikea</span></i><i><b>Skips:</b> <span>cafe paris</span></i></p></div>
<div class="rx-item" id="rx-german-questions" data-g="languages"><p class="rx-name">German questions</p><code class="rx-code">^(wer|wen|wem|was|wann|wo|warum|wieso|weshalb|wie|wieviel|welche[rsmn]?|woher|wohin|wof[üu]r|wozu)(\s|$)</code><p class="rx-why">Ends with a space or the end of the query instead of \b. "Was" also starts English questions, so add a Country filter for Germany, Austria and Switzerland.</p><p class="rx-ex"><i><b>Catches:</b> <span>wie lange hält ein dach</span><span>welche farbe passt zu eiche</span></i><i><b>Skips:</b> <span>wiener schnitzel rezept</span></i></p></div>
<div class="rx-item" id="rx-german-price" data-g="languages"><p class="rx-name">German price and buying</p><code class="rx-code">(^|\s)(\S*(kosten|preise?|angebote?)|preis\S*|kostet|\S*g(ü|ue)nstig\S*|billig\S*|kaufen)(\s|$)</code><p class="rx-why">German joins words together, so \S* in front also catches "dachreparaturkosten" and "strompreise". It lets in "nobelpreis" too.</p><p class="rx-ex"><i><b>Catches:</b> <span>dachreparatur kosten</span><span>günstige ferienwohnung istrien</span></i><i><b>Skips:</b> <span>kostenlos parken zagreb</span></i></p></div>
<div class="rx-item" id="rx-french-questions" data-g="languages"><p class="rx-name">French questions</p><code class="rx-code">^(qui|que|quoi|quand|o[uù]|comment|pourquoi|combien|quel(le)?s?|qu.est[- ]ce \S+|est[- ]ce \S+|c.est quoi)(\s|$)</code><p class="rx-why">"où" ends in an accented letter, which is exactly where \b fails. The dot in qu.est matches both kinds of apostrophe.</p><p class="rx-ex"><i><b>Catches:</b> <span>où acheter un canapé</span><span>combien coûte un toit</span></i><i><b>Skips:</b> <span>quiche lorraine</span></i></p></div>
<div class="rx-item" id="rx-french-price" data-g="languages"><p class="rx-name">French price and buying</p><code class="rx-code">(^|\s)(prix|tarifs?|devis|pas ch[eè]re?s?|co[uû]t(s|e|ent)?|acheter)(\s|$)</code><p class="rx-why">"Devis" is a request for a quote: treat it as a lead. "Prix" also means prize, so "grand prix" gets in.</p><p class="rx-ex"><i><b>Catches:</b> <span>prix rénovation toiture</span><span>devis plombier paris</span></i><i><b>Skips:</b> <span>couteau de cuisine</span></i></p></div>
<div class="rx-item" id="rx-spanish-questions" data-g="languages"><p class="rx-name">Spanish questions</p><code class="rx-code">^¿?((a|de|en|para|por) )?(qu[eé]|c[oó]mo|cu[aá]ndo|d[oó]nde|cu[aá]nt[oa]s?|cu[aá]l(es)?|qui[eé]n(es)?)(\s|$)</code><p class="rx-why">Works with and without accents. "Como" is also Portuguese and "que" is also French, so add a Country filter.</p><p class="rx-ex"><i><b>Catches:</b> <span>cuánto cuesta un tejado</span><span>donde comprar muebles</span></i><i><b>Skips:</b> <span>quesadilla receta</span></i></p></div>
<div class="rx-item" id="rx-spanish-price" data-g="languages"><p class="rx-name">Spanish price and buying</p><code class="rx-code">(^|\s)(precios?|cuestan?|costes?|costos?|barat[oa]s?|presupuestos?|comprar|ofertas?)(\s|$)</code><p class="rx-why">"Presupuesto" means both budget and quote, and "ofertas" also catches job ads ("ofertas de empleo"), so read the queries first.</p><p class="rx-ex"><i><b>Catches:</b> <span>precio reforma baño</span><span>comprar bicicleta</span></i><i><b>Skips:</b> <span>preciosa canción</span></i></p></div>
<div class="rx-item" id="rx-italian-price" data-g="languages"><p class="rx-name">Italian price and buying</p><code class="rx-code">(^|\s)(prezz[oi]|costa(no)?|cost[oi]|preventiv[oi]|economic(o|a|i|he)|comprare)(\s|$)</code><p class="rx-why">"Costa" also catches Costa Rica and Costa Smeralda, and "economico" catches "sviluppo economico" (economic development).</p><p class="rx-ex"><i><b>Catches:</b> <span>quanto costa un tetto</span><span>preventivo idraulico roma</span></i><i><b>Skips:</b> <span>economista famoso</span></i></p></div>
<div class="rx-item" id="rx-cyrillic" data-g="languages"><p class="rx-name">Cyrillic queries</p><code class="rx-code">\p{Cyrillic}</code><p class="rx-why">Catches Russian, Ukrainian, Serbian and other languages in Cyrillic.</p><p class="rx-ex"><i><b>Catches:</b> <span>аренда квартиры сплит</span><span>отдых в хорватии с детьми</span></i><i><b>Skips:</b> <span>apartment rental split</span></i></p></div>
<div class="rx-item" id="rx-cjk" data-g="languages"><p class="rx-name">Chinese, Japanese and Korean characters</p><code class="rx-code">[\p{Han}\p{Hiragana}\p{Katakana}\p{Hangul}]</code><p class="rx-why">On a site without these languages, such queries can be a sign of hacked pages. Open the Pages tab and look for URLs you did not create.</p><p class="rx-ex"><i><b>Catches:</b> <span>クロアチア 旅行</span><span>크로아티아 여행</span></i><i><b>Skips:</b> <span>japanese restaurant zagreb</span></i></p></div>
</div>

### Cleaning the data

<div class="rx-group" data-g="cleaning" data-t="Cleaning the data">
<div class="rx-item" id="rx-operators" data-g="cleaning"><p class="rx-name">Search operators</p><code class="rx-code">(^|\s)-?(site|(all)?in(url|title|text|anchor)|filetype|related|cache):</code><p class="rx-why">site: and inurl: queries look more like tools than customers, and they distort CTR. Exclude them before you compare periods, but read them first: the words after site: show <a href="/en/blog/chatgpt-searches/">what AI tools look for on your site</a>.</p><p class="rx-ex"><i><b>Catches:</b> <span>site:example.com pricing</span><span>intitle:pricing crm</span></i><i><b>Skips:</b> <span>best site for recipes</span></i></p><p class="rx-src">Idea: <a href="https://contextbolt.com/blog/ai-search-prompts-search-console/" target="_blank" rel="noopener nofollow">contextbolt.com</a></p></div>
<div class="rx-item" id="rx-quotes" data-g="cleaning"><p class="rx-name">Quotes and excluded words</p><code class="rx-code">["“”„]|(^|\s)-\S</code><p class="rx-why">A sentence from your page in quotes can mean someone is checking for copied content.</p><p class="rx-ex"><i><b>Catches:</b> <span>&quot;digital pr&quot; agency</span><span>crm alternative -salesforce</span></i><i><b>Skips:</b> <span>t-shirt printing</span></i></p></div>
<div class="rx-item" id="rx-typed-urls" data-g="cleaning"><p class="rx-name">URLs typed into Google</p><code class="rx-code">^(https?:|www\.)|\S\.(com|net|org|eu|uk|de)(/|\s|$)</code><p class="rx-why">Navigation, not new interest. Add your own domain to the brand filter and the endings used in your market.</p><p class="rx-ex"><i><b>Catches:</b> <span>www.example.com</span><span>https://example.com/blog</span></i><i><b>Skips:</b> <span>how to register a domain</span></i></p></div>
<div class="rx-item" id="rx-spam" data-g="cleaning"><p class="rx-name">Spam words in queries or URLs</p><code class="rx-code">(^|[^a-z])(viagra|cialis|levitra|casinos?|porno?|payday)([^a-z]|$)</code><p class="rx-why">A quick check for a hacked site. Run it on Query and on Page. Unless you write about these topics, expect zero rows. Zero is not proof that the site is clean, so check Security issues too.</p><p class="rx-ex"><i><b>Catches:</b> <span>cialis online cheap</span><span>https://www.example.com/casino-bonus/</span></i><i><b>Skips:</b> <span>seo specialist salary</span></i></p><p class="rx-src">Idea: <a href="https://getbutterfly.com/regular-expressions-regex-in-google-search-console/" target="_blank" rel="noopener nofollow">getbutterfly.com</a></p></div>
</div>

### Page URLs (Page filter)

<div class="rx-group" data-g="pages" data-t="Page URLs (Page filter)">
<div class="rx-item" id="rx-folder" data-g="pages"><p class="rx-name">One folder</p><code class="rx-code">^https?://[^/]+/(blog|guides)/</code><p class="rx-why">The Page filter reads the full URL, so ^/blog/ matches nothing. Then open Queries to see what only the blog brings in.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/blog/</span><span>http://example.com/guides/paint/</span></i><i><b>Skips:</b> <span>https://www.example.com/services/blog-design/</span></i></p></div>
<div class="rx-item" id="rx-folder-ends" data-g="pages"><p class="rx-name">Folder and last level (Google&#x27;s example)</p><code class="rx-code">shoes/.*/green</code><p class="rx-why">The .* skips everything between the category and the attribute.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/shoes/acme/42/green</span></i><i><b>Skips:</b> <span>https://www.example.com/shoes/green</span></i></p><p class="rx-src">Source: <a href="https://developers.google.com/search/blog/2021/06/regex-negative-match" target="_blank" rel="noopener nofollow">Google</a></p></div>
<div class="rx-item" id="rx-utm" data-g="pages"><p class="rx-name">UTM tags in the URL</p><code class="rx-code">[?&amp;]utm_[a-z]+=</code><p class="rx-why">Traffic from tagged links, most often from a Google Business Profile.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/?utm_source=gbp&amp;utm_medium=organic</span></i><i><b>Skips:</b> <span>https://www.example.com/contact/?id=7</span></i></p><p class="rx-src">Idea: <a href="https://www.brightlocal.com/learn/advanced-google-search-console-local/" target="_blank" rel="noopener nofollow">brightlocal.com</a></p></div>
<div class="rx-item" id="rx-parameters" data-g="pages"><p class="rx-name">Filters, sorting and pagination</p><code class="rx-code">[?&amp;](page|paged|sort|orderby|filter[^=]*|color|size|q|s)=|/page/\d+/?$</code><p class="rx-why">URLs your site creates by itself. If they get impressions, check canonicals and internal links.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/trainers/?sort=price</span></i><i><b>Skips:</b> <span>https://www.example.com/trainers/</span></i></p></div>
<div class="rx-item" id="rx-deep" data-g="pages"><p class="rx-name">Deep pages (4 or more levels)</p><code class="rx-code">^https?://[^/]+(/[^/?#]+){4,}</code><p class="rx-why">Counts levels in the URL, not clicks from the homepage. Link a deep page with many impressions from higher up.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/shop/kitchen/pans/steel/</span></i><i><b>Skips:</b> <span>https://www.example.com/shop/kitchen/pans/</span></i></p></div>
<div class="rx-item" id="rx-language-folders" data-g="pages"><p class="rx-name">Language folders</p><code class="rx-code">^https?://[^/]+/(en|de|it|sl)(-[a-z]{2})?(/|$)</code><p class="rx-why">Also catches regional folders such as /en-gb/ and /de-at/. Use the same regex with "Doesn't match regex" to get the main language. If your languages are on subdomains, use ^https?://(en|de|it|sl)\. on a Domain property.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/de/preise/</span><span>https://www.example.com/en/</span></i><i><b>Skips:</b> <span>https://www.example.com/encyclopedia/</span></i></p></div>
<div class="rx-item" id="rx-pdf" data-g="pages"><p class="rx-name">PDFs and other documents</p><code class="rx-code">\.(pdf|docx?|xlsx?|pptx?)($|\?)</code><p class="rx-why">A PDF has no navigation and no contact button. Build a normal page for the one that gets impressions.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/pricing.pdf</span></i><i><b>Skips:</b> <span>https://www.example.com/pdf-to-word/</span></i></p><p class="rx-src">Idea: <a href="https://getbutterfly.com/regular-expressions-regex-in-google-search-console/" target="_blank" rel="noopener nofollow">getbutterfly.com</a></p></div>
<div class="rx-item" id="rx-http" data-g="pages"><p class="rx-name">Old HTTP URLs</p><code class="rx-code">^http:</code><p class="rx-why">On an HTTPS site there should be no rows. Works on a Domain property.</p><p class="rx-ex"><i><b>Catches:</b> <span>http://www.example.com/</span></i><i><b>Skips:</b> <span>https://www.example.com/</span></i></p></div>
<div class="rx-item" id="rx-staging" data-g="pages"><p class="rx-name">Staging subdomains in Google</p><code class="rx-code">^https?://(dev|test|staging|beta|demo|old)[.-]</code><p class="rx-why">Forgotten copies of your site. Put them behind a password. Works on a Domain property.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://staging.example.com/</span><span>http://test.example.com/pricing</span></i><i><b>Skips:</b> <span>https://www.example.com/test/</span></i></p></div>
<div class="rx-item" id="rx-uppercase" data-g="pages"><p class="rx-name">Uppercase letters in the URL</p><code class="rx-code">(?-i)^https?://[^/]+/[^?#]*[A-Z]</code><p class="rx-why">Search Console ignores case until you put (?-i) at the start.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/Services/</span></i><i><b>Skips:</b> <span>https://www.example.com/services/</span></i></p><p class="rx-src">Idea: <a href="https://support.google.com/webmasters/answer/17011165?hl=en" target="_blank" rel="noopener nofollow">Google</a></p></div>
<div class="rx-item" id="rx-no-slash" data-g="pages"><p class="rx-name">URLs without a trailing slash</p><code class="rx-code">/[^/.?#]+$</code><p class="rx-why">Shows whether your site mixes both forms. Pick one.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/services</span></i><i><b>Skips:</b> <span>https://www.example.com/services/</span></i></p></div>
<div class="rx-item" id="rx-dated" data-g="pages"><p class="rx-name">Articles with a date in the URL</p><code class="rx-code">/20\d\d/\d{1,2}(/|$)</code><p class="rx-why">Separates news from evergreen guides. Also useful in the Discover report, which has no queries.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/2026/11/store-opening/</span></i><i><b>Skips:</b> <span>https://www.example.com/guides/choose-a-roof/</span></i></p></div>
<div class="rx-item" id="rx-listicles" data-g="pages"><p class="rx-name">Articles whose slug starts with a number</p><code class="rx-code">/\d{1,2}-[a-z][^/]*/?$</code><p class="rx-why">Measure "7 mistakes" lists as a separate format. If your CMS puts an ID in the URL, such as /12-name, those pages match too.</p><p class="rx-ex"><i><b>Catches:</b> <span>https://www.example.com/blog/7-painting-mistakes/</span></i><i><b>Skips:</b> <span>https://www.example.com/blog/how-to-paint/</span></i></p></div>
</div>


## What do you do with the result?

This order takes you from a list of queries to a change on the page:

1. **Sort by impressions** and look for queries with many impressions and few clicks.
2. **Click the query and open the Pages tab.** You will see which page Google already shows for it.
3. **Does that page answer the query?** If the topic is the same, add a subheading and answer it in the first two sentences below.
4. **Create a new page only if the intent is different.** Two pages on one topic compete with each other.
5. **Write down the date and compare after 28 days.** Right-click the chart and add an annotation on the day of the change. After 28 days wait two or three more, because that is how late the data arrives. Then click the date filter, choose **Compare** and set the 28 days after the change against the 28 days before it, with the same regex. Read impressions, clicks and position together. The annotation is hidden in comparison mode, so check the date first.

An example with made-up data: a page about roofs gets 900 impressions and 4 clicks for "how much does a roof repair cost". The text never mentions a price. You add that question as a subheading, a range and the three things it depends on. No new article needed.

![Example with made-up data: from a query with 900 impressions and 4 clicks to a subheading with the answer on the existing page](/blog/google-search-console-regex/query-to-change.png)

### How do you combine two conditions?

- **Questions for one part of your site.** Add two filters: the [question regex](#rx-questions) on Query and `^https?://[^/]+/services/` on Page. Only the questions your service pages appear for are left.
- **Two words in either order.** Write both: `price.*london|london.*price`. The `.*` means "anything in between".
- **Questions without your brand.** One regex cannot do this. Filter the questions in Search Console and export the table. Paste the query column into the [tool](#test-your-regex), enter your brand regex and choose "Doesn't match regex". "Copy the matches" gives you a clean list.

If you do this every week, [connect Search Console to Claude Code](/en/blog/claude-code-google-search-console/) and give it the regexes once. For questions customers ask outside Google, see how to [build a blog from comments](/en/blog/blog-from-customer-questions-claude/).

## Does the same regex work outside Search Console?

Yes, with small changes. Search Console looks anywhere in the query and ignores upper and lower case. Other tools often do the opposite, and instead of an error you get too few rows. Replace REGEX in the table with a filter from the list. `(?i)` turns off case sensitivity.

| Tool | What to enter | What to watch |
|---|---|---|
| Search Console API | the operator `includingRegex` or `excludingRegex` | 4,096 characters at most. In JSON, write every backslash twice: `\\s` |
| Google Analytics 4 | **matches partial regex** | **matches regex** needs the whole value. 250 characters at most. Page path has no domain, so write `^/blog/` |
| Google Sheets | `=REGEXMATCH(A2, "(?i)REGEX")` | `\p{Cyrillic}` and similar classes do not work |
| Excel (Microsoft 365) | `=REGEXTEST(A2, "REGEX", 1)` | The 1 turns off case sensitivity. The syntax is not RE2, so Search Console can reject something that works here |
| Data Studio (formerly Looker Studio) | **Regexp Contains** and `(?i)REGEX` | **Regexp Match** needs the whole value |
| BigQuery | `REGEXP_CONTAINS(query, r"""(?i)REGEX""")` | Anonymised queries are stored as empty text, so remove them with `query != ''` |

If Sheets or Excel reports a formula error, replace the commas with semicolons. If a tool insists on the whole value, write `.*(REGEX).*`.

Through the API both conditions, such as questions and "without my brand", fit into one request. If you have [connected Claude Code to Search Console](/en/blog/claude-code-google-search-console/), ask it this:

```text
Pull the queries for the last 28 days from Search Console through the API.
Two filters on the query dimension:
includingRegex: ^(how|what|why)(\s|$)
excludingRegex: modrolist|mordolist
Copy the regexes exactly as they are. For each query list the page, impressions, clicks and position.
First show me the filter you sent and 10 rows, so I can see if it catches anything wrong.
```

## What can a regex filter not show you?

**Rare queries.** Google hides queries that fewer than a few dozen people made over two to three months. They count towards the total until you apply a query filter, and then they are gone. Google's own example with 550 clicks looks like this:

<div class="rx-loss"><div class="rx-loss__bar" aria-hidden="true"><span style="width:31.82%;background:#ba2525"></span><span style="width:50.00%;background:#102b43"></span><span style="width:18.18%;background:#9aa7b6"></span></div><ul><li><i style="background:#ba2525"></i>queries containing "fiction": <strong>175</strong> clicks</li><li><i style="background:#102b43"></i>all other visible queries: <strong>275</strong> clicks</li><li><i style="background:#9aa7b6"></i>anonymised queries: <strong>100</strong> clicks</li></ul></div>

Because of those 100 clicks, "matches" plus "doesn't match" does not equal the total. Your regex is fine.

**Queries behind AI answers.** Since December 2026 the generative AI report shows clicks and CTR, but no queries. Google is gradually adding groups of similar AI queries to the Insights report instead. The long-query regex gives you good content ideas, not a list of what people asked an AI. To see what ChatGPT really searches for, read our guide to [ChatGPT searches](/en/blog/chatgpt-searches/).

**More than 1,000 rows.** That is the limit for both the table and the export. Narrow the filter or use the [API](#does-the-same-regex-work-outside-search-console), which returns up to 25,000 rows per request.
