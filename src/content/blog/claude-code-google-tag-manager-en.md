---
title: "How to Connect Claude Code to Google Tag Manager, Step by Step"
description: "Claude changes the code and the Tag Manager tags in the same task. Exact clicks, permission levels, the API flow to publishing, quotas and common errors."
date: 2026-11-01
updated: 2026-11-28
lang: en
path: /en/blog/claude-code-google-tag-manager/
translation: claude-code-google-tag-manager
image: /blog/claude-code-google-tag-manager/cover.png
imageAlt: "Guide: how to connect Claude Code to Google Tag Manager"
faq:
  - q: "Which Tag Manager permission should Claude get?"
    a: "Read if it only reads the setup, Edit if it prepares changes in a workspace, Approve if it may create a version, and Publish only if it may also publish. We suggest starting with Approve: Claude prepares the version and you publish it after review."
  - q: "Is there an official Tag Manager MCP server?"
    a: "Google has not released one. There is an open source MCP server from Stape, and Claude Code can also work directly with the Tag Manager API through a service account, as this guide describes."
  - q: "Why does the Tag Manager API return 403 when Claude makes many changes?"
    a: "The API allows 10,000 requests per day but only 0.25 requests per second per project, which is one request every four seconds. Claude has to pause between calls or batch the changes."
sources:
  - name: "Tag Manager API: limits and quotas"
    url: "https://developers.google.com/tag-platform/tag-manager/api/v2/limits-quotas"
  - name: "Tag Manager API: authorization and scopes"
    url: "https://developers.google.com/tag-platform/tag-manager/api/v2/authorization"
  - name: "Tag Manager Help: users and permissions"
    url: "https://support.google.com/tagmanager/answer/6107011?hl=en"
  - name: "Tag Manager Help: workspaces"
    url: "https://support.google.com/tagmanager/answer/7059647?hl=en"
  - name: "Tag Manager API: create_version"
    url: "https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.workspaces/create_version"
  - name: "Tag Manager API: publish"
    url: "https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.versions/publish"
  - name: "Tag Manager Help: Preview and Tag Assistant"
    url: "https://support.google.com/tagmanager/answer/10039345?hl=en"
howto:
  name: "How to connect Claude Code to Google Tag Manager"
  totalTime: "PT15M"
  steps:
    - "In the service account's Google Cloud project, enable the Tag Manager API."
    - "In Tag Manager, open Admin, User Management and add the service account email."
    - "Choose the container permission: Read, Edit, Approve or Publish."
    - "Put the account and container IDs and the publishing rules in CLAUDE.md."
    - "Test it: ask Claude to list the tags in the container."
---

The most common problem with conversion tracking is a mismatch between the code and Tag Manager. A developer changes a form, and the tag in Tag Manager is still waiting for the old event. When Claude Code has access to both the code and Tag Manager, it changes both in the same task.

This is the third of our guides that accompany our [case study on Claude Code on an obituary portal](/en/blog/claude-code-case-study-obituaries/). You use the service account from the [Search Console guide](/en/blog/claude-code-google-search-console/) here too.

## What you need

- The **Administrator** role on the Tag Manager account (only administrators add users).
- The service account from the [Search Console guide](/en/blog/claude-code-google-search-console/), or a new one created the same way.
- The account and container IDs. You see them in the address bar when you open the container: `tagmanager.google.com/#/container/accounts/`**account ID**`/containers/`**container ID**.

## Step 1: enable the Tag Manager API

1. Open [console.cloud.google.com](https://console.cloud.google.com/) and check that the project with the service account is selected.
2. ☰ → **APIs & Services** → **Library**.
3. Search for **Tag Manager API** → **Enable**.

## Step 2: add the service account to Tag Manager

1. In Tag Manager, open the **Admin** tab.
2. In the account column, click **User Management**.
3. Top right, **+** → **Add users**.
4. Enter the service account email. Leave the account permission at **User** (not Administrator).
5. Below, under **Container permissions**, choose a level next to your container and click **Invite**.

![Step 2: Tag Manager permission levels and what each lets Claude do](/blog/claude-code-google-tag-manager/gtm-step-1-permissions.png)

| Permission | What Claude may do |
|---|---|
| **Read** | Only read tags, triggers and variables. |
| **Edit** | Change a workspace, but not create versions or publish. |
| **Approve** | Create a version, but not publish it. |
| **Publish** | Create and publish a version. |

We use Publish, with the rule that Claude publishes every version with a name and description, and only after the code change is merged. For the first month we suggest **Approve**: Claude prepares the version, and you check it in Preview and publish it yourself.

## Step 3: write the rules in CLAUDE.md

Three sentences in the project's CLAUDE.md save a lot of explaining:

```text
Tag Manager: account 6012345678, container 187654321 (GTM-XXXXXXX).
Access through the Tag Manager API with the service account from GOOGLE_SA_KEY_B64.
Every version has a name and description; publish only after a merged PR and a Preview check.
```

Test: ask "List the tags and triggers in the container." If you get a list, it works.

## Step 4: agree how events are sent

The code pushes events to the dataLayer, and Tag Manager reads them and forwards them to GA4, Meta and Google Ads. On the obituary portal it looks like this:

```js
window.dataLayer.push({ ecommerce: null });
window.dataLayer.push({
  event: 'begin_checkout',
  ecommerce: { currency: 'EUR', value: 39, items: [{ item_id: 'digitalni-memorijal' }] }
});
```

In Tag Manager, each such event has a "Custom Event" trigger and a tag that forwards it. For groups of events we use one trigger with a regex, so a new event from the same group does not need a new tag.

![Event flow from dataLayer.push in the code, through a trigger in Tag Manager, to the GA4 and Google Ads tags, with the real names from the container](/blog/claude-code-google-tag-manager/gtm-flow.png)

## Step 5: how Claude changes the container

Through the API, Claude does the same as you would in the interface:

1. creates a workspace,
2. adds or changes tags, triggers and variables,
3. creates a version with a name and a description,
4. publishes it.

Since 16 October, 9 versions have been published on the portal this way:

![Version history of the Tag Manager container from v7 to v15 with dates and descriptions](/blog/claude-code-google-tag-manager/gtm-versions.png)

The descriptions matter. When someone asks in a month why the conversions differ, the version history says what was changed and why.

### The API flow, step by step

![The change flow through the Tag Manager API: workspace, changes, version, Preview and publish](/blog/claude-code-google-tag-manager/gtm-step-2-api-flow.png)

1. **Workspace.** Free Tag Manager allows at most three concurrent workspaces (the default one and two custom ones). So Claude works in one named workspace, such as "claude-checkout", instead of opening a new one for every small change.
2. **Changes.** Tags, triggers and variables are changed as in the interface, only through the API.
3. **Version.** The `create_version` call turns the workspace into a version and deletes that workspace. The name and description go here.
4. **Preview.** In Tag Manager, click **Preview**; it opens Tag Assistant (tagassistant.google.com), where you see which tags fired on your site.
5. **Publish.** The `publish` call on the version. It needs the Publish permission and the `tagmanager.publish` scope.

## What to watch out for

- **Duplicate events.** If the same event is sent by both the code and a tag in Tag Manager, it will be counted twice. This happened to us with Meta StartMemorial: we paused the tag, brought it back because the campaign was optimising for it, then paused it again once the code started sending the correct event.
- **Review before publishing.** For bigger changes, ask Claude to create a version without publishing it, then check it in Preview mode.
- **Cookie consent.** Tags must respect consent. In our setup the code does not push events without consent, so Tag Manager has nothing to send.

## Limits and common errors

The Tag Manager API has two quotas per Google Cloud project: **10,000 requests per day** and **0.25 requests per second**, which is one request every four seconds. The daily quota is rarely reached. The rate is reached immediately if Claude changes twenty tags in a loop, so tell it in CLAUDE.md to wait five seconds between calls.

![Table of the most common Tag Manager API errors and how to fix them](/blog/claude-code-google-tag-manager/gtm-step-3-errors.png)

| Error | Cause and fix |
|---|---|
| 403 with a quota (rate limit) message | More than one request every four seconds. Pause between calls. |
| 403 insufficient permissions | The service account lacks the container permission (for example Edit while trying to create a version). Raise it in User Management. |
| Tag Manager API has not been used in project … | The API is enabled in another project. Repeat step 1 in the service account's project. |
| Error when creating a workspace | Three workspaces already exist. Publish or delete one. |

**An alternative without your own code:** Stape has released an open source MCP server for Tag Manager. It is not a Google product, so check which permissions it asks for before you connect it.

## Next step

Meta events are sent from both the browser and the server. How to connect them without duplicate conversions is described in the [guide to Meta Pixel, Conversions API and Meta Ads](/en/blog/claude-code-meta-pixel-capi/).
