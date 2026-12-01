---
title: "How to Connect Claude Code to the Google Ads API, Step by Step"
description: "No developer token and no MCC account: a Cloud project, Explorer access and a service account. Claude reads campaigns and search terms and suggests negatives."
date: 2026-12-01
lang: en
path: /en/blog/claude-code-google-ads-api/
translation: claude-code-google-ads-api
image: /blog/claude-code-google-ads-api/cover.png
imageAlt: "Guide: how to connect Claude Code to the Google Ads API"
about:
  - name: "Google Ads"
    sameAs: "https://en.wikipedia.org/wiki/Google_Ads"
faq:
  - q: "Do I need a developer token for the Google Ads API?"
    a: "No. Google sunset developer tokens on 9 September 2026. API access is now granted to a Google Cloud project: enabling the API gives you Test access, and you apply for Explorer access on the Google Ads API Overview page. You do not need a manager (MCC) account either."
  - q: "How many calls does Explorer access allow?"
    a: "Up to 2,880 operations per day on real (production) accounts and 15,000 on test accounts, over a sliding 24-hour window. Basic allows 15,000, and Standard is unlimited."
  - q: "Is there an official Google Ads MCP server for Claude?"
    a: "Yes. Google publishes google-ads-mcp, a Python server you run with pipx and add to Claude Code with claude mcp add. It reads data, and for changes it only supports creating assets, uploading videos and labels, with a confirmation step."
  - q: "Can a service account access a Google Ads account?"
    a: "Yes. Add the service account email in Google Ads under Admin, Access and security, Users, with the right access level. The Email only level does not work, and one email can access at most 20 accounts."
sources:
  - name: "Google Ads API: access levels (Test, Explorer, Basic, Standard)"
    url: "https://developers.google.com/google-ads/api/docs/access-levels"
  - name: "Google Ads API: developer token sunset (9 September 2026)"
    url: "https://developers.google.com/google-ads/api/docs/get-started/dev-token"
  - name: "Google Ads API: service accounts"
    url: "https://developers.google.com/google-ads/api/docs/oauth/service-accounts"
  - name: "Google Ads API: Google Ads MCP server"
    url: "https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server"
  - name: "Google Ads API: call structure (login-customer-id)"
    url: "https://developers.google.com/google-ads/api/docs/concepts/call-structure"
  - name: "Google Ads API: quotas"
    url: "https://developers.google.com/google-ads/api/docs/best-practices/quotas"
  - name: "Google Ads API: common errors"
    url: "https://developers.google.com/google-ads/api/docs/common-errors"
howto:
  name: "How to connect Claude Code to the Google Ads API"
  totalTime: "PT20M"
  steps:
    - "In your Google Cloud project, enable the Google Ads API (you get Test access)."
    - "On the Google Ads API Overview page, apply for Explorer access."
    - "In Google Ads, under Admin, Access and security, add the service account email."
    - "Note the Customer ID (and the manager account ID if you access through one)."
    - "Add the official Google Ads MCP server, or have Claude write GAQL scripts."
    - "Test it: ask Claude to list the accounts it can access."
---

Once Google Ads is connected to Claude Code, Claude pulls spend, clicks and conversions by campaign, reviews the search terms your ads showed for and suggests negative keywords. It only makes changes after you confirm them.

**If you have read older guides, forget the developer token.** Google sunset it on 9 September 2026. You do not need a manager (MCC) account or the API Center form either. Access is now granted to a Google Cloud project, so connecting is shorter than ever.

This follows our [Search Console guide](/en/blog/claude-code-google-search-console/): you use the same Cloud project and the same service account.

![How Claude Code connects to the Google Ads API: Cloud project, Explorer access, service account, Customer ID and MCP or a script](/blog/claude-code-google-ads-api/gads-diagram.png)

## What you need

- A Google Ads account where you are an **administrator** (only admins add users).
- A Google Cloud project and a service account with a JSON key. If you connected Search Console with our guide, you already have them.
- 20 minutes.

## Before you start: three traps

1. **Old guides.** If a guide sends you to the API Center for a developer token, skip it. Google no longer processes applications from the API Center (except for the App Conversion Tracking API).
2. **Explorer has no Keyword Planner.** Explorer access does not include keyword planning (KeywordPlanIdeaService), user management or billing. For keyword ideas through the API you need Basic access.
3. **2,880 operations a day.** That is what Explorer allows on real accounts, over a sliding 24-hour window. Enough for reports and occasional changes; not enough for a script that runs hundreds of queries every hour.

## Step 1: enable the Google Ads API

1. Open [console.cloud.google.com](https://console.cloud.google.com/) and, top left, check that the right project is selected.
2. ☰ → **APIs & Services** → **Library**.
3. Search for **Google Ads API** → **Enable**.

The project automatically gets **Test** access: 15,000 operations a day, but only on test accounts that do not serve ads.

## Step 2: apply for Explorer access

1. In the Cloud Console, open the **Google Ads API Overview** page (APIs & Services → Google Ads API).
2. Check that the current level reads **Test**.
3. Expand **Upgrade access level**. The next level should be **Explorer**.
4. Click **Apply for access**.

In most cases Google approves Explorer automatically. Basic and Standard need a manual review, which Google puts at about 10 business days.

![Step 2: Google Ads API Overview in the Cloud Console, Upgrade access level and Apply for access for Explorer](/blog/claude-code-google-ads-api/gads-step-1-access.png)

| Level | Real accounts | Operations per day | How |
|---|---|---|---|
| Test | No | 15,000 (test accounts only) | Automatic when you enable the API |
| Explorer | Yes | 2,880 on real, 15,000 on test | Apply in the Cloud Console, usually automatic |
| Basic | Yes | 15,000 | Apply, review |
| Standard | Yes | Unlimited | Apply, review |

## Step 3: add the service account to Google Ads

1. Sign in to Google Ads as an administrator.
2. **Admin** → **Access and security**.
3. On the **Users** tab, click **+**.
4. Enter the service account email (`…@…iam.gserviceaccount.com`).
5. Choose an access level:
   - **Read only** if Claude only reads reports,
   - **Standard** if it may add negative keywords and pause campaigns.
   The **Email only** level does not work with a service account, and do not give it Admin unless it needs it.
6. Click **Add account**.

![Step 3: Admin, Access and security, Users and the access level for the service account in Google Ads](/blog/claude-code-google-ads-api/gads-step-2-service-account.png)

One email can access at most 20 Google Ads accounts. If you manage more, add the service account to a manager account and link the accounts under it.

## Step 4: note the Customer ID

The Customer ID is the 10-digit number top right in Google Ads (for example 123-456-7890). In the API it is written **without hyphens**: `1234567890`.

If the service account accesses the account through a manager account, every call also needs a `login-customer-id` header with the manager account ID, also without hyphens. Without it, the API returns `USER_PERMISSION_DENIED`.

Put this in CLAUDE.md:

```text
Google Ads: account 1234567890 (login-customer-id 9876543210 if we go through the MCC).
Access with the service account from GOOGLE_SA_KEY_B64, scope https://www.googleapis.com/auth/adwords.
Changes (negative keywords, pausing) only after my confirmation.
```

## Step 5: connect Claude Code

**Option A, the official Google Ads MCP server.** Google publishes it as the `google-ads-mcp` package (Python 3.10+, pipx). Add it to Claude Code with one command:

```bash
claude mcp add google-ads-mcp \
  -e GOOGLE_CLOUD_PROJECT=your-project \
  -e GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json \
  -- pipx run --spec google-ads-mcp==0.0.6 google-ads-mcp
```

Google's documentation also gives the same configuration as an `mcpServers` JSON block for an MCP client's settings. Check the package version (0.0.6) on the server page, because it changes quickly.

The server reads every report (it builds GAQL queries from parameters), and for changes it only supports creating assets, uploading videos and labels, with a confirmation before execution. It can also be set to read-only.

**Option B, scripts.** For negative keywords and pausing, Claude writes its own script with the same service account. A query looks like this:

```bash
curl -X POST "https://googleads.googleapis.com/v26/customers/1234567890/googleAds:search" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "login-customer-id: 9876543210" \
  -H "Content-Type: application/json" \
  -d '{"query": "SELECT campaign.name, metrics.clicks, metrics.cost_micros, metrics.conversions FROM campaign WHERE segments.date DURING LAST_30_DAYS"}'
```

Check the version number (v26) in the release notes, because Google releases new versions several times a year.

![Step 5: the command for the official Google Ads MCP server and a GAQL query through a script](/blog/claude-code-google-ads-api/gads-step-3-mcp.png)

## Step 6: test it

Ask Claude: "List the Google Ads accounts I can access." (MCP tool `list_accessible_customers`.) If you see your Customer ID, it works.

## What to ask once it is connected

GAQL is the query language for Google Ads: it looks like SQL, and Claude writes it itself. Amounts come in **micros**: a `cost_micros` of 12,340,000 means 12.34 (divide by a million).

- "Spend, clicks, conversions and cost per conversion by campaign for the last 30 days, sorted by spend."
- "Which search terms spent more than 20 without a single conversion in the last 90 days?"
- "Compare Google Ads conversions with GA4 key events for the same week."

## Negative keywords from real search terms, step by step

![Flow: Claude pulls search terms without conversions, suggests negative keywords, you confirm, Claude adds them](/blog/claude-code-google-ads-api/gads-negatives.png)

This is the job that pays off most to automate:

1. Claude pulls `search_term_view` for the last 90 days: search term, clicks, cost, conversions.
2. It picks out terms with cost above a threshold and no conversions, and groups them by theme (for example "free", "jobs", competitor names).
3. It shows a table of suggestions: search term, cost, suggested negative keyword and match type.
4. You write which ones you approve, for example "add 1, 2 and 5 as phrase match at campaign level".
5. Claude adds them through the script and lists what was added at the end.

Pausing works the same way: Claude suggests a campaign to pause with the numbers, you confirm, Claude changes the status to PAUSED. The CLAUDE.md rule that changes happen only after confirmation is mandatory.

## Limits

| Limit | Value |
|---|---|
| Explorer, real accounts | 2,880 operations per 24 hours |
| Basic | 15,000 operations per 24 hours |
| One mutate request | At most 10,000 operations |
| Response size | 64 MB |
| Accounts per email | 20 |

## Common errors

![Table of the most common errors when connecting the Google Ads API and how to fix them](/blog/claude-code-google-ads-api/gads-step-4-errors.png)

| Error | Cause and fix |
|---|---|
| PROJECT_NOT_APPROVED_FOR_PRODUCTION | The project only has Test access. Apply for Explorer (step 2). |
| USER_PERMISSION_DENIED | You access through a manager account without the `login-customer-id` header. Add the manager account ID without hyphens. |
| NOT_ADS_USER | The Google account is not linked to any Google Ads account. Add the service account in Google Ads (step 3). |
| CUSTOMER_NOT_ENABLED | The account has not finished signup or was deactivated. Check it in the Google Ads interface. |
| RESOURCE_EXHAUSTED | Too many requests in a short time. Pause between calls, or put more operations in fewer requests. |

## Next step

Google Ads spend and conversions can go into the [daily SEO report by email](/en/blog/daily-seo-report-claude/), alongside Search Console and GA4. For Meta ads, see [Meta ads with Claude Code](/en/blog/claude-code-meta-ads/).
