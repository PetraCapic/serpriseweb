---
title: "How to write blog posts that bring traffic: questions from Reddit, forums and comments, pain points and a Claude prompt"
description: "Collect customer questions from Reddit, forums and social media, find pain points, verify facts and prompt Claude for an article with tables, tools and images."
date: 2026-12-10
lang: en
path: /en/blog/blog-from-customer-questions-claude/
translation: blog-iz-pitanja-kupaca-claude
image: /blog/blog-iz-pitanja-kupaca-claude/cover.png
imageAlt: "Guide: blog posts from customer questions, from comments to an article with Claude"
about:
  - name: "Content marketing"
    sameAs: "https://en.wikipedia.org/wiki/Content_marketing"
  - name: "Claude"
faq:
  - q: "Why write from customer questions and not from keywords?"
    a: "A keyword tells you what people type; a forum question tells you what actually bothers them and the words they use for it. Questions give you headings, examples and answers that other articles skip. You still use keywords to check demand and to shape the title."
  - q: "Am I allowed to collect Reddit comments?"
    a: "For non-commercial research Reddit offers free API access within its limits, and since 2024 commercial use of its data requires an agreement with Reddit. For a few topics you can simply read and note the questions by hand. Before using a scraping tool, check the platform's terms, don't copy other people's sentences and remove usernames."
  - q: "Can I use advice from comments as a source?"
    a: "No. Comments show what bothers people and what they believe, but they are not facts. Every number, price and claim in the article is checked in the original source: an official page, a regulation, a study or a published price list."
  - q: "Does Google penalise AI-written articles?"
    a: "Google does not penalise content because AI wrote it, but content made primarily to manipulate rankings. Mass-producing pages without added value falls under its scaled content abuse policy."
  - q: "How many articles should I publish at once?"
    a: "Gradually. A few articles a week that each answer real questions beat hundreds of pages at once. It also pays to refresh articles that already get impressions."
  - q: "How do I adapt an article for ChatGPT and Google's AI answers?"
    a: "The first sentence of each section answers its heading directly, there is a summary at the top, numbers have sources and there is an FAQ at the end. All text must be in the HTML, because most AI crawlers don't run JavaScript."
sources:
  - name: "Google Search Central: Creating helpful, reliable, people-first content"
    url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
  - name: "Google Search Central: guidance about AI-generated content (February 2023)"
    url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content"
  - name: "Google Search Central: Spam policies (scaled content abuse)"
    url: "https://developers.google.com/search/docs/essentials/spam-policies"
  - name: "Google Search Central: using generative AI content"
    url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"
  - name: "TechCrunch: Reddit public content policy (May 2024)"
    url: "https://techcrunch.com/2024/05/09/reddit-locks-down-its-public-data-in-new-content-policy-says-use-now-requires-a-contract/"
  - name: "Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024)"
    url: "https://arxiv.org/abs/2311.09735"
howto:
  name: "How to write a blog post from customer questions with Claude"
  anchor: "step-1-collect-questions-where-people-ask-them"
  totalTime: "PT4H"
  steps:
    - "Collect questions and comments from Reddit, forums, Facebook groups, YouTube comments and reviews."
    - "Pull out the questions, pain points and words customers use."
    - "Group them into topics and write a brief for each with the questions the article must answer."
    - "Check demand in a keyword tool and look at what already ranks on Google's first page."
    - "Give Claude a prompt with the brief, the sourcing rule and a list of visuals."
    - "Check every number in the original source and add screenshots, tables and a tool."
    - "Publish gradually, submit the URLs to search engines and measure in Search Console."
---

The best articles don't start with a keyword but with a question someone posts on a forum at midnight. Those questions tell you what bothers people, the words they use and what other articles failed to explain. Collect them, verify them and give them to Claude as a brief, and you get an article that answers a real question, not a keyword.

This guide is the whole process we use: where to collect questions, how to pull pain points out of them, how to verify the facts and which prompt to give Claude so it writes an article with tables, interactive tools and images that actually help the reader.

![Diagram: from comments and forums, through a brief and source checks, to an article with visuals](/blog/blog-iz-pitanja-kupaca-claude/diagram.png)

## Key takeaways

- **Where topics come from:** questions on Reddit, forums, Facebook groups, YouTube comments and reviews. They show what bothers people.
- **Where facts come from:** never comments. Every number comes from an official page, a regulation, a study or a price list.
- **Claude writes from a brief:** the questions it must answer, the sources it may use and the visuals it should add.
- **Visuals:** a table, a numbers box, an interactive tool and step screenshots. Nothing just for decoration.
- **Publishing:** gradually, a few articles a week, while refreshing the ones that already get impressions.

## Why customer questions and not just keywords

A keyword tells you what people type into Google. A forum question tells you why they type it, what they have already tried and where they got stuck. That gives you headings, examples and answers that first-page articles usually skip.

People who run content for large teams say the same. In his [list of strategies](https://www.linkedin.com/posts/jakezward_10-seo-strategies-id-bet-my-life-on-today-activity-7510306570161811457-IurX), Jake Ward puts "the best page on the internet for every high-intent pain point your product solves" first and content "in the language customers use on sales and support calls" fifth. Ahrefs' Ryan Law [writes](https://www.linkedin.com/posts/thinkingslow_if-i-was-starting-my-first-day-as-a-new-head-activity-7469755485517271040-s-vH) that as a new head of content, on day one, he would pull recurring phrases out of customer conversations (Gong, Intercom, Slack) and use them as starting topics. These are practitioners' opinions, not research, but they match what Google asks for: content made primarily for people.

You still need keywords, but for a different job: to check that enough people search for it and to phrase the title.

## Step 1: collect questions where people ask them

| Source | What you get | Watch out for |
|---|---|---|
| Reddit | Long questions with context and comments with experiences | Mostly US communities; prices and regulations don't transfer |
| Local and niche forums | Local questions, prices, experiences with providers | Old threads: check the date |
| Facebook groups | Questions people wouldn't ask Google in public | Closed groups: for your own analysis only, nothing is quoted |
| YouTube comments | What wasn't clear after the video | Lots of noise; take only the questions |
| Reviews (Google, shops) | What disappoints or delights customers | Watch for fake reviews |
| Google "People also ask" | Questions Google links to the topic | Short, no context |
| Your own email, chat and support | Your customers' most precise questions | Remove personal data |

**How much to collect.** Enough for the questions to start repeating. When you see the same question in five different posts, that's a topic.

**By hand or with a tool.** For a few topics, reading the posts and noting the questions is enough. For hundreds of posts there are scraping tools (e.g. Reddit scrapers on Apify), but check the platform's terms first. In 2024 Reddit published rules under which commercial use of its data requires an agreement, while free API access remains for non-commercial research ([TechCrunch](https://techcrunch.com/2024/05/09/reddit-locks-down-its-public-data-in-new-content-policy-says-use-now-requires-a-contract/)). Whatever you collect: remove usernames, don't copy other people's sentences into the article and don't publish the collected data.

## Step 2: pull out questions and pain points

A pain point is a sentence where someone says what bothers them: "I don't know", "nobody can explain it", "it's too expensive", "everyone says something different". A question is what they would type into Google. The third layer is words that repeat, because those words belong in your title and headings.

Paste comments into the tool below to get all three layers. **Example** loads made-up comments about puppy vaccinations:

<div data-embed="bb-bolovi"></div>

The tool is a rough helper: it looks for question marks, question words and typical complaint phrases. For hundreds of comments Claude does the same job: paste the export and ask it to group the questions into topics, count how often each one appears and say what bothers people most.

## Step 3: from topics to a brief

A brief is a short description of the article before it is written. It contains:

- **A working title**, as a question or a statement.
- **The questions the article must answer**, in your own words, not copied comments.
- **The words customers use.**
- **How often the topic appears** and in which communities.
- **What must not go into the article:** advice from comments without a source, prices from another country, personal data.
- **Whether a related article already exists** on your site. If it does, the new one needs a different angle, or you don't write it.

What this looks like in practice: for one of our side projects, a guide for pet owners, we collected 600 posts and 4,729 comments from six Reddit communities. For each post we read the title, the text and up to seven top-rated comments. That produced 192 topics; 110 were new, and for the rest we already had a topic or an article. We also noted the limits next to the list: the communities are mostly American, so prices and regulations don't transfer, and comment counts measure discussion, not local demand.

Before writing, check demand: enter the working title and two or three variants in a keyword tool and look at Google's first page. If everyone there answers the same question in the same words, your article needs something they don't have: local prices, a tool, a table or experience.

## Step 4: check every fact in the original source

Comments are individual experiences, not facts. No number, price or claim goes into the article unless you saw it in the original:

- **Prices** from publicly posted price lists, with name and date. For a comparison, at least three price lists from different places.
- **Regulations** from the text of the regulation, with the article and the official gazette reference.
- **Expert claims** from the profession: universities, professional bodies, official guidance.
- **What you can't confirm**, leave out or say the data doesn't exist.

Claude does this well if you tell it to explicitly: open a source for every claim, cite the link and hand over a list of what it couldn't confirm at the end. Read that list before you publish.

## Step 5: the Claude prompt

The prompt has three parts: what the article must answer (the brief), the rules (sources, tone, structure) and the visuals. Build it here:

<div data-embed="bb-prompt"></div>

For more than one article, put the rules in an instructions file (CLAUDE.md or project instructions) and keep only the topic and brief in the prompt. Every article then has the same structure and rules, and you review the content, not the format.

## Step 6: visuals that help, not decorate

An image makes sense when it saves the reader time or shows something that is hard to describe in words. An example from the same side project, an article on dog years (the site is in Croatian):

![Example article: title, a one-sentence summary, update date and a table of contents with seven sections](/blog/blog-iz-pitanja-kupaca-claude/primjer-1-vrh.png)

At the top is a one-sentence summary, the update date and a table of contents. The headings are questions owners actually ask ("Why doesn't the times-seven rule work?", "When is a dog a senior?").

![Example numbers box: four verified numbers, each with its source](/blog/blog-iz-pitanja-kupaca-claude/primjer-2-brojke.png)

The numbers box collects 3 to 4 numbers the reader is looking for, each with its source. Below it is a table, because a comparison by dog size is faster to read in a table than in text.

![Example interactive tool: the reader enters the dog's age and size and gets an estimate in human years](/blog/blog-iz-pitanja-kupaca-claude/primjer-3-alat.png)

The tool answers the question for the reader's own case: enter the dog's age and size and get a result, with a note that it is an estimate and that the vet gives the real assessment. A tool like that gets remembered, shared and linked, and the text around it explains why the result is what it is.

The rules we use:

| Visual | When | When not |
|---|---|---|
| Table | Comparing prices, options, deadlines | When there are only two data points |
| Numbers box | 3 to 4 numbers with sources | Numbers without sources |
| Interactive tool | A calculation or check for the reader's case | When the answer is the same for everyone |
| Screenshot | Steps where the reader clicks | Invented interfaces |
| Diagram | A process with several steps | As decoration at the top |

## Step 7: adapt the article for AI search

ChatGPT, Perplexity and Google's AI answers read the same pages as people, but pull short answers out of them. What makes their job easier:

- **The first sentence of a section answers its heading.** No preamble before the answer.
- **A summary at the top and an FAQ at the bottom**, with FAQ schema.
- **Numbers with sources.** In the study that gave GEO its name, adding quotations, statistics and citations raised a text's visibility in generative answers by roughly 30 to 40%, while keyword stuffing lowered it ([Aggarwal et al., KDD 2024](https://arxiv.org/abs/2311.09735); measured on the authors' own benchmark).
- **Text in the HTML**, not generated by JavaScript.

More in our [LLM visibility guide](/en/blog/llm-visibility/) and in the method for [seeing what ChatGPT searches for](/en/blog/chatgpt-searches/).

## Step 8: publish gradually and measure

1. **Publish gradually.** A few articles a week, not hundreds at once. Google classes mass-produced pages without added value as scaled content abuse, whether AI or a person wrote them ([Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)).
2. **Submit new URLs.** A sitemap in Search Console and [IndexNow after every deploy](/en/blog/indexnow-after-deploy/) for Bing.
3. **Measure.** After 4 to 8 weeks, look at queries per article in [Search Console](/en/blog/claude-code-google-search-console/): which questions Google shows the article for, and which ones it doesn't answer yet.
4. **Refresh what already gets impressions.** Add answers to new questions, update prices and the date. That is often faster than a new article.

## Common mistakes

| Mistake | Why it hurts |
|---|---|
| Advice from comments presented as fact | A wrong article, and in health, law and money a harmful one |
| Copied sentences and usernames | Someone else's text and personal data in your article |
| Prices and rules from another country | The reader gets the wrong answer |
| Hundreds of articles at once | Risk under the scaled content abuse policy |
| Images with no information | A slower page, and the reader gains nothing |
| Publishing without reading | Claude makes mistakes; the list of unconfirmed claims is there for a reason |

## Next step

If you don't have a site to publish on yet, our guide to [building a website with Claude Code in an afternoon](/en/blog/claude-code-netlify-cloudflare/) goes from the first prompt to a live site on your own domain. If you'd like us to do the topic research and briefs, [get in touch](/en/contact/).
