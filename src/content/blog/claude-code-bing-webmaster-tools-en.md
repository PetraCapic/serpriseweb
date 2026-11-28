---
title: "How to Connect Claude Code to Bing Webmaster Tools, Step by Step"
description: "An API key in two clicks, then queries, pages, crawl stats and IndexNow from Claude Code. Exact steps, the API methods worth using, limits and common errors."
date: 2026-11-28
lang: en
path: /en/blog/claude-code-bing-webmaster-tools/
translation: claude-code-bing-webmaster-tools
image: /blog/claude-code-bing-webmaster-tools/cover.png
imageAlt: "Guide: how to connect Claude Code to Bing Webmaster Tools"
about:
  - name: "Bing Webmaster Tools"
  - name: "IndexNow"
    sameAs: "https://en.wikipedia.org/wiki/IndexNow"
faq:
  - q: "How do I get a Bing Webmaster Tools API key?"
    a: "In Bing Webmaster Tools, click Settings top right, open API Access, accept the terms, click API Key and then Generate API Key. Each user has only one key, and it works for all of that user's verified sites."
  - q: "How fresh is the query data from the Bing API?"
    a: "Query statistics (GetQueryStats) are updated once a week. Total clicks and impressions (GetRankAndTrafficStats) and crawl statistics are updated daily."
  - q: "Can I get Copilot citations from the AI Performance report through the API?"
    a: "We did not find such a method in the official list of API methods. For now, the AI Performance report is viewed in the Bing Webmaster Tools interface."
  - q: "Does IndexNow send URLs to Google too?"
    a: "No. IndexNow shares a submission with every search engine that supports it, and the official list includes Bing, Yandex, Seznam, Naver, Yep and others. Google is not on the list."
sources:
  - name: "Microsoft Learn: Bing Webmaster API, getting access (API key and OAuth)"
    url: "https://learn.microsoft.com/en-us/bingwebmaster/getting-access"
  - name: "Microsoft Learn: Bing Webmaster API, protocols (JSON)"
    url: "https://learn.microsoft.com/en-us/bingwebmaster/api-protocols"
  - name: "Microsoft Learn: IWebmasterApi method list"
    url: "https://learn.microsoft.com/en-us/dotnet/api/microsoft.bing.webmaster.api.interfaces.iwebmasterapi"
  - name: "Bing Webmaster Blog: import sites from Search Console"
    url: "https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools"
  - name: "Bing Webmaster Blog: AI Performance in Bing Webmaster Tools (February 2026)"
    url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview"
  - name: "IndexNow: documentation"
    url: "https://www.indexnow.org/documentation"
  - name: "IndexNow: FAQ"
    url: "https://www.indexnow.org/faq"
howto:
  name: "How to connect Claude Code to Bing Webmaster Tools"
  totalTime: "PT10M"
  steps:
    - "Add your site to Bing Webmaster Tools, most easily by importing it from Google Search Console."
    - "Open Settings, API Access, accept the terms and click Generate API Key."
    - "Store the key as the BING_WEBMASTER_API_KEY environment variable."
    - "Put the site URL and the rule to use the JSON API in CLAUDE.md."
    - "Test it: ask Claude to call GetUserSites."
---

Bing Webmaster Tools is Search Console for Bing, and Bing's index is also used by Microsoft Copilot. Once it is connected to Claude Code, Claude sees Bing queries and pages, crawl statistics and your URL submission quota in the same conversation, and can submit new pages straight away through IndexNow.

It is simpler to connect than Google: no service account and no Cloud project, just one API key.

![How Claude Code connects to Bing Webmaster Tools in four steps](/blog/claude-code-bing-webmaster-tools/bing-diagram.png)

## What you need

- A site verified in [Bing Webmaster Tools](https://www.bing.com/webmasters/). If you do not have one yet, step 1 takes two minutes.
- Claude Code with terminal access (local or in the cloud).
- 10 minutes.

## Step 1: add your site by importing it from Search Console

1. Sign in at bing.com/webmasters.
2. On the **My Sites** page, click **Import**.
3. Sign in with the Google account that has Search Console access and click **Allow**.
4. Select the sites and confirm the import.

Imported sites are verified immediately, and Bing periodically re-checks ownership through Search Console. You can import up to 100 sites at once. For a new site, traffic data can take up to 48 hours to appear.

## Step 2: create an API key

1. In Bing Webmaster Tools, click **Settings** (the gear, top right).
2. Open **API Access**.
3. If it is your first time, read and accept the terms and conditions.
4. Click **API Key**, then **Generate API Key**.
5. Copy the key.

![Step 2: Settings, API Access and Generate API Key in Bing Webmaster Tools](/blog/claude-code-bing-webmaster-tools/bing-step-1-api-key.png)

Two things to know about the key:

- **One key per user, for every site.** The key belongs to your account, not to a site, so it gives access to every site you have verified. Treat it like a password.
- **A new key kills the old one.** If the key leaks, click **Delete** on the same page, then **Generate**. Everything that used the old key stops working.

Microsoft recommends OAuth 2.0 for apps that act on behalf of other users. For your own sites and Claude Code, an API key is enough.

## Step 3: give the key to Claude Code

The key never goes in the code or in CLAUDE.md. Store it as an environment variable:

```bash
export BING_WEBMASTER_API_KEY="your-key"
```

In Claude Code in the cloud, add it as an environment secret, not a plain variable. Two sentences in the project's CLAUDE.md are enough:

```text
Bing Webmaster Tools: site https://www.yoursite.com/, key in BING_WEBMASTER_API_KEY.
Use the JSON API: https://ssl.bing.com/webmaster/api.svc/json/METHOD_NAME?apikey=...
```

Microsoft retired the old SOAP and POX versions of the API on 31 August 2026, so use JSON only.

## Step 4: test it

Ask Claude: "Call Bing GetUserSites and list my sites." Behind it is one call:

```bash
curl "https://ssl.bing.com/webmaster/api.svc/json/GetUserSites?apikey=$BING_WEBMASTER_API_KEY"
```

Copy the site URL exactly as it is returned (with https, www and the trailing slash) and use it as `siteUrl` in every other call. That avoids the most common error.

## What Claude can pull from Bing

![Step 5: the Bing Webmaster API methods worth using and how fresh their data is](/blog/claude-code-bing-webmaster-tools/bing-step-2-methods.png)

| Method | What it returns | Freshness |
|---|---|---|
| GetQueryStats | Queries: impressions, clicks, average position | Weekly |
| GetPageStats | The same, by page | Weekly |
| GetRankAndTrafficStats | Total impressions and clicks per day, including Chat (Copilot), News and Images | Daily |
| GetCrawlStats | 2xx, 301, 4xx and 5xx responses, blocked by robots.txt, pages in the index, last 6 months | Daily |
| GetUrlSubmissionQuota | How many URLs you can still submit today and this month | Immediate |
| SubmitUrlBatch | Submits up to 500 URLs at once, within the daily quota | Immediate |
| GetLinkCounts | Your pages with external links and how many | Not stated |
| GetKeywordStats | Impression history for a keyword in Bing (not tied to your site) | Not stated |

Questions worth asking:

- "Compare the top 20 queries in Bing and in Search Console for the last 28 days. Which queries bring clicks in Bing but not in Google?"
- "How many pages returned 4xx and 5xx in the Bing crawl this week compared with last week?"
- "Which pages have impressions in Bing but no clicks? Suggest a better title for each."

Dates in the responses come in the old `/Date(1316156400000-0700)/` format (milliseconds since 1970 plus a time zone). Claude can convert them, but say so once in CLAUDE.md so it does not misread the weeks.

## Step 5: IndexNow, new pages in Bing within minutes

IndexNow is an open protocol: you submit a URL once and the submission is shared with every search engine that supports it (Bing, Yandex, Seznam, Naver, Yep and others). Google is not one of them.

![Step 6: IndexNow in three steps, a key, a file in the site root and a POST after each deploy](/blog/claude-code-bing-webmaster-tools/bing-step-3-indexnow.png)

1. **Key.** Pick a key of 8 to 128 hexadecimal characters (Claude can generate one).
2. **File.** Put a file named `{key}.txt` in the site root whose content is that same key, for example `https://www.yoursite.com/a1b2c3d4e5f6.txt`.
3. **Submit.** After every deploy, send the changed URLs. One request can contain up to 10,000 URLs:

```bash
curl -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d '{"host":"www.yoursite.com","key":"a1b2c3d4e5f6","urlList":["https://www.yoursite.com/blog/new-post/"]}'
```

We suggest giving Claude a rule in CLAUDE.md: when it publishes a new article or changes an existing one, it sends those URLs to IndexNow at the end of the task. A 200 response means the submission was received, 202 means it was received but the key is still being validated, 422 means the URLs do not belong to the host or the key does not match the file, and 429 means too many requests.

## Copilot citations: the AI Performance report

Since February 2026, Bing Webmaster Tools has an **AI Performance** report: how often your content is cited in Microsoft Copilot and in AI summaries in Bing, which pages, and for which queries (grounding queries). In June 2026, intents, topics and citation share were added.

We did not find these in the official list of API methods, so Claude cannot pull them on its own yet. We suggest exporting the report from the interface once a month and giving it to Claude to compare with your Search Console queries.

## Common errors

![Table of the most common Bing Webmaster API errors and how to fix them](/blog/claude-code-bing-webmaster-tools/bing-step-4-errors.png)

| Error | Cause and fix |
|---|---|
| 400 with `"ErrorCode":3,"Message":"InvalidApiKey"` | The key was copied wrong or a new one has been generated since. Copy it again from Settings → API Access. |
| Empty response or an error for the site | `siteUrl` does not match the verified site (http/https, www, trailing slash). Copy the URL from GetUserSites. |
| Query numbers do not change for days | GetQueryStats and GetPageStats are updated weekly. For a daily trend use GetRankAndTrafficStats. |
| SubmitUrlBatch rejected | The daily quota is used up. Check GetUrlSubmissionQuota or use IndexNow. |

**An MCP server?** Microsoft has not released an official MCP server for Bing Webmaster Tools. There are community servers (such as mcp-server-bwt), but you do not need one for the few calls in this guide: Claude Code makes them itself.

## Next step

Bing, Search Console and GA4 can land in a single email every morning. The setup is in [a daily SEO report by email with Claude](/en/blog/daily-seo-report-claude/). How to connect Google is covered in the guides for [Search Console](/en/blog/claude-code-google-search-console/) and [Google Analytics 4](/en/blog/claude-code-google-analytics-4/).
