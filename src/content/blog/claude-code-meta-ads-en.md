---
title: "Meta Ads with Claude Code: Create, Launch and Monitor, Even by Voice from Your Phone"
description: "The official Meta Ads MCP server or a system user token: how Claude drafts campaigns, ads and budgets, tracks results and takes dictated commands from your phone."
date: 2026-11-28
lang: en
path: /en/blog/claude-code-meta-ads/
translation: claude-code-meta-oglasi
image: /blog/claude-code-meta-oglasi/cover.png
imageAlt: "Guide: Meta ads with Claude Code, from creation to monitoring from your phone"
about:
  - name: "Meta Marketing API"
  - name: "Model Context Protocol"
    sameAs: "https://en.wikipedia.org/wiki/Model_Context_Protocol"
faq:
  - q: "Is there an official Meta Ads connector for Claude?"
    a: "Yes. Meta runs an Ads MCP server at https://mcp.facebook.com/ads, and its documentation gives the command for Claude Code: claude mcp add --transport http --client-id <META_APP_ID> meta-ads https://mcp.facebook.com/ads. You sign in through Facebook Login for Business."
  - q: "Can Claude launch an ad and spend money on its own?"
    a: "It can if you let it, which is why we recommend a rule that every campaign, ad set and ad is created with the PAUSED status and only activated after your explicit confirmation in the conversation."
  - q: "Can I give Claude commands by voice?"
    a: "Claude Code sessions support dictation, but not voice mode conversations. On your phone, open the Code tab in the Claude app and dictate the command with the microphone on your keyboard."
  - q: "In which unit is the budget set through the API?"
    a: "In the smallest unit of the ad account's currency, so cents for euros or dollars. A daily_budget of 1000 means 10 per day, and on some days Meta may spend up to 25% more than the daily budget."
sources:
  - name: "Meta for Developers: Ads MCP server, get started"
    url: "https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-get-started"
  - name: "Meta for Developers: Marketing API authorization (standard access for your own account)"
    url: "https://developers.facebook.com/docs/marketing-api/get-started/authorization"
  - name: "Meta for Developers: system users, expiring and non-expiring tokens"
    url: "https://developers.facebook.com/docs/marketing-api/system-users/install-apps-and-generate-tokens"
  - name: "Meta for Developers: budgets (minimum currency unit, up to 25% more per day)"
    url: "https://developers.facebook.com/docs/marketing-api/bidding/overview/budgets"
  - name: "Meta for Developers: Special Ad Categories"
    url: "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category"
  - name: "Meta for Developers: Insights API"
    url: "https://developers.facebook.com/docs/marketing-api/insights"
  - name: "Claude Help Center: voice mode and dictation"
    url: "https://support.claude.com/en/articles/11101966-use-voice-mode"
  - name: "Claude Code: scheduled tasks in the cloud"
    url: "https://code.claude.com/docs/en/routines"
howto:
  name: "How to connect Claude Code to Meta ads"
  totalTime: "PT30M"
  steps:
    - "Create or open a Meta developer app and add the use case for the ads MCP server."
    - "Add Meta Ads MCP to Claude Code with claude mcp add and sign in through Facebook Login for Business."
    - "For scripts and scheduled tasks, create a system user, assign it the ad account and generate a token."
    - "Write the rules in CLAUDE.md: everything is created PAUSED, budgets have a cap, activation only on confirmation."
    - "Ask for a first campaign as a draft, review it and confirm activation."
---

Claude Code can now prepare Meta ads from a single sentence: the campaign, an ad set with audience and budget, the creative and the ad. It can also check spend and cost per click every morning and tell you when something is off. And you can dictate the command from your phone while you are out.

This guide shows how to set it up so that Claude never spends money without your confirmation. How to set up Meta Pixel and the Conversions API is covered in the [Meta Pixel and CAPI guide](/en/blog/claude-code-meta-pixel-capi/).

![Diagram: Claude Code, Meta Ads MCP or the Marketing API, the ad account and the Claude app on your phone](/blog/claude-code-meta-oglasi/meta-diagram.png)

## Rules first, then access

Before Claude gets access to the ad account, put these rules in the project's CLAUDE.md:

```text
Meta ads:
- Campaigns, ad sets and ads are always created with the PAUSED status.
- Activation, budget increases and deletion only after my explicit confirmation in the conversation.
- Maximum daily budget per ad set: 20 EUR (daily_budget 2000).
- Before every change, show a table: what changes, old value, new value.
```

Through the API, the budget is set in the smallest currency unit, so cents for euros: `daily_budget: 1000` is 10 euros. On some days Meta may spend up to 25% more than the daily budget, so set your cap with that margin.

## Option A: the official Meta Ads MCP server

Meta runs its own MCP server at `https://mcp.facebook.com/ads`. Through it, Claude gets ready-made tools for reading and creating campaigns.

![Step 1: a Meta developer app, the claude mcp add command and sign-in through Facebook Login for Business](/blog/claude-code-meta-oglasi/meta-step-1-mcp.png)

1. Open [developers.facebook.com/apps](https://developers.facebook.com/apps) and create a new app or open an existing one.
2. Add the **Create & manage ads with ads MCP server** use case.
3. In the **Facebook Login for Business** settings, enter the redirect URL your MCP client requires.
4. Copy the **App ID** and run in the terminal:

```bash
claude mcp add --transport http --client-id <META_APP_ID> meta-ads https://mcp.facebook.com/ads
```

5. In Claude Code, type `/mcp`, choose **meta-ads** and sign in with your Facebook account. Approve the permissions: at least `ads_mcp_management` and `ads_read` (plus `ads_management` to create ads).
6. Test: "List my ad accounts."

Meta says owning an app is not a prerequisite and points to its guide for Meta ads AI connectors for that case. Your own app has the advantage that you choose and control the permissions yourself.

## Option B: a system user token (for scripts and scheduled tasks)

MCP with a browser sign-in is great for conversations. For automatic checks that run without you, you need a token that does not depend on your sign-in.

![Step 2: Business Settings, System users, assigning the ad account and generating a token](/blog/claude-code-meta-oglasi/meta-step-2-token.png)

1. In **Business Settings**, open **Users** → **System users** → **Add**. Choose the **Employee** role (Meta's Ads MCP does not accept tokens of Admin-role system users).
2. Click **Assign assets**, choose the ad account and give it permission to manage campaigns.
3. Click **Generate new token**, choose your app and the `ads_read`, `ads_management` and `business_management` permissions.
4. Choose the lifetime. Meta offers a non-expiring token and one valid for 60 days, and recommends expiring tokens. We recommend 60 days plus a renewal reminder.
5. Store the token as a secret, for example `META_ACCESS_TOKEN`. Never in the code or in CLAUDE.md.

For your own ad account, **standard access** to `ads_read` and `ads_management` is enough. Advanced access is only needed if the app manages other people's accounts.

## How Claude builds a campaign, step by step

When you write "Create a traffic campaign for the blog post on expired domains, 10 euros a day, Croatia, ages 25 to 55", Claude goes through Meta's four levels. Everything is created paused:

![Step 3: campaign, ad set, creative and ad, all with the PAUSED status until you confirm](/blog/claude-code-meta-oglasi/meta-step-3-campaign.png)

1. **Campaign** with an objective, for example `OUTCOME_TRAFFIC`. The `special_ad_categories` field is required; if the ad is not about employment, housing, finance or politics, send an empty list `[]`.
2. **Ad set**: budget (`daily_budget` in cents), audience (country, age, interests), optimisation goal (for example link clicks) and schedule.
3. **Creative**: image or video, text, headline and link.
4. **Ad**, which joins the ad set and the creative.

This is the first call through the Marketing API (option B):

```bash
curl -X POST "https://graph.facebook.com/v27.0/act_<AD_ACCOUNT_ID>/campaigns" \
  -F "name=Blog - expired domains - traffic" \
  -F "objective=OUTCOME_TRAFFIC" \
  -F "special_ad_categories=[]" \
  -F "status=PAUSED" \
  -F "access_token=$META_ACCESS_TOKEN"
```

After creating it, Claude shows you a summary: name, objective, audience, budget and a preview of the text. Only when you write "activate" does it change the status to ACTIVE. Meta then reviews the ad before it runs.

## Monitoring: what to ask and what to check every day

Claude reads results from the Insights API: spend, impressions, clicks, CTR, cost per click and conversions by campaign, ad set or ad, for any period. The numbers are in the ad account's time zone.

Questions worth asking:

- "How much did we spend yesterday per campaign, and what is the CPC compared with the 7-day average?"
- "Which ad has a CTR below 0.5% after 1,000 impressions? Suggest new copy."
- "Compare Meta conversions with GA4 events for the same week."

A real example of an answer about the obituary portal's campaigns is in the [Meta Pixel and CAPI guide](/en/blog/claude-code-meta-pixel-capi/).

## From your phone, by voice

![Step 4: the Code tab in the Claude app, a dictated command and a confirmation before the change](/blog/claude-code-meta-oglasi/meta-step-4-phone.png)

1. On your phone, open the Claude app and the **Code** tab. Your Claude Code cloud sessions are there; they keep running when your laptop is closed.
2. Open the session for the project where Meta is connected.
3. Tap the microphone on your phone's keyboard and dictate a command, for example "Pause the e-book campaign and show me yesterday's spend."
4. Claude shows what it will change. Confirm with one word.

One limitation: Claude's **voice mode** (a spoken conversation) does not work in Claude Code sessions, only **dictation** does. For commands, that is plenty.

**An automatic morning check.** Claude Code in the cloud has scheduled tasks. A task like "every day at 8:00, check spend and CPC and tell me if any campaign is 30% above average" runs without you, and you see the result in the app. The shortest interval between runs is one hour. Such a task needs option B (the token), and the `graph.facebook.com` host must be allowed in the environment's network settings.

## Common errors

![Table of the most common Meta Marketing API errors and how to fix them](/blog/claude-code-meta-oglasi/meta-step-5-errors.png)

| Error | Cause and fix |
|---|---|
| special_ad_categories is missing | The field is required when creating a campaign. Send `[]` if the ad is not in a special category. |
| Budget too low | The amount was entered in euros instead of cents, or is below the minimum. `/act_<ID>/minimum_budgets` returns the minimum. |
| No permission for the ad account | The system user was not assigned the account (Assign assets), or the token lacks `ads_management`. |
| Token expired | A 60-day token has to be renewed. Generate a new one and replace the secret. |
| Too many calls | Meta limits calls per ad account. The `X-Business-Use-Case-Usage` response header tells you when you can continue. |

## Next step

The same morning report can include SEO too: Search Console, GA4 and Bing in one email. The setup is in [a daily SEO report by email with Claude](/en/blog/daily-seo-report-claude/).
