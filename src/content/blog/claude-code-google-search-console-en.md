---
title: "How to Connect Claude Code to Google Search Console, Step by Step"
description: "Connect Claude Code to Google Search Console with a service account and one environment variable, so Claude reads clicks, queries and pages itself."
date: 2026-11-01
updated: 2026-12-10
lang: en
path: /en/blog/claude-code-google-search-console/
translation: claude-code-google-search-console
image: /blog/claude-code-google-search-console/cover.png
imageAlt: "Guide: how to connect Claude Code to Google Search Console"
sources:
  - name: "Google Search Central: Search Analytics query (rowLimit, startRow)"
    url: "https://developers.google.com/webmaster-tools/v1/searchanalytics/query"
  - name: "Google Search Central: Getting your performance data (50,000 rows per day of data)"
    url: "https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data"
  - name: "Search Console Help: export data from a report (1,000 rows)"
    url: "https://support.google.com/webmasters/answer/12919797?hl=en"
  - name: "Google Cloud: secure by default organizations (iam.disableServiceAccountKeyCreation)"
    url: "https://cloud.google.com/resource-manager/docs/secure-by-default-organizations"
  - name: "Google Cloud: troubleshoot organization policy errors for service accounts"
    url: "https://docs.cloud.google.com/iam/docs/troubleshoot-org-policies"
  - name: "Google Search Central: Search Console API usage limits"
    url: "https://developers.google.com/webmaster-tools/limits"
  - name: "Google Search Central blog: performance data deep dive (50,000 rows, startRow)"
    url: "https://developers.google.com/search/blog/2022/10/performance-data-deep-dive"
  - name: "Search Console Help: bulk data export to BigQuery"
    url: "https://support.google.com/webmasters/answer/12917675"
  - name: "Search Console Help: users and permissions"
    url: "https://support.google.com/webmasters/answer/2451999"
  - name: "Google Identity: OAuth 2.0 (refresh token expiration)"
    url: "https://developers.google.com/identity/protocols/oauth2"
  - name: "Google Workspace Admin Help: Google Cloud session control"
    url: "https://support.google.com/a/answer/9368756"
  - name: "Google Cloud SDK: gcloud auth application-default login"
    url: "https://cloud.google.com/sdk/gcloud/reference/auth/application-default/login"
howto:
  name: "How to connect Claude Code to Google Search Console"
  totalTime: "PT20M"
  steps:
    - "Create a Google Cloud project and select it."
    - "Enable the Google Search Console API in that project."
    - "Create a service account with no roles."
    - "Create a JSON key and copy the service account email."
    - "In Search Console, add the email as a user with Restricted permission."
    - "Store the key as GOOGLE_SA_KEY_B64 and write the property into CLAUDE.md."
    - "Test the connection: ask Claude to list the properties it can access."
---

Once Search Console is connected, Claude Code pulls clicks and impressions by day, page or query on its own, compares periods and checks straight away in the code why a page is not getting clicks. No CSV exports and no screenshots.

This is the first of four guides that accompany our [case study on Claude Code on an obituary portal](/en/blog/claude-code-case-study-obituaries/). Every Search Console chart in that article was built from data Claude pulled this way.

## What you need

- Access to Search Console with Owner permissions, so you can add a user.
- A Google Cloud project. It is free, and you use the same project for [GA4](/en/blog/claude-code-google-analytics-4/) and [Tag Manager](/en/blog/claude-code-google-tag-manager/).
- Claude Code, locally or on claude.ai/code.

![Connecting Claude Code to Search Console in four steps: Google Cloud, service account, user in Search Console, environment variable](/blog/claude-code-google-search-console/gsc-diagram.png)

## Before you start: two traps

- **Work Google account.** Google Cloud organizations created after 3 May 2024 block service account key creation by default (policy `iam.disableServiceAccountKeyCreation`). If step 4 says key creation is disabled, ask your admin to turn the policy off for this project, or create the project under a personal Google account.
- **The right property.** A Domain property (`sc-domain:yoursite.com`) and a URL property (`https://yoursite.com/`) are two different properties in Search Console. Add the service account to the one you will query.

The whole setup takes about 20 minutes and you do it once.

## Step 1: create a Google Cloud project

1. Open **console.cloud.google.com**.
2. Click the project picker at the top left, then **New project**.
3. Name it, for example **claude-gsc**, and click **Create**.
4. Wait a few seconds and **select the new project** in the picker. The project name is always shown at the top: check it in every step that follows.

## Step 2: enable the Google Search Console API

1. Menu ☰ → **APIs & Services** → **Library**.
2. Search for **Google Search Console API** and open it.
3. Click **Enable**.

If you want Google Analytics later, enable **Google Analytics Data API** in the same project. The same service account works for both.

![Steps 1 and 2: a new Google Cloud project and enabling the Google Search Console API](/blog/claude-code-google-search-console/step-1-project-api.png)

## Step 3: create a service account

A service account is a Google user for programs. Claude signs in with it, not with your personal account.

1. Menu ☰ → **IAM & Admin** → **Service accounts**.
2. Click **+ Create service account** and name it, for example **claude-reader**.
3. Click **Create and continue**, skip the roles step and click **Done**.

Many video tutorials give the service account the Owner role. It needs no role in Google Cloud at all: it gets access to the data in Search Console, in step 5.

## Step 4: create the JSON key and copy the email

1. Click the new service account.
2. Tab **Keys** → **Add key** → **Create new key**.
3. Choose **JSON** and click **Create**. A key file will download.
4. Copy the service account email. It looks like `claude-reader@claude-gsc.iam.gserviceaccount.com`.

Never put the key file in a repository, a chat or a shared drive. Whoever has that file has the access you gave the service account.

![Steps 3 and 4: a service account without roles and a JSON key in the Keys tab](/blog/claude-code-google-search-console/step-2-service-account-key.png)

## Step 5: add the service account to Search Console

1. Open Search Console and select **the right property**.
2. **Settings** → **Users and permissions** → **Add user**.
3. Paste the email from step 4.
4. To only read data, choose **Restricted**. You need **Full** only if you want Claude to submit sitemaps or make other changes.

Only an owner of the property can add users.

![Step 5: Settings, Users and permissions, Add user and Restricted permission in Search Console](/blog/claude-code-google-search-console/step-3-search-console-user.png)

## Step 6: give the key to Claude Code

Turn the key into a single line of text (base64) so it is easier to store as a variable:

```bash
# Linux and Claude Code on the web
base64 -w0 key.json

# Mac
base64 -i key.json | tr -d '\n'
```

- **Claude Code in the cloud (claude.ai/code):** add a variable in the environment settings, for example GOOGLE_SA_KEY_B64, with that text.
- **Locally:** store it in a .env file and make sure .env is listed in .gitignore.

Add one sentence to the project rules (CLAUDE.md or AGENTS.md): "Read Search Console with the service account from GOOGLE_SA_KEY_B64, property https://yoursite.com/". That way Claude does not have to ask every time.

## Step 7: test it, and the three most common errors

Ask Claude: "List the Search Console properties the service account can access." Claude will write a short script that calls the API and prints the list. If your site is on the list, the connection works.

For us, the answer looked like this:

```json
{ "siteUrl": "https://osmrtnica.com.hr/", "permissionLevel": "siteOwner" }
```

| What you see | Cause and fix |
|---|---|
| Empty list `[]` | The service account was added to another property, or not added yet. Repeat step 5. |
| `User does not have sufficient permission for site` | You query `https://` but added the account to `sc-domain:` (or the other way round). Use the exact property string. |
| `API has not been used in project … or it is disabled` | The API is enabled in a different project than the key. Repeat step 2 in the right project. |
| Key creation is disabled | Organization policy. Ask your admin or use a personal Google account. |

![Step 7: table of the most common connection errors and how to fix them](/blog/claude-code-google-search-console/step-4-errors.png)

## Alternative: OAuth instead of a service account

A service account is simplest when you have one or two sites. If you work for many clients, or your organisation blocks service account keys, you can use the same API through OAuth. Claude then reads the data as a Google account that already has access to the properties.

1. Create a separate Google account just for tools. Clients add it as a user to their properties once, and you no longer add a service account email to every property.
2. In Google Cloud open **Google Auth Platform** (formerly OAuth consent screen), then **Clients**, **Create client** and type **Desktop app**. Download the client JSON.
3. Ask Claude to write a script for the first sign-in. Sign in with that account in the browser and approve the `webmasters.readonly` scope. If Claude should submit sitemaps, approve `webmasters`, and the account needs Full or Owner permission.
4. Store the client JSON and the refresh token as environment variables, just like the key in step 6.

| | Service account | OAuth |
|---|---|---|
| Access to properties | You add the service account email to every property | An account clients already add |
| What you store | A JSON key that never expires | Client JSON and a refresh token |
| Organisation blocks keys | Won't work | Works |
| Best for | One or a few of your own sites | An agency with many clients |

What to watch for with OAuth (per Google's documentation):

- **Testing means 7 days.** If the app is External with publishing status Testing, the refresh token expires in 7 days. For lasting access, move it to **In production**. On Google Workspace, choose the **Internal** user type, which has no such expiry.
- **Tokens can be invalidated.** A token stops working if unused for six months. There is a limit of 100 tokens per client and Google account, and a new one silently invalidates the oldest.
- **Workspace re-login.** The Google Cloud session control policy applies to apps that request Google Cloud scopes. A Search Console-only scope does not trigger it.
- **gcloud won't do it.** `gcloud auth application-default login` with Google's default client does not grant the Search Console scope. You need your own client (`--client-id-file`).
- **Ready-made MCP servers.** Open-source Search Console servers such as [mcp-server-gsc](https://github.com/ahonn/mcp-server-gsc) and [mcp-gsc](https://github.com/AminForou/mcp-gsc) support both methods. We found no official Google MCP server for Search Console.

A reader told us on LinkedIn that they work this way for many clients, with one account just for analytics tools, and that their tokens still work after two and a half months without a re-login. That is one person's experience, but it matches the documentation.

## What to ask once it is connected

Here is what a real answer looks like when Claude has access. The question was one sentence, and Claude wrote the API query for four periods itself.

![Example answer in Claude Code: clicks before and after 19 October 2026 and the same days in 2025 for osmrtnica.com.hr](/blog/claude-code-google-search-console/gsc-answer.png)

- "Compare clicks for the 12 days before and after 19 October with the same days last year." The year-on-year comparison shows how much of the growth is seasonal.
- "Split clicks by page type based on the URL." For us: individual obituaries, cities, funerals, cemeteries, blog.
- "Find queries with more than 2,000 impressions at positions 4 to 12." These are the quickest wins.

![Table of queries with more than 2,000 impressions at positions 4 to 12 for osmrtnica.com.hr](/blog/claude-code-google-search-console/gsc-opportunities.png)


In our case the answer was clear: the city pages sit at positions 4 to 8 for queries with tens of thousands of impressions, and their CTR is below 1%. That is why they are first in the plan.

- "Draw a chart of clicks per week since July and save it as a PNG for the blog."

Limits worth knowing:

- **An export from the Search Console interface** gives at most 1,000 rows. To get more out of the interface itself, copy one of our [54 regex filters for Search Console](/en/blog/google-search-console-regex/).
- **One API request** returns up to 25,000 rows. For more, Claude requests the next page (startRow).
- **50,000 rows is not a daily read quota.** It is a cap on the data: for each day in the data and each search type (web, image, news) the API exposes at most 50,000 rows, sorted by clicks. That is why Google advises querying one day at a time. The reader who corrected us pulled almost a million rows in one run this way, for 16 months by date, page, query, country and device.
- **The call quota is separate:** 1,200 queries per minute per site and per user. Long date ranges with many dimensions use up the load quota faster; if you hit it, wait 15 minutes.
- **Data goes back 16 months** and usually arrives with a 2 to 3 day delay. With `dataState: all` you also get fresh days, which can still change.
- **For large sites** there is the Bulk data export to BigQuery. It has no row limit and includes everything except anonymised queries. It starts from the day you set it up, with no older data, and the Cloud project needs billing enabled. The first 10 GiB of storage and 1 TiB of queries a month are free.

## Next step

Use the same service account for [Google Analytics 4](/en/blog/claude-code-google-analytics-4/). You only need to enable one more API and add the account to GA4.
