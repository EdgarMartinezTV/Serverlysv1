/**
 * One article published 2026-12-14 (WordPress).
 *
 *   · change-wordpress-theme-safely
 *                         "change wordpress theme without losing content",
 *                         "will changing wordpress theme affect my site"
 *                         (estimated targets, volumes not verified). Explains
 *                         what a theme switch never touches (posts, pages,
 *                         media, users, plugin data), what can disappear or
 *                         move (widgets, menu locations, Customizer settings,
 *                         theme shortcodes, theme-bundled post types, code
 *                         pasted into the theme), the classic-vs-block-theme
 *                         differences, Live Preview, a step-by-step switch, a
 *                         post-switch checklist and how to roll back. The
 *                         question is the first H2 and is answered in its
 *                         first two sentences.
 *
 * Linked, not repeated: wordpress-staging-site (how to build a staging copy,
 * three methods), best-free-wordpress-themes (which theme to pick),
 * website-backup-tutorial (how to take and restore a backup),
 * update-wordpress-plugins-safely (the same test-first routine for plugin
 * updates), wordpress-maintenance-routine (ongoing upkeep).
 *
 * WordPress facts, checked 2026-12-14 against WordPress.org documentation:
 *   - Appearance → Themes, "Live Preview" shows the site with your own
 *     content, "Activate" makes a theme live, only one theme active, a blank
 *     preview means do not activate: wordpress.org/documentation/article/work-with-themes/
 *   - Block themes: blocks instead of widgets, no Customizer unless a plugin
 *     or theme needs it, edited in the Site Editor (Appearance → Editor),
 *     classic themes do not work with the Site Editor, Live Preview of a
 *     block theme opens in the Site Editor:
 *     wordpress.org/documentation/article/block-themes/ and work-with-themes.
 *   - "Activate & Publish" in the Customizer preview: core Trac #57128. The
 *     Site Editor preview's button label is not quoted (it has changed across
 *     releases), so the text only says "the Activate button".
 *   - Customizer settings stored per theme (theme_mods_{theme} option) and
 *     unmatched widgets moved to "Inactive Widgets": long-standing core
 *     behaviour, described without version claims.
 *
 * Serverlys facts and where they come from:
 *   - "Clone the live site to staging in one click, try the change there, and
 *     push it back when it holds" and "Daily backups with self-service
 *     restore, for the whole site or a single file":
 *     src/app/(en)/wordpress-hosting/_components/sections.tsx.
 *   - One-click staging on WordPress plans: src/data/faqs.ts.
 * No plans discussed, so no plan screenshot. No invented stats, no prices.
 */
import type { Article } from "./types";

export const batch20261214Wordpress: readonly Article[] = [
  {
    slug: "change-wordpress-theme-safely",
    title: "How to change your WordPress theme without losing content",
    seoTitle: "Change your WordPress theme without losing content",
    description:
      "What survives a WordPress theme change and what can vanish, block vs classic themes, and a safe switch with Live Preview, staging and a rollback plan.",
    category: "WordPress",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "Your site looks dated, or the theme you picked years ago has stopped getting updates, and you want something new. The worry is always the same: if I click Activate on a new theme, will my pages, posts and photos still be there tomorrow?",
      },
      {
        type: "p",
        text: "Good news first: your content is safe. The parts that can go missing are the extras that belong to the theme itself, and once you know what they are you can plan around them. This guide shows what stays, what can break, and a step-by-step switch you can undo.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Changing themes never deletes your posts, pages, media, users or plugin data. What can disappear is anything the old theme provided: widget placements, menu locations, Customizer settings, theme shortcodes, theme-only post types and code pasted into the theme's files. Back up first, make the switch on a staging copy, check it with Live Preview, then activate and work through a short checklist. Keep the old theme installed so you can switch back in one click.",
      },
      {
        type: "h2",
        id: "will-changing-wordpress-theme-affect-my-site",
        text: "Will changing my WordPress theme affect my site?",
      },
      {
        type: "p",
        text: "Changing your WordPress theme changes how your site looks, not what it contains: posts, pages, media, comments, users and plugin settings are stored in the database and stay exactly where they are. What can change or disappear are the features the old theme added, such as its widget areas, menu locations, layout settings and shortcodes.",
      },
      {
        type: "p",
        text: "WordPress's own documentation describes a theme as a collection of template files that controls **how your content is displayed** without modifying the software underneath ([WordPress.org: Work with themes](https://wordpress.org/documentation/article/work-with-themes/)). So the real question is not \"will I lose my content\" but \"which of my site's features came from the theme?\" The next two sections answer that.",
      },
      { type: "h2", id: "what-stays", text: "What stays when you switch themes" },
      {
        type: "p",
        text: "Everything that lives in the database or comes from a plugin survives a theme switch untouched:",
      },
      {
        type: "ul",
        items: [
          "**Posts and pages**, including drafts, revisions and scheduled posts.",
          "**Media library**: every image, PDF and video you uploaded.",
          "**Users, comments, categories and tags.**",
          "**Plugins and their data**: your SEO plugin's titles and descriptions, your forms, WooCommerce products and orders, and layouts built with a page builder that is a separate plugin.",
          "**Site settings** under Settings: site title, permalinks, reading settings and so on. Your URLs do not change just because the theme did.",
        ],
      },
      { type: "h2", id: "what-can-change", text: "What can change or go missing" },
      {
        type: "p",
        text: "These are the things a theme supplies. None of them deletes your content, but each can make a page look broken or a feature vanish until you fix it:",
      },
      {
        type: "table",
        head: ["What", "What happens on switch", "How to fix"],
        rows: [
          ["Widgets (sidebar, footer)", "If the new theme's widget areas do not match, widgets move to Inactive Widgets", "Re-add them under Appearance → Widgets, or rebuild them with blocks in a block theme"],
          ["Menu locations", "Your menus still exist, but may not be assigned to the new header or footer", "Reassign them in the menu settings, or add a Navigation block in a block theme"],
          ["Customizer settings (logo, colors, fonts, header image)", "Saved per theme, so the new theme starts from its own defaults", "Set them again in the new theme; the old settings return if you switch back"],
          ["Theme shortcodes", "Show up as plain text like `[button]` or `[testimonials]` in your pages", "Replace them with blocks, or keep them alive with a small plugin"],
          ["Theme-bundled post types (portfolio, team, testimonials)", "The entries stay in the database but their pages stop showing", "Use a plugin that registers the same post type, or move the content into normal pages"],
          ["Code pasted into the theme (analytics, pixels, functions.php snippets)", "Gone with the old theme's files", "Move it into a code-snippets or header-scripts plugin before switching"],
          ["Theme-only page builder or layout options", "Pages built with the theme's own layout tools may fall back to plain content", "[Rebuild those pages](/website-development); budget the time before you commit"],
        ],
      },
      {
        type: "p",
        text: "The last two rows catch most people. If someone once pasted a tracking code into the theme's `header.php` or added a snippet to `functions.php`, that code leaves with the theme, and you only notice weeks later when analytics shows zero visits. A [child theme](https://developer.wordpress.org/themes/advanced-topics/child-themes/) or a snippets plugin is where that kind of code belongs.",
      },
      { type: "h2", id: "block-vs-classic", text: "Block themes vs classic themes" },
      {
        type: "p",
        text: "WordPress has two kinds of theme today, and switching between them changes where you edit things, not just how they look.",
      },
      {
        type: "table",
        head: ["", "Classic theme", "Block theme"],
        rows: [
          ["Built with", "PHP templates and functions.php", "Blocks for every part of the site"],
          ["Header, footer, layout", "Customizer and theme options", "Site Editor (Appearance → Editor)"],
          ["Sidebars and footers", "Widgets", "Blocks placed in templates and template parts"],
          ["Menus", "Appearance → Menus", "Navigation block"],
          ["Live Preview opens in", "The Customizer", "The Site Editor"],
        ],
      },
      {
        type: "p",
        text: "According to [WordPress.org's block theme guide](https://wordpress.org/documentation/article/block-themes/), block themes rely on blocks instead of widgets, and the Customizer is not available unless a plugin or theme needs it. Classic themes, in turn, do not work with the Site Editor. In practice:",
      },
      {
        type: "ul",
        items: [
          "**Classic to block:** expect to rebuild your sidebar and footer with blocks, and to recreate your menu with the Navigation block. The Navigation block can usually pull in an existing classic menu, so you do not have to retype every link.",
          "**Block to classic:** anything you designed in the Site Editor (custom templates, headers, footers, global styles) belongs to the block theme and will not carry over. Your posts and pages still do.",
          "**Block to block:** templates and style changes you made in the Site Editor are saved against the old theme, so the new theme starts with its own design.",
        ],
      },
      { type: "h2", id: "before-you-switch", text: "Before you switch: backup and staging" },
      {
        type: "p",
        text: "Two safety nets make a theme change low-risk. Neither is optional on a site that earns you money.",
      },
      {
        type: "ol",
        items: [
          "**Take a full backup** of files and database, and know how to restore it. Our [backup and restore tutorial](/blog/website-backup-tutorial) walks through it with cPanel or SSH.",
          "**Make the switch on a staging copy first.** A staging site is a private clone of your live site where you can break things freely. Our guide to [setting up a WordPress staging site](/blog/wordpress-staging-site) covers three ways to make one.",
          "**Write down what the old theme does.** Take screenshots of the home page, a post, a page with a sidebar and your footer. List your widgets, menus and any custom code. This becomes your checklist after the switch.",
          "**Pick the new theme carefully.** It should be actively maintained, compatible with your WordPress version and your key plugins, and fast. If you are still choosing, see [our guide to free WordPress themes](/blog/best-free-wordpress-themes).",
        ],
      },
      { type: "h2", id: "step-by-step", text: "How to change your WordPress theme, step by step" },
      {
        type: "p",
        text: "Do these steps on staging first. When the staging site looks right, repeat them on the live site, ideally at a quiet time of day.",
      },
      {
        type: "ol",
        items: [
          "**Install the new theme without activating it.** Go to **Appearance → Themes**, click **Add New Theme** (just **Add New** on older versions), search for it and click **Install**, or use **Upload Theme** for a .zip file you bought.",
          "**Open Live Preview.** On the Themes screen, hover over the new theme and click **Live Preview**. This shows your own content in the new design before anyone else sees it. A classic theme opens in the Customizer; a block theme opens in the Site Editor.",
          "**Look before you leap.** Click through the home page, a blog post, a page and your contact page inside the preview. If the preview is blank, WordPress's documentation says not to activate the theme until you find out why.",
          "**Move any custom code first.** Copy tracking codes and functions.php snippets into a snippets plugin so they keep working whichever theme is active.",
          "**Activate.** Use the activate button in the preview (labeled **Activate & Publish** in the Customizer), or click **Activate** on the Themes screen.",
          "**Reconnect menus and widgets.** Assign your menus to the new theme's locations and re-add widgets from Inactive Widgets, or build the header, footer and sidebar in the Site Editor if it is a block theme.",
          "**Set the design again.** Upload your logo, site icon and brand colors, and choose fonts.",
          "**Run the checklist below**, then repeat on the live site once staging is right.",
        ],
      },
      {
        type: "p",
        text: "Many hosts let you clone the live site to staging and push it back with a click, which saves you from repeating every step by hand. Check what your host offers before you start.",
      },
      { type: "h2", id: "post-switch-checklist", text: "After the switch: a checklist" },
      {
        type: "ul",
        items: [
          "**Every page type**: home, blog index, a single post, a normal page, category archives, search results and the 404 page.",
          "**Mobile**: open the site on a real phone, not just a narrow browser window. Check the menu opens and buttons are easy to tap.",
          "**Forms**: send a test enquiry through every contact or quote form and confirm it arrives.",
          "**Store**: if you run WooCommerce, add a product to the cart and go through checkout in test mode.",
          "**Leftover shortcodes**: search your pages for square brackets and replace any that now show as raw text.",
          "**Images**: if featured images look stretched or cropped, the new theme uses different image sizes; a thumbnail-regeneration plugin rebuilds them.",
          "**Analytics and pixels**: open your analytics real-time view and confirm visits still register.",
          "**Speed**: run a page through [PageSpeed Insights](https://pagespeed.web.dev/) and compare it with the old theme. A heavy theme can undo a lot of optimization work.",
          "**Cache**: clear your caching plugin and any CDN cache so visitors get the new design.",
        ],
      },
      { type: "h2", id: "rollback", text: "How to roll back if something goes wrong" },
      {
        type: "p",
        text: "Keep the old theme installed for a few weeks after the switch. Rolling back is then just a matter of going to **Appearance → Themes** and activating the old one again. Because Customizer settings are stored per theme, your old logo, colors and header choices come back with it. You may need to reassign widgets and menu locations once more.",
      },
      {
        type: "p",
        text: "If the new theme crashes the site and you cannot reach the dashboard, open your hosting file manager (or connect by SFTP), go to `wp-content/themes/` and rename the new theme's folder, for example to `newtheme-off`. WordPress can no longer find the active theme and falls back to a default theme if one is installed, which gets you back into the admin. If things are badly broken, restore the backup you took before you started.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Switching on the live site with no backup**, then discovering the old design cannot be rebuilt from memory.",
          "**Deleting the old theme straight away.** Keep it until you are sure the new one is right.",
          "**Forgetting code that lived in the theme**: analytics, ad pixels, chat widgets and verification tags.",
          "**Choosing on looks alone.** A beautiful demo built with sample content can be slow or abandoned. Check update history and compatibility first.",
          "**Installing several themes \"to try\" and leaving them all.** Unused themes still need updates; delete the ones you will not use once the switch is settled.",
          "**Skipping the checklist.** Broken forms and missing checkout buttons rarely show on the home page.",
        ],
      },
      {
        type: "p",
        text: "A theme switch also fits neatly into a regular routine. The same test-first habit applies to [plugin updates](/blog/update-wordpress-plugins-safely), and our [WordPress maintenance routine](/blog/wordpress-maintenance-routine) shows where theme reviews fit in alongside backups and updates.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Will I lose my posts and pages if I change my WordPress theme?" },
      {
        type: "p",
        text: "No. Posts, pages, media, users, comments and plugin data are stored in the WordPress database, not in the theme, so they stay when you switch. What can change is how they are displayed, plus theme-specific extras such as widgets, menu locations, Customizer settings and theme shortcodes.",
      },
      { type: "h3", text: "Does changing my WordPress theme hurt SEO?" },
      {
        type: "p",
        text: "Not by itself. Your URLs, content and SEO plugin settings stay the same. Rankings can suffer if the new theme is much slower, hides content, drops headings or structured data the old theme provided, or loses tracking and verification codes, so check speed and key pages after the switch.",
      },
      { type: "h3", text: "Can I preview a WordPress theme without activating it?" },
      {
        type: "p",
        text: "Yes. Install the theme, then on Appearance → Themes hover over it and click Live Preview. You see your own content in the new design, in the Customizer for classic themes or the Site Editor for block themes, and visitors keep seeing the current theme until you activate.",
      },
      { type: "h3", text: "What happens to my widgets when I change themes?" },
      {
        type: "p",
        text: "If the new theme has widget areas with matching names, WordPress keeps your widgets in place. Otherwise it moves them to Inactive Widgets under Appearance → Widgets, where you can drag them into the new theme's areas. Block themes do not use widgets at all, so you rebuild those sections with blocks in the Site Editor.",
      },
      { type: "h3", text: "How do I switch back to my old WordPress theme?" },
      {
        type: "p",
        text: "As long as the old theme is still installed, go to Appearance → Themes and click Activate on it. Its Customizer settings come back with it, though you may need to reassign widgets and menu locations. If the site is down and you cannot log in, rename the new theme's folder in wp-content/themes, or restore your backup.",
      },
      { type: "h2", id: "test-it-first", text: "Test the switch before your visitors see it" },
      {
        type: "p",
        text: "The safest theme change is one you have already done once, privately. On Serverlys [managed WordPress hosting](/wordpress-hosting) you can clone the live site to staging in one click, try the new theme there, and push it back when it holds, with daily backups you can restore yourself if you change your mind.",
      },
    ],
  },
];
