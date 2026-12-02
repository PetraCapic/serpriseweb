---
title: "IndexNow After Every Deploy, Automatically, Step by Step"
description: "Key, key file, a Netlify plugin that sends only new and changed pages, a rule for Claude Code, response codes and the check in Bing Webmaster Tools."
date: 2026-12-02
lang: en
path: /en/blog/indexnow-after-deploy/
translation: indexnow-nakon-deploya
image: /blog/indexnow-nakon-deploya/cover.png
imageAlt: "Guide: IndexNow after every deploy, automatically"
about:
  - name: "IndexNow"
    sameAs: "https://en.wikipedia.org/wiki/IndexNow"
  - name: "Netlify"
  - name: "Bing Webmaster Tools"
faq:
  - q: "Does IndexNow send URLs to Google?"
    a: "No. A submission is shared with every search engine that supports IndexNow (Bing, Yandex, Seznam, Naver, Yep and others). Google is not on the official list. For Google, use your sitemap and Search Console."
  - q: "How many URLs can I send at once?"
    a: "Up to 10,000 URLs in one POST request. Do not resubmit the same URL many times a day without a real change; for frequently updated pages IndexNow suggests waiting at least 5 minutes between submissions."
  - q: "Does a 200 response mean the page is indexed?"
    a: "No. 200 only means the submission was received. The search engine still decides whether to index the page, depending on quality, crawl quota and technical issues such as noindex or a 404."
  - q: "Should I send every page after every deploy?"
    a: "No. Send only new, changed and removed pages. IndexNow accepts a full submission after a migration or redesign; for the complete inventory use your sitemap."
sources:
  - name: "IndexNow: documentation (key, key file, 10,000 URLs, response codes)"
    url: "https://www.indexnow.org/documentation"
  - name: "IndexNow: FAQ (frequency, sitemaps, endpoints)"
    url: "https://www.indexnow.org/faq"
  - name: "IndexNow: participating search engines"
    url: "https://www.indexnow.org/searchengines.json"
  - name: "Netlify: develop build plugins (onPostBuild, onSuccess)"
    url: "https://docs.netlify.com/extend/develop-and-share/develop-build-plugins/"
  - name: "Bing Webmaster Blog: IndexNow Insights"
    url: "https://blogs.bing.com/webmaster/March-2024/Optimize-your-Impact-with-IndexNow-Insights"
  - name: "Search Engine Land: the new IndexNow Insights report"
    url: "https://searchengineland.com/bing-webmaster-tools-gains-new-indexnow-insights-top-seo-insights-report-438100"
howto:
  name: "How to send IndexNow automatically after every deploy"
  totalTime: "PT20M"
  steps:
    - "Generate a key and put the file {key}.txt at the site root."
    - "Save the key in the Netlify variable INDEXNOW_KEY."
    - "Add a local build plugin that compares sitemap pages with the previous build."
    - "In onSuccess, send only the difference to api.indexnow.org, production only."
    - "Check the deploy log and the IndexNow report in Bing Webmaster Tools."
---

IndexNow tells search engines that a page changed, so they don't have to wait for their crawler to find it. One submission reaches every engine that supports it: Bing (and so Copilot), Yandex, Seznam, Naver, Yep and others. Google is not one of them.

The most common mistake is sending every page after every deploy. IndexNow pushes back on that (HTTP 429) and it doesn't help anyway. Below is a setup that sends only what really changed, and only once the deploy succeeded.

![Diagram: key, key file, content hash in the build, successful deploy, only the difference sent](/blog/indexnow-nakon-deploya/indexnow-diagram.png)

## What you need

- A static site on Netlify (the example is Astro, but any generator that builds a sitemap works).
- A sitemap in the build output (`@astrojs/sitemap` creates `sitemap-0.xml`).
- Access to the site settings on Netlify (environment variables).
- 20 minutes.

## Step 1: the key and the key file

The key proves you own the site. Per the documentation it is 8 to 128 characters long and may contain lowercase and uppercase letters, numbers and dashes.

1. Generate a key, for example with `uuidgen` in a terminal, or ask Claude.
2. Create a file `{key}.txt` that contains only that key, UTF-8 encoded.
3. In Astro, put it in `public/`, so it is served at `https://yoursite.com/{key}.txt`.
4. Open that URL in a browser. It must show only the key.

![Step 1: the key file at the site root](/blog/indexnow-nakon-deploya/indexnow-step-1-key.png)

The file can live in a subfolder, but then every request must include `keyLocation`, and the key only covers URLs inside that folder. The documentation strongly recommends the site root.

## Step 2: the key in Netlify

In Netlify open **Site configuration**, then **Environment variables**, and add `INDEXNOW_KEY` with the same value. The key stays out of the code, and the plugin only uses it on production deploys.

## Step 3: a local build plugin

Netlify build plugins hook into each stage of a build. Two of them matter here:

- **onPostBuild** runs when the build is done, before the deploy. That is where we work out what changed.
- **onSuccess** runs when the deploy succeeds. Only then do we send, otherwise a search engine might fetch the old version.

How does the plugin know what changed? For every sitemap page it hashes the content inside `<main>` and compares it with the hash from the previous build, kept in Netlify's build cache. Navigation, footer and CSS file names are left out, so a menu change does not resubmit the whole site.

![Step 2: netlify.toml and the plugin's two functions](/blog/indexnow-nakon-deploya/indexnow-step-2-plugin.png)

Create a folder `plugins/indexnow` with three files.

`plugins/indexnow/manifest.yml`:

```yaml
name: indexnow-changed-pages
inputs:
  - name: host
```

`plugins/indexnow/package.json`:

```json
{ "type": "module" }
```

`plugins/indexnow/index.js`:

```js
// Netlify build plugin: after a successful production deploy, send only new, changed and removed pages to IndexNow.
// Key: env INDEXNOW_KEY (8-128 chars: a-z, A-Z, 0-9, -), key file at https://<host>/<key>.txt
// Changed = the text inside <main> differs from the previous build (hashes kept in Netlify's build cache).
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const CACHE_FILE = '.indexnow-hashes.json';
const SEND_FILE = '.indexnow-send.json';   // handed from onPostBuild to onSuccess

async function htmlFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name === 'index.html') out.push(p);
  }
  return out;
}

async function sitemapUrls(publishDir) {
  const urls = new Set();
  for (const f of await readdir(publishDir)) {
    if (!/^sitemap-\d+\.xml$/.test(f)) continue;
    const xml = await readFile(join(publishDir, f), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(m[1]);
  }
  return urls;
}

function urlOf(file, publishDir, host) {
  const path = file.slice(publishDir.length).replace(/index\.html$/, '').replaceAll('\\', '/');
  return `https://${host}${path.startsWith('/') ? path : '/' + path}`;
}

export const onPostBuild = async ({ constants, inputs, utils }) => {
  const dir = constants.PUBLISH_DIR;
  const host = inputs.host;
  const inSitemap = await sitemapUrls(dir);
  const now = {};
  for (const f of await htmlFiles(dir)) {
    const url = urlOf(f, dir, host);
    if (!inSitemap.has(url)) continue;               // only pages we want indexed
    const html = await readFile(f, 'utf8');
    const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0];
    now[url] = createHash('sha256').update(main).digest('hex').slice(0, 16);
  }
  const restored = await utils.cache.restore(CACHE_FILE);
  let toSend;
  const before = restored ? JSON.parse(await readFile(CACHE_FILE, 'utf8')) : null;
  if (!before) {
    toSend = Object.keys(now);                        // first run: everything once
  } else {
    const changed = Object.keys(now).filter((u) => now[u] !== before[u]);
    const removed = Object.keys(before).filter((u) => !(u in now));
    toSend = [...changed, ...removed];
  }
  await writeFile(SEND_FILE, JSON.stringify(toSend));
  await writeFile(CACHE_FILE, JSON.stringify(now));
  await utils.cache.save(CACHE_FILE);
  console.log(`IndexNow: ${toSend.length} of ${Object.keys(now).length} sitemap URLs new, changed or removed`);
};

export const onSuccess = async ({ inputs }) => {
  const key = process.env.INDEXNOW_KEY;
  const toSend = JSON.parse(await readFile(SEND_FILE, 'utf8').catch(() => '[]'));
  if (process.env.CONTEXT !== 'production' || !key || toSend.length === 0) {
    console.log(`IndexNow: nothing sent (context ${process.env.CONTEXT}, ${toSend.length} URLs)`);
    return;
  }
  for (let i = 0; i < toSend.length; i += 10000) {     // protocol limit: 10,000 URLs per POST
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: inputs.host, key, urlList: toSend.slice(i, i + 10000) }),
    });
    console.log(`IndexNow: HTTP ${res.status} for ${Math.min(10000, toSend.length - i)} URLs`);
  }
};
```

And in `netlify.toml`:

```toml
[[plugins]]
  package = "/plugins/indexnow"
  [plugins.inputs]
    host = "yoursite.com"
```

Three things the plugin does on purpose:

- **Sitemap URLs only.** Thank-you pages, noindex pages and anything you don't want indexed never reach IndexNow.
- **Removed pages are sent.** The documentation asks for submissions on deleted content too, so engines drop it faster.
- **The first build sends everything once.** There is no previous hash, so everything is "new". IndexNow accepts that for a first submission and after a migration.

One limit to know: if the build passes but the deploy fails, that difference is not sent. The next change to the same page goes out as usual.

## Step 4: test without sending

Before switching it on, we ran the plugin against the serprise.agency build with a fake cache and no key, so nothing reached any search engine:

![Step 3: tested on our build, 67 URLs the first time, then only the changed page](/blog/indexnow-nakon-deploya/indexnow-step-3-test.png)

- First build: 67 of 67 sitemap URLs flagged (no cache yet).
- Two builds of the same code: 0 changes. The hash is stable, no false changes caused by the build.
- One page edited by hand: 1 URL to send.
- In a deploy preview context: nothing sent.

## Step 5: a rule for Claude Code

When Claude Code writes and publishes content, two sentences in `CLAUDE.md` prevent double submissions and manual calls:

```text
IndexNow is sent by the Netlify plugin (plugins/indexnow) after a successful production deploy.
Do not call IndexNow by hand; after publishing, check the deploy log for "IndexNow: HTTP 200".
```

If the site is not on Netlify, flip the rule: after the deploy, Claude sends only the URLs it added, changed or removed in that task, in one POST request:

```bash
curl -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d '{"host":"yoursite.com","key":"'"$INDEXNOW_KEY"'","urlList":["https://yoursite.com/blog/new-post/"]}'
```

## Response codes

![IndexNow response codes and what they mean](/blog/indexnow-nakon-deploya/indexnow-codes.png)

| Code | Meaning | What to do |
|---|---|---|
| 200 | URLs received | Nothing. |
| 202 | Received, key validation pending | Wait; make sure the key file is public. |
| 400 | Invalid format | Check the JSON and the Content-Type header. |
| 403 | Key not valid | The key file is missing or does not contain the same key. |
| 422 | URLs not on the host, or key does not match the schema | Host in the JSON and in the URLs must match, with or without www. |
| 429 | Too many requests | You submit too often or resend the same URLs. |

A 200 only means the submission was received. The IndexNow FAQ lists why a page may still not be indexed: crawl quota, thin or duplicate content, 404s, noindex and robots.txt blocks.

## Step 6: check it in Bing Webmaster Tools

![Step 4: the IndexNow report in Bing Webmaster Tools](/blog/indexnow-nakon-deploya/indexnow-step-4-bing.png)

1. Open the site in [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Open the **IndexNow** report (IndexNow Insights).
3. Compare the URLs with your deploy log. They should be exactly the pages you changed.
4. For a URL that is not indexed, look at the reason.

According to Search Engine Land, the new version of the report shows the latest 1,000 submitted URLs with index status and first indexed date. If the report stays empty, check the deploy log first: it must say `IndexNow: HTTP 200 for N URLs`.

If Bing Webmaster Tools is not connected to Claude Code yet, see our guide [How to connect Claude Code to Bing Webmaster Tools](/en/blog/claude-code-bing-webmaster-tools/).

## Common mistakes

- **Sending the whole sitemap after every deploy.** It quickly leads to 429s and speeds up nothing.
- **Sending before the deploy is live.** The engine fetches the old version. That's why `onSuccess`, not `onPostBuild`.
- **Host with www, URLs without.** Response 422.
- **The key in the repository.** It is not a password, but an environment variable is the better place.
- **Expecting IndexNow to speed up Google.** It doesn't. For Google, your sitemap, internal links and Search Console still do the work.
