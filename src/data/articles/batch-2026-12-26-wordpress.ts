/**
 * One article published 2026-12-26 (WordPress).
 *
 *   · duplicate-a-page-in-wordpress
 *                         "how to duplicate a page in wordpress", "duplicate
 *                         page wordpress", "copy a page in wordpress",
 *                         "clone wordpress page", "duplicate page wordpress
 *                         without plugin", "duplicate product woocommerce"
 *                         (estimated targets, volumes not verified). Answered
 *                         in the first two paragraphs. Owns copying one page,
 *                         post or product inside a site; copying a whole site
 *                         is a different job.
 *
 * Linked, not repeated:
 *   - wordpress-staging-site (copying a whole site to test on),
 *     move-wordpress-to-a-new-host (another domain/host),
 *     must-have-wordpress-plugins (lists Yoast Duplicate Post in one row, and
 *     has the plugin vetting checklist), update-wordpress-plugins-safely,
 *     wordpress-seo-guide, htaccess-redirects,
 *     write-product-descriptions-that-sell; tutorial restore-a-backup.
 *
 * External facts (checked 2026-12-26):
 *   - WordPress 7.2 is the current release (api.wordpress.org). In its files:
 *     "Copy all blocks" is in the editor's more menu and confirms with "All
 *     content copied."; the page/post Duplicate action in
 *     wp-includes/build/scripts/core-actions/index.php is only registered
 *     when the Gutenberg plugin is active. Hence "WordPress itself has no
 *     Duplicate button for pages".
 *   - Copy all blocks steps, and the Duplicate option on WordPress.com or
 *     with Jetpack: wordpress.com/support/copy-a-post-or-page/
 *   - Yoast Duplicate Post 4.7, updated 2026-12-07, tested to 7.2, 3M+
 *     installs; link labels from its readme; what is copied by default read
 *     from the add_option() defaults in admin-functions.php of the 4.7 zip;
 *     custom fields copied unless excluded, same file. Rewrite & Republish:
 *     yoast.com/wordpress/plugins/duplicate-post/
 *   - Post Duplicator 3.0.20, updated 2026-12-15, tested to 7.2, 200k+
 *     installs, draft + current user defaults: WordPress.org plugin API.
 *   - Duplicate Page 4.5.9, updated 2026-05-08, tested to 6.9: same API.
 *   - WooCommerce Duplicate steps, copy created as a draft: woocommerce.com/
 *     document/managing-products/duplicate-or-delete-product/. "(Copy)" name,
 *     new unique SKU, blank GTIN, zero sales/reviews, variations copied:
 *     class-wc-admin-duplicate-product.php in the WooCommerce repository.
 *   - Google on duplicate content, canonical and noindex:
 *     developers.google.com/search/docs/crawling-indexing/canonicalization,
 *     .../consolidate-duplicate-urls and .../block-indexing
 *   - Synced patterns: wordpress.org/documentation/article/reusable-blocks/
 *     and .../block-pattern/
 *
 * No Serverlys plan or price discussed, so no plan screenshot. Business names
 * and addresses in examples are fictional. No plugin disparaged: compatibility
 * dates are stated as listed on WordPress.org.
 */
import type { Article } from "./types";

export const batch20261226Wordpress: readonly Article[] = [
  {
    slug: "duplicate-a-page-in-wordpress",
    title: "How to duplicate a page in WordPress (with or without a plugin)",
    seoTitle: "How to duplicate a page in WordPress: 3 easy ways",
    description:
      "How to duplicate a page in WordPress: copy all blocks without a plugin, clone it with a free plugin, or copy a product, plus the SEO checks to make.",
    category: "WordPress",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "To duplicate a page in WordPress without a plugin, open the page in the editor, click the three-dot **Options** menu in the top-right corner, and choose **Copy all blocks**. Then create a new page, click into the empty content area and paste. You get the content, but not the title, featured image or settings.",
      },
      {
        type: "p",
        text: "To copy those too, install a free duplication plugin such as Yoast Duplicate Post, go to **Pages**, hover over the page and click **New Draft**. WooCommerce products need no plugin: there is a **Duplicate** link in the product list. Each method is explained below, along with the checks to make before you publish the copy.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "**One copy, block editor:** use Copy all blocks. **Regular copies, or pages made with a page builder:** use a plugin. **Products:** use WooCommerce's own Duplicate link. **Editing a live page safely:** use a plugin with a rewrite-and-merge feature, not a second page. Keep every copy as a **draft** until its title, web address, content and SEO settings are its own.",
      },
      { type: "h2", id: "which-method", text: "Which method should you use?" },
      {
        type: "p",
        text: "A default WordPress install has no Duplicate button for pages. As of WordPress 7.2, the current version in December 2026, that action only appears if you add something: a duplication plugin, the Gutenberg test plugin, or Jetpack's copy feature. If a tutorial shows a button you do not have, that is probably why.",
      },
      {
        type: "table",
        head: ["Method", "Best for", "Copies the settings?"],
        rows: [
          ["Copy all blocks", "A one-off copy, or a site where you cannot add plugins", "No, content only"],
          ["Duplication plugin", "Regular copying, page builder pages, custom fields", "Mostly, and you choose what"],
          ["WooCommerce Duplicate", "Products and their variations", "Yes, with sensible exceptions"],
          ["Pattern or template", "The same section or layout on many pages", "Not a copy: a shared design"],
        ],
      },
      { type: "h2", id: "without-a-plugin", text: "Method 1: Duplicate a page without a plugin" },
      {
        type: "p",
        text: "This works for pages and posts built in the block editor:",
      },
      {
        type: "ol",
        items: [
          "In your dashboard, go to **Pages** and open the page you want to copy.",
          "Click the three-dot **Options** menu at the top right of the editor.",
          "Choose **Copy all blocks**. A short message confirms that all content was copied.",
          "Go back to **Pages** and add a new page. If WordPress offers you starter patterns, close that window.",
          "Give the new page its own title.",
          "Click into the empty content area below the title and paste with Ctrl+V on Windows or Cmd+V on a Mac.",
          "Set the featured image, template and parent page in the settings sidebar, then click **Save draft**.",
        ],
      },
      {
        type: "p",
        text: "WordPress.com documents [the same steps](https://wordpress.com/support/copy-a-post-or-page/) in its support guide. If pasting gives you plain text or code, you probably pasted into the title or an existing block. Undo, click an empty area, and try again.",
      },
      { type: "h3", text: "Copying only one section" },
      {
        type: "p",
        text: "You may not need the whole page. Select a block, or the group that holds a section, open the three-dot menu on its toolbar and choose **Copy**. Paste it into the other page. The **Duplicate** option in that same menu makes a second copy of the block on the page you are already editing; it does not duplicate the page.",
      },
      { type: "h3", text: "If you use the classic editor" },
      {
        type: "p",
        text: "Open the page, switch from the **Visual** tab to the **Text** (or **Code**) tab, select everything and copy it. Paste it into the same tab of a new page. Using that tab keeps the formatting codes that the Visual tab can change.",
      },
      { type: "h2", id: "with-a-plugin", text: "Method 2: Duplicate a page with a plugin" },
      {
        type: "p",
        text: "A plugin is worth it if you copy pages often, or if your pages depend on custom fields or a page builder. Many page builders keep their layout outside the normal content area, so Copy all blocks can miss it. Your builder may also have its own copy or save-as-template option, so look there first.",
      },
      { type: "h3", text: "Steps with Yoast Duplicate Post" },
      {
        type: "ol",
        items: [
          "Go to **Plugins → Add New** (the label may read **Add Plugin**) and search for \"Yoast Duplicate Post\".",
          "Check that the author is Yoast, then click **Install Now** and **Activate**.",
          "Open **Pages** and hover over the page you want to copy.",
          "Click **New Draft** to make a copy and open it, or **Clone** to make a copy and stay on the list.",
          "Change the title, address and content, and publish when it is ready.",
        ],
      },
      {
        type: "p",
        text: "To copy several pages, tick them and choose **Clone** under **Bulk actions**. To choose what is copied, and which user roles may do it, open **Settings → Duplicate Post**. The plugin works for posts in the same way.",
      },
      { type: "h3", text: "Current plugin options" },
      {
        type: "p",
        text: "These details come from WordPress.org on December 26, 2026. Check the listing again before you install:",
      },
      {
        type: "table",
        head: ["Plugin", "Last updated", "Listed as tested up to", "Good to know"],
        rows: [
          ["[Yoast Duplicate Post](https://wordpress.org/plugins/duplicate-post/)", "December 7, 2026", "WordPress 7.2", "3+ million installs; adds Rewrite & Republish"],
          ["[Post Duplicator](https://wordpress.org/plugins/post-duplicator/)", "December 15, 2026", "WordPress 7.2", "200,000+ installs; set title, address, status and post type while copying"],
          ["[Duplicate Page](https://wordpress.org/plugins/duplicate-page/)", "May 8, 2026", "WordPress 6.9", "Very widely used; if you run WordPress 7 or later, look for a newer update or test on a staging site first"],
        ],
      },
      {
        type: "p",
        text: "One is enough. The [plugin checklist](/blog/must-have-wordpress-plugins) in our guide to free WordPress plugins shows how to judge any others. If you only needed a single copy, you can delete the plugin afterwards; the pages you made are ordinary pages and stay.",
      },
      { type: "h2", id: "what-gets-copied", text: "What gets copied, and what doesn't" },
      {
        type: "p",
        text: "This is where people get caught out. The plugin column shows the default settings of Yoast Duplicate Post 4.7; other plugins differ, and most let you change it.",
      },
      {
        type: "table",
        head: ["Item", "Copy all blocks", "Yoast Duplicate Post (default)"],
        rows: [
          ["Text, images and layout in blocks", "Yes", "Yes"],
          ["Title", "No", "Yes"],
          ["Featured image, excerpt, page template", "No", "Yes"],
          ["Categories and tags", "No", "Yes"],
          ["Custom fields", "No", "Yes, unless you exclude them"],
          ["Web address (slug)", "No, a new one is made", "No, a new one is made"],
          ["Published status and date", "No, starts as a draft", "No, starts as a draft"],
          ["Comments, child pages, password", "No", "No"],
        ],
      },
      {
        type: "p",
        text: "Some things are **shared** rather than copied, whichever method you use:",
      },
      {
        type: "ul",
        items: [
          "**Images.** Both pages point to the same files in your Media Library. Delete a photo there and it disappears from both.",
          "**Forms.** The copy normally shows the same form, with the same recipient and the same thank-you message. Duplicate the form in your form plugin if the new page needs its own.",
          "**Synced patterns.** Edit one inside the copy and it changes on the original as well.",
          "**Buttons and links.** They still go where the original's did, including booking links and tracking tags.",
        ],
      },
      { type: "h2", id: "woocommerce", text: "Duplicate a WooCommerce product" },
      {
        type: "p",
        text: "WooCommerce has this built in. Its [documentation](https://woocommerce.com/document/managing-products/duplicate-or-delete-product/) gives the steps:",
      },
      {
        type: "ol",
        items: [
          "Go to **Products** and find the product.",
          "Hover over its name and click **Duplicate**.",
          "WooCommerce creates the copy as a draft. Update its name, price, description and other details, then publish.",
        ],
      },
      {
        type: "p",
        text: "The copy has \"(Copy)\" after its name, and variations come with it. Sales and review counts start at zero. If the original has a SKU, current versions add a number to make a new unique one, and a GTIN, UPC or EAN is left blank because it belongs to one product. Replace the automatic SKU with one that fits your system.",
      },
      {
        type: "p",
        text: "Check the price, sale dates, stock quantity, weight and shipping class with care, because those come from the original. Then rewrite the description. Our guide to [product descriptions that sell](/blog/write-product-descriptions-that-sell) helps when two products are nearly the same. If the only difference is size or color, one product with variations is usually better than two products.",
      },
      { type: "h2", id: "seo", text: "Will a duplicate page hurt your SEO?" },
      {
        type: "p",
        text: "A draft will not: it is not public, so search engines cannot read it. The question starts when you publish. Google says [some duplicate content is normal](https://developers.google.com/search/docs/crawling-indexing/canonicalization) and \"not a violation\" of its spam policies. The practical problem is that Google picks one version to show, and it may not be the one you want.",
      },
      { type: "h3", text: "Before you publish the copy" },
      {
        type: "ol",
        items: [
          "**Change the title and the slug.** If the address is taken, WordPress adds a number, such as `/services-2/`. Edit it to describe the page, for example `/gutter-cleaning/`.",
          "**Make the content its own.** Swapping one word in the heading is not enough. If you have nothing different to say, you probably do not need the page.",
          "**Rewrite the SEO title and description.** Many SEO plugins store these as custom fields, so a duplication plugin can carry them over.",
          "**Check the canonical and noindex settings.** For the same reason, a copy can inherit a canonical address that points to the original, or a noindex setting. Either can keep the new page out of search results.",
          "**Read it once for leftovers:** the old service name, prices, image descriptions, form and button links.",
        ],
      },
      { type: "h3", text: "Draft, canonical or noindex?" },
      {
        type: "table",
        head: ["Your situation", "What to use"],
        rows: [
          ["The copy is unfinished, or kept as a spare", "Leave it as a draft"],
          ["The copy replaces the original", "Update the original instead, or publish the new one and add a 301 redirect from the old address"],
          ["Both must be public and are nearly identical", "A canonical tag on the copy, pointing to the main page"],
          ["It is an ad landing page or private offer that should not be in search", "Noindex on the copy"],
        ],
      },
      {
        type: "p",
        text: "Do not use noindex just to choose between two similar pages. [Google recommends](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) a canonical for that. And do not block a noindexed page in robots.txt, because Google has to be able to [read the page to see the rule](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Our [WordPress SEO guide](/blog/wordpress-seo-guide) covers these settings, and our guide to [redirects](/blog/htaccess-redirects) covers the 301.",
      },
      { type: "h2", id: "pattern-or-template", text: "When a pattern or template is better than a copy" },
      {
        type: "p",
        text: "Copies drift apart. If you paste your opening hours onto twelve pages, a change means twelve edits, and one will be missed. Before you duplicate, ask what you really want to repeat:",
      },
      {
        type: "ul",
        items: [
          "**The same content everywhere** (hours, a guarantee, a call to action): use a **synced pattern**. WordPress explains that editing a [synced pattern](https://wordpress.org/documentation/article/reusable-blocks/) updates it everywhere it is used.",
          "**The same design with different words** (a service page layout): use a pattern with syncing turned **off**. Each time you insert it, you get an independent copy to fill in.",
          "**The same frame around the content** (header, sidebar, title position): use a **page template**. With a block theme, these are under **Appearance → Editor → Templates**.",
        ],
      },
      {
        type: "p",
        text: "To make a pattern, select the blocks, open the three-dot menu on the toolbar, choose **Create pattern**, name it, and set the **Synced** option on or off. It then appears in the block inserter. If you need one page to differ later, you can detach a synced pattern there without changing the others.",
      },
      { type: "h2", id: "editing-a-live-page", text: "Copying a page just to edit it safely" },
      {
        type: "p",
        text: "If your plan is to copy the live page, change the copy, then swap them, there is an easier way. The [Rewrite & Republish](https://yoast.com/wordpress/plugins/duplicate-post/) feature in Yoast Duplicate Post makes a private working copy of a published page. When you publish that copy, the changes merge into the original at the same address, so you have no redirect to set up and no second page to clean up.",
      },
      {
        type: "p",
        text: "For bigger changes, such as a new theme or a new checkout, copy the whole site instead. That is a [staging site](/blog/wordpress-staging-site), and it lets you test things that affect every page.",
      },
      { type: "h2", id: "mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Publishing a page called \"Services (Copy)\".** Set the title and slug before anything else.",
          "**Making one page per town with only the town name changed.** These pages help nobody and tend to compete with each other. Write about real local work, or keep one strong page.",
          "**Forgetting the menu.** A copy is not added to your navigation unless your menu adds new pages automatically. Check both ways.",
          "**Leaving old copies published.** Search your Pages list for \"copy\" and for addresses ending in `-2` every few months.",
          "**Editing a synced pattern inside the copy** and changing the original without noticing.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Can I duplicate a page in WordPress without a plugin?" },
      {
        type: "p",
        text: "Yes. In the block editor, open the three-dot Options menu, choose Copy all blocks, and paste into a new page. This copies the content only, so you add the title, featured image, template and SEO settings yourself.",
      },
      { type: "h3", text: "Why don't I see a Duplicate option under my pages?" },
      {
        type: "p",
        text: "Because standard WordPress does not include one for pages. The link appears after you activate a duplication plugin. If the plugin is active and the link is still missing, check in its settings that pages and your user role are allowed.",
      },
      { type: "h3", text: "Does duplicating a page change the original?" },
      {
        type: "p",
        text: "No, the copy is a separate page. The exceptions are shared items: editing a synced pattern, replacing or deleting a Media Library file, or changing a form affects every page that uses it.",
      },
      { type: "h3", text: "Can I copy a page to a different WordPress site?" },
      {
        type: "p",
        text: "Yes. Copy all blocks and paste into a page on the other site, then upload the images there, because the pasted blocks may still load them from the first site. Synced patterns, forms and plugin blocks will not work unless they also exist on the second site.",
      },
      { type: "h3", text: "Can I duplicate a page as a draft?" },
      {
        type: "p",
        text: "Yes, and it is the safest way. A pasted page is a draft until you publish it, and Yoast Duplicate Post and WooCommerce both create drafts by default. In other plugins, look for a setting that controls the status of new copies.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Pick one page and try Copy all blocks first; it needs nothing installed. If you find yourself doing it every week, add a plugin, and turn any section you keep repeating into a pattern. When you add or update a plugin, follow our steps for [updating plugins safely](/blog/update-wordpress-plugins-safely), and know how to [restore a backup](/tutorials/restore-a-backup) before you need to.",
      },
      {
        type: "p",
        text: "Moving a whole site rather than one page? See [how to move WordPress to a new host](/tutorials/move-wordpress-to-a-new-host), or read about [WordPress hosting at Serverlys](/wordpress-hosting).",
      },
    ],
  },
];
