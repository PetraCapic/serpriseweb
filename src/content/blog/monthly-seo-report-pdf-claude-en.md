---
title: "Monthly SEO Report for a Client as a PDF with Claude: Template and 10 Prompts"
description: "The order clients actually read, a downloadable template, 10 prompts, a work log from pull requests, AI visibility and a checklist before sending."
date: 2026-12-06
lang: en
path: /en/blog/monthly-seo-report-pdf-claude/
translation: mjesecni-seo-izvjestaj-pdf-claude
image: /blog/mjesecni-seo-izvjestaj-pdf-claude/cover.png
imageAlt: "Guide: a monthly SEO report for a client as a PDF with Claude, template and prompts"
about:
  - name: "Google Search Console"
  - name: "Google Analytics 4"
  - name: "Claude Code"
faq:
  - q: "Which day of the month should the report go out?"
    a: "Search Console shows the last days as fresh, not final, data, and GA4 takes 24 to 48 hours to process. Make a draft for yourself on the 1st and send the client the report on the 3rd or 4th, once the data is final."
  - q: "What goes on page one?"
    a: "A three-sentence summary for management and the business results: enquiries, calls and sales. Clicks and impressions come after that, technical detail at the end or in an appendix."
  - q: "How should AI visibility be shown?"
    a: "As a separate section: AI impressions and clicks from Search Console, visits from ChatGPT and similar tools in GA4, and a manual check of about ten questions. No single blended AI score and no claim that AI visibility caused the enquiries."
  - q: "Is Claude cheaper than a reporting tool?"
    a: "If you already pay for Claude, the template and script cost nothing extra. AgencyAnalytics lists $20 per client a month billed annually on its pricing page, and Google's Data Studio (formerly Looker Studio) has a free basic version. Tools give you ready dashboards; Claude gives you a summary and work log written for the client."
  - q: "Can real data be used in examples?"
    a: "No. Every example in this article and in the template is made up. A client's data stays in their folder and never goes into public examples."
sources:
  - name: "Nightwatch: monthly SEO report template"
    url: "https://nightwatch.io/blog/monthly-seo-report-template/"
  - name: "AgencyAnalytics: client reporting mistakes"
    url: "https://agencyanalytics.com/blog/client-reporting-mistakes"
  - name: "Conductor: executive SEO reporting"
    url: "https://www.conductor.com/academy/seo-reporting/"
  - name: "Search Engine Land: SEO reports for the C-suite"
    url: "https://searchengineland.com/make-better-seo-reports-for-c-suite-393922"
  - name: "Google: Generative AI performance report in Search Console"
    url: "https://support.google.com/webmasters/answer/16984139"
  - name: "AgencyAnalytics: pricing"
    url: "https://agencyanalytics.com/pricing"
  - name: "Google Cloud: Data Studio pricing"
    url: "https://cloud.google.com/looker-studio"
  - name: "Playwright: page.pdf()"
    url: "https://playwright.dev/docs/api/class-page#page-pdf"
howto:
  name: "How to make a monthly SEO report as a PDF with Claude"
  totalTime: "PT60M"
  steps:
    - "Pull the client's last month and the month before into one file."
    - "Download the template and adapt the sections to the client."
    - "Let Claude write the work log from pull requests."
    - "Use the prompts for the summary, dip explanations and next steps."
    - "Turn the HTML into a PDF with Playwright."
    - "Run the checklist and send on the 3rd or 4th of the month."
---

Most SEO reports don't get past page one. The client looks at the number at the top, doesn't know if it's good, and closes the PDF. Guides from agencies and reporting tools agree on the fix: page one must be readable in two minutes, business results come before clicks, and the report must say what the agency actually did.

This guide gives you the order, a downloadable template, the 10 prompts Claude uses every month, a work log Claude builds on its own from pull requests, and a checklist before sending.

**Every number in the examples and the template is made up.** A client's data never goes into public examples, and neither does yours.

![Report order: summary, business results, visibility, AI visibility, work and next steps](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-order.png)

## What it looks like (example with made-up data)

![Example page one: management summary, business results, visibility and AI visibility (made-up data)](/blog/mjesecni-seo-izvjestaj-pdf-claude/example-page-1.png)

![Example page two: what we did, new links and next steps (made-up data)](/blog/mjesecni-seo-izvjestaj-pdf-claude/example-page-2.png)

[Download the template (HTML)](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-template.html). Open it in a browser; Claude fills in the client's data in place of the example.

## The order clients actually read

1. **A management summary, three sentences.** Written last, once you know what matters most. The strongest result goes in sentence one.
2. **Business results.** Form enquiries, calls from Google Business Profile, sales from organic traffic. Always next to last month.
3. **Visibility in Google.** Clicks and impressions. If something dropped, one sentence on why, for example "branded impressions fell because a seasonal campaign ended".
4. **AI visibility, separately.** Details below.
5. **What we did.** Five items a client understands.
6. **New links.** Where, what authority, what type. Always with the real URLs in an appendix, never just a count.
7. **Three next steps.** Each one has to follow from something in the report.

What stays out: metrics you can't connect to enquiries, sales or savings. If the client asks for them, they go in an appendix.

## Step 1: data in one file per client

One client, one file. For the report, Claude never gets the whole folder with every client.

```text
Write scripts/fetch-month.mjs: for the client in clients/<name>.json pull last month and the month before:
Search Console (clicks, impressions, top pages, the Generative AI report if available),
GA4 (sessions by channel, key events, sales, sessions from chatgpt.com, perplexity.ai and similar),
Business Profile (calls, directions, website clicks). Save to reports/<name>/<month>/data.json.
```

Connecting the sources is covered in our guides for [Search Console](/en/blog/claude-code-google-search-console/), [GA4](/en/blog/claude-code-google-analytics-4/) and [Business Profile](/en/blog/claude-code-google-business-profile/).

## Step 2: a work log from pull requests

Clients rarely know what the agency did all month. If every change to the site goes through Claude Code and GitHub, the list already exists.

![Work log: Claude groups merged pull requests into five items for the client](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-work-log.png)

```text
List the merged pull requests in the client repository from the 1st to the 30th.
Group them into at most 5 items a client understands. No branch names, no jargon.
Add one number to each item where there is one (for example LCP before and after).
```

This is the part that saves the most time in meetings: the answer to "what did you do" is already in the PDF.

## Step 3: AI visibility as a separate section

![AI visibility: Search Console Generative AI, GA4 and a manual question check](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-ai-visibility.png)

- **Search Console, Generative AI report:** AI impressions and clicks per page. Google introduced it in 2026 and availability varies from site to site, so check it for each client.
- **GA4:** visits from sources like chatgpt.com and perplexity.ai.
- **A manual check of about ten questions** customers actually ask: does AI mention the client, and who else.

Two rules: don't blend AI visibility with classic SEO into one score, and don't claim it caused the enquiries. Show them side by side.

## Step 4: 10 prompts

![10 prompts for the monthly report](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-prompts.png)

All of them read only `reports/<client>/<month>/data.json`.

1. **Management summary:** "Write 3 sentences for management: the strongest business result, what drove it, where the opportunity is. Every number from data.json, no rounding."
2. **Explain a dip:** "For every metric down more than 10%, write one sentence with the cause from the data. If the cause isn't in the data, write 'we are still looking into the cause'."
3. **Find anomalies:** "List pages whose clicks fell more than 20%, and pages with growing impressions but flat clicks."
4. **Work log:** the prompt from step 2.
5. **New links:** "From links.csv, list this month's new links with URL, domain and type. Don't invent authority if it isn't in the file."
6. **AI visibility:** "Write two sentences about AI impressions, AI clicks and visits from AI assistants. No claim of causation."
7. **Next steps:** "Suggest 3 steps; each must follow from a specific number in the report. Name it."
8. **Tone for the client:** "Rewrite the summary for a small business owner: no acronyms (CTR, LCP), or explain them in brackets if you must."
9. **Translation:** "Translate the report into Croatian. Numbers and page names stay the same."
10. **Number check:** "For every number in the report, show where it is in data.json. List any number you can't find."

Always run the last one before sending.

## Step 5: HTML to PDF

The template is HTML with print CSS. Playwright turns it into a PDF in Chromium (`page.pdf()` only works in Chromium):

```js
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html);
await page.pdf({ path: 'reports/client/2026-11/report.pdf', format: 'A4', printBackground: true });
await browser.close();
```

The template has `@page { size: A4 }` and a page break before the work log, so the report is always two pages.

## Step 6: the checklist before sending

![Checklist before sending the report](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-checklist.png)

- Every number exists in data.json (prompt 10).
- No other clients in the report, not even as an "anonymous example".
- No internal notes, budgets, margins or sales plans.
- Prompts from AI visibility tracking tools are filtered out of the data, because they enter Search Console as queries and skew AI CTR.
- Data for the last days of the month is final: send on the 3rd or 4th.

You can schedule it as a Claude Code scheduled task, with GitHub Actions or with cron; all options and email sending are in [Daily SEO report by email with Claude](/en/blog/daily-seo-report-claude/). For the first few months, let every PDF come to you first.

## Claude or a reporting tool?

![Comparison: AgencyAnalytics, Google Data Studio and Claude Code with a template](/blog/mjesecni-seo-izvjestaj-pdf-claude/report-tools.png)

| | Price (checked 6 Dec 2026) | What you get |
|---|---|---|
| AgencyAnalytics | $20 per client a month, billed annually | Ready dashboards and 90+ integrations |
| Google Data Studio (formerly Looker Studio) | Basic version free | Dashboards; you write the summary yourself |
| Claude Code + template | The subscription you already have | Your template, the summary and a work log from code |

If the client wants a dashboard they can open any time, a tool makes sense. If they want two pages to forward to their boss, explaining what happened and what comes next, a template and Claude do it better.

## Common mistakes

- **Numbers without a comparison.** A number without last month tells the client nothing.
- **A summary without a decision.** Every sentence should lead to a step.
- **Links as a count only.** Always with URLs.
- **A dip without an explanation.** One sentence is enough, and "still looking into it" beats silence.
- **One AI score for everything.** AI visibility stays separate from SEO.
