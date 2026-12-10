---
title: "Build a website with Claude Code in an afternoon: free Netlify hosting and a Cloudflare domain, step by step"
description: "Claude Code writes the site, Netlify hosts it for free, Cloudflare sells the domain at cost. Every click, DNS records, permissions, a cost calculator and common errors."
date: 2026-12-10
lang: en
path: /en/blog/claude-code-netlify-cloudflare/
translation: claude-code-netlify-cloudflare
image: /blog/claude-code-netlify-cloudflare/cover.png
imageAlt: "Guide: a website built with Claude Code, hosted on Netlify, with a Cloudflare domain"
about:
  - name: "Claude Code"
  - name: "Netlify"
    sameAs: "https://en.wikipedia.org/wiki/Netlify"
  - name: "Cloudflare"
    sameAs: "https://en.wikipedia.org/wiki/Cloudflare"
faq:
  - q: "Is Netlify really free for a small website?"
    a: "The free plan has 300 credits a month and is never charged. A production deploy uses 15 credits, bandwidth 20 credits per GB and 10,000 requests 2 credits. For a small static site with a few thousand visits that is usually enough. When the credits run out, Netlify pauses every project on the account and visitors see a \"Site not available\" page."
  - q: "Do I need a paid Claude plan to use Claude Code?"
    a: "Yes. Claude Code is not part of the free plan. The cheapest plan with Claude Code is Pro: $20 a month, or $17 a month billed annually."
  - q: "Can I buy any domain extension on Cloudflare?"
    a: "No. Cloudflare sells more than 400 extensions, but only a few country codes, such as .uk, .us, .ca and .co. If yours is not on its list, register it with another registrar and you can still run its DNS on Cloudflare's free plan."
  - q: "Why must the DNS records be DNS only and not Proxied?"
    a: "When a record is Proxied (orange cloud), traffic goes through Cloudflare first. Netlify recommends turning the proxy off, because it causes SSL certificate and caching problems. So keep both records, for the domain and for www, on DNS only (grey cloud)."
  - q: "How long until the domain works?"
    a: "Netlify says DNS changes can take up to a day. With Cloudflare it is usually done in minutes, and Netlify then issues the HTTPS certificate on its own."
  - q: "Should I let Claude do everything without asking?"
    a: "For a first version on an account that holds nothing else, it speeds things up. Netlify recommends letting read-only tools run on their own and keeping deletes and changes behind approval. In Claude Code, use bypassPermissions mode only in an isolated environment."
sources:
  - name: "Netlify Docs: Set up Claude for Netlify"
    url: "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/set-up-claude-for-netlify/"
  - name: "Netlify Docs: Set up Claude Code for Netlify"
    url: "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/set-up-claude-code-for-netlify/"
  - name: "Netlify Docs: Credit-based pricing plans"
    url: "https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/"
  - name: "Netlify Docs: How credits work"
    url: "https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/"
  - name: "Netlify Docs: Configure external DNS for a custom domain"
    url: "https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/"
  - name: "Netlify Support Forums: problems with Cloudflare in front of Netlify"
    url: "https://answers.netlify.com/t/support-guide-what-problems-could-occur-when-using-cloudflare-in-front-of-netlify/138"
  - name: "Cloudflare Docs: Registrar"
    url: "https://developers.cloudflare.com/registrar/"
  - name: "Cloudflare Docs: Register a new domain"
    url: "https://developers.cloudflare.com/registrar/get-started/register-domain/"
  - name: "Cloudflare Docs: Proxy status, use cases"
    url: "https://developers.cloudflare.com/dns/proxy-status/use-cases/"
  - name: "Claude Code Docs: Overview"
    url: "https://code.claude.com/docs/en/overview"
  - name: "Claude Code Docs: Permission modes"
    url: "https://code.claude.com/docs/en/permission-modes"
  - name: "Claude: Pricing"
    url: "https://claude.com/pricing"
  - name: "Cloudflare Docs: Pages limits"
    url: "https://developers.cloudflare.com/pages/platform/limits/"
  - name: "GitHub Docs: GitHub Pages limits"
    url: "https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits"
  - name: "Vercel Docs: Hobby plan"
    url: "https://vercel.com/docs/plans/hobby"
  - name: "Render Docs: Deploy for free"
    url: "https://render.com/docs/free"
  - name: "Google Search Central: crawl budget"
    url: "https://developers.google.com/crawling/docs/crawl-budget"
  - name: "Netlify Docs: Manage multiple domains (www as primary domain)"
    url: "https://docs.netlify.com/manage/domains/manage-domains/manage-multiple-domains/"
  - name: "Cloudflare: TLD policies"
    url: "https://www.cloudflare.com/tld-policies/"
howto:
  name: "How to build a website with Claude Code, publish it on Netlify and connect a Cloudflare domain"
  anchor: "step-1-start-claude-code"
  totalTime: "PT3H"
  steps:
    - "Start Claude Code in the terminal, the desktop app or at claude.ai/code."
    - "Describe the site in one prompt and review the first version in the browser."
    - "Connect Netlify: in Claude Code with npx netlify@latest init, in Claude.ai through Customize, Connectors, Netlify."
    - "Decide which permissions Claude gets: reading without asking, changes and deletes with approval."
    - "Deploy the site to Netlify and get a name.netlify.app address."
    - "Buy the domain on Cloudflare: Domain Registration, Register domains, Purchase, Complete purchase."
    - "Add the domain in Netlify and two DNS only CNAME records in Cloudflare."
    - "Wait for Netlify to issue the HTTPS certificate and check the site on your domain."
---

Claude Code can write a whole website from one description, Netlify publishes it for free, and Cloudflare sells you the domain at the price the registry charges, with no markup. For a simple company site, a landing page or a portfolio that is an afternoon of work, with no programming.

This guide covers every click, from the first prompt to a site on your own domain with HTTPS. At the end are the steps that bring the first visitors, because a site nobody finds is not worth much.

![Diagram: Claude Code writes the site, Netlify publishes it, Cloudflare holds the domain and DNS](/blog/claude-code-netlify-cloudflare/diagram.png)

## Key takeaways

- **Cost:** Claude Pro $20 a month ($17 billed annually), Netlify $0 on the free plan, the domain at registry cost. For a .com that is Verisign's price plus the ICANN fee, with no Cloudflare markup.
- **What you get:** a static site on `yourdomain.com` with HTTPS, an enquiry form, a sitemap and automatic publishing of every change.
- **Who it is not for:** an online shop with payments, a booking system or a site with user accounts. Possible, but not in an afternoon.

## What you need

- **Claude with Claude Code.** Claude Code is not in the free plan; you need at least Pro ([pricing](https://claude.com/pricing)).
- **A Netlify account.** Free; sign up at [netlify.com](https://www.netlify.com/) with email or GitHub.
- **A Cloudflare account with a verified email** and a card for the domain.
- If you work in the terminal: Node.js 24 or newer (Netlify needs it for its CLI).

## What it costs: calculator

Netlify accounts opened on or after 4 September 2025 are billed in credits (older accounts stay on legacy plans). The free plan has **300 credits a month** with a hard limit: you are never charged, but when the credits run out, every project on the account is paused. Enter your numbers:

<div data-embed="nf-trosak"></div>

On a small site, deploys use the most credits: every production deploy costs 15. So batch your changes and deploy them together rather than after every small fix. Deploy Previews and failed deploys use no credits.

## Step 1: start Claude Code

Claude Code runs in several places, and for this guide it does not matter which one you pick:

| Where | Who it suits | How |
|---|---|---|
| Web, claude.ai/code | You don't want to install anything | Sign in and open a new session |
| Desktop app | You want to work with files on your computer | The Code tab in the Claude app |
| Terminal | You already use a terminal | Install with one command, then `claude` |
| VS Code, JetBrains | Developers | Editor extension |

Terminal install on macOS and Linux:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

On Windows, in PowerShell: `irm https://claude.ai/install.ps1 | iex`. Then make an empty folder for the site, go into it and start Claude:

```bash
mkdir my-site && cd my-site
claude
```

The first time, Claude Code asks you to sign in to your Claude account.

## Step 2: describe the site in one prompt

The first prompt decides how much you will fix later. Say what you do, for whom, which pages you need and what a visitor should do. Add the technical requirements now, because they are harder to squeeze in later:

<div data-embed="nf-prompt"></div>

When Claude finishes, it runs the site locally and gives you an address (usually `http://localhost:4321` or similar). Open it and ask for changes in plain language: "Make the home page headline shorter", "Add a gallery with the 12 photos in the images folder", "Add an arrival date field to the form".

Check three things before you publish:

1. **Nothing made up.** Prices, address, phone and opening hours must be yours. The prompt above asks Claude to leave a [FILL IN] marker where it lacks a fact.
2. **Phone view.** Open the browser's developer tools and switch to a mobile view.
3. **Text in the HTML.** Most AI crawlers do not run JavaScript. If the text is generated by a script, ChatGPT and Perplexity see an empty page.

In his [Q1 2026 update](https://www.youtube.com/watch?v=hBUuXgR-PSw), Google's John Mueller gave the same advice for sites built with AI: the site has to add real value, have correct canonical links, and Google has to be able to render it even when it uses JavaScript.

## Step 3: connect Netlify

There are two ways, depending on where you work.

**In Claude Code (terminal, desktop, web):** in the project folder run

```bash
npx netlify@latest init
```

The command signs you in to Netlify (a login window opens), installs Netlify's instructions for AI agents, adds the Netlify MCP server and links the folder to a new Netlify project. If you only want the MCP server, one command is enough:

```bash
claude mcp add --transport http netlify https://mcp.netlify.com/mcp
```

The shortest route is to tell Claude: "fetch https://netlify.ai to get me set up with Netlify". Netlify then walks it through the same steps.

**In Claude.ai or the desktop app (chat):**

1. Click **Customize**, then **Connectors**.
2. Search for **Netlify** and click **Connect**.
3. Sign in to Netlify and approve access.
4. In Claude's settings, turn on **code execution with network access**.

On a Team or Enterprise account, an admin has to add the connector first (Organization Settings, Connectors).

![Step 3: connecting Netlify in Claude.ai through Customize, Connectors and Connect](/blog/claude-code-netlify-cloudflare/step-1-netlify-connector.png)

## Step 4: permissions, how much to let Claude do

Claude asks before it uses each tool. For a first site that means a lot of clicking, so many people allow everything (Always allow). We do that on a Netlify account that holds only one new site, because there is nothing there to break.

Netlify recommends a middle way, and we suggest it too if the account already has other sites:

| Tool type | What it does | Netlify's recommendation |
|---|---|---|
| Read-only | List projects, deploy status, logs | Always allow |
| Changes and deletes | Deploy, delete a project, environment variables | Needs approval |
| Other | Load instructions and tools | Always allow |

Claude Code itself has modes that ask less. **Auto** cuts down the questions, but Anthropic stresses it does not guarantee safety. **bypassPermissions** (the `--dangerously-skip-permissions` flag) skips every question, and Anthropic recommends it only in an isolated environment such as a container or a virtual machine. Don't use it on the computer that holds your documents and passwords.

## Step 5: publish the site

Tell Claude: "Deploy this project to Netlify." Behind the scenes there are two commands:

```bash
netlify deploy          # draft deploy with a temporary address
netlify deploy --prod   # production deploy
```

After the deploy the site is at an address like `sunny-apartments.netlify.app`. You can change the name in Netlify under **Project configuration**. Note this address down, you will need it for DNS.

One warning from practice: an X user who kept more than 100 quickly built sites on one Netlify account [wrote](https://x.com/roi_hacks/status/2010010250108125690) that Netlify suspended the account without warning and every site went down at once. That is one person's experience, but the lesson holds: don't keep a serious site on the same account as dozens of experiments, and keep the code on GitHub so you can publish it anywhere.

If you don't have a Netlify account yet, `netlify deploy --allow-anonymous` publishes the site without signing in, to an address that expires in an hour unless you claim it. Good for a quick demo, not for a real site.

## Step 6: buy the domain on Cloudflare

Cloudflare sells domains at the price it pays the registry, and renewals are at the same price. No €1 first year followed by €30 in year three.

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com/).
2. In the menu open **Domain Registration**, then **Register domains**.
3. Type the name you want and click **Purchase** next to an available domain.
4. Under **Payment option** choose how many years.
5. Enter contact details and payment, then **Complete purchase**.

![Step 6: buying a domain in Cloudflare, Register domains, Purchase and Complete purchase](/blog/claude-code-netlify-cloudflare/step-2-cloudflare-purchase.png)

What comes with the domain:

- **Auto-renew** is on for every domain. Leave it on.
- **Redacted personal data** in WHOIS, where the registry allows it.
- **Cloudflare DNS.** Domains bought on Cloudflare must use Cloudflare's nameservers, so the DNS records for Netlify are added in Cloudflare.

**Cloudflare sells only a few country-code domains** (such as .uk, .us, .ca and .co). If yours isn't offered, buy it from another registrar, add it to Cloudflare (free plan) and set Cloudflare's nameservers at the registrar. The rest of the guide is the same.

## Step 7: connect the domain to Netlify

This is the only step where people get stuck. Netlify first, then Cloudflare.

**In Netlify:**

1. Open the project, then **Domain management**.
2. Click **Add a domain**, type the domain (e.g. `pula-apartments.com`) and confirm.
3. Netlify adds the `www` version itself. The domain shows **Pending DNS verification**: click it to see the records it expects.

**In Cloudflare**, under **DNS**, then **Records**, add two records. Enter your domain and Netlify address and copy what it shows:

<div data-embed="nf-dns"></div>

![Step 7: two CNAME records in Cloudflare, for the domain and for www, both DNS only](/blog/claude-code-netlify-cloudflare/step-3-cloudflare-dns.png)

Why exactly this:

- **CNAME on `@` to `apex-loadbalancer.netlify.com`.** For the root domain Netlify recommends ALIAS, ANAME or a "flattened" CNAME. Cloudflare flattens a CNAME on the root domain automatically, so this is exactly that. If it doesn't work for any reason, the fallback is an A record to `75.2.60.5`.
- **DNS only, not Proxied.** An orange cloud means traffic goes through Cloudflare. Netlify recommends turning that off, because the proxy causes SSL certificate and caching problems. Click the cloud until it turns grey.

## Step 8: HTTPS and checks

Once DNS works, Netlify issues a free SSL certificate (Let's Encrypt) on its own. Netlify says DNS changes can take up to a day; with Cloudflare DNS is usually ready within minutes. If the record was Proxied before, the certificate can take a few days after you switch to DNS only.

Check three addresses in the browser: `https://yourdomain.com`, `https://www.yourdomain.com` and `http://yourdomain.com`. All three must end up at the same address with a padlock. In Netlify, under **Domain management**, set the **www** version as the primary domain. Netlify strongly recommends this when your DNS is not on Netlify, and the bare domain then simply redirects to it.

## Common errors

| What you see | Cause and fix |
|---|---|
| HTTPS doesn't work or the certificate never arrives | The record is Proxied. Switch it to DNS only and wait; it can take a few days. |
| www works, the root domain doesn't | The `@` record is missing. Add a CNAME to `apex-loadbalancer.netlify.com`. |
| "Site not available" on all your sites | The 300 credits are used up and Netlify paused the whole account. Check Usage and deploy less often. |
| Netlify doesn't show the domain as verified | The record name is wrong, e.g. `www.yourdomain.com.yourdomain.com`. In Cloudflare, `www` is enough. |
| Claude can't see the Netlify tools | Code execution with network access is off in Claude.ai, or the connector isn't connected on this account. |

## Free and cheaper alternatives to Netlify

Netlify is not the only free host for a static site. The process with Claude Code and a Cloudflare domain stays the same; only the place you publish changes:

| Host | Free | Watch out for |
|---|---|---|
| Netlify Free | 300 credits a month, forms, deploy previews | When credits run out, the whole account is paused |
| Cloudflare Pages | 500 builds a month, up to 100 custom domains per project | Domain and hosting in one place; no built-in forms like Netlify |
| GitHub Pages | Sites up to 1 GB, soft limit of 100 GB bandwidth a month | GitHub says it is not for an online business, e-commerce or SaaS |
| Vercel Hobby | 100 GB transfer, 100 deploys a day | Non-commercial, personal use only |
| Render, static site | Static sites are free | A free **web service** (not a static site) goes to sleep |

**Render and the sleeping server.** A free web service on Render spins down after 15 minutes without traffic, and waking up takes about a minute. Render itself says not to use free services for production. For SEO that is bad: Google says it crawls less when responses get slower or the server returns errors, and it treats network timeouts like server errors. For a business site on Render, use a Static Site, which does not sleep.

## Next steps: how to get the first visitors

The site is live, but Google doesn't know about it yet. The order we recommend:

1. **Google Search Console.** Add the domain, verify it with a TXT record in Cloudflare and submit the sitemap. Claude can do this with our [Search Console guide](/en/blog/claude-code-google-search-console/).
2. **Bing and IndexNow.** Copilot also uses Bing's index. Setup and automatic submission of new pages are in the guides for [Bing Webmaster Tools](/en/blog/claude-code-bing-webmaster-tools/) and [IndexNow after every deploy](/en/blog/indexnow-after-deploy/).
3. **Google Business Profile**, if you run a local business. See the [Business Profile guide](/en/blog/claude-code-google-business-profile/).
4. **Measurement.** Without data you don't know what works. [Google Analytics 4 with Claude Code](/en/blog/claude-code-google-analytics-4/).
5. **Content that answers real customer questions.** This brings the most traffic over time. How to pull questions and pain points out of Reddit, forums and social media comments, and how to prompt Claude for an article with tables, interactive tools and images that actually help, is in our guide on [writing blog posts that bring traffic](/en/blog/blog-from-customer-questions-claude/).

If you want someone to review the site before it goes out into the world, [get in touch](/en/contact/).
