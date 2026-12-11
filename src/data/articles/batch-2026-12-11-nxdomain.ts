/**
 * One article published 2026-12-11 (Domains).
 *
 *   · dns-probe-finished-nxdomain
 *                         "dns_probe_finished_nxdomain", "... meaning", "...
 *                         what does this mean", "... fix", "how to fix
 *                         dns_probe_finished_nxdomain", "... chrome", "...
 *                         android", "... on phone", "... in mobile", "...
 *                         mac", "... on my website", "... wordpress", "... on
 *                         all devices", "... on certain websites", "... keeps
 *                         happening", "... vpn", "... vs
 *                         err_name_not_resolved", "this site can't be reached
 *                         dns_probe_finished_nxdomain", "dns_probe_possible",
 *                         "dns_probe_started".
 *                         Two readers, owner first: (1) the owner whose own
 *                         domain fails (brand-new domain, wrong or misspelled
 *                         nameservers, expired / on hold / unverified
 *                         registrant email, missing or mistyped A record,
 *                         missing www or subdomain record, zone deleted after
 *                         moving hosts, propagation, WordPress sending
 *                         visitors to an address that does not exist);
 *                         (2) the visitor whose device fails (typo, Chrome
 *                         host cache, OS DNS cache, router, VPN, Android
 *                         Private DNS, switching to 1.1.1.1 / 8.8.8.8). The
 *                         post opens with a two-test triage (phone on mobile
 *                         data + our DNS checker) that sends each reader to
 *                         the right half. The question is the first H2 and
 *                         is answered in its first two sentences.
 *                         Linked, not repeated: is-my-website-down (general
 *                         "is it down" triage, which lists this error in one
 *                         table row), nameservers-explained,
 *                         dns-records-explained, dns-propagation-explained,
 *                         what-happens-when-a-domain-expires,
 *                         connect-domain-to-website, keep-control-of-your-
 *                         domain, where-is-my-domain-registered,
 *                         move-a-website-without-downtime; tutorials
 *                         point-your-domain, change-nameservers,
 *                         add-a-or-cname-record, set-up-subdomain,
 *                         change-wordpress-site-url; tools
 *                         /dns-propagation-checker and /whois-lookup.
 *
 * Facts checked in the repo 2026-12-11:
 *   - src/lib/dns/propagation.ts + the checker component: the DNS propagation
 *     checker distinguishes "isn't registered", "is registered, but isn't
 *     live yet" (no delegation at the registry: new, suspended or no
 *     nameservers), "nameservers aren't answering" and "We couldn't find",
 *     so the triage step describes those outcomes without quoting them as
 *     exact UI strings.
 *   - ns1.serverlys.com / ns2.serverlys.com: src/data/tutorials/domains.ts
 *     (point-your-domain) and earlier posts.
 *   - Serverlys domains are managed at serverlys.com/login → Domains →
 *     Domain portfolio (tutorials/domains.ts); the registration agreement
 *     says an unverified registrant email "can take the domain offline".
 *   - cPanel Zone Editor path Domains → Zone Editor → Manage (tutorial).
 * Chrome wording: "This site can't be reached", "Check if there is a typo
 * in …", chrome://net-internals/#dns "Clear host cache", Settings → Privacy
 * and security → Security → "Use secure DNS". Android "Private DNS" options
 * Off / Automatic / Private DNS provider hostname (menu location varies by
 * maker, so it is described with a caveat). No invented stats, no
 * competitor, no price.
 */
import type { Article } from "./types";

export const batch20261211Nxdomain: readonly Article[] = [
  {
    slug: "dns-probe-finished-nxdomain",
    title: "DNS_PROBE_FINISHED_NXDOMAIN: what it means and how to fix it",
    seoTitle: "DNS_PROBE_FINISHED_NXDOMAIN: meaning and how to fix it",
    description:
      "DNS_PROBE_FINISHED_NXDOMAIN means the domain's address could not be found. A two-minute test tells you if it is your website's DNS or your device, then the fix for each.",
    category: "Domains",
    published: "2026-12-11",
    body: [
      {
        type: "p",
        text: "You type a web address into Chrome and get a gray page that says **\"This site can't be reached\"**, a line like \"Check if there is a typo in yourbrand.com\", and at the bottom, in small capitals, `DNS_PROBE_FINISHED_NXDOMAIN`. Maybe it is your own website that just went live, or that worked yesterday. Maybe it is a site you visit every day, or every site at once.",
      },
      {
        type: "p",
        text: "The error looks technical, but it only ever means one thing, and a quick test tells you whether the problem is the website's domain or the phone or computer you are using. This guide starts with that test, then walks through the fixes for both cases, step by step.",
      },
      {
        type: "h2",
        id: "what-does-dns-probe-finished-nxdomain-mean",
        text: "What does DNS_PROBE_FINISHED_NXDOMAIN mean?",
      },
      {
        type: "p",
        text: "DNS_PROBE_FINISHED_NXDOMAIN means your browser asked DNS, the internet's address book, where a domain lives and got no usable answer: as far as it could tell, that name does not exist. Either the domain really is not set up (or has stopped working), or the DNS your device uses is giving a wrong answer.",
      },
      {
        type: "p",
        text: "The code reads in three parts. **DNS_PROBE** is Chrome running a small test after the page failed. **FINISHED** means the test completed. **NXDOMAIN** is short for \"non-existent domain\", the DNS reply for a name that is not there. Chrome checks that your DNS can find other, well-known names; if it can, it blames this one domain and shows this code. If you want the background on how DNS turns a name into a server address, our guide to [DNS records](/blog/dns-records-explained) explains it in plain words.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "First check the spelling. Then open the address on your phone **with Wi-Fi off**. If it fails there too, the problem is the domain: look it up in a [DNS checker](/dns-propagation-checker), then check that it has not expired or been suspended, that its **nameservers** are right, and that it has an **A record** for the address you typed (including `www`). If it works on mobile data, the problem is your device or network: clear Chrome's DNS at `chrome://net-internals/#dns`, flush your computer's DNS cache, turn off your VPN, restart the router, or switch your DNS to `1.1.1.1` or `8.8.8.8`.",
      },
      { type: "h2", id: "what-it-looks-like", text: "What the error looks like in each browser" },
      {
        type: "p",
        text: "The same failure has different wording in different browsers. All of these mean the domain name could not be turned into an address:",
      },
      {
        type: "table",
        head: ["Browser", "What you see"],
        rows: [
          ["Chrome (computer and Android)", "\"This site can't be reached\", \"Check if there is a typo in …\", and the code `DNS_PROBE_FINISHED_NXDOMAIN`"],
          ["Microsoft Edge", "A similar \"can't reach this page\" message with the same `DNS_PROBE_FINISHED_NXDOMAIN` code"],
          ["Firefox", "\"Hmm. We're having trouble finding that site.\""],
          ["Safari (Mac and iPhone)", "\"Safari Can't Find the Server\""],
          ["Command line (`nslookup`)", "`server can't find yourbrand.com: NXDOMAIN`"],
        ],
      },
      { type: "h2", id: "quick-test", text: "The 2-minute test: is it the website or your device?" },
      {
        type: "p",
        text: "Before you change any setting, find out which side the problem is on. The fixes are completely different, and changing your computer's DNS will not help a domain that is switched off.",
      },
      {
        type: "ol",
        items: [
          "**Read the address letter by letter.** A missing letter, `.con` instead of `.com`, or a wrong extension (`.co` instead of `.com`) is the most common cause of all. Chrome's own hint, \"Check if there is a typo\", is there for a reason.",
          "**Open another site you know works,** such as google.com. If every site fails, your device or network is the problem, not the website. Skip to the section on fixing it on your device, below.",
          "**Open the address on your phone with Wi-Fi turned off,** so it uses mobile data. That puts you on a different network with different DNS.",
          "**Look the domain up in a DNS checker.** Type it into our free [DNS propagation checker](/dns-propagation-checker). It asks DNS servers around the world, so it does not depend on your computer. It also tells you when a domain is not registered, is registered but not live, or has nameservers that do not answer.",
        ],
      },
      {
        type: "table",
        head: ["What you found", "What it means", "Go to"],
        rows: [
          ["Fails on your phone's mobile data and the DNS checker cannot find it", "The domain itself has a DNS problem. Every visitor sees the error.", "\"If it is your own website\", below"],
          ["The DNS checker finds it, but only some servers have the new address", "You changed DNS recently and the change is still spreading.", "Cause 6, below"],
          ["Works on mobile data and in the checker, fails on your computer or Wi-Fi", "Your device, browser, router or VPN has a bad or old answer.", "\"Fix it on your device\", below"],
          ["Every site fails on one device", "That device cannot reach DNS at all.", "\"Fix it on your device\", below"],
          ["Only one or two sites fail, everywhere you try", "Those sites have a domain problem. If they are not yours, only their owners can fix it.", "Wait, or let the owner know"],
        ],
      },
      {
        type: "p",
        text: "If you are not sure whether your site is down for everyone or only for you, our guide on [how to tell if your website is down](/blog/is-my-website-down) covers the other errors you might see along the way.",
      },
      { type: "h2", id: "your-website", text: "If it is your own website: find the cause" },
      {
        type: "p",
        text: "When your own domain shows DNS_PROBE_FINISHED_NXDOMAIN for everyone, the website files and hosting are usually fine. What is broken is the signpost that sends visitors to them. These are the causes, in the order worth checking:",
      },
      {
        type: "table",
        head: ["Clue", "Most likely cause"],
        rows: [
          ["You registered the domain in the last hour or so", "Cause 1: the domain is not live yet"],
          ["You changed nameservers, or moved to a new host", "Cause 2 (wrong nameservers) or Cause 5 (DNS left behind at the old host)"],
          ["It worked for months, then suddenly stopped", "Cause 3: expired, suspended or unverified domain"],
          ["The bare domain works but `www` or a subdomain does not, or the other way round", "Cause 4: a missing or mistyped record"],
          ["You changed a record in the last day or two and it works for some people", "Cause 6: DNS is still updating"],
          ["The address loads, then jumps to a different address that fails", "Cause 7: WordPress points to the wrong address"],
        ],
      },
      { type: "h3", text: "Cause 1: The domain is brand new and not live yet" },
      {
        type: "p",
        text: "A newly registered domain has to be published by the registry before anyone can find it. That usually takes a few minutes, sometimes a few hours. Until then, our DNS checker reports the domain as registered but not live yet. Give it time, then test again on mobile data. If a day has passed, look at the nameservers (Cause 2): a new domain with no nameservers, or nameservers that do not know about it, never goes live.",
      },
      { type: "h3", text: "Cause 2: The nameservers are wrong, misspelled or missing" },
      {
        type: "p",
        text: "Nameservers tell the world which company holds your domain's DNS records. If they point to a company that has no records for your domain, or contain a typo such as `ns1.serverly.com`, every lookup ends in nothing. Our guide to [nameservers](/blog/nameservers-explained) explains how they work.",
      },
      {
        type: "ol",
        items: [
          "Find out where the domain is registered. If you are not sure, our guide on [where your domain is registered](/blog/where-is-my-domain-registered) shows how, or look it up in our [WHOIS lookup](/whois-lookup).",
          "Log in at that registrar and open the domain's **Nameservers** (sometimes called DNS or DNS management) setting.",
          "Compare them with the nameservers your hosting company gave you, character by character. Remove any old extra entries.",
          "Save, then check again in the [DNS propagation checker](/dns-propagation-checker) with the record type set to **NS**.",
        ],
      },
      {
        type: "p",
        text: "The step-by-step version is in our [change nameservers tutorial](/tutorials/change-nameservers).",
      },
      { type: "h3", text: "Cause 3: The domain expired, was suspended, or its email was never verified" },
      {
        type: "p",
        text: "A domain that stops working all at once, after months of being fine, has very often lapsed or been put on hold. Some registrars send an expired domain to a parking page; others take it out of DNS completely, and that is when visitors get DNS_PROBE_FINISHED_NXDOMAIN. Email at the domain usually stops on the same day.",
      },
      {
        type: "ul",
        items: [
          "**Expired.** Look up the expiry date in our [WHOIS lookup](/whois-lookup) or in your registrar account. If it has passed, renew it straight away; our guide on [what happens when a domain expires](/blog/what-happens-when-a-domain-expires) explains the grace and redemption periods.",
          "**Registrant email not verified.** After you register a domain, or change the owner's name or email, the registrar sends a verification email. If nobody clicks the link in time, the domain can be suspended even though it is paid for. Search your inbox and spam for the message, or ask the registrar to resend it. A status such as `clientHold` or `serverHold` in the WHOIS result means the domain is on hold and will not resolve until the hold is lifted.",
          "**Suspended for another reason.** Unpaid invoices, a disputed payment or an abuse report can also put a domain on hold. Your registrar's support can tell you why and what they need.",
        ],
      },
      {
        type: "p",
        text: "To make sure this never happens again, turn on auto-renew and keep the registrant email one you actually read. Our guide to [keeping control of your domain](/blog/keep-control-of-your-domain) covers the rest.",
      },
      { type: "h3", text: "Cause 4: A missing or mistyped A record, or no record for www" },
      {
        type: "p",
        text: "Even with the right nameservers, the domain needs records that say where the website is. An **A record** links a name to your server's IP address. If it is missing, or the name has a typo, that exact name does not exist. The classic version: `yourbrand.com` works, but `www.yourbrand.com` gives DNS_PROBE_FINISHED_NXDOMAIN, because nobody created a record for `www`. The same applies to a subdomain such as `shop.yourbrand.com`.",
      },
      {
        type: "ol",
        items: [
          "Open the DNS settings where your domain's records live. If that is cPanel, go to **Domains → Zone Editor** and click **Manage** next to the domain.",
          "Check there is an **A** record for the domain itself (shown as `@` or `yourbrand.com.`) with your server's IP address.",
          "Check there is a record for `www`: either a **CNAME** pointing at `yourbrand.com.` or an **A** record with the same IP.",
          "For a subdomain, check it has its own A or CNAME record, spelled exactly as you type it in the browser.",
        ],
      },
      {
        type: "p",
        text: "Our tutorial on [adding an A or CNAME record](/tutorials/add-a-or-cname-record) shows each step, and [set up a subdomain](/tutorials/set-up-subdomain) covers the subdomain case.",
      },
      { type: "h3", text: "Cause 5: You moved hosts and the DNS stayed behind" },
      {
        type: "p",
        text: "Many website moves break here. Your domain's nameservers still point at the old hosting company, and when you cancel that account, the old company deletes your DNS zone. The nameservers are now answering for a domain they no longer have, so it vanishes. The fix is to point the domain at the new host: either change the nameservers to the new host's, or, if you keep DNS somewhere else, recreate the records there. Our guides to [connecting a domain to a website](/blog/connect-domain-to-website) and [moving a website without downtime](/blog/move-a-website-without-downtime) show the safe order: set up DNS at the new host first, cancel the old one last.",
      },
      {
        type: "callout",
        title: "Do not forget your email records",
        text: "When you recreate a DNS zone, copy the MX, SPF, DKIM and other TXT records too, not just the A record. Otherwise the website comes back but email to your domain keeps failing.",
      },
      { type: "h3", text: "Cause 6: DNS is still updating after a change" },
      {
        type: "p",
        text: "After you change nameservers or records, DNS servers around the world keep the old answer until it expires. During that time, some visitors (and maybe you) still get the old answer, which can be \"this name does not exist\" if you looked it up before the records were created. Record changes usually spread within minutes to a few hours; nameserver changes can take up to 48 hours. The [DNS propagation checker](/dns-propagation-checker) shows how many servers have the new answer. Our guide to [DNS propagation](/blog/dns-propagation-explained) explains why it takes time and how to make the next change faster.",
      },
      {
        type: "p",
        text: "Tip: avoid opening a new domain in your browser before its DNS is set up. A \"does not exist\" answer is remembered too, so testing too early can make your own computer show the error for longer than everyone else. Clearing your DNS cache (below) fixes that.",
      },
      { type: "h3", text: "Cause 7: WordPress sends visitors to an address that does not exist" },
      {
        type: "p",
        text: "If the address starts to load and then jumps to another one that fails, WordPress is redirecting to its saved **Site Address**. That happens when the site was built on a temporary address, an old domain, or the `www` version of a domain with no `www` record. WordPress sends every visitor there, and that name does not resolve.",
      },
      {
        type: "ul",
        items: [
          "If you can still log in, go to **Settings → General** and make **WordPress Address (URL)** and **Site Address (URL)** your real domain.",
          "If you cannot reach the dashboard, set the two addresses in `wp-config.php` or in the database. Our [change WordPress site URL tutorial](/tutorials/change-wordpress-site-url) shows both ways.",
          "Or keep the address and fix DNS instead: add the missing `www` record from Cause 4.",
        ],
      },
      { type: "h2", id: "check-dns-yourself", text: "How to check a domain's DNS yourself" },
      {
        type: "p",
        text: "The [DNS propagation checker](/dns-propagation-checker) is the easiest way. If you prefer the command line, `nslookup` works on Windows, Mac and Linux. Open Command Prompt (Windows) or Terminal (Mac) and type:",
      },
      {
        type: "code",
        lang: "bash",
        code: "nslookup yourbrand.com\nnslookup www.yourbrand.com\n\n# Ask Cloudflare's DNS directly, bypassing your own network's DNS\nnslookup yourbrand.com 1.1.1.1",
      },
      {
        type: "p",
        text: "If you get an IP address back, the name works. If you get `server can't find yourbrand.com: NXDOMAIN`, that DNS server says the name does not exist. If it fails with your own DNS but works with `1.1.1.1`, the problem is your network's DNS, not the domain.",
      },
      { type: "h2", id: "fix-your-device", text: "If it is your device: how to fix DNS_PROBE_FINISHED_NXDOMAIN" },
      {
        type: "p",
        text: "If the site works on mobile data and in the DNS checker, the domain is fine and your device or network has an old or wrong answer. Work through these in order and reload the page after each one. Most people are fixed by step 3 or 4.",
      },
      {
        type: "ol",
        items: [
          "**Check the address again,** and try it with and without `www`.",
          "**Restart your router** (unplug it for 30 seconds) and the device. Home routers often answer DNS for the whole house and can get stuck.",
          "**Clear Chrome's DNS cache.** Type `chrome://net-internals/#dns` in the address bar and click **Clear host cache**. Then open `chrome://net-internals/#sockets` and click **Flush socket pools**.",
          "**Flush your computer's DNS cache** with the commands below.",
          "**Turn off your VPN, proxy or ad-blocking DNS app** for a moment and test again (see the VPN section below).",
          "**Switch to a public DNS service** such as Cloudflare (`1.1.1.1` and `1.0.0.1`) or Google (`8.8.8.8` and `8.8.4.4`). Both are free.",
          "**Check Chrome's secure DNS setting.** In Chrome, open **Settings → Privacy and security → Security** and look at **Use secure DNS**. If a custom provider is chosen there, try switching it to your current service provider, or to a well-known one, and test again.",
        ],
      },
      { type: "h3", text: "On Windows" },
      {
        type: "p",
        text: "Open **Command Prompt** (search for \"cmd\") and run these one at a time:",
      },
      {
        type: "code",
        lang: "bash",
        code: "ipconfig /flushdns\nipconfig /release\nipconfig /renew",
      },
      {
        type: "p",
        text: "To change DNS on Windows 11: **Settings → Network & internet**, choose **Wi-Fi** or **Ethernet**, open your connection's **Hardware properties**, click **Edit** next to **DNS server assignment**, choose **Manual**, turn on **IPv4** and enter `1.1.1.1` and `1.0.0.1` (or `8.8.8.8` and `8.8.4.4`). Labels can differ slightly between Windows versions.",
      },
      { type: "h3", text: "On a Mac" },
      {
        type: "p",
        text: "Open **Terminal** and run this, then type your Mac's password when asked (nothing appears as you type it):",
      },
      {
        type: "code",
        lang: "bash",
        code: "sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder",
      },
      {
        type: "p",
        text: "To change DNS on a Mac: open **System Settings → Wi-Fi**, click **Details** next to the network you are on, choose **DNS**, click **+** and add `1.1.1.1` and `1.0.0.1`, then click **OK**.",
      },
      { type: "h3", text: "On Android (phone or tablet)" },
      {
        type: "ul",
        items: [
          "**Toggle airplane mode on and off.** It resets the connection and its DNS. If it fails only on Wi-Fi, try mobile data, and the other way round.",
          "**Clear Chrome's DNS:** the same `chrome://net-internals/#dns` page and **Clear host cache** button work in Chrome on Android.",
          "**Check Private DNS.** Android has a setting called **Private DNS** with three choices: **Off**, **Automatic** and **Private DNS provider hostname**. It is usually under **Settings → Network & internet**; on Samsung phones it is under **Connections → More connection settings**. A provider hostname that is mistyped or blocks sites causes exactly this error. Set it to **Automatic** to test, or enter `one.one.one.one` (Cloudflare) or `dns.google` (Google).",
          "**Clear Chrome's data** as a last step: **Settings → Apps → Chrome → Storage → Clear cache**.",
        ],
      },
      { type: "h3", text: "On iPhone or iPad" },
      {
        type: "p",
        text: "Safari shows \"Safari Can't Find the Server\" for the same problem. Toggle airplane mode, or restart the phone, to clear its DNS. To change DNS for a Wi-Fi network, go to **Settings → Wi-Fi**, tap the **i** next to your network, tap **Configure DNS**, choose **Manual** and add `1.1.1.1`. Also check for a VPN or DNS profile under **Settings → General → VPN & Device Management**.",
      },
      { type: "h2", id: "vpn", text: "DNS_PROBE_FINISHED_NXDOMAIN with a VPN" },
      {
        type: "p",
        text: "While a VPN is on, your device usually stops using your normal DNS and uses the VPN's instead. If the VPN's DNS server is slow, down, or blocks the site, you get DNS_PROBE_FINISHED_NXDOMAIN even though the site works for everyone else. Turn the VPN off and reload. If that fixes it, switch to another VPN server or location, or look in the VPN app for a DNS or \"block ads and trackers\" option and turn it off. Work VPNs are a special case: company-internal addresses often only resolve while the work VPN is connected, so for those, the error means the VPN is off, not on.",
      },
      { type: "h2", id: "certain-websites", text: "Why only certain websites show it" },
      {
        type: "p",
        text: "If most sites load and a few always fail, one of these is usually the reason:",
      },
      {
        type: "ul",
        items: [
          "**The site's own domain is broken.** If it also fails on mobile data and in the DNS checker, the problem is on their side. Only the owner can fix it.",
          "**A DNS filter is blocking it.** Ad blockers that work through DNS, parental controls, router security features, antivirus web protection and some public Wi-Fi networks block names by pretending they do not exist. Try another network to confirm.",
          "**An old cached answer.** A site that moved or changed DNS recently may be stuck in your cache. Clear Chrome's host cache and flush your DNS.",
          "**A wrong line in your hosts file.** Rare, but an old entry in the `hosts` file (used by developers to test sites) overrides DNS for that one name on that one computer.",
        ],
      },
      { type: "h2", id: "keeps-happening", text: "Why does DNS_PROBE_FINISHED_NXDOMAIN keep happening?" },
      {
        type: "p",
        text: "If the error comes and goes on many sites, the DNS server your devices use is unreliable. Usually that is the router or your internet provider's DNS. Setting DNS to `1.1.1.1` or `8.8.8.8` on the device, or better, in the router's settings so every device gets it, usually ends it. If it keeps happening on one device only, look for a VPN, security app or browser extension that filters web traffic, and test with it switched off.",
      },
      {
        type: "p",
        text: "If it keeps happening on your own website, for visitors too, look at the domain: an expiry date that is close, a registrar hold, or a record that was set up for only `www` or only the bare domain. And if it happens on **all devices on all networks for every site**, that is not this error's usual cause: check that the internet connection itself works.",
      },
      {
        type: "h2",
        id: "similar-errors",
        text: "DNS_PROBE_FINISHED_NXDOMAIN vs ERR_NAME_NOT_RESOLVED, DNS_PROBE_POSSIBLE and DNS_PROBE_STARTED",
      },
      {
        type: "p",
        text: "Chrome has several names for \"I could not look up this domain\". The difference is how far its own test got:",
      },
      {
        type: "table",
        head: ["Code", "What it usually means", "First thing to try"],
        rows: [
          ["`DNS_PROBE_FINISHED_NXDOMAIN`", "Your DNS works, but it says this one name does not exist", "Check the spelling, then the 2-minute test above"],
          ["`ERR_NAME_NOT_RESOLVED`", "The name could not be looked up. Chrome shows this when its extra test did not run or did not narrow it down", "The same steps as this guide"],
          ["`DNS_PROBE_FINISHED_NO_INTERNET`", "Chrome's test could not reach any DNS at all", "Check the Wi-Fi or cable connection, restart the router"],
          ["`DNS_PROBE_FINISHED_BAD_CONFIG`", "Your device's DNS settings look wrong", "Set DNS back to automatic, or to `1.1.1.1` / `8.8.8.8`"],
          ["`DNS_PROBE_POSSIBLE`", "Chrome thinks DNS may be the problem but could not finish its test, often because a firewall, antivirus or proxy got in the way", "Pause security software and proxies, flush DNS"],
          ["`DNS_PROBE_STARTED`", "The test was still running when the error page appeared, usually a connection that dropped", "Reload after a few seconds, then restart the router"],
        ],
      },
      { type: "h2", id: "seo", text: "Does DNS_PROBE_FINISHED_NXDOMAIN hurt my website's SEO?" },
      {
        type: "p",
        text: "If visitors see it, Google's crawler sees it too: when Google cannot look up your domain, it cannot visit any page. A problem fixed within hours usually leaves no mark, because Google retries later. A domain that stays unreachable for days can start losing pages from search results until it works again. After a longer outage, open Google Search Console, use **URL Inspection → Request indexing** on your main pages, and watch the **Pages** report. Our guide on [why a website is not showing on Google](/blog/website-not-showing-on-google) covers the rest.",
      },
      { type: "h2", id: "prevent", text: "How to keep your own domain from disappearing" },
      {
        type: "ul",
        items: [
          "**Turn on auto-renew** for every domain you use, and keep a working card on file.",
          "**Use a registrant email you read,** and act on verification emails as soon as they arrive.",
          "**When you move hosts, set up DNS at the new host before you cancel the old one,** and write down every record (including email records) before you change anything. The [point your domain tutorial](/tutorials/point-your-domain) follows this order.",
          "**Create both the bare domain and `www`,** and test both after any change.",
          "**Test changes on mobile data** and in the [DNS propagation checker](/dns-propagation-checker), not only on your own computer.",
        ],
      },
      { type: "h2", id: "serverlys", text: "Fixing DNS_PROBE_FINISHED_NXDOMAIN on Serverlys" },
      {
        type: "p",
        text: "If your domain should point at Serverlys hosting, it needs either our nameservers, `ns1.serverlys.com` and `ns2.serverlys.com`, or an A record with your server's IP address, which is in your welcome email and in cPanel. Once it uses our nameservers, you manage its records in cPanel under **Domains → Zone Editor**, where you can check that the domain and `www` both have records. Our tutorial on [pointing your domain at Serverlys](/tutorials/point-your-domain) walks through both methods.",
      },
      {
        type: "p",
        text: "If your domain is registered with Serverlys, sign in at serverlys.com and open **Domains → Domain portfolio** to see its expiry date, auto-renew setting and nameservers. If it still shows DNS_PROBE_FINISHED_NXDOMAIN after you have checked all of this, open a ticket from your client area with the domain name and when it stopped working, and our support team will look up what DNS is returning and why. You can also [register a domain](/domain-name) or [transfer one in](/transfer-domain) to keep your domain, DNS and hosting in one place.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is DNS_PROBE_FINISHED_NXDOMAIN a virus?" },
      {
        type: "p",
        text: "No. It is a normal Chrome error that means a domain name could not be found. It does not mean your device is infected. In rare cases, security software or malware that changes DNS settings can cause it, which is why checking your DNS settings and pausing security apps is part of the fix.",
      },
      { type: "h3", text: "Why does a site work on my phone but not on my computer?" },
      {
        type: "p",
        text: "Your phone on mobile data uses your carrier's DNS; your computer uses your router's or your own settings. If the site works on the phone, the domain is fine and your computer has an old or wrong answer. Clear Chrome's host cache, flush the DNS cache, and if needed switch the computer's DNS to `1.1.1.1`.",
      },
      { type: "h3", text: "How long does DNS_PROBE_FINISHED_NXDOMAIN last after I fix my domain?" },
      {
        type: "p",
        text: "Usually minutes to a few hours, depending on how long DNS servers remember the old answer. Nameserver changes can take up to 48 hours to reach everyone. Your own computer may remember the \"does not exist\" answer longer, so clear its DNS cache once the DNS checker shows the domain working.",
      },
      { type: "h3", text: "My domain is new. Why does it show DNS_PROBE_FINISHED_NXDOMAIN?" },
      {
        type: "p",
        text: "Either the registry has not published it yet (wait a few minutes to a few hours), or it has no nameservers or records pointing at a website. A domain on its own does not show anything: it has to be connected to hosting. Our guide to [connecting a domain to a website](/blog/connect-domain-to-website) shows how.",
      },
      { type: "h3", text: "Is it the same error on Mac, Windows and Android?" },
      {
        type: "p",
        text: "Yes. Chrome shows the same code on every system, because the cause is the same: the name could not be looked up. Only the steps to clear the DNS cache and change DNS servers differ, and they are listed for each system above.",
      },
    ],
  },
];
