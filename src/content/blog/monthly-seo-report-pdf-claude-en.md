---
title: "Monthly SEO Report for a Client as a PDF with Claude, Step by Step"
description: "Same sources as the daily report, an HTML template with a chart, Claude's summary from the numbers only, a Playwright PDF and sending early in the month. Real example."
date: 2026-12-04
lang: en
path: /en/blog/monthly-seo-report-pdf-claude/
translation: mjesecni-seo-izvjestaj-pdf-claude
image: /blog/mjesecni-seo-izvjestaj-pdf-claude/cover.png
imageAlt: "Guide: a monthly SEO report for a client as a PDF with Claude"
about:
  - name: "Google Search Console"
  - name: "Playwright"
  - name: "Claude Code"
faq:
  - q: "Which day of the month should the report go out?"
    a: "Search Console shows the last two to three days as fresh, not final, data, and GA4 takes 24 to 48 hours to process. Make a draft for yourself on the 1st and send the client the report on the 3rd or 4th, once the last days are final."
  - q: "Can Claude write the text for the client?"
    a: "Yes, but only from the numbers in that client's data file. Tell it in the prompt that every number must come from the file, and read the summary yourself before sending for the first two or three months."
  - q: "Why Playwright and not a reporting tool?"
    a: "Because the template stays yours: HTML and CSS that Claude edits in code, the same look every month and no subscription. Playwright turns the page into a PDF in Chromium (page.pdf only works in Chromium)."
  - q: "What must never go into the report?"
    a: "Internal agency data (budgets, margins, rates), other clients' data, prompts from AI visibility tracking tools, internal notes and raw exports. For the report, Claude only gets that client's data file."
sources:
  - name: "Playwright: page.pdf()"
    url: "https://playwright.dev/docs/api/class-page#page-pdf"
  - name: "Google: Search Console Performance report (fresh and final data)"
    url: "https://support.google.com/webmasters/answer/7576553"
  - name: "Claude Code: scheduled tasks"
    url: "https://code.claude.com/docs/en/routines"
howto:
  name: "How to make a monthly SEO report as a PDF with Claude"
  totalTime: "PT45M"
  steps:
    - "Pull last month and the month before into one file per client."
    - "Build an HTML template with numbers, a chart and tables."
    - "Let Claude write the summary and next steps from the numbers in the file only."
    - "Turn the HTML into a PDF with Playwright."
    - "Schedule a draft on the 1st and send it to the client after your check."
---

A daily report is for you: a short email every morning so you catch a problem while it's small. A client needs something else: once a month, two pages, clearly saying what grew, what brings clicks and what we do next. As a PDF, because they forward it to their boss.

This is the whole process with Claude Code, and the example uses **real Search Console data for serprise.agency for November 2026** (no client involved).

![Diagram: data, template, Claude's summary, PDF and sending early in the month](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-diagram.png)

## What the result looks like

Two A4 pages. Page one: three key numbers compared with last month, a daily chart and a three-sentence summary. Page two: the pages and queries with the most clicks, opportunities and next steps.

![Report page one: clicks, impressions, CTR, chart and summary for November 2026](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-page-1.png)

![Report page two: pages, queries, opportunities and next steps](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-page-2.png)

The numbers in the example (Search Console, serprise.agency):

| | October 2026 | November 2026 |
|---|---|---|
| Clicks | 31 | 86 |
| Impressions | 3,282 | 7,905 |
| Average CTR | 0.94% | 1.09% |

In the second half of November the site averaged 355 impressions a day, against 172 in the first half. A report has to say that in one sentence, and the chart has to show it without explanation.

## What you need

- Claude Code connected to the sources you already use for the daily report: Search Console, GA4, and Google Business Profile and Bing if relevant. The setup is in [Daily SEO report by email with Claude](/en/blog/daily-seo-report-claude/).
- Node.js and Playwright (`npm i playwright`, then `npx playwright install chromium`).
- 45 minutes for the first report, a few minutes a month after that.

## Step 1: data in one file per client

Rule one: **one client, one file**. For the report, Claude never gets the whole folder with every client's data.

Ask Claude:

```text
Write scripts/fetch-month.mjs: for the client in clients/<name>.json pull last month and the month before
from Search Console (clicks and impressions per day, top 10 pages, top 10 queries, queries at position 5-20
with at least 30 impressions), sessions and key events from GA4, and save everything to reports/<name>/<month>/data.json.
```

The example uses Search Console data only. GA4, Business Profile and Bing go into the same file as extra blocks.

## Step 2: an HTML template

The template is a plain HTML page with print CSS. The chart is an SVG the script draws from the numbers, with no external libraries, so the PDF looks the same every month.

What goes on page one:

1. Three numbers with a comparison: clicks, impressions, average CTR (as a percentage and in absolute terms).
2. A daily chart for two months, with a line where the new month starts.
3. A three-sentence summary.

Page two: top pages, top queries, opportunities (position 5 to 20, few or no clicks) and three next steps.

## Step 3: Claude's summary, from the numbers only

![Step 3: the summary prompt and the answer from the example](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-step-1-summary.png)

The prompt is the same every month:

```text
Write 3 sentences for the client from data.json: what grew, what brings clicks, where the opportunity is.
Every number must come from the file, no rounding, no guessing. Then 3 next steps.
No jargon the client doesn't know. No "significant" or "dramatic".
```

From the November example, Claude pulled out:

- The expired domains guide brings the most clicks (32), even at an average position of 16.
- The new Claude Code guides (Search Console and GA4) have 927 impressions and 10 clicks between them: growing in views, not yet in clicks.
- Opportunity: the query "how do i get my business in chatgpt?" has 90 impressions at an average position of 5.9 and no clicks, so step one is a new title and description for that page.

Those sentences work because each one leads to a decision. "Traffic went up" leads nowhere.

## Step 4: HTML to PDF with Playwright

![Step 4: HTML to PDF with Playwright and CSS for A4](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-step-2-pdf.png)

The core of the script is a few lines:

```js
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html);                 // template with numbers, chart and summary
await page.pdf({ path: 'reports/client/2026-11/report.pdf', format: 'A4', printBackground: true });
await browser.close();
```

And in the CSS:

```css
@page { size: A4; margin: 16mm 14mm }
.pb { page-break-before: always }   /* page two starts with the tables */
```

`page.pdf()` only works in Chromium, so the script must launch Chromium.

## Step 5: sending and scheduling

![Step 5: a scheduled task in Claude Code, GitHub Actions or by hand](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-step-3-sending.png)

Search Console shows the last two to three days of the month as fresh, not final, data. So we suggest two steps:

1. **On the 1st**: a scheduled task in Claude Code makes a draft and sends it to you.
2. **On the 3rd or 4th**: once the data is final, Claude pulls the numbers again, you read the summary, and only then does it go to the client.

You can schedule it as a Claude Code scheduled task in the cloud, with GitHub Actions or with cron on your own server. All three, plus the email options (Resend, Gmail), are covered in the [daily report guide](/en/blog/daily-seo-report-claude/).

For the first few months, let every PDF come to you first.

## What never goes into a client PDF

![What stays out of the report: internal data, other clients, tracking prompts, notes, keys](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-what-to-leave-out.png)

- **Budgets, margins and rates.** That is agency data, not client data.
- **Other clients.** Not even as an "anonymous example": in a small niche it gets recognised.
- **Prompts from AI visibility tracking tools.** They enter Search Console as queries and skew CTR; filter them out first.
- **Internal notes and sales plans.** That is a conversation with the client, not a report.
- **Raw exports and keys.** Only tables and summaries go into the PDF.

One rule in `CLAUDE.md` is enough:

```text
Monthly report: read only reports/<client>/<month>/data.json. Every number from that file.
Never include budgets, other clients, internal notes or tracking prompts.
```

## Common mistakes

- **A report on the 1st with fresh data.** The last days change later, and the client keeps the old PDF.
- **Too many tables.** Two pages are enough; the rest is an appendix on request.
- **A summary without a decision.** Every sentence should lead to a step.
- **Averages without a comparison.** A number without last month tells the client nothing.
