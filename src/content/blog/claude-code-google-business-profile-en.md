---
title: "How to Connect Claude Code to Google Business Profile, Step by Step"
description: "An API access request, an OAuth client and a refresh token: then Claude reads your profile's calls, clicks and keywords and drafts replies to reviews."
date: 2026-11-30
lang: en
path: /en/blog/claude-code-google-business-profile/
translation: claude-code-google-business-profile
image: /blog/claude-code-google-business-profile/cover.png
imageAlt: "Guide: how to connect Claude Code to Google Business Profile"
about:
  - name: "Google Business Profile"
    sameAs: "https://en.wikipedia.org/wiki/Google_Business_Profile"
faq:
  - q: "Can I connect Google Business Profile to Claude without Google's approval?"
    a: "Not through the API. Google gives every project a quota of 0 until it approves the access request. The request requires a profile that has been verified and active for at least 60 days and a website on the profile."
  - q: "How do I know my GBP API request was approved?"
    a: "In the Google Cloud Console, look at the quotas for the Business Profile APIs. A quota of 0 queries per minute means the project is not approved yet; 300 means it is. Google also sends an email after the review."
  - q: "Can a service account access Google Business Profile?"
    a: "For the Business Profile APIs, Google asks for an OAuth 2.0 client and a sign-in by a user who manages the profile. That is why this guide uses an OAuth client and a refresh token, not a service account as for Search Console."
  - q: "Should Claude reply to reviews on its own?"
    a: "Technically it can, through the updateReply method. We recommend that Claude only drafts the replies and you approve them, because a reply is public and signed with the business name."
sources:
  - name: "Google Business Profile APIs: prerequisites and access request"
    url: "https://developers.google.com/my-business/content/prereqs"
  - name: "Google Business Profile APIs: basic setup (APIs, OAuth client)"
    url: "https://developers.google.com/my-business/content/basic-setup"
  - name: "Google Business Profile APIs: quota limits"
    url: "https://developers.google.com/my-business/content/limits"
  - name: "Business Profile Performance API: DailyMetric"
    url: "https://developers.google.com/my-business/reference/performance/rest/v1/DailyMetric"
  - name: "Business Profile Performance API: monthly search keywords"
    url: "https://developers.google.com/my-business/reference/performance/rest/v1/locations.searchkeywords.impressions.monthly/list"
  - name: "Google Business Profile APIs: reviews"
    url: "https://developers.google.com/my-business/content/review-data"
  - name: "Google Identity: OAuth 2.0 (a refresh token in Testing status lasts 7 days)"
    url: "https://developers.google.com/identity/protocols/oauth2"
  - name: "BrightLocal: Local AI Visibility Study"
    url: "https://www.brightlocal.com/research/local-ai-visibility-study/"
howto:
  name: "How to connect Claude Code to Google Business Profile"
  totalTime: "PT40M"
  steps:
    - "In your Google Cloud project, find the project number."
    - "Submit an Application for Basic API Access through the GBP API contact form."
    - "Once the quota shows 300 queries per minute, enable the Business Profile APIs."
    - "Set up the OAuth consent screen and an OAuth client of type Desktop app."
    - "Sign in once and store the refresh token as the GBP_REFRESH_TOKEN secret."
    - "Test it: ask Claude to list your accounts and locations."
---

Once Google Business Profile is connected to Claude Code, Claude pulls how many people called, clicked through to your website or asked for directions, which keywords you were shown for, and which reviews are waiting for a reply. It drafts the replies in your style, and you only approve them.

Why it matters right now: BrightLocal analysed 200,085 local searches in ChatGPT, Google AI Mode and AI Overviews for 1,300 locations. **Google Business Profile was the most cited source, with 28.6% of all citations**, and it was cited for 94% of the businesses analysed. Google's AI tools rely on it most. ChatGPT barely uses it and looks more at Yelp and your website.

This follows our [Search Console guide](/en/blog/claude-code-google-search-console/). You use the same Google Cloud project here, but the process is different: Google requires approval and a user sign-in for these APIs, not a service account.

![How Claude Code connects to Google Business Profile: request, APIs, OAuth client, refresh token and test](/blog/claude-code-google-business-profile/gbp-diagram.png)

## What you need

- A Google Business Profile that has been **verified and active for at least 60 days**. It can be yours or a client's that you manage.
- **A website listed on the profile**.
- An email that is an **owner or manager** of that profile.
- A Google Cloud project (the same one as for Search Console).
- 40 minutes of work and a few days of waiting for approval.

## Before you start: two traps

1. **Without approval, the quota is 0.** The APIs exist in the Cloud Console, but every call fails until Google approves the request. Send the request first (step 2), and do the other steps while you wait.
2. **Google Workspace can block the profile.** If you use a Workspace account, the admin must have Google Business Profile turned on for your account. Otherwise the API returns `403 PERMISSION_DENIED`.

## Step 1: find your project number

1. Open [console.cloud.google.com](https://console.cloud.google.com/) and select the project.
2. On the **Dashboard**, in the **Project info** card, copy the **Project number** (digits only, for example 123456789012). It is not the Project ID.

## Step 2: request API access

1. Open Google's contact form for the Business Profile API (linked on the [Prerequisites](https://developers.google.com/my-business/content/prereqs) page).
2. In the drop-down, choose **Application for Basic API Access**.
3. Enter the project number, business name, website and email. **The email must be an owner or manager of the profile**, or the request fails.
4. Submit and wait for Google's email.

![Step 2: the Application for Basic API Access form, the project number and the quota check, 0 or 300 queries per minute](/blog/claude-code-google-business-profile/gbp-step-1-access-request.png)

**How to check the status without waiting for the email:** in the Cloud Console, open **APIs & Services** → **Enabled APIs & services** → any Business Profile API → **Quotas**. If it shows **0** queries per minute, the request has not been approved yet. If it shows **300**, it has. If it is rejected, Google asks you to meet every requirement before you apply again.

## Step 3: enable the Business Profile APIs

After approval, in **APIs & Services** → **Library**, enable:

- **Google My Business API** (reviews and posts; only visible after approval),
- **My Business Account Management API** (accounts),
- **My Business Business Information API** (locations, hours, categories),
- **Business Profile Performance API** (calls, clicks, directions, keywords),
- if needed, the Verifications, Notifications, Place Actions and Lodging APIs.

## Step 4: create an OAuth client

1. **APIs & Services** → **OAuth consent screen**. Choose **External** (or Internal if you are in Workspace) and enter an app name and email.
2. When you have finished testing, click **Publish app** (status **In production**). The reason is in step 5.
3. **APIs & Services** → **Credentials** → **Create credentials** → **OAuth client ID**.
4. Application type: **Desktop app**. Click **Create** and download the JSON with the Client ID and Client secret.

![Step 4: OAuth consent screen, Publish app and an OAuth client ID of type Desktop app](/blog/claude-code-google-business-profile/gbp-step-2-oauth.png)

## Step 5: one sign-in and a refresh token

Claude Code cannot click "Allow" for you, so you sign in once yourself. Ask Claude:

```text
Write a script scripts/gbp-token.mjs that uses the OAuth client from client_secret.json
to open a sign-in for the https://www.googleapis.com/auth/business.manage scope,
receives the code on localhost and prints the refresh token. Save nothing in the repository.
```

Run it on your computer, sign in with the email that manages the profile and click **Allow**. If Google warns that the app is not verified, for your own app click **Advanced** and continue. Store the refresh token as a secret, together with the client:

```bash
GBP_CLIENT_ID=...apps.googleusercontent.com
GBP_CLIENT_SECRET=...
GBP_REFRESH_TOKEN=1//0g...
```

![Step 5: the refresh token script, a sign-in with the business.manage scope and three stored secrets](/blog/claude-code-google-business-profile/gbp-step-3-token.png)

**The 7-day trap:** if the OAuth consent screen is left in **Testing** status, Google issues a refresh token that expires after 7 days. Reports then work for a week and stop with an `invalid_grant` error. That is why you publish the app in step 4.

## Step 6: test it

Add to CLAUDE.md: "Google Business Profile: the OAuth secrets are in GBP_CLIENT_ID, GBP_CLIENT_SECRET and GBP_REFRESH_TOKEN." Then ask:

1. "List my Business Profile accounts." (the call `GET https://mybusinessaccountmanagement.googleapis.com/v1/accounts`)
2. "List the locations for that account, with name and address." (Business Information API, field `readMask=name,title,storefrontAddress`)

If you get a list of locations, it works. Put the location number (`locations/1234567890`) in CLAUDE.md.

## What Claude can pull and do

![Metrics from the Business Profile Performance API: views on Maps and Search, calls, website clicks, directions, messages and bookings](/blog/claude-code-google-business-profile/gbp-metrics.png)

| Data | Method | What you get |
|---|---|---|
| Profile views | fetchMultiDailyMetricsTimeSeries | Views on Google Maps and Search, split by mobile and desktop, per day |
| Actions | same | Call clicks (CALL_CLICKS), website clicks (WEBSITE_CLICKS), directions (BUSINESS_DIRECTION_REQUESTS), messages, bookings |
| Keywords | searchkeywords.impressions.monthly | Queries you were shown for, by month (for rare queries Google returns a threshold instead of an exact count) |
| Reviews | accounts.locations.reviews | Reviews with rating and text, and a reply through updateReply |
| Profile data | Business Information API | Hours, categories, description, attributes |
| Posts | accounts.locations.localPosts | New posts on the profile (offers, events, updates) |

One view means one user per day: if the same person sees you several times on the same day, Google counts one view.

Questions worth asking:

- "Compare calls and website clicks by week for the last 3 months. When did they drop, and did anything change on the profile then?"
- "Which keywords bring views to the profile that we do not cover as a topic on the website?"
- "List unanswered reviews from the last 30 days and draft a reply for each, short and not templated."

## Reviews: Claude drafts, you approve

![The review reply flow: Claude pulls unanswered reviews, drafts replies, you approve, Claude publishes](/blog/claude-code-google-business-profile/gbp-reviews.png)

One Reddit user wrote that fixing listings and replying to reviews takes their team about 6 hours a week, and that someone on the team has to approve every reply first. We recommend the same flow with Claude:

1. Once a day, Claude pulls the unanswered reviews.
2. For each one it drafts a reply: thanks with a concrete detail from the review; for negative ones an apology and an invitation to get in touch, with no promises you cannot keep.
3. You review the table of drafts and write "publish 1, 3 and 4".
4. Claude publishes the chosen ones through `updateReply`.

Put the rule in CLAUDE.md: "Review replies are published only after my confirmation, never automatically."

## Limits

| Limit | Value |
|---|---|
| API requests, after approval | 300 per minute |
| Edits to one profile | 10 per minute, cannot be increased |
| Creating locations | 300 per day |
| Updating locations | 10,000 per day |

With one or a few profiles you will not come close. The only one that matters is 10 edits per minute per profile: if Claude changes holiday hours on 20 locations, have it pause between edits.

## Common errors

![Table of the most common errors when connecting Google Business Profile and how to fix them](/blog/claude-code-google-business-profile/gbp-step-4-errors.png)

| Error | Cause and fix |
|---|---|
| Quota 0 or a quota error on every call | The access request has not been approved yet. Check Quotas (step 2). |
| Google My Business API is not visible in the Library | It only appears after the request is approved. |
| 403 PERMISSION_DENIED | The Workspace admin has not turned on Google Business Profile for your account, or the signed-in email does not manage the profile. |
| invalid_grant after a week | The OAuth consent screen is in Testing status, so the refresh token expires in 7 days. Publish the app and repeat step 5. |
| Empty list of locations | A different Google account is signed in, or `readMask` is missing. |

## While you wait for approval

Approval can take a while. In the meantime, Claude can work with data you export from the profile interface or with screenshots of the statistics, and you can already write the review rules in CLAUDE.md.

## Next step

Once the profile is connected, its calls and clicks can go into the [daily SEO report by email](/en/blog/daily-seo-report-claude/), alongside Search Console, GA4 and Bing.
