/**
 * One article published 2026-12-16, written to catch a live news spike.
 *
 *   · google-december-2026-core-update
 *                         "google december 2026 core update", "google core
 *                         update december 2026", "google december spam update",
 *                         "google pre-announced core update" — Google
 *                         pre-announced it on Nov 24 and confirmed on Dec 16
 *                         that it started on Dec 2. Supports /seo. Builds on
 *                         google-november-2026-core-update (which owns the
 *                         general "how to analyse a core update" walkthrough)
 *                         and links to it rather than repeating all of it.
 *
 * Every Google fact is from Google's own pages (checked 2026-12-16):
 *   status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X  pre-announcement
 *       Nov 24 07:03 PST (verbatim focus text) + Dec 16 08:35 PST "Released
 *       ... on December 2, 2026", "may take up to 3 weeks"
 *   status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z  spam update
 *       Dec 8 00:29 → complete Dec 9
 *   status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc  November core
 *       update complete Nov 24
 *   developers.google.com/search/docs/ranking/stay-informed  (updated Dec 1)
 *       advance-notice policy incl. CMA fair ranking conduct requirements;
 *       "wait until marked complete ... plus at least a week"
 * Deliberately NOT stated: that this specific update was pre-announced
 * because of the CMA (Google gives the general policy, not the reason for
 * this one), a completion date (3 weeks from Dec 2 is our arithmetic, so the
 * text says "up to three weeks"), anything about AI Overviews/AI Mode.
 * 2026-12-20 update: Status Dashboard marks the rollout "complete as of
 *   December 18, 2026" (status.search.google.com incident AXrqxXXdtSjj3672ux7X);
 *   January 2027 core update preannounced Dec 16 ("scheduled to be released in
 *   January 2027", focus incl. freshness) — incident fU879N8NogSGvAqh2dqp.
 * Same editorial rules as original.ts. No price quoted. No cover photo yet.
 */
import type { Article } from "./types";

export const batch20261216Google: readonly Article[] = [
  {
    slug: "google-december-2026-core-update",
    title: "Google's December 2026 core update: what changed, and what small business sites should do",
    seoTitle: "Google December 2026 core update: what to do",
    description:
      "Google's December 2026 core update ran from December 2 to December 18. What Google says it targets, the January update to come, and how to read your traffic.",
    category: "Getting started",
    published: "2026-12-16",
    updated: "2026-12-20",
    body: [
      {
        type: "p",
        text: "Google has confirmed that its **December 2026 core update** started rolling out on **December 2, 2026**, and its Search Status Dashboard marked the rollout [complete as of December 18](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history). That makes it the second core update in a month: the November 2026 core update only finished on November 24. On top of that, a separate **December 2026 spam update** ran on December 8 and 9.",
      },
      {
        type: "p",
        text: "If your Google traffic has been jumpy since late November, you are not imagining it. This guide sets out what Google has actually said about the December update, what is unusual about it, and how to read your numbers now that it has finished, with another core update already announced for January.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Three Google changes overlap: the November core update (Nov 10–24), the December core update (Dec 2–18) and the December spam update (Dec 8–9). A **January 2027 core update** is already announced. **Do not make big changes to your site yet.** The December update finished on December 18: give it at least another week, then compare a full week after with a full week before **November 10** in Search Console.",
      },
      { type: "h2", id: "timeline", text: "The timeline" },
      {
        type: "table",
        head: ["Date (2026)", "What happened"],
        rows: [
          ["November 10", "November 2026 core update starts"],
          ["November 24", "November core update marked complete. The same morning, Google pre-announces a December core update"],
          ["December 2", "December 2026 core update starts. Google only confirmed this date on December 16"],
          ["December 8–9", "December 2026 spam update runs and completes"],
          ["December 16", "Google pre-announces a January 2027 core update, \"scheduled to be released in January 2027\""],
          ["December 18", "December core update marked complete on the Search Status Dashboard"],
        ],
      },
      {
        type: "p",
        text: "All of these dates come from Google's [Search Status Dashboard](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X), which is where Google posts the official start and end of each ranking update.",
      },
      { type: "h2", id: "what-google-said", text: "What Google says this update is about" },
      {
        type: "p",
        text: "Google usually describes core updates in very general terms. This time it gave a little more detail. Its pre-announcement says the update \"focuses on multiple improvements to how our systems understand and rank relevant content (including for longer and more complex questions), as well as improving personalized results for people who have personalization turned on.\"",
      },
      {
        type: "p",
        text: "In plain terms, two things to take from that:",
      },
      {
        type: "ul",
        items: [
          "**Longer, more complex questions.** People increasingly type full questions into Google, such as \"how much does it cost to repaint a three-bedroom house\", rather than two or three keywords. Google says it is getting better at matching those to pages that genuinely answer them. Pages that answer specific questions clearly should benefit. Pages that only repeat a keyword are more exposed.",
          "**Personalised results.** For people who have personalisation turned on, results may lean more on their own history. That means two people searching the same thing can see different results, and **checking your own rankings by searching from your own browser is even less reliable than before.** Use Search Console's average position instead.",
        ],
      },
      { type: "h2", id: "pre-announced", text: "Why Google announced it in advance" },
      {
        type: "p",
        text: "Google does not normally warn site owners before a core update. On December 1 it published a new page, [how Google keeps site owners informed](https://developers.google.com/search/docs/ranking/stay-informed), which says that \"for changes where UK users may experience a significant ranking shift, we provide advance notice to site owners in accordance with CMA's fair ranking conduct requirements for Google.\" The CMA is the UK's competition regulator.",
      },
      {
        type: "p",
        text: "Google has not said that this particular announcement was made because of those rules, but it fits the policy. The practical upshot for site owners everywhere: **expect more advance notice of big Google changes from now on**, and keep an eye on the Status Dashboard.",
      },
      {
        type: "callout",
        title: "One thing that did not go to plan",
        text: "When it pre-announced the update, Google told the press it would announce the start \"the day it starts rolling out\". In the end it confirmed the December 2 start date two weeks later. If you noticed ranking changes in the first half of December and were told no update was running, this is why.",
      },
      { type: "h2", id: "spam-update", text: "The December spam update is a different thing" },
      {
        type: "p",
        text: "The [December 2026 spam update](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) started on December 8 and finished on December 9. Spam updates target specific practices that break Google's spam policies, such as scaled low-quality content, hidden text, link schemes and hacked content. A core update, by contrast, reassesses quality and relevance across the board.",
      },
      {
        type: "p",
        text: "If your site follows the rules, the spam update should not have hurt you. The exception is a **hacked site**: injected spam pages can drag a real business down. If you see pages in Search Console that you never created, read our [hacked website recovery guide](/blog/website-hacked-recovery) first, before worrying about the core update.",
      },
      { type: "h2", id: "measure", text: "How to measure your traffic while updates overlap" },
      {
        type: "p",
        text: "With three changes back to back, the normal advice needs one adjustment: compare against a period **before all of them**.",
      },
      {
        type: "ol",
        items: [
          "**Wait a week after completion.** The Status Dashboard marked the December update complete on December 18. Google's own advice is to wait for completion \"plus at least a week of post-rollout data\" before evaluating.",
          "**In Search Console, open Performance → Search results** and use **Compare**.",
          "**Use a baseline week before November 10**, such as November 2 to 8, so you are not comparing one update with another.",
          "**Compare full weeks**, Monday to Sunday, and allow for the holidays: late December traffic is unusual for most businesses whatever Google does. If you can, also compare with the same weeks last year.",
          "**Look at position as well as clicks.** Fewer clicks at the same position usually means fewer searches, which is normal at this time of year. A lower position is what a core update looks like.",
        ],
      },
      {
        type: "p",
        text: "Our [November core update guide](/blog/google-november-2026-core-update) walks through each of these Search Console steps in more detail, and the same method applies here.",
      },
      { type: "h2", id: "what-to-do", text: "What to do now" },
      { type: "h3", text: "In the first week after it finished" },
      {
        type: "ul",
        items: [
          "**Do not rewrite pages, delete content or change titles.** Google advises waiting at least a week after a rollout completes before judging it, and with a January core update on the way, changes made now make the picture even harder to read.",
          "**Do fix real problems** you already know about: a broken contact form, a slow page, an outdated price, a missing phone number. Those are worth fixing regardless of Google.",
          "**Check that your site was up.** An outage during an update can look like an update drop. See [is my website down?](/blog/is-my-website-down)",
        ],
      },
      { type: "h3", text: "After it has finished" },
      {
        type: "p",
        text: "If you lost ground, use Google's focus as a guide. Look at the searches you lost and ask whether your page really answers the **specific question** people are asking, better than the pages now above you. For a local service business, that often means adding what a customer actually wants to know before calling: prices or price ranges, areas served, how long the job takes, what is included, and who does the work.",
      },
      {
        type: "p",
        text: "Our guide on [how to rank on Google](/blog/how-to-rank-on-google) covers the longer-term work, and [local SEO for small businesses](/blog/local-seo-guide) covers the map results that matter most for a local business.",
      },
      { type: "h2", id: "serverlys", text: "How Serverlys can help" },
      {
        type: "p",
        text: "Hosting cannot make a page rank, but slow or unreliable hosting can hold a good page back. Every Serverlys [hosting plan](/hosting) runs on NVMe storage with free SSL. If you want someone to look at your Search Console data with you after the update settles, our [SEO services](/seo) start with an audit of the pages and queries that changed. Not sure where to start? [Contact support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "When did the Google December 2026 core update start?" },
      {
        type: "p",
        text: "Google says it released the December 2026 core update on December 2, 2026, and confirmed that start date on its Search Status Dashboard on December 16. The dashboard marked the rollout complete as of December 18, 2026, so it took 16 days.",
      },
      { type: "h3", text: "What is the December 2026 core update targeting?" },
      {
        type: "p",
        text: "Google says it improves how its systems understand and rank relevant content, including for longer and more complex questions, and improves personalized results for people who have personalization turned on. It applies to all locations and languages where Google Search is available.",
      },
      { type: "h3", text: "Is the December spam update the same as the core update?" },
      {
        type: "p",
        text: "No. The December 2026 spam update was a separate, shorter change that ran from December 8 to December 9 and targets practices that break Google's spam policies. The core update is a broad reassessment of relevance and quality, and it finished on December 18.",
      },
      { type: "h3", text: "My traffic dropped in December. Is it the core update?" },
      {
        type: "p",
        text: "Possibly, but December traffic falls for many businesses anyway because of the holidays. The update finished on December 18: wait at least a week after that, then compare full weeks against a week before November 10 in Search Console, and check whether your average position fell or only your clicks.",
      },
      { type: "h3", text: "Is there another Google core update coming?" },
      {
        type: "p",
        text: "Yes. On December 16 Google pre-announced a January 2027 core update on its [Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history). Google says it focuses on improving how its systems evaluate content, including freshness, and that it is scheduled to be released in January 2027. No exact date has been given.",
      },
      { type: "h3", text: "Why did Google announce this core update in advance?" },
      {
        type: "p",
        text: "Google did not give a reason for this one. Its new policy page says it gives advance notice of changes that may significantly shift rankings for UK users, in line with the UK competition regulator's fair ranking requirements, and core updates are one of its examples.",
      },
      { type: "h3", text: "Does this update affect AI Overviews or AI Mode?" },
      {
        type: "p",
        text: "Google has not said. Its announcements about the November and December 2026 updates do not mention AI Overviews or AI Mode. Clear, specific, up-to-date pages are the best preparation for both. See our guide to getting recommended by ChatGPT and AI search.",
      },
    ],
  },
];
