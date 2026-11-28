---
title: "How to Connect Claude Code to Google Analytics 4, Step by Step"
description: "Two ways: Google's official GA MCP server or a service account. Exact clicks in Cloud and GA4, Data API quotas, a test and a table of common errors."
date: 2026-11-01
updated: 2026-11-28
lang: en
path: /en/blog/claude-code-google-analytics-4/
translation: claude-code-google-analytics-4
image: /blog/claude-code-google-analytics-4/cover.png
imageAlt: "Guide: how to connect Claude Code to Google Analytics 4"
faq:
  - q: "Is there an official Google Analytics connector for Claude?"
    a: "Google maintains the open source Google Analytics MCP server (googleanalytics/google-analytics-mcp). You add it to Claude Code with one command and sign in with your Google account or a service account. Without an extra flag it only reads data."
  - q: "Which GA4 role does the service account need?"
    a: "Viewer is enough to read reports. Editor is only needed if Claude sets key events or custom dimensions through the Admin API."
  - q: "How many requests can Claude send to the GA4 Data API?"
    a: "A standard property has 200,000 tokens per day and 40,000 per hour, and one project can use at most 14,000 per hour per property. Most requests cost 10 tokens or fewer, which is plenty for daily work and daily reports."
  - q: "Why does GA4 show fewer visits than Search Console?"
    a: "GA4 does not record visitors who decline cookies, and processing takes 24 to 48 hours. Search Console counts every click from Google. A gap is normal; a sudden large gap usually means tracking is broken."
sources:
  - name: "Google Analytics Data API: quotas"
    url: "https://developers.google.com/analytics/devguides/reporting/data/v1/quotas"
  - name: "Google Analytics Data API: quickstart (service account, Viewer role)"
    url: "https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart"
  - name: "Analytics Help: add users and roles"
    url: "https://support.google.com/analytics/answer/9305788?hl=en"
  - name: "Analytics Help: data freshness (24 to 48 hours)"
    url: "https://support.google.com/analytics/answer/11198161?hl=en"
  - name: "Google Analytics MCP server (GitHub)"
    url: "https://github.com/googleanalytics/google-analytics-mcp"
  - name: "Measurement Protocol (GA4): reference"
    url: "https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference"
howto:
  name: "How to connect Claude Code to Google Analytics 4"
  totalTime: "PT15M"
  steps:
    - "In your Google Cloud project, enable the Google Analytics Data API and Admin API."
    - "Create a service account and JSON key, or reuse the one from the Search Console guide."
    - "In GA4, open Admin, Property access management and add the service account email with the Viewer role."
    - "Find the numeric property ID and put it in CLAUDE.md or the GA4_PROPERTY_ID variable."
    - "Test it: ask Claude to list the properties and pull sessions for the last 7 days."
---

Connecting GA4 to Claude Code means two things. Claude reads the reports (sessions by source, events, sales) and, in the same conversation, changes the code that sends those events. When a form or the checkout steps change, the tracking changes in the same pull request.

This is the second of our guides that accompany our [case study on Claude Code on an obituary portal](/en/blog/claude-code-case-study-obituaries/). The service account we use here is created in the [Search Console guide](/en/blog/claude-code-google-search-console/).

![Sessions by source on osmrtnica.com.hr from 19 to 31 October 2026, from the GA4 Data API](/blog/claude-code-google-analytics-4/ga4-sources.png)

The chart above is the first report we asked for after connecting: sessions by source for the last 13 days. Without opening GA4, you can see that ChatGPT already brings more visits than DuckDuckGo and Ecosia combined.

## What you need

- A GA4 property where you have the **Administrator** role (only administrators can add users).
- A Google Cloud project. If you already connected Search Console with [our guide](/en/blog/claude-code-google-search-console/), use the same project and the same service account.
- 15 minutes.

## Two ways to connect

![Two ways: the official Google Analytics MCP server or a service account with the Data API](/blog/claude-code-google-analytics-4/ga4-two-ways.png)

1. **The official Google Analytics MCP server.** Google maintains it on GitHub. Claude gets ready-made tools (reports, funnels, realtime report, list of key events). The fastest route if you only need GA4 in a conversation.
2. **A service account and the Data API.** Claude writes its own scripts that call the API. We use this route for automatic daily reports and when the same key already serves Search Console and Tag Manager.

Both need steps 1 and 2. The only difference is step 4.

## Step 1: enable both GA4 APIs

1. Open [console.cloud.google.com](https://console.cloud.google.com/) and, top left, **check that the right project is selected**.
2. Menu ☰ → **APIs & Services** → **Library**.
3. Search for **Google Analytics Data API** → **Enable**. This is the API for reading reports.
4. Back in the Library, search for **Google Analytics Admin API** → **Enable**. It lists properties and sets key events.

![Step 1: Google Analytics Data API and Admin API enabled in the Google Cloud project](/blog/claude-code-google-analytics-4/ga4-step-1-apis.png)

## Step 2: add the service account to GA4

1. In GA4, click **Admin** (the gear, bottom left).
2. In the **Property** column, click **Property access management**. For every property in the account, use **Account access management**.
3. Top right, click **+** → **Add users**.
4. Enter the service account email (the `client_email` field in the JSON key, ending in `iam.gserviceaccount.com`).
5. Untick "Notify new users by email" (a service account has no inbox).
6. Choose a role and click **Add**:
   - **Viewer** to read reports,
   - **Editor** if Claude may set key events and custom dimensions.

![Step 2: Admin, Property access management, Add users and the Viewer role in GA4](/blog/claude-code-google-analytics-4/ga4-step-2-add-user.png)

On the obituary portal, the service account has the Editor role. On 16 October, Claude used the Admin API to mark memorial_started and obituary_memorial_click as key events, right after it added them to the code.

## Step 3: find the property ID

Reports are requested by the **numeric property ID** (for example 412345678), not by the G-XXXX measurement ID. You find it under **Admin** → **Property details**, top right. Even easier, after step 4 ask Claude: "List the GA4 accounts and properties I can access."

Put the ID in the project's CLAUDE.md or in a `GA4_PROPERTY_ID` environment variable, so Claude does not have to look it up every time.

## Step 4: connect Claude Code

**Option A, the official MCP server.** On your computer, sign in with a Google account that can read GA4 (or a service account) and add the server:

```bash
gcloud auth application-default login \
  --scopes https://www.googleapis.com/auth/analytics.readonly,https://www.googleapis.com/auth/cloud-platform

claude mcp add analytics-mcp -- pipx run analytics-mcp
```

If gcloud cannot find the project, add `-e GOOGLE_CLOUD_PROJECT=your-project` to the `claude mcp add` command. Write tools (key events, custom dimensions, annotations) only work with the `--allow-write` flag and the `analytics.edit` scope, so the default is safe: Claude only reads.

![Step 4: commands for the official Google Analytics MCP server and the first question in Claude Code](/blog/claude-code-google-analytics-4/ga4-step-3-mcp.png)

**Option B, a service account.** The same JSON key as for Search Console, stored as the `GOOGLE_SA_KEY_B64` variable. Add one sentence to CLAUDE.md: "The GA4 property is 412345678; for reports use the Google Analytics Data API (runReport) with the service account from GOOGLE_SA_KEY_B64." Claude writes the script itself.

## Step 5: test it

Ask: "Pull sessions by source for the last 7 days." If you get a table, it works. If not, the error is almost always one of the four in the table at the end.

## How to send events from code

We send GA4 events through Tag Manager, not directly. The code only pushes the event to the dataLayer, and Tag Manager forwards it to GA4. For sales we use the GA4 ecommerce names (begin_checkout, purchase), so revenue shows up in the standard reports.

The rules we gave Claude, and which we recommend:

- events are sent only from the production domain, so tests and previews do not pollute the data,
- only with consent to analytics cookies,
- purchase has a transaction_id, so GA4 does not count the same purchase twice,
- the ecommerce object is cleared before every ecommerce event, so values do not carry over from one event to the next.

This is what it looks like in numbers. Obituary view, memorial click and candle click are events Claude added to the code on 16 October:

![Counts of the obituary_view, obituary_memorial_click and obituary_candle_click events in GA4 from 19 to 31 October 2026](/blog/claude-code-google-analytics-4/ga4-events.png)

How the tags are set up in Tag Manager is described in the [Tag Manager guide](/en/blog/claude-code-google-tag-manager/).

## What to ask once it is connected

- "How many sessions from chatgpt.com were there per day in October?"
- "Show the funnel: person search, person selected, creation started, payment."
- "Compare GA4 sessions with Search Console clicks by day and tell me where they disagree."

The last question showed us that from 1 to 18 October GA4 recorded roughly a quarter of visits, even though Search Console clicks were normal. We marked that period as not comparable in our statistics.

![Search Console clicks and GA4 organic sessions by day, September and October 2026, with a gap from 1 to 18 October](/blog/claude-code-google-analytics-4/ga4-vs-gsc-en.png)

The gap still exists after 19 October, but it is smaller. Part of it is expected: GA4 does not record visitors who decline cookies, while Search Console counts every click.

## Limits you should know

| Limit | Standard GA4 | GA4 360 |
|---|---|---|
| Tokens per property per day | 200,000 | 2,000,000 |
| Tokens per property per hour | 40,000 | 400,000 |
| Tokens per project per property per hour | 14,000 | 140,000 |
| Concurrent requests | 10 | 50 |

Most requests cost 10 tokens or fewer, so you will only hit the limit if Claude pulls hundreds of reports in a loop. The other limit matters more: **GA4 takes 24 to 48 hours to process data**. Yesterday's numbers in a morning report are not final yet, so compare days that are at least two days old.

## Common errors

![Table of the most common errors when connecting GA4 and how to fix them](/blog/claude-code-google-analytics-4/ga4-step-4-errors.png)

| Message | Cause and fix |
|---|---|
| User does not have sufficient permissions for this property | The service account was not added to this property, or was added to another one. Repeat step 2 on the right property. |
| Google Analytics Data API has not been used in project … or it is disabled | The API is enabled in a different project than the key. Enable it in the right project (step 1). |
| An error that mentions the property or an invalid ID | A G-XXXX measurement ID or a data stream ID was sent. You need the numeric property ID (step 3). |
| An error about exhausted tokens (quota) | Too many requests in one hour. Have Claude combine them into one report with several dimensions. |

**Traffic from AI tools** is partly classified by GA4 as Referral and Unassigned. The fix is in [The GA4 AI Assistant channel misses AI visits](/en/blog/ga4-ai-channel/).

## Next step

Once Search Console and GA4 are connected, Claude can combine them into one report every morning. The setup is in [a daily SEO report by email with Claude](/en/blog/daily-seo-report-claude/).
