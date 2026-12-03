/**
 * One article published 2026-12-02.
 *
 *   · 403-forbidden-error
 *                         "403 forbidden", "403 forbidden error", "error 403",
 *                         "you don't have permission to access this resource",
 *                         "403 forbidden wordpress", "403 forbidden cpanel",
 *                         "access denied 403". Evergreen support question and
 *                         the next one in the error series (404, 500, too many
 *                         redirects). is-my-website-down lists 403 in one table
 *                         row only; htaccess-redirects, website-hacked-recovery
 *                         and the harden-wordpress-login tutorial are linked,
 *                         not repeated.
 *
 * Browser / Apache error texts are the stock wording. cPanel labels (File
 * Manager → Settings → Show Hidden Files, Permissions, Security → IP Blocker,
 * Security → Hotlink Protection, Security → ModSecurity, Advanced → Indexes)
 * are stock cPanel; ModSecurity is written as conditional ("if your cPanel
 * shows it") because not every server exposes it. Permission numbers
 * (644/755) are the standard WordPress recommendation. No invented stats, no
 * competitor, no price.
 */
import type { Article } from "./types";

export const batch20261202: readonly Article[] = [
  {
    slug: "403-forbidden-error",
    title: "403 Forbidden error: what it means and how to fix it",
    seoTitle: "How to fix a 403 Forbidden error (WordPress + cPanel)",
    description:
      "A 403 means the server found your page but refuses to show it. How to find which rule is blocking you, and fix the six usual causes on WordPress and cPanel: permissions, .htaccess, a missing index file, security tools and more.",
    category: "Getting started",
    published: "2026-12-02",
    body: [
      {
        type: "p",
        text: "You open your website, or one page of it, and get \"403 Forbidden\", Chrome's \"Access to yourbrand.com was denied\", or Apache's \"You don't have permission to access this resource.\" Sometimes it is the whole site, sometimes only the WordPress dashboard, a folder, or a single file.",
      },
      {
        type: "p",
        text: "A 403 is different from a broken site. The server is working, it found what you asked for, and it decided you are not allowed to see it. Something is saying \"no\": a permission, a rule, a security tool. Fixing it means finding which one, and the steps below go from the most common to the least.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Undo whatever changed most recently. Then check, in this order: **file permissions** (files `644`, folders `755`), the **`.htaccess`** file (rename it to test), a **missing `index.php` or `index.html`** in the folder, a **security plugin** or the server **firewall** blocking your IP, and your **CDN** (such as Cloudflare). The error log in cPanel (**Metrics → Errors**) usually names the cause in one line.",
      },
      { type: "h2", id: "what-it-means", text: "What a 403 error actually means" },
      {
        type: "p",
        text: "Every page request gets a three-digit status code back. Codes starting with **4** mean the problem is with the request, not with the server crashing. A **404** means \"there is nothing here\". A **403** means \"there is something here, and you may not have it\". The server understood you perfectly and said no.",
      },
      {
        type: "p",
        text: "It shows up with different wording depending on the browser and server, but it is the same error:",
      },
      {
        type: "table",
        head: ["Where", "What you see"],
        rows: [
          ["Chrome, Edge", "\"Access to yourbrand.com was denied. You don't have authorization to view this page. HTTP ERROR 403\""],
          ["Apache / cPanel servers", "\"Forbidden. You don't have permission to access this resource.\""],
          ["Folder without a homepage", "\"Forbidden. You don't have permission to access /folder/ on this server.\""],
          ["Cloudflare", "\"Sorry, you have been blocked\" or \"Access denied\" with a Cloudflare Ray ID at the bottom"],
          ["Security plugins", "A branded page such as \"Your access to this site has been limited\""],
        ],
      },
      {
        type: "p",
        text: "The wording is your first clue. A Cloudflare page means Cloudflare blocked you before your server was even asked. A branded plugin page means the plugin did it. A plain Apache \"Forbidden\" means the server itself: permissions, `.htaccess`, or a missing index file. Not sure the problem is your site at all? Our guide on [how to tell if your website is down](/blog/is-my-website-down) walks through the other error types.",
      },
      { type: "h2", id: "who-sees-it", text: "Step 1: Find out who sees it" },
      {
        type: "p",
        text: "Before changing any file, spend two minutes working out whether the 403 is for everyone or only for you. It changes the fix completely.",
      },
      {
        type: "ol",
        items: [
          "**Open the page on your phone with Wi-Fi turned off.** That gives you a different internet address (IP).",
          "**If it loads there,** the site is fine and your own IP is blocked: jump to Cause 4 (security tools and IP blocks).",
          "**If it shows 403 there too,** everyone is blocked: start with Cause 1 and work down.",
          "**Ask what changed.** A new security plugin, a permissions change, a migration, a new redirect rule, a file uploaded by FTP? A 403 that started at a specific moment is almost always caused by what happened then.",
          "**Take a backup** before you edit anything. Our [website backup tutorial](/blog/website-backup-tutorial) shows how in cPanel.",
        ],
      },
      { type: "h2", id: "error-log", text: "Step 2: Check the error log" },
      {
        type: "p",
        text: "Log in to cPanel (our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where), open **Metrics → Errors**, reload the forbidden page, and look at the newest lines. The server writes down why it refused:",
      },
      {
        type: "table",
        head: ["The log line contains…", "It points to"],
        rows: [
          ["`Permission denied` or `because search permissions are missing`", "Cause 1: file or folder permissions"],
          ["`client denied by server configuration`", "Cause 2: a rule in `.htaccess`"],
          ["`Directory index forbidden by Options directive`", "Cause 3: the folder has no index file"],
          ["`ModSecurity: Access denied`", "Cause 4: the server's web firewall blocked the request"],
          ["Nothing at all", "Often Cause 4 (a plugin or CDN answered before the server logged anything) or Cause 5"],
        ],
      },
      { type: "h2", id: "causes", text: "Step 3: Fix the cause" },
      { type: "h3", text: "Cause 1: File and folder permissions" },
      {
        type: "p",
        text: "The web server needs permission to read your files and to open your folders. If a folder is set too tight (for example `700`), the server cannot get in and answers 403. This often happens after a migration, after uploading with an FTP program, or after someone \"locked down\" files while following a security guide.",
      },
      {
        type: "p",
        text: "The standard that works on almost every host is **644 for files** and **755 for folders**. `wp-config.php` can be stricter (`640` or `600`) because only PHP needs it, not the browser.",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **File Manager** and go to your site's folder (usually `public_html`).",
          "Look at the **Permissions** column. `public_html` itself should be `750` or `755`; folders inside it `755`; files `644`.",
          "To change one, select it, click **Permissions** in the toolbar, set the numbers, and click **Change Permissions**.",
          "Reload the page after each change. If one folder was wrong, the fix is instant.",
        ],
      },
      {
        type: "p",
        text: "Never set anything to `777` to \"make the error go away\". It lets anything on the server rewrite your files, and many servers refuse to run PHP from such files anyway, which swaps your 403 for a [500 Internal Server Error](/blog/500-internal-server-error).",
      },
      { type: "h3", text: "Cause 2: A rule in .htaccess" },
      {
        type: "p",
        text: "The `.htaccess` file can block visitors on purpose: lines like `Deny from all`, `Require all denied`, or a list of blocked IP addresses. Security plugins, hotlink protection and copy-pasted \"protect your site\" snippets all write rules here, and one too broad rule blocks real visitors too.",
      },
      {
        type: "ol",
        items: [
          "In File Manager, click **Settings** (top right) and tick **Show Hidden Files (dotfiles)**.",
          "Download `.htaccess` to your computer so you can put it back.",
          "Rename it on the server to `.htaccess-old` and reload the page.",
          "If the page loads, the block was in that file. On WordPress, go to **Settings → Permalinks** and click **Save Changes** to write a fresh, clean `.htaccess`. Then add back only the rules you really need, one at a time, testing after each.",
          "Also check `.htaccess` files inside subfolders, such as `wp-admin` or `wp-content`: a rule there only blocks that folder, which explains a 403 on the dashboard alone.",
        ],
      },
      {
        type: "p",
        text: "Look for these lines when you read the old file. Any of them can cause a 403:",
      },
      {
        type: "code",
        lang: "apache",
        code: "Deny from all\nRequire all denied\nDeny from 203.0.113.0/24\nOptions -Indexes\nRewriteRule .* - [F]",
      },
      {
        type: "p",
        text: "`[F]` at the end of a rewrite rule literally means \"Forbidden\". Our [.htaccess redirects guide](/blog/htaccess-redirects) shows how rules are put together, so you can tell which ones you need.",
      },
      { type: "h3", text: "Cause 3: The folder has no homepage file" },
      {
        type: "p",
        text: "When someone opens `yourbrand.com/`, the server looks in the folder for an index file: `index.php` (WordPress and most apps) or `index.html` (a plain site). If there is none, and directory listing is switched off (it should be), the answer is 403.",
      },
      {
        type: "ul",
        items: [
          "**A new site that shows 403 right away:** the files were uploaded to the wrong folder, often one level too deep (`public_html/mysite/index.html` instead of `public_html/index.html`), or the file is called `Index.html` or `home.html`. Move the files up, or rename the main file to `index.html` (lowercase).",
          "**An AI-built or exported site:** make sure you uploaded the *contents* of the build folder, not the folder itself. Our guide to [putting an AI-built website online](/blog/put-your-ai-built-website-online) covers this.",
          "**A WordPress site where `index.php` disappeared:** usually a failed update or malware cleanup. Download the same WordPress version from wordpress.org and upload only `index.php` back into `public_html`.",
          "**A subfolder you want people to browse,** like a downloads folder: in cPanel, **Advanced → Indexes** can switch listing on for that folder only. Leave it off everywhere else.",
        ],
      },
      { type: "h3", text: "Cause 4: A security plugin, firewall or IP block" },
      {
        type: "p",
        text: "If the 403 only happens to you, or only on the login page, a security tool decided your IP looked suspicious. Too many failed logins, a VPN address, or a shared office network are the usual triggers. There are three places to look:",
      },
      {
        type: "ul",
        items: [
          "**WordPress security plugins** (firewall or login-protection plugins): if you cannot log in to turn the block off, rename the plugin's folder in `wp-content/plugins` (for example add `-off` to the end). The plugin switches off, you get in, then rename it back and remove your IP from its blocked list.",
          "**cPanel IP Blocker:** open **Security → IP Blocker** and check whether your IP (search \"what is my IP\") or a range that contains it is listed. Remove it.",
          "**The server's web firewall (ModSecurity):** if your cPanel shows **Security → ModSecurity**, and the log says `ModSecurity: Access denied`, a request looked like an attack to the firewall. That often happens when saving a page with code in it, or a form with unusual characters. You can switch it off for one domain there to confirm, but switch it back on and ask your host to whitelist the specific rule instead of leaving it off.",
        ],
      },
      {
        type: "p",
        text: "Being blocked after failed logins is a sign the protection works. Once you are back in, our [harden WordPress login tutorial](/tutorials/harden-wordpress-login) shows how to keep attackers out without locking yourself out.",
      },
      { type: "h3", text: "Cause 5: Your CDN or Cloudflare" },
      {
        type: "p",
        text: "If the 403 page has Cloudflare's logo or a \"Ray ID\", your server never saw the request: Cloudflare's firewall stopped it. In the Cloudflare dashboard, open **Security → Events**, find the blocked request by time or IP, and it tells you which rule fired (a custom rule, a country block, Bot Fight Mode, the managed rules). Adjust that rule rather than turning security off everywhere.",
      },
      { type: "h3", text: "Cause 6: Hotlink protection blocking your own images" },
      {
        type: "p",
        text: "Hotlink protection stops other websites from showing your images. If your own domain, the `www` version of it, or a new domain is missing from its allowed list, your images return 403 on your own pages: you see empty boxes instead of pictures. In cPanel, open **Security → Hotlink Protection** and make sure both `yourbrand.com` and `www.yourbrand.com` (with `http://` and `https://`) are listed, or turn it off.",
      },
      { type: "h2", id: "only-one-part", text: "When only one part of the site shows a 403" },
      {
        type: "ul",
        items: [
          "**Only `/wp-admin` or `/wp-login.php`:** almost always a security plugin, an IP block, or an `.htaccess` file inside `wp-admin`. See Causes 2 and 4.",
          "**Only when saving a post or a page builder layout:** the server firewall reading your content as an attack. See ModSecurity under Cause 4.",
          "**Only images or files in one folder:** that folder's permissions, its own `.htaccess`, or hotlink protection. See Causes 1, 2 and 6.",
          "**Only a brand-new site or subdomain:** usually the missing index file (Cause 3), or files uploaded to the wrong folder.",
          "**Only after moving to a new host:** permissions or file ownership changed in the move. Fix permissions (Cause 1); if they look right and it still fails, ask your host to check ownership, because only they can change it.",
        ],
      },
      { type: "h2", id: "not-403", text: "Errors that look similar but are not a 403" },
      {
        type: "table",
        head: ["Error", "What it usually means", "Where to look"],
        rows: [
          ["401 Unauthorized", "The folder is password-protected and asks you to sign in", "cPanel **Files → Directory Privacy**"],
          ["404 Not Found", "The page does not exist at that address", "Our [fix 404 errors guide](/blog/fix-404-errors-broken-links)"],
          ["500 Internal Server Error", "The site's code or settings crashed", "Our [500 error guide](/blog/500-internal-server-error)"],
          ["ERR_TOO_MANY_REDIRECTS", "Two settings are bouncing visitors back and forth", "Our [too many redirects guide](/blog/too-many-redirects-error)"],
        ],
      },
      { type: "h2", id: "prevent", text: "How to avoid 403 errors in the future" },
      {
        type: "ul",
        items: [
          "**Keep permissions at 644 and 755,** and never use `777`, even \"just for a minute\".",
          "**Download `.htaccess` before editing it,** and add one rule at a time.",
          "**Allowlist your own IP** in your security plugin, so a few mistyped passwords do not lock you out.",
          "**Use a password manager** so failed logins stop happening in the first place.",
          "**After any migration, click through the site,** including the dashboard and a few images, before you tell anyone it is live. Our guide to [moving a website without downtime](/blog/move-a-website-without-downtime) has the full checklist.",
          "**Keep backups** so any change can be undone in minutes. See [restore a backup](/tutorials/restore-a-backup).",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Every Serverlys hosting plan includes cPanel with File Manager, the error log under **Metrics → Errors**, and the Security tools mentioned above, so you can do every step in this guide yourself. Plans also include [daily backups](/daily-backups), so if a permissions change or a new rule locks you out, you can roll back to yesterday. If you would rather not guess, open a ticket from your client area with the page address and, if the 403 only happens to you, your IP address. Our support team will check the server logs and firewall for that exact request and tell you what blocked it.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Is a 403 error my fault or my host's?" },
      {
        type: "p",
        text: "Usually it comes from a setting on the site: permissions, a rule, a plugin. If the 403 only hits you, a firewall probably blocked your IP after failed logins, and your host can tell you which one. If permissions and `.htaccess` look right, nothing changed, and every visitor is blocked, contact your host.",
      },
      { type: "h3", text: "Does a 403 error hurt SEO?" },
      {
        type: "p",
        text: "If Google gets a 403 on a page for more than a short time, it treats the page as unavailable and drops it from results until it works again. Fix it, then use **URL Inspection → Request indexing** in Search Console for your key pages. Also check your security tools are not blocking Googlebot itself: Search Console's **Pages** report lists URLs \"Blocked due to access forbidden (403)\". Our guide on [why a website is not showing on Google](/blog/website-not-showing-on-google) covers the rest.",
      },
      { type: "h3", text: "Can a 403 mean my site was hacked?" },
      {
        type: "p",
        text: "Sometimes. Some malware rewrites `.htaccess` to block the owner or to send visitors elsewhere. If your `.htaccess` has long rules you never wrote, or you find unfamiliar files in `public_html`, follow our [hacked website recovery guide](/blog/website-hacked-recovery).",
      },
      { type: "h3", text: "I fixed it but still see the 403. Why?" },
      {
        type: "p",
        text: "A cache may still be serving the old error. Open the page in a private window. If that works, clear your cache plugin and, if you use one, your CDN's cache. Our [website caching guide](/blog/website-caching-guide) explains where the copies live.",
      },
    ],
  },
];
