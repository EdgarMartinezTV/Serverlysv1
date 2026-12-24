/**
 * One article published 2026-12-24 (AI).
 *
 *   · llms-txt-file-explained
 *                         "what is llms.txt", "llms.txt example", "llms.txt
 *                         file", "how to create llms.txt", "does google use
 *                         llms.txt", "llms.txt vs robots.txt", "llms.txt for
 *                         small business", "llms.txt wordpress" (estimated
 *                         targets, volumes not verified). The question is the
 *                         first H2 and is answered in its first two sentences.
 *                         Covers: what the llmstxt.org proposal is (v2.1,
 *                         Nov 2026), the format in order, an example file for a
 *                         fictional plumber, a contrast table with robots.txt
 *                         and sitemaps, the honest state of support at Google /
 *                         OpenAI / Anthropic, where it can still help, how to
 *                         write and upload one (cPanel File Manager, Yoast),
 *                         optional noindex header, mistakes, FAQ.
 *
 * Linked, not repeated:
 *   - get-recommended-by-chatgpt-and-ai-search (the bigger picture of being
 *     recommended by assistants; already has a short llms.txt section),
 *   - should-you-block-ai-crawlers (robots.txt rules per AI bot),
 *   - search-console-generative-ai-performance-report (measuring Google AI
 *     traffic),
 *   - website-not-showing-on-google, how-to-rank-on-google, local-seo-guide,
 *     wordpress-seo-guide, write-the-answers-your-ai-assistant-gives,
 *   - tutorials: log-in-to-cpanel, upload-website-files.
 *
 * External facts (checked 2026-12-24):
 *   - llms.txt spec page, "The /llms.txt file, v2.1", Jeremy Howard, first
 *     published Sep 3 2024; "A proposal to standardise..."; root or any
 *     subpath, most specific file applies; order: optional BOM, H1 (only
 *     required part), blockquote summary, optional "Base URL:" line, detail
 *     blocks (H3+ allowed), H2 sections with [name](url): notes lists;
 *     .md page versions; rel="alternate" type="text/markdown" and
 *     rel="describedby" links; the spec page itself says thousands of sites
 *     publish one and Lighthouse audits for it: https://llmstxt.org/
 *   - Changes page: v2 August 2026, v2.1 November 2026; "Optional" section
 *     convention dropped in v2.1; relative URLs + Base URL added in v2.1;
 *     no mention of llms-full.txt: https://llmstxt.org/changes.html
 *   - Google: "You don't need to create new machine readable files, AI text
 *     files, markup, or Markdown to appear in Google Search ... as Google
 *     Search itself doesn't use them"; fine to make LLMS.txt for other
 *     services; "will neither harm nor help"; Google may crawl/index non-HTML
 *     files without treating them specially; no special schema needed:
 *     developers.google.com/search/docs/fundamentals/ai-optimization-guide
 *   - Chrome Lighthouse llms.txt audit: fails on a server error, N/A on 404,
 *     "providing the file is optional at the moment":
 *     developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt
 *   - X-Robots-Tag header for non-HTML files, Apache <Files> example:
 *     developers.google.com/search/docs/crawling-indexing/robots-meta-tag
 *   - robots.txt "tells search engine crawlers which URLs the crawler can
 *     access"; "not a mechanism for keeping a web page out of Google":
 *     developers.google.com/search/docs/crawling-indexing/robots/intro
 *   - Sitemap definition; doesn't guarantee crawling/indexing:
 *     developers.google.com/search/docs/crawling-indexing/sitemaps/overview
 *   - OpenAI crawler overview: OAI-SearchBot is for search, robots.txt
 *     controls it, ~24h to adjust; GPTBot = training; ChatGPT-User user-
 *     initiated; no mention of llms.txt as a signal; page links OpenAI's own
 *     llms.txt docs index: developers.openai.com/api/docs/bots ; OpenAI's own
 *     file: developers.openai.com/llms.txt (200, fetched)
 *   - Anthropic crawler help article (updated Nov 4 2026): ClaudeBot,
 *     Claude-User, Claude-SearchBot, robots.txt + Crawl-delay honored; no
 *     mention of llms.txt: support.claude.com/en/articles/8896518 ;
 *     Anthropic's own docs file: platform.claude.com/llms.txt (200, fetched)
 *   - Dec 1 2026 Search Central post: AI Overviews / AI Mode "are built on our
 *     core Search ranking and quality systems":
 *     developers.google.com/search/blog/2026/12/the-ai-search-conversation
 *   - Yoast: Yoast SEO > Settings > Site features > AI tools > LLMS.txt:
 *     yoast.com/help/enable-llmstxt/
 *   NOT used: John Mueller's Bluesky/Reddit/podcast remarks on llms.txt — only
 *   found via secondary coverage (SEJ, SERoundtable), so the article relies on
 *   Google's own Search Central page instead. No claim that any assistant
 *   ignores the file entirely (no primary source says that either way).
 *
 * Serverlys facts and where they come from:
 *   - Serverlys publishes its own /llms.txt, generated from the same route
 *     registry as the sitemap, no prices / uptime / customer counts:
 *     src/app/llms.txt/route.ts + src/data/llms.ts
 *   - SEO service: technical audit incl. sitemap and robots.txt, plain-English
 *     monthly reports, no ranking guarantees: src/app/(en)/seo/_content.tsx
 *   - cPanel File Manager / public_html steps: src/data/tutorials/getting-started.ts
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor disparaged, no invented stats.
 */
import type { Article } from "./types";

const EXAMPLE_LLMS = `# Bayside Plumbing Co.

> Family-run residential plumbing company in Harbor County. We repair leaks,
> clear drains, install and repair water heaters, and take emergency calls.

Base URL: https://www.baysideplumbing.example/

Key facts:

- Service area: Harbor County and the towns listed on our Service area page
- Hours: Monday to Saturday, 7am to 7pm; emergency calls 24/7
- Booking: online form on the Contact page
- We do residential work only, no commercial or new construction

## Services

- [Water heaters](services/water-heaters): repair and replacement, tank and tankless
- [Drain cleaning](services/drain-cleaning): kitchen, bathroom and main sewer lines
- [Leak repair](services/leak-repair): visible leaks, hidden leaks and slab leaks
- [Emergency plumbing](services/emergency): what counts as an emergency and response times

## About the business

- [About us](about): the owners, our licence number and how long we have operated
- [Service area](service-area): every town we cover
- [Reviews](reviews): where to read customer reviews

## Help and policies

- [How we price jobs](pricing): estimates, call-out policy and payment options
- [FAQ](faq): appointments, warranties and what to do before we arrive
- [Contact](contact): booking form and email`;

export const batch20261224Ai: readonly Article[] = [
  {
    slug: "llms-txt-file-explained",
    title: "What is llms.txt? What to put in it, an example file, and whether AI search actually uses it",
    seoTitle: "What is llms.txt? Example file and does AI search use it",
    description:
      "llms.txt is a proposed file that gives AI tools a plain summary of your site. What goes in it, an example, how to add one, and who actually reads it.",
    category: "AI",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "If you have read anything about getting your business into ChatGPT or Google's AI answers this year, you have probably seen someone say you need an **llms.txt** file. Some articles call it \"the new robots.txt\". Others say it is a waste of time. Both camps sound sure of themselves.",
      },
      {
        type: "p",
        text: "This guide sticks to what can be checked. It explains what the file is, what goes in it, and shows a complete example for a small business. It walks through how to upload one, and then gives a straight answer, from Google's, OpenAI's and Anthropic's own pages, on whether AI search engines use it today.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "llms.txt is a plain-text file at `yoursite.com/llms.txt` that sums up your business and links to your most important pages, written for AI tools rather than people. It is a proposal, not an official standard. Google says its Search and AI features **do not use it**, and neither OpenAI's nor Anthropic's crawler pages mention it as a signal. It takes under an hour, does no harm, and some AI tools and agents can read it. Write one if you like, but don't expect it to change your rankings or your AI visibility on its own.",
      },
      {
        type: "h2",
        id: "what-is-llms-txt",
        text: "What is llms.txt?",
      },
      {
        type: "p",
        text: "llms.txt is a Markdown file you put at the root of your website, at `/llms.txt`, that tells AI models and agents what your site is about and where its most useful pages are. It is a short, clean index written for machines that read text, so they don't have to dig through menus, cookie banners and scripts to work out what you do.",
      },
      {
        type: "p",
        text: "The idea comes from a [proposal by Jeremy Howard](https://llmstxt.org/), first published in September 2024. Its own page describes it as \"a proposal to standardise on using an `/llms.txt` file\". It is maintained in the open, and no standards body has adopted it. The current version is **v2.1**. According to the spec's [changes page](https://llmstxt.org/changes.html), v2 arrived in August 2026 and v2.1 in November 2026.",
      },
      {
        type: "p",
        text: "The reasoning behind it is sensible. Web pages are built for people. They are full of navigation, ads and layout code, and an AI system with a limited amount of room to read can waste most of it on clutter. A single file that says \"here is who we are, here are the pages that matter\" is quicker to read.",
      },
      {
        type: "h3",
        text: "Where the file lives",
      },
      {
        type: "p",
        text: "Most sites need one file at the root, like `https://www.yourbusiness.com/llms.txt`. The spec also allows files in subfolders, such as `/docs/llms.txt`. A file covers the pages under its folder, and the most specific one applies. That matters for big documentation sites. A small business only needs the one at the root.",
      },
      {
        type: "h2",
        id: "what-goes-in-it",
        text: "What goes in an llms.txt file?",
      },
      {
        type: "p",
        text: "The format is ordinary Markdown in a fixed order. Here it is, following the [current spec](https://llmstxt.org/):",
      },
      {
        type: "ol",
        items: [
          "**A title.** One H1 line (`# Your Business Name`). This is the only part that is strictly required.",
          "**A one-paragraph summary.** A blockquote (lines starting with `>`) that says what you do, who for and where.",
          "**An optional Base URL line.** `Base URL: https://www.yourbusiness.com/` lets you write short, relative links below. Added in v2.1.",
          "**Optional details.** Paragraphs or bullet lists with the facts that matter most: service area, hours, what you don't do. You can use smaller sub-headings (H3 and below) here, but not H1 or H2.",
          "**Sections of links.** Each section starts with an H2 heading (`## Services`) and contains a list of links in the form `[Page name](url): a short note`.",
        ],
      },
      {
        type: "p",
        text: "That's all of it. There is no special syntax to learn beyond basic Markdown, and no required section names. Pick headings that make sense for your business.",
      },
      {
        type: "h3",
        text: "Things you may read about that are not in the spec",
      },
      {
        type: "ul",
        items: [
          "**An \"Optional\" section.** Earlier versions had a convention for a section AI tools could skip when short on space. The changes page says that convention \"has been dropped from the specification and examples\" in v2.1.",
          "**llms-full.txt.** Some documentation sites publish a second file with their whole content in one go. It is a common practice on big docs sites, but the llmstxt.org spec doesn't define it, and a small business site doesn't need it.",
          "**Markdown copies of every page.** The spec does suggest offering a `.md` version of pages (for example `/services/water-heaters.md`), linked with `rel=\"alternate\" type=\"text/markdown\"`. That's useful for software documentation. For a ten-page business site it is extra work with little to show for it.",
        ],
      },
      {
        type: "h2",
        id: "example-llms-txt",
        text: "An example llms.txt for a small business",
      },
      {
        type: "p",
        text: "Here is a complete file for a made-up plumbing company. Swap in your own name, facts and pages. Every link should point to a real page on your site that answers the question better than the note does.",
      },
      {
        type: "code",
        lang: "markdown",
        code: EXAMPLE_LLMS,
      },
      {
        type: "p",
        text: "A few choices in there are deliberate:",
      },
      {
        type: "ul",
        items: [
          "**It says what the business doesn't do.** \"Residential only\" saves an AI tool from recommending this plumber for an office building. Limits are as useful as offers.",
          "**It has no prices.** Prices change and this file is easy to forget. A stale price repeated by an assistant is worse than none. Link to the page that has them instead.",
          "**It makes no claims you can't back up.** No \"best in the county\", no customer counts, no ratings. Anything in this file could be repeated word for word with your name attached, so only write what you'd be happy to see quoted.",
          "**The facts match everywhere else.** The hours and service area should match your website, your Google Business Profile and your directory listings. Our [local SEO guide](/blog/local-seo-guide) explains why consistency matters.",
        ],
      },
      {
        type: "p",
        text: "We follow the same rules for [Serverlys' own llms.txt](/llms.txt). It is built from the same list of pages as our sitemap, so it can never point at a page that doesn't exist, and it leaves out prices and figures we can't stand behind.",
      },
      {
        type: "h2",
        id: "llms-txt-vs-robots-txt-and-sitemaps",
        text: "llms.txt vs robots.txt vs sitemap.xml",
      },
      {
        type: "p",
        text: "The names make llms.txt sound like a cousin of robots.txt, but they do very different jobs. The most important difference: **llms.txt controls nothing.** It can't block a crawler, allow one, or opt you out of AI training.",
      },
      {
        type: "table",
        head: ["", "robots.txt", "sitemap.xml", "llms.txt"],
        rows: [
          ["What it's for", "Telling crawlers which URLs they may access", "Listing the URLs you want search engines to find", "Summarising your site for AI tools and pointing to key pages"],
          ["Format", "Plain-text rules (`User-agent`, `Disallow`)", "XML list of URLs", "Markdown: title, summary, sections of links"],
          ["Who reads it", "Search engines and AI crawlers that follow the rules", "Search engines such as Google and Bing", "Some AI tools and agents; not Google Search"],
          ["Does it control anything?", "Yes, crawling (for crawlers that obey it)", "No, it's a hint", "No"],
          ["Official status", "Long-established web convention", "Long-established, supported by Google", "A proposal"],
        ],
      },
      {
        type: "p",
        text: "Google describes robots.txt as a file that \"[tells search engine crawlers which URLs the crawler can access on your site](https://developers.google.com/search/docs/crawling-indexing/robots/intro)\", and adds that it is \"not a mechanism for keeping a web page out of Google\". A [sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) helps search engines discover your pages, but Google notes it doesn't guarantee they will all be crawled and indexed.",
      },
      {
        type: "p",
        text: "So if your goal is to stop ChatGPT or Claude from training on your content, or to make sure AI search bots *can* reach you, robots.txt is the file that matters. We cover the rules bot by bot in [should you block AI crawlers?](/blog/should-you-block-ai-crawlers). If Google isn't finding your pages at all, the sitemap and Search Console are where to start: see [why your website isn't showing on Google](/blog/website-not-showing-on-google).",
      },
      {
        type: "h2",
        id: "do-ai-search-engines-use-it",
        text: "Do AI search engines actually use llms.txt?",
      },
      {
        type: "p",
        text: "This is where most articles overclaim, so here is what each company says on its own pages as of December 24, 2026.",
      },
      {
        type: "h3",
        text: "Google: no, and it says so",
      },
      {
        type: "p",
        text: "Google's guide to [optimizing for its AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) is unusually direct. It says you don't need \"new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them.\" It adds that creating llms.txt files for other services is \"completely fine\", and that doing so \"will neither harm nor help your site's visibility or rankings in Google Search\".",
      },
      {
        type: "p",
        text: "That covers AI Overviews and AI Mode as well as regular results. The same page says there's no special schema markup you need for its AI features either. If you want to see how your site does in those AI answers, use Search Console's [Generative AI performance report](/blog/search-console-generative-ai-performance-report), not a text file.",
      },
      {
        type: "p",
        text: "One thing confuses people. Chrome's Lighthouse tool, also made by Google, now has an [llms.txt check](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt) in its documentation. It flags a server error when fetching the file, marks a missing file as \"not applicable\", and says providing one \"is optional at the moment\". That check is about AI agents browsing your site. It says nothing about Google Search using the file for rankings, and the Search page above is clear that it doesn't.",
      },
      {
        type: "h3",
        text: "OpenAI: not mentioned as a signal",
      },
      {
        type: "p",
        text: "OpenAI's [overview of its crawlers](https://developers.openai.com/api/docs/bots) explains that **OAI-SearchBot** is the bot behind ChatGPT's search features, that you control it with robots.txt, and that changes can take about 24 hours to take effect. It doesn't mention llms.txt as a way to appear in ChatGPT search. OpenAI does publish an [llms.txt of its own](https://developers.openai.com/llms.txt) for its developer documentation, and the crawler page links to it as a documentation index. That shows OpenAI finds the format handy for its docs. It is not a statement that ChatGPT search reads yours.",
      },
      {
        type: "h3",
        text: "Anthropic: not mentioned as a signal",
      },
      {
        type: "p",
        text: "Anthropic's [help article on its crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), last updated November 4, 2026, describes three bots: **ClaudeBot** (training), **Claude-User** (fetching pages when someone asks Claude a question) and **Claude-SearchBot** (indexing for search results). It explains how to control each one with robots.txt. It doesn't mention llms.txt. Like OpenAI, Anthropic publishes an [llms.txt for its developer docs](https://platform.claude.com/llms.txt).",
      },
      {
        type: "callout",
        title: "The honest answer",
        text: "No major AI search product has said publicly that it uses llms.txt to decide which sites to show or cite. Google has said its Search does not use it. That doesn't prove nobody reads it, but anyone promising that an llms.txt file will get you into AI answers is selling a guess.",
      },
      {
        type: "h2",
        id: "is-it-worth-it",
        text: "So is it worth creating one?",
      },
      {
        type: "p",
        text: "For most small businesses, it is a small \"nice to have\", not a priority. Here's the case for and against, without the hype.",
      },
      {
        type: "h3",
        text: "Reasons to bother",
      },
      {
        type: "ul",
        items: [
          "**AI agents and tools can use it.** The spec is written for agents that read the file and then follow the links that matter. When someone points an AI assistant or coding tool at your site, a clean index helps it find the right page. That's why so many software documentation sites publish one.",
          "**It costs almost nothing.** An hour to write, a minute to upload, and Google confirms it won't hurt you.",
          "**Writing it is a useful exercise.** Summing up your business in five honest lines, and choosing your ten most important pages, often shows gaps. If you can't find a page that clearly explains your service area or pricing policy, a customer can't either.",
        ],
      },
      {
        type: "h3",
        text: "Reasons not to expect much",
      },
      {
        type: "ul",
        items: [
          "**It doesn't replace your actual pages.** AI answers are built from what your site and other sites say. An index pointing to thin pages is still pointing to thin pages.",
          "**It can go stale.** A hand-written file with old hours or a deleted page gives AI tools the wrong facts. Put a reminder in your calendar to review it.",
          "**It won't fix crawling problems.** If robots.txt blocks AI search bots, or your pages only appear after JavaScript runs, llms.txt can't fix it.",
        ],
      },
      {
        type: "quote",
        text: "Write llms.txt for the AI tools that might read it, but write your website for the customers and search engines that definitely will.",
      },
      {
        type: "p",
        text: "If being recommended by AI assistants is the real goal, the things that move the needle are clear service pages, consistent business details, reviews and mentions on other sites, and a site crawlers can read. Our guide on [how to get recommended by ChatGPT and AI search](/blog/get-recommended-by-chatgpt-and-ai-search) covers each one. The basics in [how to rank on Google](/blog/how-to-rank-on-google) still do most of the work, because Google says its AI features are [built on its core Search ranking and quality systems](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation).",
      },
      {
        type: "h2",
        id: "how-to-create-and-upload",
        text: "How to create and upload an llms.txt file",
      },
      {
        type: "p",
        text: "You need a plain-text editor and access to your site's files. The whole job takes about an hour, most of it spent deciding what to say.",
      },
      {
        type: "h3",
        text: "1. Write the file",
      },
      {
        type: "ol",
        items: [
          "Open a plain-text editor: TextEdit on a Mac (choose Format > Make Plain Text), Notepad on Windows, or any code editor. Don't use Word, which adds hidden formatting.",
          "Start with `# ` and your business name, then a `> ` summary of one or two sentences.",
          "Add a short list of key facts: what you do, where, when, and what you don't do.",
          "Add two to four `## ` sections with links to your most important pages, each with a short note.",
          "Save it as `llms.txt` (all lowercase) with UTF-8 encoding. Check your editor didn't save it as `llms.txt.txt`.",
        ],
      },
      {
        type: "h3",
        text: "2. Upload it to the root of your site (cPanel hosting)",
      },
      {
        type: "ol",
        items: [
          "Log in to your control panel. Our tutorial shows how to [log in to cPanel](/tutorials/log-in-to-cpanel).",
          "Open **File Manager** and go into `public_html`, the folder your domain serves (an addon domain may use its own folder).",
          "Click **Upload** and pick your `llms.txt`. The steps are the same as in our [File Manager upload tutorial](/tutorials/upload-website-files), just with one file instead of a ZIP.",
          "Visit `https://yourdomain.com/llms.txt` in a browser. You should see your text, not a 404 page and not a download prompt.",
        ],
      },
      {
        type: "h3",
        text: "WordPress sites",
      },
      {
        type: "p",
        text: "You can upload the file to `public_html` exactly as above. WordPress serves real files before it runs its own pages, so it will show up at `/llms.txt`. If you use Yoast SEO, it can also generate one for you: the setting is under [Yoast SEO > Settings > Site features > AI tools > LLMS.txt](https://yoast.com/help/enable-llmstxt/). Generated files are convenient but generic, so read the result and check it says what you would say. More on plugin settings in our [WordPress SEO guide](/blog/wordpress-seo-guide).",
      },
      {
        type: "h3",
        text: "Site builders",
      },
      {
        type: "p",
        text: "Some hosted website builders don't let you put files at the root of your domain. Check your builder's help pages. If it isn't possible, don't worry: given what Google, OpenAI and Anthropic say publicly, you aren't missing a ranking factor.",
      },
      {
        type: "h3",
        text: "3. Optional: keep it out of Google's search results",
      },
      {
        type: "p",
        text: "Google's guide notes that it may discover and index files other than HTML, without treating them specially. If you'd rather your llms.txt never shows up as a search result, you can send a `noindex` header for it. Google documents the [X-Robots-Tag header](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) for exactly this kind of non-HTML file. If your host reads `.htaccess` files (most cPanel hosting does), add this to the `.htaccess` in `public_html`:",
      },
      {
        type: "code",
        lang: "apache",
        code: `<Files "llms.txt">
Header set X-Robots-Tag "noindex"
</Files>`,
      },
      {
        type: "p",
        text: "This is optional, and you can skip it. It only affects Google's index, not AI tools that fetch the file directly. Make a copy of `.htaccess` before you edit it, and reload your site afterwards to check nothing broke.",
      },
      {
        type: "h2",
        id: "common-mistakes",
        text: "Common llms.txt mistakes",
      },
      {
        type: "ul",
        items: [
          "**Trying to block bots with it.** Lines like `Disallow: /` mean nothing in llms.txt. Blocking and allowing crawlers belongs in robots.txt.",
          "**Stuffing it with keywords.** A list of every search term you want to rank for is no help to a reader, human or machine, and no search engine rewards it.",
          "**Copying the whole website into it.** It's an index, not an archive. Keep it to a summary and links.",
          "**Links to pages that redirect or 404.** Click every link after uploading. A broken link tells an AI tool the page doesn't exist.",
          "**Facts that disagree with your site.** If the file says you open at 7am and your contact page says 8am, you've made things worse.",
          "**Letting an AI write it unchecked.** It's fine to use AI for a first draft, but read every line: a made-up service or credential in this file is quoted back as your claim. Our guide to [writing the answers your AI assistant gives](/blog/write-the-answers-your-ai-assistant-gives) follows the same rule.",
          "**Setting and forgetting.** Review it whenever you add a service, change hours or redesign the site.",
        ],
      },
      {
        type: "h2",
        id: "faq",
        text: "Questions people ask about llms.txt",
      },
      {
        type: "h3",
        text: "Is llms.txt an official web standard?",
      },
      {
        type: "p",
        text: "No. It's a proposal published at llmstxt.org and developed in the open. Many sites and documentation tools have adopted it, but no standards body or major search engine has made it official.",
      },
      {
        type: "h3",
        text: "Will an llms.txt file help my Google rankings or get me into AI Overviews?",
      },
      {
        type: "p",
        text: "No. Google says Search, including its AI features, ignores these files, and that having one neither helps nor harms you. Google says AI Overviews and AI Mode are built on the same ranking and quality systems as normal search.",
      },
      {
        type: "h3",
        text: "Can llms.txt stop AI companies from training on my content?",
      },
      {
        type: "p",
        text: "No. It isn't an access control. To opt out of training, use robots.txt rules for the training bots, such as `GPTBot`, `ClaudeBot` and `Google-Extended`. Our [AI crawler guide](/blog/should-you-block-ai-crawlers) explains which ones affect search visibility and which only affect training.",
      },
      {
        type: "h3",
        text: "Does it need to be a .txt file or a .md file?",
      },
      {
        type: "p",
        text: "The name is `llms.txt`, but the contents are Markdown. Upload it with the `.txt` name so tools find it at the address they expect.",
      },
      {
        type: "h3",
        text: "How long should it be?",
      },
      {
        type: "p",
        text: "For a small business, something like the example above: a title, a short summary, a handful of key facts and 10 to 20 links. If it grows past a couple of screens, you're probably repeating your website instead of indexing it.",
      },
      {
        type: "h3",
        text: "Can Serverlys help?",
      },
      {
        type: "p",
        text: "If you host with us, you can upload the file yourself in minutes using the steps above. If you'd like someone to look at the bigger picture, our [SEO service](/seo) starts with a technical audit that covers your sitemap and robots.txt, and we report results in plain English with no ranking guarantees. And if you want an AI agent answering your own visitors from content you wrote, the same way, see our [AI chatbot for websites](/ai-chatbot). Questions? Reach our team through [support](/support) by email or chat.",
      },
    ],
  },
];
