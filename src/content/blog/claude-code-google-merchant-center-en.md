---
title: "How to Connect Claude Code to Google Merchant Center, Step by Step"
description: "Merchant API instead of the sunset Content API: service account, project registration, the official MCP, disapproved products and fixes in code, quotas, errors."
date: 2026-12-03
lang: en
path: /en/blog/claude-code-google-merchant-center/
translation: claude-code-google-merchant-center
image: /blog/claude-code-google-merchant-center/cover.png
imageAlt: "Guide: how to connect Claude Code to Google Merchant Center"
about:
  - name: "Google Merchant Center"
    sameAs: "https://en.wikipedia.org/wiki/Google_Merchant_Center"
  - name: "Merchant API"
  - name: "Model Context Protocol"
faq:
  - q: "Does the Content API for Shopping still work?"
    a: "You should not rely on it. Google sunset it on 18 August 2026, and since 1 September 2026 requests get progressive errors. You can apply for extended access if you need more time, but anything new belongs on the Merchant API."
  - q: "Can I use an API key with the Merchant API?"
    a: "No. The Merchant API does not support API keys; such a request returns 401 UNAUTHENTICATED with the reason CREDENTIALS_MISSING. Use a service account for your own account, or OAuth 2.0 when you work for clients."
  - q: "Why do I get a 401 even though the service account has access?"
    a: "Usually because the Cloud project is not registered with the Merchant Center account. Registration (registerGcp) is mandatory, done once per project, and you should wait about 5 minutes after it."
  - q: "Can Claude change products on its own through the MCP?"
    a: "The official Merchant API MCP is in alpha and allows only reads and a few low-risk writes, such as creating a data source. Claude fixes products at the source (CMS, feed script, structured data), with your confirmation."
sources:
  - name: "Google: Merchant API overview (Content API sunset)"
    url: "https://developers.google.com/merchant/api/overview"
  - name: "Google: authentication for the Merchant API"
    url: "https://developers.google.com/merchant/api/guides/quickstart/authentication"
  - name: "Google: a service account for your own Merchant Center account"
    url: "https://developers.google.com/merchant/api/guides/authorization/access-your-account"
  - name: "Google: developer registration (registerGcp)"
    url: "https://developers.google.com/merchant/api/guides/quickstart/registration"
  - name: "Google: Merchant API MCP Access Service"
    url: "https://developers.google.com/merchant/api/guides/agentic-tools/merchant-data-mcp"
  - name: "Google: list products and data issues"
    url: "https://developers.google.com/merchant/api/guides/products/list-products-data-issues"
  - name: "Google: aggregate product statuses"
    url: "https://developers.google.com/merchant/api/guides/accounts/aggregate-product-statuses"
  - name: "Google: Merchant API quotas"
    url: "https://developers.google.com/merchant/api/guides/quotas-limits/quotas"
howto:
  name: "How to connect Claude Code to Google Merchant Center"
  totalTime: "PT30M"
  steps:
    - "Enable the Merchant API in your Google Cloud project."
    - "Create a service account and download its JSON key."
    - "Add the service account as a user in Merchant Center (Settings, Access and services, Add person)."
    - "Register the Cloud project with a registerGcp call."
    - "Add the official Merchant API MCP to Claude Code, or use a script."
    - "Pull disapproved products and their reasons, then let Claude fix the source in your code."
---

Google Merchant Center decides whether a store's products show up in Shopping ads and free listings on Google. Connected to Claude Code, it lets Claude see which products are disapproved and why, in the same conversation, and fix the cause where it starts: in the CMS, the feed script or the structured data on the page.

First, an important change: **the Content API for Shopping was sunset on 18 August 2026**, and since 1 September 2026 requests get progressive errors. Old guides and scripts built on the Content API are no longer a good starting point. Everything here uses the **Merchant API**.

![Diagram: Cloud project, service account, user in Merchant Center, registration and Claude](/blog/claude-code-google-merchant-center/mc-diagram.png)

## What you need

- A Merchant Center account with a **verified website** (registration fails without it).
- A Google Cloud project.
- Admin access to Merchant Center.
- Claude Code with terminal access.
- 30 minutes.

## Service account or OAuth?

Google draws a clear line:

- **Service account** if you work on your own business and your own Merchant Center: automation without a login, the key belongs to the application.
- **OAuth 2.0** if you are an agency or a tool working across several client accounts: the client signs in and clicks Allow.

API keys do not work. A request with an API key returns `401 UNAUTHENTICATED` with the reason `CREDENTIALS_MISSING`.

The steps below use a service account, the simplest route for your own store.

## Step 1: Merchant API in the Cloud project

1. Open the Google Cloud Console and pick a project (or create one).
2. Find **Merchant API** and click **Enable**.

## Step 2: the service account and its key

1. In the same project open **Credentials**, then **Create credentials** and **Service account**.
2. Enter a name and save the full email address of the service account.
3. The Cloud role does not affect Merchant API access. If unsure, Google suggests **Project > Viewer**.
4. Open the service account, the **Keys** tab, then **Add key**, **Create new key**, **JSON**.

The key can only be downloaded when it is created. Keep it outside the repository and give Claude only its path through an environment variable.

## Step 3: the service account as a user in Merchant Center

![Step 3: Settings, Access and services, Add person in Merchant Center](/blog/claude-code-google-merchant-center/mc-step-1-user.png)

1. Sign in to Merchant Center.
2. Click **Settings** (the gear), then **Access and services**.
3. On the **People and access** tab click **Add person**.
4. Enter the service account email and choose the access level.

Standard access is enough to read products and reports; account settings and the registration in step 4 need **Admin**. A service account cannot sign in to the Merchant Center UI, it is for the API only.

If you work for a client, the client adds your service account to their Merchant Center. For that kind of work Google still recommends OAuth.

## Step 4: register the project (once)

This is the step most older guides miss. Before the first real call, the Cloud project must be registered with the Merchant Center account:

```bash
curl -X POST \
  "https://merchantapi.googleapis.com/accounts/v1/accounts/YOUR_MERCHANT_ID/developerRegistration:registerGcp" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"developerEmail": "dev@yoursite.com"}'
```

![Step 4: the registerGcp call and the error you get without it](/blog/claude-code-google-merchant-center/mc-step-2-registration.png)

Rules from the documentation:

- Done **once per Cloud project**, for every user and service account in it.
- The caller needs **Admin** access.
- Works only on **production** accounts, not test accounts.
- `developerEmail` is optional, but it must not be a service account email. Google sends API announcements there.
- A project can be linked to only **one** Merchant Center account at a time; a second attempt returns `ALREADY_REGISTERED`.
- An agency registers its primary account, not every sub-account.

Without registration every call returns `401` saying the project is not registered. After registering, wait about 5 minutes.

You get a token from the JSON key, for example like this (Python, package `google-auth`):

```bash
export TOKEN=$(python3 -c "from google.oauth2 import service_account as s; import google.auth.transport.requests as r; c=s.Credentials.from_service_account_file('$GOOGLE_APPLICATION_CREDENTIALS', scopes=['https://www.googleapis.com/auth/content']); c.refresh(r.Request()); print(c.token)")
```

The token lasts one hour.

## Step 5: the official Merchant API MCP in Claude Code

Google runs its own MCP server for Merchant Center, and its documentation includes the command for Claude Code:

```bash
claude mcp add --transport http merchant-api https://merchantapi.googleapis.com/mcp --scope local \
  --header "Authorization: Bearer $TOKEN" \
  --header "X-Goog-User-Project: YOUR_CLOUD_PROJECT"
```

![Step 5: the claude mcp add command for the Merchant API MCP and the tools Claude gets](/blog/claude-code-google-merchant-center/mc-step-3-mcp.png)

What Claude gets: `list_products`, `get_product_by_name`, `report_search` (reports and statuses), `list_account_issues`, listing and creating data sources, programs and automatic improvements.

Four things from Google's documentation before you rely on it:

- **It's alpha.** It can change without notice.
- **Reads and low-risk writes only** (such as creating a data source). It does not change products.
- **It shares quota with the API.** A runaway agent can burn the daily quota, so Google recommends trying it on a test account.
- **The token expires after an hour.** For day-to-day work a small script that refreshes the token is more practical; the MCP is great for exploring.

## Step 6: disapproved products and the reason

For the whole account, one report query returns every product that is not eligible:

```bash
curl -X POST "https://merchantapi.googleapis.com/reports/v1/accounts/YOUR_MERCHANT_ID/reports:search" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d "{\"query\": \"SELECT offer_id, id, title FROM product_view WHERE aggregated_reporting_context_status = 'NOT_ELIGIBLE_OR_DISAPPROVED'\"}"
```

![Step 6: the query for disapproved products and the reason for each](/blog/claude-code-google-merchant-center/mc-step-4-disapproved.png)

The reason for each product is in `productStatus.itemLevelIssues` (from `products.list` or `products.get`): the issue code (for example `invalid_gtin`), severity, the affected attribute, whether you need to act, and a help link.

For a quick health check of the whole account there is `aggregateProductStatuses.list`: counts of active, expiring, pending and disapproved products, plus the most common issues.

Questions worth asking Claude:

- "Which products are disapproved for Shopping ads, and what is the most common reason?"
- "Group the issues by attribute (price, GTIN, shipping, image) and show how many products each one affects."
- "For the price issue, check whether the feed price matches the price in the product page's structured data."

Two notes on delays: a product change shows up after a few minutes, aggregate counts after more than 30 minutes. Products with no destination are removed automatically after about a week, so that is worth checking too.

## Step 7: Claude fixes the source, not just the feed

![The fix flow: issue, source in the code, proposal, your OK, check](/blog/claude-code-google-merchant-center/mc-fix.png)

The real value is not in reading the issues but in Claude also seeing your site's code. For each issue it finds where it starts:

- **GTIN, brand, MPN**: an empty or wrong field in the CMS or the feed template.
- **Price**: a gap between the feed and the price on the page, often in the structured data (`Offer`, `price`, `priceCurrency`).
- **Shipping**: account settings or a missing feed attribute.

This is enough in `CLAUDE.md`:

```text
Merchant Center: account YOUR_MERCHANT_ID, key in GOOGLE_APPLICATION_CREDENTIALS, Merchant API only (the Content API is sunset).
For disapproved products: find the cause in the code, show the diff and wait for confirmation. Do not push product updates through the API more than twice a day.
```

The default quota allows updating each product at most twice a day, so fixing the source once beats resending corrections all day.

## Quotas

- Every method belongs to a quota group with a daily and a per-minute limit.
- The daily quota resets at **12:00 UTC**; the per-minute limit is a rolling window from the first call.
- Listing 250 products costs one call, but each request inside a batch counts separately.
- The MCP uses the same quota as the API.

## Common errors

![The most common Merchant API errors and fixes](/blog/claude-code-google-merchant-center/mc-errors.png)

| Error | Cause and fix |
|---|---|
| 401 CREDENTIALS_MISSING | An API key was used. You need a service account or OAuth. |
| 401 "not registered with the merchant account" | The project is not registered. Call registerGcp and wait 5 minutes. |
| ALREADY_REGISTERED | The project is already linked to another Merchant Center account. |
| 403 | The service account was not added as a user, or lacks the needed access level. |
| 429 | Per-minute or daily quota used up. The daily one resets at 12:00 UTC. |

For the rest of Google's tools, see [How to connect Claude Code to Google Search Console](/en/blog/claude-code-google-search-console/) and [How to connect Claude Code to the Google Ads API](/en/blog/claude-code-google-ads-api/).
