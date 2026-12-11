/**
 * One WordPress article published 2026-12-11.
 *
 *   · upload-max-filesize-exceeded
 *                         "the uploaded file exceeds the upload_max_filesize
 *                         directive in php.ini" (+ "... wordpress", "... how
 *                         to fix", "... cpanel", "... plugin"), "the uploaded
 *                         file exceeds the server limit", "increase upload
 *                         size wordpress", "increase maximum upload file size
 *                         wordpress", "cpanel how to increase upload limit",
 *                         WordPress's "Maximum upload file size: X MB",
 *                         "exceeds the maximum upload size for this site",
 *                         "413 Request Entity Too Large", "The link you
 *                         followed has expired." (post_max_size).
 *                         The question is the first H2 and is answered in its
 *                         first two sentences. Fixes are in the order that
 *                         works on a CloudLinux cPanel host. Neighbours are
 *                         linked, not repeated: 500-internal-server-error (a
 *                         bad php_value line), php-8-2-end-of-life-update-
 *                         php-version (the two PHP tools), image-optimization-
 *                         web, speed-up-wordpress, mysql-database-guide
 *                         (phpMyAdmin import limit), migrate-website-new-host,
 *                         and the tutorials log-in-to-cpanel, upload-website-
 *                         files and move-wordpress-to-a-new-host.
 *
 * PHP facts are core behaviour: upload_max_filesize and post_max_size are
 * PHP_INI_PERDIR, so ini_set() in wp-config.php cannot raise them; shorthand
 * units are K/M/G (not "MB"); out-of-the-box upload_max_filesize is 2M;
 * .user.ini is read only by CGI/FastCGI/FPM-style PHP and cached for
 * user_ini.cache_ttl (300 s by default); php_value in .htaccess needs PHP
 * running inside the web server (Apache module or LiteSpeed's LSAPI) and
 * gives a 500 elsewhere. WordPress strings ("Maximum upload file size: %s.",
 * "%s exceeds the maximum upload size for this site.", "The link you
 * followed has expired.", Site Health → Info → Server / Media Handling
 * labels) are core. WP-CLI `wp media import` is a core WP-CLI command.
 *
 * Serverlys facts: both Select PHP Version (CloudLinux) and MultiPHP INI
 * Editor exist on the Serverlys cPanel server (see batch-2026-11-25b and
 * batch-2026-12-01b). Free migration: src/data/faqs.ts. No per-plan upload
 * maximum is quoted (the site publishes none); SSH access is not claimed.
 * No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261211Upload: readonly Article[] = [
  {
    slug: "upload-max-filesize-exceeded",
    title: "The uploaded file exceeds the upload_max_filesize directive in php.ini: how to fix it",
    seoTitle: "upload_max_filesize error: raise your WordPress upload size",
    description:
      "Fix \"the uploaded file exceeds the upload_max_filesize directive in php.ini\" and raise WordPress's maximum upload size in cPanel, step by step, plus ways around the limit.",
    category: "WordPress",
    published: "2026-12-11",
    body: [
      {
        type: "p",
        text: "You try to upload a photo, a video, a theme or a plugin to WordPress and get \"The uploaded file exceeds the upload_max_filesize directive in php.ini.\" Or the uploader says \"*yourfile.zip* exceeds the maximum upload size for this site.\", or \"The link you followed has expired.\", or a bare \"413 Request Entity Too Large\". Under **Media → Add New Media File** you may notice a small line that says \"Maximum upload file size: 2 MB.\" and wonder who decided that.",
      },
      {
        type: "p",
        text: "Nothing is broken. Your website has a size limit for uploads, set by PHP (the software that runs WordPress), and your file is bigger than that limit. This guide shows how to raise it in cPanel, how to check it really changed, and how to get big files onto your site when you cannot raise it any further.",
      },
      {
        type: "h2",
        id: "what-does-it-mean",
        text: "What does \"the uploaded file exceeds the upload_max_filesize directive in php.ini\" mean?",
      },
      {
        type: "p",
        text: "It means the file you uploaded is larger than `upload_max_filesize`, the PHP setting that caps the size of a single uploaded file, so PHP threw the file away before WordPress could save it. The fix is to raise that setting (and the related `post_max_size`) for your website, or to make the file smaller, or to upload it a different way.",
      },
      {
        type: "p",
        text: "\"php.ini\" is simply the name of PHP's settings file. On shared hosting you usually do not edit it directly: cPanel gives you a page that changes the same settings for your account.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "In cPanel, open **Select PHP Version → Options** and raise **upload_max_filesize** and **post_max_size** (for example to `128M`), and **memory_limit** to at least the same. If your cPanel has no Select PHP Version, or the domain does not use it, do the same in **MultiPHP INI Editor → Basic Mode**. Then check **Media → Add New Media File** in WordPress: the \"Maximum upload file size\" line should show the new number. If a setting will not go higher, your host has a hard cap: compress the file, upload it with File Manager instead, or ask support.",
      },
      { type: "h2", id: "what-you-see", text: "What the upload limit error looks like" },
      {
        type: "p",
        text: "The same limit shows up with different wording depending on where you upload and which limit you hit first:",
      },
      {
        type: "table",
        head: ["What you see", "Where", "Which limit"],
        rows: [
          ["\"The uploaded file exceeds the upload_max_filesize directive in php.ini.\"", "WordPress media, theme or plugin upload", "`upload_max_filesize`"],
          ["\"*file* exceeds the maximum upload size for this site.\"", "WordPress media uploader (checked before the upload starts)", "`upload_max_filesize` or `post_max_size`, whichever is smaller"],
          ["\"The link you followed has expired.\"", "Uploading a theme or plugin ZIP, or a big form", "Usually `post_max_size`: the whole request was too big, so WordPress received nothing"],
          ["\"HTTP error.\" during a media upload", "WordPress media uploader", "Often memory or time limits while WordPress resizes a large image"],
          ["\"413 Request Entity Too Large\"", "Any upload, before PHP even starts", "The web server's own request size limit (or your CDN's)"],
          ["\"The uploaded file exceeds the server limit\" or similar", "Contact form, page builder or backup plugins", "Usually `upload_max_filesize`, worded by the plugin"],
          ["A \"(Max: …)\" size next to the file picker", "phpMyAdmin → Import", "`upload_max_filesize` and `post_max_size`"],
        ],
      },
      { type: "h2", id: "check-current-limit", text: "Step 1: Check your current upload limit" },
      {
        type: "p",
        text: "Before changing anything, note what the limit is now, so you can tell later whether your change worked. In WordPress there are two places:",
      },
      {
        type: "ul",
        items: [
          "**Media → Add New Media File** (called **Add New** in older versions). Under the drop area it says \"Maximum upload file size: 2 MB.\" (or whatever your limit is). **Plugins → Add New Plugin → Upload Plugin** shows the same line.",
          "**Tools → Site Health → Info**. Open the **Server** section for **Upload max filesize**, **PHP post max size**, **PHP memory limit**, **PHP time limit** and **Max input time**. The **Media Handling** section shows **Max effective file size**, which is the number that actually applies.",
        ],
      },
      {
        type: "p",
        text: "Not on WordPress? The `phpinfo` test file in Step 4 shows the same values for any PHP website.",
      },
      { type: "h2", id: "php-settings", text: "The PHP settings that must line up" },
      {
        type: "p",
        text: "Raising one number is not enough. An upload passes through several limits, and the smallest one wins. These are the ones that matter:",
      },
      {
        type: "table",
        head: ["Setting", "What it controls", "A sensible value for most sites"],
        rows: [
          ["`upload_max_filesize`", "The biggest single file PHP accepts. PHP's out-of-the-box default is only `2M`.", "`64M` to `128M`"],
          ["`post_max_size`", "The biggest whole request, which is the file plus the rest of the form. Must be **equal to or larger than** `upload_max_filesize`.", "Same as `upload_max_filesize` or a little more, for example `128M`"],
          ["`memory_limit`", "How much memory one PHP request may use. WordPress needs it to process the file after upload, especially to resize big photos. Keep it **at least as large** as `post_max_size`.", "`256M`"],
          ["`max_execution_time`", "How many seconds a PHP script may run. Large uploads and imports take time to process.", "`120` to `300`"],
          ["`max_input_time`", "How many seconds PHP may spend receiving the upload. On a slow connection, big files need longer.", "`120` to `300`"],
        ],
      },
      {
        type: "p",
        text: "So the rule is **upload_max_filesize ≤ post_max_size ≤ memory_limit**, with enough time for the upload to arrive. Write sizes with PHP's short units: `128M` for 128 megabytes, `1G` for a gigabyte. `128MB` is not valid and may be ignored.",
      },
      {
        type: "p",
        text: "Do not jump to huge numbers \"just in case\". A limit of a few hundred megabytes is plenty for photos, themes and plugins. Bigger files, such as full-site backups and long videos, are better moved another way (see [ways around the limit](#workarounds)).",
      },
      { type: "h2", id: "select-php-version", text: "Step 2: Raise the limit in Select PHP Version (CloudLinux)" },
      {
        type: "p",
        text: "Many cPanel hosts, Serverlys included, run CloudLinux, which adds a page called **Select PHP Version**. On servers that have it, this is usually where your website's PHP settings really come from, so start here. (Need to find cPanel first? See [log in to cPanel](/tutorials/log-in-to-cpanel).)",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **Software → Select PHP Version**. If you cannot see it, type \"PHP\" in the search box at the top.",
          "Look at the current PHP version near the top. If it shows a version number such as 8.3, carry on. If it says **native**, the settings come from the MultiPHP tools instead: skip to Step 3.",
          "Open the **Options** tab. You get a list of PHP settings, each with a drop-down or a box next to it.",
          "Set **upload_max_filesize** to the size you need, for example `128M`.",
          "Set **post_max_size** to the same value or higher.",
          "Set **memory_limit** to at least the same value, for example `256M`, and raise **max_execution_time** and **max_input_time** if your uploads are large.",
          "On most versions the change is saved as soon as you pick a value, with a short confirmation message. If you see an **Apply** or **Save** button, click it.",
        ],
      },
      {
        type: "p",
        text: "If the drop-down does not go as high as you want, that is your host's maximum for this plan. You cannot get past it from cPanel; see [when the host has a hard cap](#hard-cap).",
      },
      { type: "h2", id: "multiphp-ini-editor", text: "Step 3: Or use the MultiPHP INI Editor" },
      {
        type: "p",
        text: "cPanel's own tool for PHP settings is the **MultiPHP INI Editor**. Use it if your cPanel has no Select PHP Version, if Select PHP Version says \"native\", or if your domain is set to a specific version in **MultiPHP Manager** (in that case the CloudLinux options are not used for that domain).",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **Software → MultiPHP INI Editor**.",
          "Stay on the **Basic Mode** tab, and choose your domain from the location drop-down (or your home directory, to apply it to the whole account).",
          "Find **upload_max_filesize** and type the new value, for example `128M`.",
          "Set **post_max_size** to the same or higher, **memory_limit** to at least that (for example `256M`), and raise **max_execution_time** and **max_input_time** if needed.",
          "Scroll down and click **Apply**.",
        ],
      },
      {
        type: "p",
        text: "Which of the two tools counts depends on how the server is set up and which PHP version your domain uses. If you changed one and nothing happened, make the same change in the other. The only sure way to know is to check the value afterwards, which is the next step.",
      },
      { type: "h2", id: "confirm", text: "Step 4: Confirm the new limit took effect" },
      {
        type: "ol",
        items: [
          "Reload **Media → Add New Media File** in WordPress. The \"Maximum upload file size\" line should show the new number.",
          "Double-check in **Tools → Site Health → Info → Server**: **Upload max filesize** and **PHP post max size** should both show the new values.",
          "Not changed? Wait a couple of minutes and reload, because PHP can take a moment to pick up new settings. Then check that you changed the right tool (Step 3) and the right domain.",
          "Try the upload again.",
        ],
      },
      {
        type: "p",
        text: "For a site that is not WordPress, or to see exactly what PHP is using, create a file called `info.php` in `public_html` with File Manager, containing this one line:",
      },
      { type: "code", lang: "php", code: "<?php phpinfo();" },
      {
        type: "p",
        text: "Open `yourdomain.com/info.php` and search the page for `upload_max_filesize`. The **Local Value** column is the one your site uses. **Delete the file straight afterwards**: it shows details about your server that nobody else needs to see.",
      },
      { type: "h2", id: "fallbacks", text: "If you cannot use those tools: .user.ini, .htaccess and wp-config.php" },
      {
        type: "p",
        text: "Many older guides tell you to paste settings into a file instead. These can work, but whether they do depends on how PHP runs on your server, so treat them as fallbacks and test after each one. Turn on hidden files in File Manager first (**Settings → Show Hidden Files (dotfiles)**), because these names start with a dot.",
      },
      { type: "h3", text: "A .user.ini file" },
      {
        type: "p",
        text: "On servers where PHP runs as a separate process (FastCGI, PHP-FPM or similar, which is common on cPanel), PHP reads a file called `.user.ini` in your site's folder. Create or edit `public_html/.user.ini` with:",
      },
      {
        type: "code",
        lang: "ini",
        code: "upload_max_filesize = 128M\npost_max_size = 128M\nmemory_limit = 256M\nmax_execution_time = 300\nmax_input_time = 300",
      },
      {
        type: "p",
        text: "PHP only re-reads this file every few minutes (five by default), so wait before testing. If the MultiPHP INI Editor already created a `.user.ini` for you, edit the values in the editor instead so the two do not overwrite each other.",
      },
      { type: "h3", text: "php_value lines in .htaccess" },
      {
        type: "p",
        text: "You will see advice to add lines like these to `.htaccess`:",
      },
      {
        type: "code",
        lang: "apache",
        code: "php_value upload_max_filesize 128M\nphp_value post_max_size 128M\nphp_value memory_limit 256M",
      },
      {
        type: "p",
        text: "This only works when PHP runs inside the web server, for example as an Apache module or under some LiteSpeed setups. On servers where PHP runs separately, the web server does not understand `php_value` and the whole site shows a **500 Internal Server Error**. If that happens, delete the lines and the site comes straight back. Our [500 error guide](/blog/500-internal-server-error) explains this and other `.htaccess` causes. Always download a copy of `.htaccess` before you edit it.",
      },
      { type: "h3", text: "wp-config.php and functions.php do not work for this" },
      {
        type: "p",
        text: "Some guides suggest `@ini_set( 'upload_max_filesize', '128M' );` in `wp-config.php` or your theme's `functions.php`. It does not help: PHP decides the upload limit before WordPress starts, so code inside WordPress is too late to change it. The same goes for plugins that promise to \"increase the upload limit\": they can only do it by writing one of the files above for you, with the same caveats, and none can go past your host's cap. The one setting `wp-config.php` does control is how much memory WordPress asks for:",
      },
      { type: "code", lang: "php", code: "define( 'WP_MEMORY_LIMIT', '256M' );" },
      {
        type: "p",
        text: "That helps with \"HTTP error.\" on big images, but only up to the `memory_limit` PHP allows.",
      },
      { type: "h2", id: "workarounds", text: "Ways around the limit (no settings needed)" },
      {
        type: "p",
        text: "Sometimes the better fix is not a bigger limit but a smaller file, or a different road in:",
      },
      {
        type: "ul",
        items: [
          "**Shrink photos before uploading.** A photo straight off a modern phone or camera can be several megabytes and thousands of pixels wide, far more than any web page needs. Resize it to around 2,000 pixels wide and compress it, and it usually drops well below the limit. Our [image optimization guide](/blog/image-optimization-web) shows how, and [website photos with your phone](/blog/website-photos-with-your-phone) covers taking them.",
          "**Put videos on a video platform.** Upload long videos to YouTube or Vimeo and embed them, rather than putting them in the Media Library. Your hosting is not built to stream video, and it slows the site down. See [speed up WordPress](/blog/speed-up-wordpress).",
          "**Upload themes and plugins with File Manager.** Upload the ZIP to `wp-content/themes` or `wp-content/plugins` in cPanel's File Manager, extract it there, and it appears in WordPress ready to activate. cPanel's uploader does not go through WordPress's PHP limit. Our [upload website files tutorial](/tutorials/upload-website-files) shows the upload and extract steps.",
          "**Upload media with File Manager or FTP, then import it.** Files you put in `wp-content/uploads` this way do not show up in the Media Library on their own. A plugin that imports files already on the server into the Media Library can register them; if you have SSH access, WP-CLI's `wp media import` does the same.",
          "**Split big imports.** For a large product CSV or a database file in phpMyAdmin, split it into smaller pieces, or compress the `.sql` file to `.sql.gz` before importing. Our [MySQL database guide](/blog/mysql-database-guide) covers big imports.",
          "**Let the migration plugin bring the file in.** Most migration and backup plugins can restore a backup that you upload into their own folder by File Manager or FTP, and some upload in small chunks so the PHP limit never applies. Check the plugin's documentation for its folder. Moving a whole site? See our [website migration guide](/blog/migrate-website-new-host) or the [manual WordPress move tutorial](/tutorials/move-wordpress-to-a-new-host).",
        ],
      },
      { type: "h2", id: "hard-cap", text: "When the host has a hard cap" },
      {
        type: "p",
        text: "On shared hosting, the host decides the highest value you are allowed to set. You will know you have hit it when the drop-down in Select PHP Version stops short of the number you need, when you set a higher value and Site Health still shows the old one, or when you get **413 Request Entity Too Large**. A 413 comes from the web server (or a CDN such as Cloudflare in front of it) before PHP is involved, so no PHP setting can fix it.",
      },
      {
        type: "p",
        text: "In those cases, use one of the workarounds above, or open a ticket with your host. Tell them the file type, how big it is, where you are uploading it (for example \"a 300 MB backup in my migration plugin\"), and what you already changed. They can confirm the real maximum, and they may have a better way to get the file onto the server.",
      },
      { type: "h2", id: "serverlys", text: "Fixing upload limits on Serverlys" },
      {
        type: "p",
        text: "Serverlys hosting runs cPanel on CloudLinux, so both **Select PHP Version** and the **MultiPHP INI Editor** are in your cPanel and you can make every change in this guide yourself, along with File Manager for uploads that skip the PHP limit. If you are moving a site to us and the backup is too big to upload, you do not have to fight the limit at all: migration is free, and we move the files, database and email for you. See [migrations](/migrations) and our [WordPress hosting](/wordpress-hosting). If a setting will not go as high as you need, open a ticket from your client area with the file size and what you are uploading, and we will tell you the best route.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is there a plugin to increase the upload size in WordPress?" },
      {
        type: "p",
        text: "There are plugins that claim to, but they cannot raise the limit by themselves, because PHP sets it before WordPress and its plugins load. At most they write a `.user.ini` or `.htaccess` line for you, which may or may not work on your server and never goes past your host's maximum. Changing the setting in cPanel is more reliable.",
      },
      { type: "h3", text: "What upload limit should I set for WordPress?" },
      {
        type: "p",
        text: "For a typical small business site, `64M` to `128M` covers photos, PDFs, themes and plugins, with `post_max_size` the same or a little higher and `memory_limit` at `256M`. Go higher only for a specific reason, and move very large files another way.",
      },
      { type: "h3", text: "I changed the setting but WordPress still shows the old limit. Why?" },
      {
        type: "p",
        text: "Usually one of three things: you changed the tool your domain does not use (try the other one, Step 3), you raised `upload_max_filesize` but left `post_max_size` lower (the smaller one wins), or PHP has not picked up the change yet (wait a few minutes). If it still will not move, your host has capped it.",
      },
      { type: "h3", text: "Why does uploading a theme say \"The link you followed has expired\"?" },
      {
        type: "p",
        text: "The ZIP is bigger than `post_max_size`, so PHP dropped the whole request, including the security token WordPress checks, and WordPress shows that message instead of a size error. Raise `post_max_size` and `upload_max_filesize`, or upload the theme with File Manager as described above.",
      },
      { type: "h3", text: "Does the upload limit affect files my visitors send through a form?" },
      {
        type: "p",
        text: "Yes. A contact or quote form with a file field is limited by the same PHP settings, and most form plugins add their own maximum on top. If customers send large files, raise the PHP limit and the form's setting, or ask them to share a link instead.",
      },
      { type: "h3", text: "Is it safe to raise the upload limit?" },
      {
        type: "p",
        text: "A reasonable increase is safe. Very high limits let large uploads use up your disk space and memory faster, so set what you need rather than the maximum. Keep your plugins up to date, since upload forms are a common target.",
      },
    ],
  },
];
