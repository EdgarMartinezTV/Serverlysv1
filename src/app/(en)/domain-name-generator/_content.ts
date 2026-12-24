import type { FaqItem } from "@/components/ref/faqs";
import type { GuideSection } from "@/components/ref/guide";

/**
 * Copy for /domain-name-generator (built 2026-12-24 as a free linkable tool;
 * GSC had "domain name generator" at ~pos 14 for /blog/domain-name-generators,
 * which now links here and back). Describes what OUR generator does — the
 * patterns are in _components/generate.ts; keep the two in step. No claims
 * about other tools, no stats.
 */

export const HERO = {
  title: "Domain Name Generator",
  lede: "Type a keyword or two and get over 100 brandable domain name ideas, free.",
  placeholder: "Enter keywords, like bakery or green clean",
};

export const GUIDE = {
  title: "How to choose a domain name with a generator",
  intro:
    "A generator is good at one thing: giving you more options than you would think of alone. Choosing the right one is still up to you. Here is how our generator builds its ideas, and how to go from a long list to a name worth registering.",
};

export const GUIDE_SECTIONS: readonly GuideSection[] = [
  {
    id: "how-it-works",
    title: "How this domain name generator works",
    blocks: [
      "You give it up to three keywords. It combines them with fixed word lists using six patterns, entirely in your browser, so the same keywords always give the same list and nothing is sent anywhere until you check a name:",
      {
        ul: [
          "**Prefix:** a short word in front, such as get, try, my or hello (getbakery, trybakery).",
          "**Suffix:** an ending such as hq, hub, ly, ify, lab or studio (bakeryhub, bakerly).",
          "**Compound:** your keyword joined to a short, positive word, in front or behind (bakerybloom, peakbakery).",
          "**Rhyme:** your keyword paired with a word that rhymes with it, which makes a name easier to remember.",
          "**Two words:** with two keywords, both orders plus and and n joins (greenandclean, cleangreen).",
          "**Brandable:** twists that turn a plain word into something more ownable, like dropping vowels or adding an -o or -a ending.",
        ],
      },
      "Pick an extension from the list, which is every one we sell with its current first-year price, and each idea becomes a full domain. Press Check to ask the registry whether that exact name is free, or open it to see it in our [domain search](/domain-name) with every extension side by side.",
    ],
  },
  {
    id: "good-name",
    title: "What makes a good domain name",
    blocks: [
      {
        ul: [
          "**Easy to say and spell.** If you have to spell it out every time you say it, people will mistype it. Read your shortlist aloud to someone and ask them to write it down.",
          "**Short.** Fewer characters means fewer typos and a name that fits on a sign, a van or a business card.",
          "**No hyphens or numbers if you can avoid them.** They are hard to say out loud (\"is that the number 4 or the word?\").",
          "**Says something about you, or nothing at all.** A descriptive name (greenclean) tells visitors what you do; an invented one (cloudova) is easier to own as a brand. Both work; names halfway between tend not to.",
          "**Room to grow.** A name tied to one product or one town can feel too small later.",
        ],
      },
      "Technically, the part before the extension can use letters, digits and hyphens, can't start or end with a hyphen and can be up to 63 characters long. Our generator keeps to letters and digits only, so every idea is valid on every extension.",
    ],
  },
  {
    id: "extension",
    title: "Choosing the extension",
    blocks: [
      ".com is the one people type by default, so it is worth checking first. If your favourite name is taken there, the same name on another extension can work well, especially one that fits what you do. Our [domain extensions](/tld) page lists every extension we sell with its price and what it is usually used for.",
      "If you trade under a name that is taken on .com, try a prefix or suffix idea (getname, namehq) before switching to a very different name: customers will still find you by your brand.",
    ],
  },
  {
    id: "before-you-register",
    title: "Before you register",
    blocks: [
      {
        ol: [
          "Shortlist three to five names and say each one aloud.",
          "Press Check on each to see whether it is free, or open it in the domain search to compare extensions and prices.",
          "Search your country's trademark office for the name, so you don't build a brand on a name someone else owns.",
          "Check that the matching social media handles are free, if they matter to you.",
          "If a name you want is taken, a [WHOIS lookup](/whois-lookup) shows when it was registered and when it expires.",
        ],
      },
      "When you have the one, register it straight away: good names don't stay free for long. Every domain at Serverlys comes with free WHOIS privacy where the registry allows it. For more ways to find a name, including the other generators worth trying, read our guide to the [best domain name generators](/blog/domain-name-generators).",
    ],
  },
];

export const FAQ_HEAD = {
  title: "Domain name generator questions",
  description: "",
};

export const FAQS: readonly FaqItem[] = [
  {
    q: "Is this domain name generator free?",
    a: [
      {
        type: "p",
        runs: [
          { text: "Yes. There is no account, no limit on how many ideas you generate and nothing to install. You only pay if you decide to register a name." },
        ],
      },
    ],
  },
  {
    q: "Does it use AI?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "No. It combines your keywords with fixed word lists using six patterns: prefix, suffix, compound, rhyme, two-word and brandable. That makes it instant and predictable: the same keywords always give the same ideas, and your keywords never leave your browser.",
          },
        ],
      },
    ],
  },
  {
    q: "Are the names it suggests available?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Not necessarily. The ideas are generated first and checked only when you ask. Press Check next to a name for a live answer from the registry, or open it in our domain search to see it on every extension we sell.",
          },
        ],
      },
    ],
  },
  {
    q: "How many keywords should I enter?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "One or two works best. One short keyword gives the most varied ideas; two give you combinations of both. The generator uses up to three and ignores anything that isn't a letter or a digit.",
          },
        ],
      },
    ],
  },
  {
    q: "Which domain extensions can I use?",
    a: [
      {
        type: "p",
        runs: [
          { text: "Every extension we sell. Pick one from the list under the search box and the ideas switch to it, with its current first-year price. The full list with renewal prices is on our " },
          { text: "domain extensions", href: "/tld" },
          { text: " page." },
        ],
      },
    ],
  },
  {
    q: "What if the .com I want is taken?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Try a prefix or suffix version of the same name (getname, namehq), or the same name on another extension that suits your business. A WHOIS lookup shows when the taken domain expires, but most owners renew, so don't count on it coming free.",
          },
        ],
      },
    ],
  },
  {
    q: "Should I check trademarks before registering?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Yes. Registering a domain doesn't give you the right to use a name someone else has trademarked. Search your country's trademark office before you commit, especially if you plan to build a business on the name.",
          },
        ],
      },
    ],
  },
  {
    q: "How do I register a name I like?",
    a: [
      {
        type: "p",
        runs: [
          { text: "Click the name, or the arrow next to it, to open it in our " },
          { text: "domain search", href: "/domain-name" },
          { text: ". If it's free, add it to your cart and check out. WHOIS privacy is included free where the registry allows it." },
        ],
      },
    ],
  },
];
