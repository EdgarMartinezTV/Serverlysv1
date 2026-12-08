/**
 * One article published 2026-12-08 (AI).
 *
 *   · should-you-block-ai-crawlers
 *                         "should I block AI crawlers", "block GPTBot",
 *                         "robots.txt AI bots", "block AI training robots.txt",
 *                         "OAI-SearchBot vs GPTBot", "ClaudeBot robots.txt".
 *                         Training crawlers vs search/answer crawlers, a token
 *                         table, robots.txt examples and a recommendation.
 *                         get-recommended-by-chatgpt-and-ai-search (being FOUND
 *                         by AI), web-application-firewall (how a WAF works),
 *                         cpanel-beginners-guide (cPanel tour, Awstats),
 *                         why-is-my-website-slow and website-not-showing-on-google
 *                         are linked, not repeated. The question is the first
 *                         H2 and is answered in its first two sentences.
 *
 * Crawler names and purposes are from each vendor's own crawler documentation
 * (OpenAI "Overview of OpenAI crawlers", Anthropic's crawler help article,
 * Google's common-crawlers page for Google-Extended, Apple's Applebot page for
 * Applebot-Extended, Perplexity's bots page, Common Crawl's CCBot page), and
 * match the spellings in src/data/ai-agents.ts. The robots.txt grouping rule
 * (a bot obeys only the most specific group naming it) is RFC 9309.
 *
 * Serverlys facts:
 *   - serverlys.com allows every AI agent, training included, and sends
 *     `Content-Signal: search=yes, ai-input=yes, ai-train=yes`:
 *     src/app/robots.txt/route.ts (SIGNAL) + src/data/ai-agents.ts
 *     (AI_ANSWER_AGENTS / AI_TRAINING_AGENTS, "ALLOWED TODAY, deliberately").
 *   - Hosting plans include cPanel: src/data/pricing.ts INCLUDES ("FREE cPanel");
 *     src/data/faqs.ts (/cloud-hosting, "a cPanel control panel").
 *   - WordPress plans have "a firewall in front of PHP": src/data/faqs.ts
 *     (/wordpress-hosting, "How do I keep a WordPress site secure?").
 * No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261208Ai: readonly Article[] = [
  {
    slug: "should-you-block-ai-crawlers",
    title: "Should your business block AI crawlers? Training bots vs AI search bots",
    seoTitle: "Should you block AI crawlers? GPTBot, ClaudeBot and more",
    description:
      "Blocking AI training crawlers keeps your pages out of future models; blocking AI search crawlers can drop you from ChatGPT and other AI answers. Here is how to choose.",
    category: "AI",
    published: "2026-12-08",
    body: [
      {
        type: "p",
        text: "Open your website's access logs today and you will probably find visitors with names like GPTBot, ClaudeBot and PerplexityBot. They are crawlers run by AI companies, and a lot of website owners have the same first reaction: should I be letting these in?",
      },
      {
        type: "p",
        text: "The honest answer is that \"AI crawler\" covers two very different jobs. Some bots collect pages to train future AI models. Others fetch pages so an AI assistant can answer someone's question right now, often with a link back to you. Blocking the first kind costs you very little. Blocking the second kind can quietly remove your business from AI answers. This guide explains the difference, lists the bots by name, and shows exactly what to put in your robots.txt file.",
      },
      {
        type: "h2",
        id: "should-you-block-ai-crawlers",
        text: "Should a small business block AI crawlers?",
      },
      {
        type: "p",
        text: "For most small businesses, no: allow the AI search bots, because they are how ChatGPT, Claude, Perplexity and similar assistants find, quote and link to your site. Blocking the AI training bots is a reasonable choice if you do not want your content used to build models, and it does not stop you from appearing in AI search answers.",
      },
      {
        type: "p",
        text: "So the real decision is not \"AI or no AI\". It is two separate questions: do you want to be found by AI assistants (almost always yes for a business that wants customers), and do you want your pages used for training (your call, either answer is fine).",
      },
      { type: "h2", id: "training-vs-search", text: "Training crawlers vs AI search crawlers" },
      {
        type: "p",
        text: "AI companies now run several different bots, and the larger ones document what each one does:",
      },
      {
        type: "ul",
        items: [
          "**Training crawlers** download public pages to train AI models. Nothing is cited, nobody is sent to your site, and the content becomes part of what a model has learned. Blocking them affects future models, not today's search results.",
          "**Search (index) crawlers** build the index an AI assistant searches when someone asks a question. This is the AI version of being in Google's index. Block them and the assistant cannot find your pages to cite.",
          "**User-triggered fetchers** visit a page because a person asked the assistant to, for example by pasting your link into ChatGPT or Claude. Block them and the assistant tells your prospect it cannot open your site.",
        ],
      },
      { type: "h2", id: "ai-crawler-list", text: "The main AI crawlers and what they do" },
      {
        type: "p",
        text: "These are the user-agent tokens you write in robots.txt. Spelling matters: a misspelled name is a rule that silently never matches.",
      },
      {
        type: "table",
        head: ["Token", "Company", "Job", "Block it?"],
        rows: [
          ["`GPTBot`", "OpenAI", "Training", "Optional"],
          ["`OAI-SearchBot`", "OpenAI", "Search index for ChatGPT search", "No, if you want to appear in ChatGPT"],
          ["`ChatGPT-User`", "OpenAI", "Fetches a page when a user asks", "No"],
          ["`ClaudeBot`", "Anthropic", "Training", "Optional"],
          ["`Claude-SearchBot`", "Anthropic", "Search index for Claude", "No, if you want to appear in Claude"],
          ["`Claude-User`", "Anthropic", "Fetches a page when a user asks", "No"],
          ["`PerplexityBot`", "Perplexity", "Search index for Perplexity answers", "No, if you want to appear in Perplexity"],
          ["`Google-Extended`", "Google", "Not a crawler: a control for Gemini training and grounding", "Optional"],
          ["`Applebot-Extended`", "Apple", "Not a crawler: a control for Apple's AI model training", "Optional"],
          ["`CCBot`", "Common Crawl", "Public web archive, widely used to build training datasets", "Optional"],
          ["`Bytespider`", "ByteDance", "Crawler generally associated with AI training", "Optional"],
        ],
      },
      {
        type: "callout",
        title: "Two tokens that are not crawlers",
        text: "`Google-Extended` and `Applebot-Extended` never visit your site. Googlebot and Applebot do the crawling, and these tokens only tell Google and Apple whether they may use what was crawled for their AI models. Blocking `Google-Extended` does not affect your Google Search rankings, and it does not remove you from AI Overviews, which are part of Google Search and follow Googlebot's rules. Never block Googlebot or Bingbot to keep AI out: you would disappear from ordinary search too.",
      },
      { type: "h2", id: "the-trade-off", text: "The trade-off in plain terms" },
      {
        type: "table",
        head: ["If you block", "What you gain", "What you lose"],
        rows: [
          ["Training bots only", "Your pages stay out of future training data from those companies", "Very little; you still appear in AI search answers"],
          ["Search and user bots", "Nothing meaningful for most businesses", "Citations and links in ChatGPT, Claude and Perplexity answers"],
          ["Everything under `User-agent: *`", "Nothing", "Google, Bing and every AI assistant at once"],
        ],
      },
      {
        type: "p",
        text: "A business that sells a service locally, from plumbing to bookkeeping, usually wants to be named wherever customers ask for recommendations, and more of those questions are now asked to AI assistants. Our guide to [getting recommended by ChatGPT and AI search](/blog/get-recommended-by-chatgpt-and-ai-search) covers the rest of that work.",
      },
      {
        type: "p",
        text: "Blocking training makes more sense if your content is the product: paid courses, original research, recipes, photography or long-form writing that people would otherwise pay you for. Even then, keep the search bots allowed unless you are sure you do not want AI assistants to send anyone your way.",
      },
      { type: "h2", id: "robots-txt-examples", text: "robots.txt: allow AI search, block AI training" },
      {
        type: "p",
        text: "Your robots.txt file lives at the root of your site, at `yourdomain.com/robots.txt`. On cPanel hosting you can edit it in **File Manager**, inside the `public_html` folder. If there is no file, WordPress serves a virtual one, and SEO plugins usually let you edit it from the dashboard. Here is a complete example:",
      },
      {
        type: "code",
        lang: "robots.txt",
        code: "# AI search and answer bots: allowed\nUser-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nUser-agent: Claude-SearchBot\nUser-agent: Claude-User\nUser-agent: PerplexityBot\nAllow: /\nDisallow: /wp-admin/\n\n# AI training: blocked\nUser-agent: GPTBot\nUser-agent: ClaudeBot\nUser-agent: Google-Extended\nUser-agent: Applebot-Extended\nUser-agent: CCBot\nUser-agent: Bytespider\nDisallow: /\n\n# Everyone else, including Googlebot and Bingbot\nUser-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php\n\nSitemap: https://www.example.com/sitemap.xml",
      },
      {
        type: "p",
        text: "Two details catch people out. First, a crawler obeys only the most specific group that names it and ignores the `User-agent: *` group, so any private folders you disallow for everyone must be repeated inside the AI search group, as `/wp-admin/` is above. Second, there is no need to list the search bots at all if your `*` group already allows them; naming them just makes your intent obvious and protects them if you tighten the `*` rules later.",
      },
      {
        type: "p",
        text: "If you only want to opt out of training and leave everything else as it is, the shortest version adds just the training group to your existing file:",
      },
      {
        type: "code",
        lang: "robots.txt",
        code: "User-agent: GPTBot\nUser-agent: ClaudeBot\nUser-agent: Google-Extended\nUser-agent: Applebot-Extended\nUser-agent: CCBot\nDisallow: /",
      },
      {
        type: "p",
        text: "After saving, open `yourdomain.com/robots.txt` in a browser to check the live file, and if you use a caching plugin or CDN, clear its cache so crawlers get the new version.",
      },
      { type: "h2", id: "robots-txt-is-voluntary", text: "robots.txt is a request, not a lock" },
      {
        type: "p",
        text: "robots.txt only works because well-behaved crawlers choose to read it. OpenAI, Anthropic, Google, Apple, Perplexity and Common Crawl all document that their crawlers follow it. Some vendors note that fetches made on a user's direct request can be handled differently, since a person rather than a crawler asked for the page. A bot that ignores robots.txt, or pretends to be a browser, will not be stopped by it.",
      },
      {
        type: "p",
        text: "For a bot that keeps hammering your site after you have disallowed it, block it at the server or firewall instead. On Apache and LiteSpeed hosting, a few lines in `.htaccess` refuse requests by user agent:",
      },
      {
        type: "code",
        lang: "apache",
        code: "# Refuse a crawler that ignores robots.txt\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteCond %{HTTP_USER_AGENT} Bytespider [NC]\nRewriteRule .* - [F,L]\n</IfModule>",
      },
      {
        type: "p",
        text: "A user-agent name can be faked, so a determined scraper may slip past that rule. A web application firewall (WAF) can rate-limit or challenge abusive traffic by behaviour and IP address, and several AI companies publish the IP ranges their crawlers use so you can tell real ones from impostors. Our guide to [what a WAF is](/blog/web-application-firewall) explains how that layer works. Be careful with any \"block all bots\" switch in a security plugin or CDN: it can block the AI search bots and even Googlebot along with the bad ones.",
      },
      { type: "h2", id: "server-load", text: "Are AI bots slowing down your site?" },
      {
        type: "p",
        text: "Sometimes the reason to act is not principle but load: a crawler requesting thousands of pages in a short burst can use up CPU on a small hosting plan. Before blocking anything, check whether AI bots are really the cause:",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **Metrics → Awstats** and look at the **Robots/Spiders visitors** section, which lists crawlers by hits and bandwidth. Newer AI bots may appear under an unknown or generic name.",
          "For exact numbers, open **Metrics → Raw Access** and download your access log. Search it for the tokens in the table above to see how often each one visits and which pages it requests.",
          "Compare the busy times with any slowdowns or errors you noticed. If a crawler's bursts line up with them, that crawler is worth limiting.",
        ],
      },
      {
        type: "p",
        text: "If a well-behaved crawler is simply too busy, a `Disallow` for heavy, low-value sections (internal search results, endless filter combinations, calendar pages) often solves it without blocking the bot entirely. If a slow site is not explained by bots, our guide on [why a website is slow](/blog/why-is-my-website-slow) covers the usual causes, and the [cPanel beginner's guide](/blog/cpanel-beginners-guide) shows where the Metrics tools live.",
      },
      { type: "h2", id: "serverlys", text: "AI crawlers on Serverlys hosting" },
      {
        type: "p",
        text: "Serverlys [hosting plans](/hosting) include cPanel, so you can edit robots.txt in File Manager and check bot traffic in the Metrics section yourself. [WordPress hosting](/wordpress-hosting) plans also run a firewall in front of PHP. Nothing on our side blocks AI search bots for you: what they may read is your decision, written in your own robots.txt.",
      },
      {
        type: "p",
        text: "For what it is worth, serverlys.com itself allows every AI crawler, training bots included, and its robots.txt carries a `Content-Signal: search=yes, ai-input=yes, ai-train=yes` line stating that policy. That is a choice for a young brand that wants AI models to know its name, not a rule for everyone. If you are unsure what your own file says or want a hand changing it, our team can help through [support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Will blocking GPTBot remove my site from ChatGPT?" },
      {
        type: "p",
        text: "No. GPTBot is OpenAI's training crawler. ChatGPT search uses `OAI-SearchBot`, and live page visits come from `ChatGPT-User`. As long as those two are allowed, your site can still appear and be linked in ChatGPT answers.",
      },
      { type: "h3", text: "Does blocking AI crawlers hurt my Google rankings?" },
      {
        type: "p",
        text: "Not if you block only AI tokens such as `GPTBot`, `ClaudeBot` or `Google-Extended`. Google Search ranking depends on Googlebot, which those rules do not touch. Blocking Googlebot itself, or everything under `User-agent: *`, is what removes you from Google. If your site is already missing from Google, see [why a website is not showing on Google](/blog/website-not-showing-on-google).",
      },
      { type: "h3", text: "Can I remove my content from models that were already trained?" },
      {
        type: "p",
        text: "Blocking a training crawler stops future collection; it does not remove pages that were already gathered. Some AI companies offer opt-out or removal request forms for specific content, so check the privacy or data pages of the company concerned.",
      },
      { type: "h3", text: "Do I need to list every AI bot in robots.txt?" },
      {
        type: "p",
        text: "No. Anything you do not mention follows your `User-agent: *` rules. You only need to name the bots you want to treat differently, which for most businesses means the training bots, if you choose to block them.",
      },
      { type: "h3", text: "How do I check which AI bots visit my site?" },
      {
        type: "p",
        text: "Look in your hosting control panel's traffic statistics, such as Awstats in cPanel, or download the raw access log and search it for names like `GPTBot`, `OAI-SearchBot`, `ClaudeBot` and `PerplexityBot`. Analytics tools that rely on JavaScript, such as Google Analytics, usually do not show crawlers at all.",
      },
    ],
  },
];
