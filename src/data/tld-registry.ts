/**
 * Registry facts per domain extension, for the "Registry facts" block on
 * /tld/<ext> (2026-12-24). Added because the 26 extension pages shared most
 * of their text; these are the facts that differ by extension.
 *
 * SOURCE: the IANA Root Zone Database, one page per extension
 * (https://www.iana.org/domains/root/db/<ext>.html) and its index
 * (https://www.iana.org/domains/root/db), all read on IANA_CHECKED.
 *   - `manager`, `managerCountry`: the "Manager" block (organisation and the
 *     country line of its address).
 *   - `adminContact`: the "Administrative" contact organisation, kept only
 *     where it names a different organisation from the manager.
 *   - `category`: the index's Type column ("Generic" / "Country Code").
 *   - `delegated`: "Technical Status → Delegated since <date>". IANA's current
 *     pages give that date only for extensions added from 2014 on.
 *   - `ianaRecords`: dated entries under "Related Information" (IANA reports
 *     on establishment, delegation, redelegation and transfers), verbatim
 *     apart from casing. For the pre-2014 extensions these are the only dates
 *     IANA publishes, so no creation date is given where IANA gives none
 *     (.com, .net, .io, .tv, .us).
 *   - `website`: "Additional Information → Website".
 * Every delegation was DNSSEC-signed on that date; as that is true of all 26
 * it is not shown (it would not tell the extensions apart).
 *
 * `fit` is our advice, not a registry fact: who the extension suits and who
 * it does not, written per extension. No statistics (registration counts,
 * popularity) — none were sourced, so none are stated.
 *
 * Registration restrictions stay in data/tld-catalog.ts (`rules`, with their
 * own sources); the page reads them from there.
 */
export const IANA_CHECKED = "2026-12-24";

export const ianaUrl = (slug: string) => `https://www.iana.org/domains/root/db/${slug}.html`;

export type TldRegistry = {
  manager: string;
  managerCountry: string;
  adminContact?: string;
  category: "Generic" | "Country code";
  /** ISO date the extension was delegated in the root zone, when IANA states it. */
  delegated?: string;
  /** Dated IANA records, oldest first. */
  ianaRecords?: readonly { date: string; text: string }[];
  website: string;
  /** Who it suits and who it does not. 2–3 sentences, unique to the extension. */
  fit: string;
};

export const tldRegistry: Readonly<Record<string, TldRegistry>> = {
  com: {
    manager: "VeriSign Global Registry Services",
    managerCountry: "United States",
    category: "Generic",
    website: "https://www.verisigninc.com",
    fit: "Choose .com when people will hear your name more often than they read it: on the radio, by word of mouth, painted on a van. It is the ending a listener fills in without being told, so it needs the least explaining. If the exact .com is taken, a two-word .com is often easier for people to remember than the exact name on a less familiar extension.",
  },
  net: {
    manager: "VeriSign Global Registry Services",
    managerCountry: "United States",
    category: "Generic",
    website: "https://www.verisigninc.com",
    fit: "A natural fit for companies whose product is the connection itself, such as internet providers, network operators and platform businesses, where the original meaning still reads correctly. It also makes a sensible second registration for a brand that already holds the .com. As the only address of a shop or a local service, expect some visitors to type .com out of habit, so own both if you can.",
  },
  org: {
    manager: "Public Interest Registry (PIR)",
    managerCountry: "United States",
    category: "Generic",
    ianaRecords: [{ date: "2002-12-09", text: "IANA report on the redelegation of .org" }],
    website: "http://publicinterestregistry.org",
    fit: "Use .org when the site asks people to join, donate, volunteer or contribute rather than buy: associations, schools, open-source projects, advocacy groups and community initiatives. A business may register one, but a sales-led site on .org can sit oddly with what visitors expect from the extension.",
  },
  biz: {
    manager: "Registry Services, LLC",
    managerCountry: "United States",
    adminContact: "GoDaddy Registry",
    category: "Generic",
    ianaRecords: [
      { date: "2001-06-25", text: "IANA report on the establishment of .biz and .info" },
      { date: "2020-10-19", text: "Transfer of .biz to Registry Services, LLC" },
    ],
    website: "http://www.nic.biz",
    fit: "A fit for a trading business that wants a short name and is happy for the address to say “business” out loud. Because the registry limits it to bona fide business use, it is the wrong choice for a personal blog, a fan site or a name bought to resell. It works best as the main domain of a small firm whose .com is taken, or as a campaign address.",
  },
  info: {
    manager: "Identity Digital Limited",
    managerCountry: "United States",
    category: "Generic",
    ianaRecords: [{ date: "2001-06-25", text: "IANA report on the establishment of .biz and .info" }],
    website: "https://www.identity.digital/",
    fit: "Good for sites whose value is the information itself: local guides, documentation, event details, public-service explainers or a product’s help centre. It pairs well with a main brand domain, for example a .com for the business and a .info for its how-to resource. For a store or a brand homepage, an extension that suggests buying, or the brand itself, usually reads better.",
  },
  cloud: {
    manager: "ARUBA PEC S.p.A.",
    managerCountry: "Italy",
    category: "Generic",
    delegated: "2015-06-26",
    ianaRecords: [{ date: "2015-06-23", text: "Delegation of .cloud to ARUBA S.p.A." }],
    website: "https://www.get.cloud",
    fit: "A sensible pick for software sold as a service, a client portal, a storage or backup product, or the app address of a hosted tool kept apart from its marketing site. It also suits home-lab and self-hosting projects. For a business that delivers nothing online, the word can confuse more than it explains.",
  },
  eu: {
    manager: "EURid vzw",
    managerCountry: "Belgium",
    category: "Country code",
    ianaRecords: [{ date: "2005-08-05", text: "IANA report on the delegation of .eu" }],
    website: "http://www.eurid.eu",
    fit: "Right for an organisation selling across several EU countries that wants one address favouring none of them, or for an EU citizen building a personal site. It is closed to companies with no establishment in the EU, Iceland, Liechtenstein or Norway, so a US business aiming at Europe needs a qualifying entity there first.",
  },
  io: {
    manager: "Internet Computer Bureau Limited",
    managerCountry: "British Indian Ocean Territory",
    category: "Country code",
    website: "http://www.nic.io/",
    fit: "Fits developer tools, APIs, technical documentation and start-ups whose audience already knows the input/output reference. Outside the tech world many people do not recognise it, so a café or a law firm gains little from it. Weigh its higher yearly price against how long you expect to keep the name, because a brand built on .io pays it at every renewal.",
  },
  store: {
    manager: "Radix Technologies Inc.",
    managerCountry: "Cayman Islands",
    category: "Generic",
    delegated: "2016-02-22",
    ianaRecords: [
      { date: "2016-02-17", text: "Delegation of .store to DotStore Inc." },
      { date: "2021-08-26", text: "Transfer of .store to Radix FZC" },
      { date: "2024-02-07", text: "Transfer of .store to Radix Technologies Inc." },
    ],
    website: "https://radix.website/",
    fit: "Best when the website is the shop: a catalogue with a cart, merch attached to a creator or band, or a local retailer adding online ordering. It also makes a clear second address for the shop section of an existing brand, such as yourbrand.store next to yourbrand.com. For a service business that sells time rather than goods, .store can set the wrong expectation.",
  },
  online: {
    manager: "Radix Technologies Inc. SEZC",
    managerCountry: "Cayman Islands",
    category: "Generic",
    delegated: "2015-03-16",
    ianaRecords: [
      { date: "2015-03-12", text: "Delegation of .online to DotOnline Inc." },
      { date: "2021-08-21", text: "Transfer of .online to Radix FZC" },
      { date: "2024-02-07", text: "Transfer of .online to Radix Technologies Inc." },
    ],
    website: "https://radix.website/",
    fit: "A practical fit for businesses that work entirely on the web, such as online courses, remote consultancies, web-based tools and digital agencies. It describes how you operate rather than what you sell, so pair it with a name that says the second part (yogaclasses.online says both).",
  },
  pro: {
    manager: "Identity Digital Limited",
    managerCountry: "United States",
    category: "Generic",
    ianaRecords: [
      { date: "2002-05-06", text: "IANA report on the establishment of .pro" },
      { date: "2019-05-08", text: "Transfer of .pro to Afilias Limited" },
    ],
    website: "https://www.identity.digital/",
    fit: "Suits people who sell expertise under their own name or a practice name: accountants, consultants, coaches, photographers, tutors and tradespeople. No licence has been checked since 2015, so .pro signals positioning, not verification; avoid wording on the site that implies a credential you do not hold.",
  },
  shop: {
    manager: "GMO Registry, Inc.",
    managerCountry: "Japan",
    category: "Generic",
    delegated: "2016-05-23",
    ianaRecords: [{ date: "2016-05-09", text: "Delegation of .shop to GMO Registry, Inc." }],
    website: "http://www.gmoregistry.com/en/",
    fit: "A natural choice for stores selling across borders, because the word is understood in many languages. It is only four letters, which leaves room for a longer brand before the dot, and it fits pop-up and seasonal shops as well as permanent catalogues.",
  },
  xyz: {
    manager: "XYZ.COM LLC",
    managerCountry: "United States",
    category: "Generic",
    delegated: "2014-02-19",
    ianaRecords: [{ date: "2014-02-12", text: "Delegation of .xyz to XYZ.COM LLC" }],
    website: "https://nic.xyz",
    fit: "Good for experiments, prototypes, internal tools, link shorteners and new brands that care more about a short name than a conventional ending. It carries no meaning of its own, so the name before the dot does all the work. If customers mostly find you by phone or word of mouth, expect to spell it out.",
  },
  live: {
    manager: "Dog Beach, LLC",
    managerCountry: "United States",
    adminContact: "Identity Digital Inc.",
    category: "Generic",
    delegated: "2015-07-08",
    ianaRecords: [
      { date: "2015-07-06", text: "Delegation of .live to United TLD Holdco, Ltd." },
      { date: "2021-06-02", text: "Transfer of .live to Dog Beach, LLC" },
    ],
    website: "https://www.identity.digital/",
    fit: "Fits streams, concerts, venues announcing tonight’s programme, live-shopping shows and broadcast schedules. A .live address works well on a stream overlay or a poster that points to where something is happening right now. For an evergreen company homepage, the time-sensitive tone may not match.",
  },
  club: {
    manager: "Registry Services, LLC",
    managerCountry: "United States",
    adminContact: "GoDaddy Registry",
    category: "Generic",
    delegated: "2014-01-18",
    ianaRecords: [
      { date: "2014-01-16", text: "Delegation of .club to .CLUB Domains, LLC" },
      { date: "2021-08-17", text: "Transfer of .club to Registry Services, LLC" },
    ],
    website: "http://nic.club/",
    fit: "Fits groups people belong to: sports teams, hobby clubs, alumni networks, book clubs, supporters’ groups and paid membership communities. A members’ area with logins and renewals reads naturally at .club. For a company selling to the general public, the members-only tone may not be what you want.",
  },
  site: {
    manager: "Radix Technologies Inc. SEZC",
    managerCountry: "Cayman Islands",
    category: "Generic",
    delegated: "2015-03-16",
    ianaRecords: [
      { date: "2015-03-12", text: "Delegation of .site to DotSite Inc." },
      { date: "2021-08-31", text: "Transfer of .site to Radix FZC" },
      { date: "2024-02-07", text: "Transfer of .site to Radix Technologies Inc." },
    ],
    website: "https://radix.website/",
    fit: "A neutral choice when you want a short, plain address and the .com is gone: a portfolio, a one-product landing page or a small business site. At four letters it is the shorter of the two self-describing extensions (.website is the other), which helps on business cards and when you say it aloud.",
  },
  me: {
    manager: "Government of Montenegro",
    managerCountry: "Montenegro",
    adminContact: "University of Montenegro, Faculty of Electrical Engineering",
    category: "Country code",
    ianaRecords: [{ date: "2007-09-11", text: "Report on the delegation of .me to the Government of Montenegro" }],
    website: "http://www.domain.me",
    fit: "Best for one person: a CV, a portfolio, a speaker page or a personal blog, and for names that finish a phrase with “me”, like a call to action. For a company with a team, an extension that names the business usually fits better than one that reads as a single person.",
  },
  tv: {
    manager: "Ministry of Transport, Energy, Communications and Innovations",
    managerCountry: "Tuvalu",
    category: "Country code",
    website: "https://turnon.tv/",
    fit: "Fits video-first brands: channels, streamed shows, production studios, event broadcasts and video podcasts. Check the checkout price for short names, since the registry classes some as premium. For a business that does not publish video, the extension promises something the site does not deliver.",
  },
  rocks: {
    manager: "Dog Beach, LLC",
    managerCountry: "United States",
    adminContact: "Identity Digital Inc.",
    category: "Generic",
    delegated: "2014-04-10",
    ianaRecords: [
      { date: "2014-03-27", text: "Delegation of .rocks to United TLD Holdco, Ltd" },
      { date: "2021-06-02", text: "Transfer of .rocks to Dog Beach, LLC" },
    ],
    website: "https://www.identity.digital/",
    fit: "Works for bands, gaming groups, hobby projects, event campaigns and brands whose voice is playful. Because it completes a sentence (yourname.rocks), it sticks on merch and in social bios. For law, finance, healthcare and other formal or regulated businesses, the informal tone is usually a poor fit.",
  },
  name: {
    manager: "VeriSign Information Services, Inc.",
    managerCountry: "United States",
    category: "Generic",
    ianaRecords: [{ date: "2001-08-16", text: "IANA report on the establishment of .name" }],
    website: "http://www.nic.name",
    fit: "Fits an individual who wants a lasting personal address for a personal site, an online CV or a family email address. It is not a brand extension: a company is better served by an extension that names the business, and a freelancer selling services may prefer .pro or .me.",
  },
  blog: {
    manager: "Knock Knock WHOIS There, LLC",
    managerCountry: "United States",
    category: "Generic",
    delegated: "2016-05-18",
    ianaRecords: [{ date: "2016-05-16", text: "Delegation of .blog to Knock Knock WHOIS There, LLC" }],
    website: "http://nic.blog",
    fit: "Fits writers, newsletters, podcast show notes and companies that want their blog at a separate address from the product. It is clear on a byline or in a social bio. If the blog should build one shared reputation with a company site, a /blog folder on the main domain keeps everything in one place.",
  },
  us: {
    manager: "Registry Services, LLC",
    managerCountry: "United States",
    category: "Country code",
    website: "http://www.nic.us",
    fit: "Fits businesses serving customers in the United States that want the address to say so, from local trades to national brands. It is closed to anyone without a US connection, and privacy service is not allowed, so the registrant’s details are public. If keeping your name and address out of WHOIS matters to you, choose another extension.",
  },
  design: {
    manager: "Registry Services, LLC",
    managerCountry: "United States",
    adminContact: "GoDaddy Registry",
    category: "Generic",
    delegated: "2015-01-24",
    ianaRecords: [
      { date: "2015-01-20", text: "Delegation of .design to Top Level Design, LLC" },
      { date: "2021-08-31", text: "Transfer of .design to Registry Services, LLC" },
    ],
    website: "http://nic.design/",
    fit: "Fits designers of every kind (graphic, interior, landscape, fashion, product, web) and studios showing a portfolio. The address tells a client what you do before they click, which helps on business cards. For a shop selling products designed by others, it can mislead about what you offer.",
  },
  host: {
    manager: "Radix Technologies Inc.",
    managerCountry: "Cayman Islands",
    category: "Generic",
    delegated: "2014-05-31",
    ianaRecords: [
      { date: "2014-05-27", text: "Delegation of .host to DotHost Inc." },
      { date: "2021-08-25", text: "Transfer of .host to Radix FZC" },
      { date: "2024-02-07", text: "Transfer of .host to Radix Technologies Inc." },
    ],
    website: "https://radix.website/",
    fit: "Fits hosting resellers, game-server providers, managed-service firms and infrastructure documentation. The English word also covers hosts of events and hospitality, so it can work for a host of dinners or retreats. Given its price, it makes most sense when the name itself is valuable to you.",
  },
  social: {
    manager: "Dog Beach, LLC",
    managerCountry: "United States",
    adminContact: "Identity Digital Inc.",
    category: "Generic",
    delegated: "2014-01-14",
    ianaRecords: [
      { date: "2014-01-10", text: "Delegation of .social to United TLD Holdco Ltd." },
      { date: "2021-06-02", text: "Transfer of .social to Dog Beach, LLC" },
    ],
    website: "https://www.identity.digital/",
    fit: "Fits community platforms, social clubs, social-media agencies, self-hosted social network servers and social-enterprise projects. It suits an address people pass around, such as a community hub. For a business whose customers never interact with each other, the word may not say much.",
  },
  website: {
    manager: "Radix Technologies Inc.",
    managerCountry: "Cayman Islands",
    category: "Generic",
    delegated: "2014-05-30",
    ianaRecords: [
      { date: "2014-05-27", text: "Delegation of .website to DotWebsite Inc." },
      { date: "2021-08-26", text: "Transfer of .website to Radix FZC" },
      { date: "2024-02-07", text: "Transfer of .website to Radix Technologies Inc." },
    ],
    website: "https://radix.website/",
    fit: "Fits anyone who wants the address to state plainly that it is a website, such as a first site for a small business or a single landing page. It is three letters longer than .site, so compare how each reads on a sign or a business card, and when said aloud, before choosing.",
  },
};

export function registryFor(slug: string): TldRegistry | undefined {
  return tldRegistry[slug];
}
