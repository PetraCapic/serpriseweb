---
title: "A Daily SEO Report by Email with Claude: Search Console, GA4, Tag Manager and Bing"
description: "One email every morning: clicks, sessions, new Tag Manager versions and Bing crawl errors, with Claude's note on what changed. Steps, scheduling and sending."
date: 2026-11-28
lang: en
path: /en/blog/daily-seo-report-claude/
translation: dnevni-seo-izvjestaj-claude
image: /blog/dnevni-seo-izvjestaj-claude/cover.png
imageAlt: "Guide: a daily SEO report by email with Claude"
faq:
  - q: "Can Claude send a daily report without my computer?"
    a: "Yes. Claude Code in the cloud has scheduled tasks that run on a schedule, and the report can also be sent from GitHub Actions with the Claude Code action. Your computer does not need to be on."
  - q: "Why is yesterday's data in the report not final?"
    a: "Search Console later replaces fresh data with final data, and GA4 takes 24 to 48 hours to process data. So the report also compares the day from two days ago and marks yesterday's numbers as provisional."
  - q: "How do I send an email from a script without Google Workspace?"
    a: "The simplest way is a transactional email service. Resend has a free plan with 100 emails per day and 3,000 per month. Gmail with an app password only works with 2-Step Verification on, and Google does not recommend it."
  - q: "How often can a scheduled task in Claude Code run?"
    a: "At most once an hour. Schedules that would run more often are rejected, and times are in UTC unless you set a time zone."
sources:
  - name: "Claude Code: scheduled tasks in the cloud"
    url: "https://code.claude.com/docs/en/routines"
  - name: "Claude Code: GitHub Actions"
    url: "https://code.claude.com/docs/en/github-actions"
  - name: "Claude Code: run programmatically (claude -p)"
    url: "https://code.claude.com/docs/en/headless"
  - name: "Search Console API: Search Analytics query (dataState)"
    url: "https://developers.google.com/webmaster-tools/v1/searchanalytics/query"
  - name: "Analytics Help: data freshness (24 to 48 hours)"
    url: "https://support.google.com/analytics/answer/11198161?hl=en"
  - name: "Microsoft Learn: Bing Webmaster API methods"
    url: "https://learn.microsoft.com/en-us/dotnet/api/microsoft.bing.webmaster.api.interfaces.iwebmasterapi"
  - name: "Resend: free plan quotas"
    url: "https://resend.com/docs/knowledge-base/account-quotas-and-limits"
  - name: "Google Account Help: app passwords"
    url: "https://support.google.com/accounts/answer/185833?hl=en"
howto:
  name: "How to set up a daily SEO report by email with Claude"
  totalTime: "PT45M"
  steps:
    - "Connect Search Console, GA4, Tag Manager and Bing Webmaster Tools to Claude Code."
    - "Ask Claude to write a script that pulls the data and builds the email."
    - "Choose how to send: Resend, Gmail with an app password, or the Gmail API in Workspace."
    - "Schedule it: a Claude Code scheduled task, GitHub Actions or cron."
    - "Run the report for a week and tune the alert thresholds."
---

Opening four tools every morning takes twenty minutes, and the important thing still slips through: a drop in clicks on one page, a new Tag Manager version that accidentally switched off the GA4 tag, or a wave of 5xx errors in Bing's crawl. A daily report puts it all in one email, and Claude adds two sentences on what changed and why.

This guide assumes the sources are already connected. If they are not, start with the guides for [Search Console](/en/blog/claude-code-google-search-console/), [GA4](/en/blog/claude-code-google-analytics-4/), [Tag Manager](/en/blog/claude-code-google-tag-manager/) and [Bing Webmaster Tools](/en/blog/claude-code-bing-webmaster-tools/).

![Diagram of the daily report: four sources, a script, Claude's note and an email at 7:30](/blog/dnevni-seo-izvjestaj-claude/report-diagram.png)

## What is in the report

| Source | What the report shows | Why |
|---|---|---|
| Search Console | Clicks and impressions for yesterday and last week, pages and queries with the biggest drops and gains | The first sign of a ranking problem |
| GA4 | Sessions by channel and key events for the day before yesterday | GA4 takes 24 to 48 hours to process data |
| Tag Manager | Whether a new version was published since yesterday, with name and description | Explains sudden changes in GA4 |
| Bing Webmaster Tools | Clicks and impressions by day, 4xx and 5xx errors in the crawl | Bing and Copilot, and an early sign of technical problems |

At the end is Claude's note: three things to look at today, each with a number and a link.

![Example of the daily report: real Search Console numbers for serprise.agency and illustrative data for the other sources](/blog/dnevni-seo-izvjestaj-claude/report-example.png)

The Search Console numbers in the image are real for our site: from 20 to 26 November, 23 clicks and 2,601 impressions, against 12 clicks and 1,797 impressions the week before. The GA4, Tag Manager and Bing data in the image illustrate the format.

## Step 1: check that Claude sees every source

In Claude Code, ask in turn:

1. "Pull Search Console clicks for the last 7 days."
2. "Pull GA4 sessions by channel for the same period."
3. "What is the latest published version of the Tag Manager container, and when?"
4. "Call Bing GetRankAndTrafficStats and GetCrawlStats."

If all four answers come back, you can continue. Every key must be an environment variable (for example `GOOGLE_SA_KEY_B64` and `BING_WEBMASTER_API_KEY`), never in the code.

## Step 2: have Claude write the script

Paste this task:

```text
Write a script scripts/daily-report.mjs that:
1. pulls Search Console clicks and impressions by day for the last 14 days
   (dataState: all) and the top 10 pages with the biggest week-on-week change in clicks;
2. pulls GA4 sessions by channel and key events for the day before yesterday and the same day a week earlier;
3. checks Tag Manager for a new version published in the last 24 hours (name, description);
4. pulls Bing GetRankAndTrafficStats and GetCrawlStats (4xx, 5xx);
5. builds an HTML email with tables and highlights changes larger than 30%;
6. sends nothing when called with --dry-run, and prints the email instead.
Read keys only from environment variables.
```

Run it with `--dry-run` and review the email before the first send. Change the thresholds (30%, top 10) later, once you see how "noisy" the report is.

**Why a script and not just Claude?** The script pulls and arranges the numbers the same way every time and invents nothing. Claude comes in at the end: it reads the finished tables and writes the note. The report stays reliable and the note stays useful.

## Step 3: choose how to send it

![Step 3: three ways to send an email from a script and when to choose each](/blog/dnevni-seo-izvjestaj-claude/report-sending.png)

| Option | For whom | Watch out for |
|---|---|---|
| **Resend** (or a similar transactional service) | Everyone | Free plan: 100 emails per day, 3,000 per month. Verify the sender domain, or the email lands in spam. |
| **Gmail with an app password** (SMTP) | Personal Gmail | Only works with 2-Step Verification on. Google does not recommend app passwords and revokes them when you change your account password. |
| **Gmail API with a service account** | Google Workspace | Needs domain-wide delegation, approved by a Workspace super admin. |

For one report a day we recommend Resend: the key goes in a `RESEND_API_KEY` variable and the script sends with one call.

## Step 4: schedule it

![Step 4: a Claude Code scheduled task, GitHub Actions or cron, compared](/blog/dnevni-seo-izvjestaj-claude/report-scheduling.png)

**A. A Claude Code scheduled task (cloud).** At claude.ai/code, or with the `/schedule` command in Claude Code, create a task: "Every day at 7:30, run scripts/daily-report.mjs, read the result, add a note with the three most important items and send the email." It runs without your computer. Limits:

- at most once an hour (more frequent schedules are rejected),
- times are in UTC unless you set a time zone (`CRON_TZ=Europe/Zagreb`),
- a run exactly on the hour can start a few minutes late, so pick something like 7:32,
- the API hosts (Google, Bing, Resend) must be allowed in the environment's network settings,
- the feature is currently a research preview.

**B. GitHub Actions.** If the project is on GitHub, the `anthropics/claude-code-action@v1` action with a `cron` schedule runs Claude every morning. Keys go in GitHub secrets. GitHub disables scheduled runs after 60 days without activity in a public repository.

**C. Your own server and cron.** The `claude -p "..."` command runs Claude Code without the interface. The cheapest option if you already have a server.

## Step 5: a week of testing

For the first week, send the report only to yourself. Every day, note whether each alert was real or false. After a week, ask Claude to tune the thresholds: usually the threshold for small pages goes up (for example, only changes above 20 clicks) so the report does not shout about a drop from 2 clicks to 1.

## Watch out for

- **Yesterday's data is not final.** Search Console later replaces fresh data with final data, and GA4 needs 24 to 48 hours. Mark them as provisional in the report and compare the day from two days ago.
- **Bing queries update weekly.** For a daily trend use GetRankAndTrafficStats, and GetQueryStats only on Mondays.
- **Same day of the week.** Compare Tuesday with last Tuesday, not with Monday. Weekday and weekend traffic differ a lot.
- **Cost.** The script itself costs nothing. Claude's note uses part of your Claude plan, so keep it short: three items, not an essay.

## Next step

Meta ad spend can go into the same report. How to connect Meta is covered in [Meta ads with Claude Code](/en/blog/claude-code-meta-ads/).
