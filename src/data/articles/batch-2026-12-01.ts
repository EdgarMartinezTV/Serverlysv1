/**
 * One article published 2026-12-01.
 *
 *   · too-many-redirects-error
 *                         "err_too_many_redirects", "too many redirects
 *                         wordpress", "redirected you too many times",
 *                         "the page isn't redirecting properly", "redirect
 *                         loop after ssl", "cloudflare too many redirects".
 *                         Evergreen support question. Existing content only
 *                         mentions it in passing (website-not-secure-warning,
 *                         the force-https and change-wordpress-site-url
 *                         tutorials); those are linked, not repeated.
 *
 * Browser error texts are the stock Chrome / Firefox / Safari wording.
 * cPanel labels (Domains → Force HTTPS Redirect, Redirects, File Manager →
 * Show Hidden Files, phpMyAdmin) and WordPress labels (Settings → General,
 * WordPress Address (URL), Site Address (URL), Settings → Permalinks) are
 * stock. Cloudflare SSL/TLS mode names (Flexible, Full, Full (strict)) are
 * Cloudflare's own. Serverlys facts: cPanel + free SSL on every hosting plan
 * (/free-ssl). No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261201: readonly Article[] = [
  {
    slug: "too-many-redirects-error",
    title: "\"Too many redirects\": how to fix ERR_TOO_MANY_REDIRECTS on your website",
    seoTitle: "How to fix ERR_TOO_MANY_REDIRECTS (too many redirects)",
    description:
      "What the \"redirected you too many times\" error means, the five settings that usually cause it, and how to find and fix the loop on WordPress, cPanel and Cloudflare, even when you cannot log in.",
    category: "Getting started",
    published: "2026-12-01",
    body: [
      {
        type: "p",
        text: "You open your website and instead of your home page you get a blank error: \"This page isn't working. yourbrand.com redirected you too many times.\" Often it happens right after you changed something small, like turning on HTTPS, or switching from `www` to no `www`.",
      },
      {
        type: "p",
        text: "It looks alarming, but nothing is broken or deleted. Two settings are disagreeing about where your site lives, and the browser is stuck bouncing between them. Once you find the two settings, the fix usually takes minutes.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "First, open the site in a **private window** to rule out old cookies. If it still loops, the cause is almost always one of these: WordPress addresses that do not match (**http vs https**, or **www vs no www**), **two different tools both forcing HTTPS**, or **Cloudflare set to Flexible SSL**. Fix the one that disagrees, keep **one** place in charge of each redirect, and the loop stops.",
      },
      { type: "h2", id: "what-it-means", text: "What the error actually means" },
      {
        type: "p",
        text: "A **redirect** is your server saying \"this page is at a different address, go there instead\". That is normal: sending `http://` visitors to `https://` is a redirect, and so is sending `www.yourbrand.com` to `yourbrand.com`.",
      },
      {
        type: "p",
        text: "A **redirect loop** is when address A sends the browser to address B, and B sends it straight back to A. The browser follows the chain for a while, gives up after about 20 hops, and shows an error instead. Each browser words it differently:",
      },
      {
        type: "table",
        head: ["Browser", "What you see"],
        rows: [
          ["Chrome, Edge", "\"This page isn't working. yourbrand.com redirected you too many times.\" with the code `ERR_TOO_MANY_REDIRECTS`"],
          ["Firefox", "\"The page isn't redirecting properly\""],
          ["Safari", "\"Safari Can't Open the Page… too many redirects occurred trying to open…\""],
        ],
      },
      {
        type: "p",
        text: "They all mean the same thing. The page itself is fine; the browser simply never reaches it.",
      },
      { type: "h2", id: "rule-out-browser", text: "Step 1: Rule out your own browser" },
      {
        type: "p",
        text: "Browsers remember redirects and cookies. If the loop was real an hour ago and you already fixed it, your browser may still be replaying the old one. Before you change anything on the server:",
      },
      {
        type: "ol",
        items: [
          "Open a **private / incognito window** and type the address there.",
          "Try it on your **phone using mobile data**, not your Wi-Fi.",
          "If both load fine, clear the cookies for your site in your normal browser (in Chrome: click the icon left of the address, then **Cookies and site data → Manage on-device site data**, and delete the entries for your domain).",
        ],
      },
      {
        type: "p",
        text: "If the private window loops too, the problem is on the website. Keep going.",
      },
      { type: "h2", id: "see-the-loop", text: "Step 2: See the loop for yourself" },
      {
        type: "p",
        text: "Seeing which two addresses are fighting tells you which setting to fix. You do not need any special tools:",
      },
      {
        type: "ol",
        items: [
          "In Chrome or Edge, open a new tab and press **F12** (on a Mac, **Cmd + Option + I**) to open Developer Tools.",
          "Click the **Network** tab and tick **Preserve log**.",
          "Type your address in the bar and press Enter.",
          "You will see the same few lines repeating, each with a status of `301` or `302`. Click one and look at **Location** under Response Headers: that is where it is sending you.",
        ],
      },
      {
        type: "p",
        text: "If you are comfortable with a terminal, this does the same thing in one line and stops after 10 hops:",
      },
      {
        type: "code",
        lang: "bash",
        code: "curl -sIL --max-redirs 10 http://yourbrand.com | grep -iE '^(HTTP|location)'",
      },
      {
        type: "p",
        text: "Whatever the tool, look for the pattern. It will be one of these:",
      },
      {
        type: "table",
        head: ["The chain bounces between…", "Most likely cause"],
        rows: [
          ["`http://` and `https://`", "Cloudflare Flexible SSL, or WordPress still set to `http://` while the server forces HTTPS"],
          ["`www.` and no `www`", "WordPress and a cPanel or .htaccess redirect disagree about which one is \"real\""],
          ["The same `https://` address, over and over", "A plugin or rule redirecting a page to itself, often a security, cache or language plugin"],
          ["`/wp-admin` and `/wp-login.php`", "WordPress login cookies or address settings out of step (only the admin loops, the site loads)"],
        ],
      },
      { type: "h2", id: "causes", text: "Step 3: Fix the cause" },
      { type: "h3", text: "Cause 1: WordPress addresses do not match the real address" },
      {
        type: "p",
        text: "WordPress stores its own address in two settings, **WordPress Address (URL)** and **Site Address (URL)**, under **Settings → General**. If they say `http://` but the server forces `https://`, or they say `www.yourbrand.com` but cPanel redirects to `yourbrand.com`, you get a loop.",
      },
      {
        type: "p",
        text: "If you can still reach the dashboard, make both boxes the exact address you want visitors to see, same `https://`, same `www` or no `www`, and click **Save Changes**. Our [change your WordPress site address tutorial](/tutorials/change-wordpress-site-url) walks through it.",
      },
      {
        type: "p",
        text: "If the loop locks you out of the dashboard, set the address in `wp-config.php` instead:",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **File Manager**, go to your site's folder (usually `public_html`) and open `wp-config.php` with **Edit**.",
          "Just above the line that says `/* That's all, stop editing! */`, add the two lines below, using your real address.",
          "Click **Save Changes** and load the site in a private window.",
        ],
      },
      {
        type: "code",
        lang: "php",
        code: "define( 'WP_HOME', 'https://yourbrand.com' );\ndefine( 'WP_SITEURL', 'https://yourbrand.com' );",
      },
      {
        type: "p",
        text: "These lines override the dashboard setting, so the boxes in Settings → General turn grey while they are there. Once the site loads, you can leave them in place, or log in, set the same values in the dashboard, and delete the two lines.",
      },
      { type: "h3", text: "Cause 2: Two tools both forcing HTTPS (or www)" },
      {
        type: "p",
        text: "Forcing HTTPS is good. Forcing it in three places at once is how loops start. Each tool has its own idea of how to detect a secure visit, and if one of them gets it wrong it redirects a visitor who is already on `https://`. Common places a redirect can live:",
      },
      {
        type: "ul",
        items: [
          "**cPanel → Domains**, the **Force HTTPS Redirect** switch next to the domain.",
          "**cPanel → Redirects**, any rule you or a developer added there.",
          "Rules in the `.htaccess` file in your site's folder.",
          "A WordPress plugin: SSL plugins, security plugins, redirect managers, cache plugins with an \"HTTPS\" option.",
          "Cloudflare: **Always Use HTTPS** and Page Rules or Redirect Rules.",
        ],
      },
      {
        type: "p",
        text: "Pick **one** place to own the HTTPS redirect. On cPanel hosting the simplest is the **Force HTTPS Redirect** switch, as shown in our [force HTTPS tutorial](/tutorials/force-https). Then turn the same job off everywhere else. Do the same for `www`: decide which version is the real one and make sure only one rule enforces it.",
      },
      { type: "h3", text: "Cause 3: Cloudflare set to Flexible SSL" },
      {
        type: "p",
        text: "This is the single most common cause when a site uses Cloudflare. In **Flexible** mode, Cloudflare talks to your visitors over `https://` but to your server over plain `http://`. Your server sees an insecure visit and redirects to `https://`. Cloudflare passes that redirect to the visitor, who comes back over `https://`, and Cloudflare again asks your server over `http://`. Round and round.",
      },
      {
        type: "ol",
        items: [
          "Make sure your hosting has a valid certificate of its own. On Serverlys it is installed for you, see [free SSL](/free-ssl).",
          "In the Cloudflare dashboard, open your domain, then **SSL/TLS → Overview**.",
          "Change the encryption mode from **Flexible** to **Full (strict)**.",
          "Wait a minute and test in a private window.",
        ],
      },
      {
        type: "p",
        text: "Full (strict) also protects the half of the connection that Flexible leaves unencrypted, so it is the right setting anyway. Our [\"Not secure\" warning guide](/blog/website-not-secure-warning) covers the other proxy problems that look similar.",
      },
      { type: "h3", text: "Cause 4: A plugin redirecting a page to itself" },
      {
        type: "p",
        text: "If the chain shows the same address repeating, a plugin is the usual suspect, especially if the loop started right after you installed or updated one. To test without the dashboard:",
      },
      {
        type: "ol",
        items: [
          "In cPanel **File Manager**, open `public_html/wp-content`.",
          "Rename the `plugins` folder to `plugins-off`. WordPress cannot find the plugins and switches them all off.",
          "Load the site. If the loop is gone, a plugin caused it.",
          "Rename the folder back to `plugins`, log in, and turn the plugins on one at a time, testing after each, until the loop returns. That last one is the culprit.",
        ],
      },
      { type: "h3", text: "Cause 5: A bad rule in .htaccess" },
      {
        type: "p",
        text: "The `.htaccess` file is hidden by default. In File Manager, click **Settings** (top right) and tick **Show Hidden Files (dotfiles)**. Then:",
      },
      {
        type: "ol",
        items: [
          "Download a copy of `.htaccess` to your computer, so you can put it back.",
          "Rename the file on the server to `.htaccess-old` and test the site.",
          "If the loop is gone, the problem was in that file. On WordPress, go to **Settings → Permalinks** and click **Save Changes**: WordPress writes a fresh, clean `.htaccess` for you.",
          "Add back only the rules you actually need, one at a time. Our [.htaccess redirects guide](/blog/htaccess-redirects) shows correct HTTPS and www rules.",
        ],
      },
      { type: "h2", id: "only-admin", text: "When only /wp-admin loops" },
      {
        type: "p",
        text: "If visitors see the site fine but you get bounced between the login page and the dashboard, your browser is usually holding a login cookie for the old address (for example `http://` or `www`). Clear the site's cookies, or log in from a private window. If it still happens, check Cause 1: a mismatch between the two WordPress addresses often shows up only in the admin area.",
      },
      { type: "h2", id: "before-you-change", text: "Before you change anything: take a backup" },
      {
        type: "p",
        text: "Every fix above is reversible, but editing `wp-config.php` or `.htaccess` by hand is where small typos turn one problem into two. Take a backup first, or at least download a copy of each file before editing it. Our [website backup tutorial](/blog/website-backup-tutorial) shows how in cPanel.",
      },
      { type: "h2", id: "prevent", text: "How to avoid redirect loops in the future" },
      {
        type: "ul",
        items: [
          "**One owner per redirect.** HTTPS in one place, `www` in one place. Write down where, so the next person does not add a second rule.",
          "**Install the certificate before forcing HTTPS.** Force the redirect only once the padlock already works on `https://`.",
          "**Change WordPress addresses last,** after the certificate and redirects are in place, and change both boxes together.",
          "**On Cloudflare, use Full (strict)** from day one, never Flexible.",
          "**Test in a private window** after every change, so your browser's memory does not hide a problem.",
          "**After a move or a domain change,** run through the checks in our [move a website without downtime](/blog/move-a-website-without-downtime) guide; mismatched addresses are a classic post-migration loop.",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Every Serverlys hosting plan includes cPanel and a [free SSL certificate](/free-ssl) that installs and renews automatically, so the certificate is in place before you ever flip **Force HTTPS Redirect**. That removes the most common starting point for a loop. If your site is stuck in one and you would rather not edit files yourself, open a ticket from your client area and our support team will trace the chain with you and tell you which setting to change.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Will a redirect loop hurt my Google rankings?" },
      {
        type: "p",
        text: "Briefly, no. If it lasts days, Google cannot reach the pages and may report them as redirect errors in Search Console and drop them for a while. Fix the loop, then use **URL Inspection → Request indexing** on your home page. Our guide on [why a website is not showing on Google](/blog/website-not-showing-on-google) covers what to check after.",
      },
      { type: "h3", text: "I fixed it but I still see the error. Why?" },
      {
        type: "p",
        text: "Your browser cached the old redirect. Test in a private window or on your phone using mobile data. If those work, clear the site's cookies and cached data in your browser. If you use Cloudflare or a cache plugin, purge its cache too.",
      },
      { type: "h3", text: "Is a redirect loop a sign my site was hacked?" },
      {
        type: "p",
        text: "Almost never. It is a settings conflict. A hacked site is more likely to redirect visitors **away** to a different, unfamiliar website. If that is what you see, follow our [hacked website recovery guide](/blog/website-hacked-recovery) instead.",
      },
      { type: "h3", text: "Can I fix this without WordPress at all?" },
      {
        type: "p",
        text: "Yes. Causes 2, 3 and 5 have nothing to do with WordPress: cPanel redirects, Cloudflare's SSL mode and `.htaccess` rules can loop any website, including plain HTML sites. The same method applies: see the chain, find the two settings that disagree, keep one.",
      },
    ],
  },
];
