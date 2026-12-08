/**
 * One article published 2026-12-08 (Hosting).
 *
 *   · cron-jobs-cpanel
 *                         "how to set up a cron job in cpanel", "cpanel cron
 *                         jobs", "cron job syntax", "cron every 5 minutes",
 *                         "disable wp-cron cpanel", "cron job not running".
 *                         Explains what a cron job is, the five-field
 *                         schedule with a table of common schedules, the
 *                         Advanced → Cron Jobs steps, example commands (PHP
 *                         script, wget/curl URL, WordPress wp-cron
 *                         replacement), cron email and >/dev/null 2>&1, common
 *                         mistakes and how to check a job ran. The question is
 *                         the first H2 and is answered in its first two
 *                         sentences. 503-service-unavailable-error (where the
 *                         wp-cron swap first appeared as a fix),
 *                         php-8-2-end-of-life-update-php-version (PHP
 *                         versions), cpanel-beginners-guide, the
 *                         log-in-to-cpanel tutorial, wordpress-maintenance-
 *                         routine and move-a-website-without-downtime are
 *                         linked, not repeated.
 *
 * Serverlys facts and where they come from:
 *   - "Long-running processes, unattended scrapers and high-frequency cron
 *     jobs need a plan that accounts for them. Ask and we will tell you which
 *     one." (src/app/(en)/acceptable-use-policy/page.tsx).
 *   - VPS: "Schedule jobs with cron or timers" (src/app/(en)/vps-hosting/
 *     _content.ts).
 *   - "FREE cPanel", "FREE Daily Backups" (src/data/pricing.ts, INCLUDES).
 *   - Both "MultiPHP Manager" and "Select PHP Version" exist on the Serverlys
 *     cPanel server (header of src/data/articles/batch-2026-11-25b.ts,
 *     checked over SSH 2026-11-25); the PHP path examples are the standard
 *     cPanel/CloudLinux locations and the article tells readers to confirm
 *     theirs rather than presenting them as guaranteed.
 *   - Glossary wording for cron (src/data/tutorials/glossary.ts, cron).
 * Cron field ranges and syntax are the standard crontab format. No invented
 * stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261208Hosting: readonly Article[] = [
  {
    slug: "cron-jobs-cpanel",
    title: "How to set up a cron job in cPanel (with examples and common schedules)",
    seoTitle: "How to set up a cron job in cPanel, with examples",
    description:
      "A cron job runs a task on your server on a schedule. How the five-field timing works, how to add one in cPanel, WordPress examples and how to check it ran.",
    category: "Hosting",
    published: "2026-12-08",
    body: [
      {
        type: "p",
        text: "Some jobs on a website need to happen on their own: sending a daily report, clearing old files, publishing scheduled posts, syncing products from a supplier. You do not want to remember to click a button every night, and you should not have to.",
      },
      {
        type: "p",
        text: "That is what cron jobs are for. This guide explains what a cron job is, how to read and write the schedule, how to add one in cPanel step by step, which commands to use for PHP scripts and WordPress, and how to check that it actually ran.",
      },
      {
        type: "h2",
        id: "what-is-a-cron-job",
        text: "What is a cron job, and how do you set one up in cPanel?",
      },
      {
        type: "p",
        text: "A cron job is a task the server runs automatically on a schedule, like an alarm clock for your website: \"every 15 minutes, run this\". In cPanel you set one up under **Advanced → Cron Jobs**, by choosing a schedule and typing the command the server should run.",
      },
      {
        type: "p",
        text: "\"Cron\" is the name of the scheduler built into Linux servers, and most cPanel hosting runs on Linux. The scheduler wakes up every minute, checks its list, and runs anything whose time has come. It does not need anyone to visit your website, and it keeps running when your computer is off.",
      },
      { type: "h3", text: "Common reasons to use one" },
      {
        type: "ul",
        items: [
          "**WordPress scheduled tasks**: publishing scheduled posts, sending plugin emails, running backups and cleanups on time.",
          "**Store and booking jobs**: syncing stock, sending reminder emails, cancelling unpaid orders after a set time.",
          "**Housekeeping**: deleting old temporary files, exports or logs before they fill the disk.",
          "**Reports**: emailing a summary of form entries or orders every morning.",
        ],
      },
      { type: "h2", id: "cron-schedule-syntax", text: "How the cron schedule works: the five fields" },
      {
        type: "p",
        text: "Every cron job has a schedule made of five fields, in this order, separated by spaces. A `*` in a field means \"every\".",
      },
      {
        type: "table",
        head: ["Field", "Allowed values", "Example", "Means"],
        rows: [
          ["Minute", "0–59", "`30`", "At minute 30"],
          ["Hour", "0–23 (24-hour clock)", "`2`", "At 2 am"],
          ["Day of the month", "1–31", "`1`", "On the 1st"],
          ["Month", "1–12", "`*`", "Every month"],
          ["Day of the week", "0–6 (0 is Sunday)", "`*`", "Any day"],
        ],
      },
      {
        type: "p",
        text: "Put together, `30 2 1 * *` means \"at 2:30 am on the 1st of every month\". Three more symbols cover almost everything else: `*/15` means \"every 15\" (every 15 minutes, in the minute field), a comma lists values (`1,15` for the 1st and the 15th), and a dash gives a range (`1-5` for Monday to Friday in the last field).",
      },
      { type: "h3", text: "Common schedules you can copy" },
      {
        type: "table",
        head: ["Schedule", "Runs"],
        rows: [
          ["`*/5 * * * *`", "Every 5 minutes"],
          ["`*/15 * * * *`", "Every 15 minutes"],
          ["`0 * * * *`", "Every hour, on the hour"],
          ["`0 */6 * * *`", "Every 6 hours"],
          ["`0 3 * * *`", "Every day at 3:00 am"],
          ["`0 8 * * 1-5`", "Weekdays at 8:00 am"],
          ["`0 4 * * 0`", "Every Sunday at 4:00 am"],
          ["`0 0 1 * *`", "Midnight on the 1st of each month"],
          ["`0 0 1,15 * *`", "Midnight on the 1st and the 15th"],
        ],
      },
      {
        type: "callout",
        title: "You do not have to type the numbers",
        text: "cPanel has a **Common Settings** menu that fills in the five fields for you, with choices such as once per five minutes, once per hour, twice per day or once per week. Pick the closest one and adjust a field if you need to.",
      },
      { type: "h2", id: "add-cron-job-cpanel", text: "How to add a cron job in cPanel, step by step" },
      {
        type: "p",
        text: "If you have not logged in before, start with [how to log in to cPanel](/tutorials/log-in-to-cpanel). Then:",
      },
      {
        type: "ol",
        items: [
          "On the cPanel home page, find the **Advanced** section and open **Cron Jobs**. You can also type \"cron\" in the search box at the top.",
          "Optional but useful: under **Cron Email**, enter an address that should receive the output of your jobs, and click **Update Email**. This is how you will find out if a job fails.",
          "Under **Add New Cron Job**, choose a schedule from **Common Settings**, or fill in the Minute, Hour, Day, Month and Weekday boxes yourself.",
          "In the **Command** box, type the command the server should run. Examples are in the next section.",
          "Click **Add New Cron Job**. It now appears in the **Current Cron Jobs** list at the bottom of the page, where you can edit or delete it later.",
        ],
      },
      {
        type: "p",
        text: "Menu names can vary slightly between cPanel versions and hosts, but the Cron Jobs page looks much the same everywhere. Our [cPanel beginner's guide](/blog/cpanel-beginners-guide) walks through the rest of the dashboard.",
      },
      { type: "h2", id: "cron-command-examples", text: "Example commands for PHP scripts and WordPress" },
      {
        type: "p",
        text: "The command is exactly what you would type into a server terminal. Replace `username` with your cPanel username and `yourbrand.com` with your domain. Your home folder is usually `/home/username`, and cPanel shows it in the **General Information** panel on the home page.",
      },
      { type: "h3", text: "Run a PHP script directly" },
      {
        type: "p",
        text: "Give the full path to PHP and the full path to your script:",
      },
      {
        type: "code",
        lang: "bash",
        code: "/usr/local/bin/php /home/username/public_html/scripts/daily-report.php",
      },
      {
        type: "p",
        text: "`/usr/local/bin/php` is the usual location on cPanel servers, but it is not the only one. On servers with CloudLinux's **Select PHP Version**, a specific version often lives at a path such as `/opt/alt/php83/usr/bin/php`. If you are not sure, ask your host which path to use, or check the script's own documentation, which often gives the exact cron command.",
      },
      { type: "h3", text: "Call a web address instead" },
      {
        type: "p",
        text: "Some apps give you a URL to \"ping\" rather than a script to run. Fetch it quietly with `wget` or `curl`:",
      },
      {
        type: "code",
        lang: "bash",
        code: "wget -q -O - https://yourbrand.com/cron.php >/dev/null 2>&1\n# or\ncurl -s https://yourbrand.com/cron.php >/dev/null 2>&1",
      },
      { type: "h3", text: "Replace WordPress's built-in cron with a real one" },
      {
        type: "p",
        text: "WordPress has its own scheduler, called wp-cron, but it is not a real cron job. It only runs when someone visits the site. On a quiet site, scheduled posts and plugin tasks run late; on a busy one, it checks for work on page loads all day, which adds load. Switching to a real cron job fixes both, in two steps:",
      },
      {
        type: "ol",
        items: [
          "Open `wp-config.php` in **File Manager** (it is in `public_html` for most sites) and add this line above the one that says \"That's all, stop editing!\": `define( 'DISABLE_WP_CRON', true );`",
          "In **Cron Jobs**, add a job that runs every 15 minutes (`*/15 * * * *`) with the command below.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: "wget -q -O - https://yourbrand.com/wp-cron.php?doing_wp_cron >/dev/null 2>&1",
      },
      {
        type: "p",
        text: "If a security plugin or firewall blocks requests to `wp-cron.php`, run the file with PHP instead: `/usr/local/bin/php /home/username/public_html/wp-cron.php >/dev/null 2>&1`. Every 15 minutes suits most small sites; a store with time-sensitive emails may want every 5. We first mentioned this swap as a fix in our guide to the [503 Service Unavailable error](/blog/503-service-unavailable-error), because a busy wp-cron is a common cause of resource limits.",
      },
      {
        type: "callout",
        title: "Do step 2 before you forget step 1",
        text: "Once `DISABLE_WP_CRON` is set, WordPress stops running scheduled tasks on its own. If the real cron job is missing or wrong, scheduled posts, backups and plugin emails quietly stop. Add the cron job straight away and check it ran, as shown below.",
      },
      { type: "h2", id: "cron-email-output", text: "Cron emails and what >/dev/null 2>&1 does" },
      {
        type: "p",
        text: "Whenever a cron job prints anything, whether a normal message or an error, cron emails it to the address set under **Cron Email**. For a job that runs every 15 minutes, that is close to a hundred emails a day, which is why most commands end with `>/dev/null 2>&1`.",
      },
      {
        type: "table",
        head: ["Part", "What it does"],
        rows: [
          ["`>/dev/null`", "Throws away the normal output (\"stdout\")"],
          ["`2>&1`", "Sends error output (\"stderr\") to the same place, so errors are thrown away too"],
          ["`>/dev/null` on its own", "Silences normal output but still emails you errors"],
          ["Nothing at the end", "Every bit of output is emailed to you"],
        ],
      },
      {
        type: "p",
        text: "A good habit: leave the ending off for the first run or two, so you see the output and any errors in your inbox. Once you know the job works, add `>/dev/null 2>&1` to keep your inbox quiet, or just `>/dev/null` if you still want to hear about errors. You can also write the output to a log file instead, for example `>> /home/username/cron.log 2>&1`, and read it later in File Manager.",
      },
      { type: "h2", id: "common-mistakes", text: "Common cron job mistakes (and how to avoid them)" },
      {
        type: "ul",
        items: [
          "**The wrong PHP path or version.** Plain `php` may not be found, or may be a different version from the one your site uses. Use the full path, and if your site was moved to a newer PHP version, make sure the cron job uses it too. Our [PHP version guide](/blog/php-8-2-end-of-life-update-php-version) explains how to check which version a site uses.",
          "**Relative file paths.** Cron does not start in your website's folder. Always write full paths such as `/home/username/public_html/...`, both in the command and inside the script if it opens other files.",
          "**Running too often.** \"Every minute\" is rarely needed and adds constant load. Most tasks are fine every 15 minutes, every hour or once a day. On shared hosting, very frequent jobs can also run into resource limits or fair-use rules.",
          "**Jobs that overlap.** If a job takes longer than the gap between runs, a second copy starts before the first has finished. Space the schedule out, or ask the script's author how to prevent overlap.",
          "**The wrong timezone.** Cron uses the server's clock, which may not be your local time. A job set for `0 3 * * *` runs at 3 am server time. Check the server time before scheduling anything that must happen at a local hour.",
          "**Forgetting the job exists.** Cron jobs live on the server, not in your website files. When you move a site to a new host, they do not come with it and have to be added again; it belongs on the checklist in our guide to [moving a website without downtime](/blog/move-a-website-without-downtime).",
        ],
      },
      { type: "h2", id: "check-cron-job-ran", text: "How to check that your cron job ran" },
      {
        type: "p",
        text: "Cron does not show a \"last run\" date in cPanel, so you check by looking for what the job leaves behind:",
      },
      {
        type: "ol",
        items: [
          "**Watch the email.** Remove `>/dev/null 2>&1` temporarily, set a cron email address, and schedule the job a few minutes ahead. An email with the output (or the error) arrives when it runs.",
          "**Write a log file.** End the command with `>> /home/username/cron.log 2>&1`, then open `cron.log` in File Manager to see each run's output.",
          "**Look at the result.** Did the scheduled post publish, the report arrive, the old files disappear? For WordPress, **Tools → Site Health** warns if scheduled events are running late.",
          "**Test the timing.** To find the server's time, add a one-off job running every minute with the command `date`, read the email, then delete the job.",
        ],
      },
      {
        type: "p",
        text: "If nothing happens at all, the usual causes are a wrong path, a typo in the command, or a script that needs permissions it does not have. The email output almost always says which. Adding a quick cron check to your [WordPress maintenance routine](/blog/wordpress-maintenance-routine) catches a silent failure before it costs you a missed backup.",
      },
      { type: "h2", id: "serverlys", text: "Cron jobs on Serverlys" },
      {
        type: "p",
        text: "Every Serverlys [hosting plan](/hosting) includes cPanel, so the **Cron Jobs** page described here is where you schedule tasks, and both **MultiPHP Manager** and **Select PHP Version** are available if you need to match a cron job to your site's PHP version. Plans also include [daily backups](/daily-backups), so a script that goes wrong can be rolled back.",
      },
      {
        type: "p",
        text: "Shared and managed plans are built for websites, so long-running processes and high-frequency cron jobs need a plan that accounts for them, as our [acceptable use policy](/acceptable-use-policy) explains. If your site needs heavy background work, a [VPS](/vps-hosting) lets you schedule jobs with cron or timers on resources of your own. Not sure which path or schedule to use? [Contact support](/support) and we will help you set it up.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Where are cron jobs in cPanel?" },
      {
        type: "p",
        text: "In the **Advanced** section of the cPanel home page, under **Cron Jobs**. If you cannot see it, type \"cron\" into the search box at the top of cPanel. If it is missing entirely, your host may have turned it off for your plan.",
      },
      { type: "h3", text: "How do I run a cron job every 5 minutes?" },
      {
        type: "p",
        text: "Use `*/5 * * * *` as the schedule, or choose \"Once Per Five Minutes\" from Common Settings in cPanel. Only run a job that often if it really needs to; most tasks are fine every 15 minutes or hourly.",
      },
      { type: "h3", text: "Should I disable wp-cron in WordPress?" },
      {
        type: "p",
        text: "On most sites, yes, as long as you replace it with a real cron job straight away. Disabling it without a replacement stops scheduled posts, backups and plugin emails. Add `DISABLE_WP_CRON` to wp-config.php and a cron job hitting wp-cron.php every 15 minutes.",
      },
      { type: "h3", text: "Why is my cron job not running?" },
      {
        type: "p",
        text: "The most common causes are a wrong PHP or file path, a typo in the command, or a schedule in a different timezone than you expected. Remove `>/dev/null 2>&1` and set a cron email address: the output usually tells you exactly what failed.",
      },
      { type: "h3", text: "How do I stop cron job emails?" },
      {
        type: "p",
        text: "Add `>/dev/null 2>&1` to the end of the command to throw away all output, or `>/dev/null` to keep getting emails only when there is an error. You can also clear the address under Cron Email, which stops emails for every job.",
      },
      { type: "h3", text: "What timezone does cron use?" },
      {
        type: "p",
        text: "The server's timezone, which may differ from yours. Check it by running a one-off job with the command `date`, then adjust the hour field so the job runs at the local time you want.",
      },
    ],
  },
];
