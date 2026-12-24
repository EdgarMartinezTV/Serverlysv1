/**
 * One article published 2026-12-11 (Getting started).
 *
 *   · this-site-cant-be-reached
 *                         "this site can't be reached", "this site can't be
 *                         reached error", "... meaning", "... chrome",
 *                         "... android", "... refused to connect"
 *                         (ERR_CONNECTION_REFUSED, "(-102)"), "... the
 *                         connection was reset" (ERR_CONNECTION_RESET),
 *                         "err_connection_timed_out" / ERR_TIMED_OUT,
 *                         "... unexpectedly closed the connection"
 *                         (ERR_CONNECTION_CLOSED), ERR_EMPTY_RESPONSE,
 *                         ERR_ADDRESS_UNREACHABLE, "site can't be reached but
 *                         i have internet", "check proxy and firewall",
 *                         "err_quic_protocol_error". Leads with a code →
 *                         meaning → whose problem table, then visitor fixes,
 *                         then a section for owners whose own site shows it.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences.
 *
 * Linked, not repeated: dns-probe-finished-nxdomain (written in parallel,
 * gets one table row only), is-my-website-down (down for everyone or just
 * you), website-not-secure-warning (certificate errors), the 403 / 500 / 503
 * posts (HTTP errors, where the server did answer), too-many-redirects-error,
 * http3-quic-guide (what QUIC is), dns-propagation-explained,
 * what-happens-when-a-domain-expires, move-a-website-without-downtime.
 *
 * Error texts and net error numbers are Chrome's stock wording (net_error_list:
 * -7, -100, -101, -102, -105, -109, -118, -324, -356). chrome://net-internals
 * "Clear host cache" / "Flush socket pools" and the "Experimental QUIC
 * protocol" flag are real labels. Serverlys facts used: cPanel (Jupiter) and
 * free AutoSSL, both verified earlier. The server firewall product is NOT
 * named for Serverlys: login-failure IP blocks are described conditionally
 * ("many cPanel servers run a firewall such as CSF"). No invented stats, no
 * competitor, no price.
 */
import type { Article } from "./types";

export const batch20261211Reached: readonly Article[] = [
  {
    slug: "this-site-cant-be-reached",
    title: "This site can't be reached: what each error code means and how to fix it",
    seoTitle: "This site can't be reached: every error code, fixed",
    description:
      "What Chrome's \"This site can't be reached\" means for each code (refused, reset, timed out, closed, empty response), whose problem it is, and how to fix it.",
    category: "Getting started",
    published: "2026-12-11",
    body: [
      {
        type: "p",
        text: "You type in an address and, instead of the website, Chrome shows a grey page with a little sad-face icon: **\"This site can't be reached\"**. Under it there is a short line, such as \"yourbrand.com refused to connect\" or \"took too long to respond\", a list of things to try, and a code in capital letters like `ERR_CONNECTION_REFUSED` or `ERR_CONNECTION_TIMED_OUT`. On Android, it looks the same, just smaller.",
      },
      {
        type: "p",
        text: "That small code is the most useful thing on the page. It tells you what went wrong and, most of the time, whether the fix is on your side (your Wi-Fi, your browser, your computer) or on the website's side (its server, its domain, its firewall). This guide goes through every code, then the fixes for visitors, then a section for website owners whose own site shows the error.",
      },
      {
        type: "h2",
        id: "what-does-this-site-cant-be-reached-mean",
        text: "What does \"This site can't be reached\" mean?",
      },
      {
        type: "p",
        text: "\"This site can't be reached\" means your browser could not open a connection to the website's server at all, so no page was ever sent back. The code underneath says at which step it failed: finding the server's address, reaching it, or keeping the connection open.",
      },
      {
        type: "p",
        text: "That makes it different from errors like [403 Forbidden](/blog/403-forbidden-error), [500 Internal Server Error](/blog/500-internal-server-error) or [503 Service Unavailable](/blog/503-service-unavailable-error). With those, the server did answer; it just answered with a problem. With \"This site can't be reached\", nothing answered.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Read the code under the message and find it in the table below. Then test the same site on your phone with Wi-Fi off. **If it opens there**, the problem is on your side: restart the router, turn off any VPN or proxy, clear Chrome's cache, and flush your DNS. **If it fails there too**, the problem is the website's: wait and try later, or, if it is your site, check the server, the domain's A record, the firewall and SSL, then send your host the exact error code and your IP address.",
      },
      { type: "h2", id: "error-codes", text: "Every \"This site can't be reached\" error code, explained" },
      {
        type: "p",
        text: "Find the code from your screen in the first column. \"Whose problem\" is the usual answer, not a promise: the phone test in the next section tells you for sure.",
      },
      {
        type: "table",
        head: ["Code (and the line Chrome shows)", "What it means", "Whose problem it usually is"],
        rows: [
          ["`ERR_CONNECTION_REFUSED` (-102): \"refused to connect\"", "The server's address answered, but nothing there accepted the connection", "Usually the website's: the web server is stopped, or the domain points to a server that no longer hosts it. Sometimes yours: a proxy, VPN or security app"],
          ["`ERR_CONNECTION_TIMED_OUT` (-118) or `ERR_TIMED_OUT` (-7): \"took too long to respond\"", "Chrome waited and got no answer at all", "Either. The server is down or overloaded, a firewall is silently blocking you, or your own network is dropping the traffic"],
          ["`ERR_CONNECTION_RESET` (-101): \"The connection was reset\"", "The connection started, then something cut it off", "Often yours: a firewall, antivirus, VPN or work network. Sometimes the server's firewall"],
          ["`ERR_CONNECTION_CLOSED` (-100): \"unexpectedly closed the connection\"", "The server closed the connection before sending anything", "Either. A server or proxy problem, or something on your network interfering"],
          ["`ERR_EMPTY_RESPONSE` (-324): \"This page isn't working · didn't send any data\"", "The connection worked but the server sent back nothing", "Usually the website's: a crashed or overloaded server process. Sometimes an antivirus or proxy in between"],
          ["`ERR_ADDRESS_UNREACHABLE` (-109): \"is unreachable\"", "Your device has no route to that address", "Usually yours: often a local address (like a router page) or a network you are not on, or a VPN that changes your routes"],
          ["`ERR_QUIC_PROTOCOL_ERROR` (-356)", "The fast QUIC (HTTP/3) connection failed partway", "Usually yours: a firewall, antivirus or network that blocks QUIC. Sometimes the website's server or CDN"],
          ["`ERR_NAME_NOT_RESOLVED` (-105) or `DNS_PROBE_FINISHED_NXDOMAIN`: \"server IP address could not be found\"", "The domain name could not be turned into an address", "Either: a typo, an expired domain, or DNS trouble. Full guide: [DNS_PROBE_FINISHED_NXDOMAIN](/blog/dns-probe-finished-nxdomain)"],
          ["`ERR_INTERNET_DISCONNECTED` (-106)", "Your device is offline", "Yours: reconnect to Wi-Fi or mobile data"],
          ["`ERR_NETWORK_CHANGED` (-21)", "Your network switched while the page loaded", "Yours, and usually harmless: reload"],
        ],
      },
      {
        type: "p",
        text: "If you see the code with a minus number, like `net::ERR_CONNECTION_REFUSED (-102)`, it is the same error. Some apps and Android screens show the number; Chrome's own page usually does not. The number is simply Chrome's internal ID for that code.",
      },
      {
        type: "p",
        text: "Seeing \"Your connection is not private\" instead? That is a certificate problem, not a connection problem, and our guide to the [Not secure warning](/blog/website-not-secure-warning) covers it. \"Redirected you too many times\" is its own fix too: see [too many redirects](/blog/too-many-redirects-error).",
      },
      { type: "h2", id: "whose-problem", text: "Step 1: Find out if it's you or the website" },
      {
        type: "p",
        text: "Before you change any setting, spend one minute on this. It saves you from fixing a computer that is not broken.",
      },
      {
        type: "ol",
        items: [
          "**Open the same address on your phone with Wi-Fi turned off,** so it uses mobile data. That is a different network, a different device and a different browser cache.",
          "**Open one big site you know works,** such as a search engine. If that fails too, your internet is the problem, not the website.",
          "**Try the site in a private (Incognito) window.** It skips extensions and most cached data.",
          "**Use an outside checker** (search for \"is it down for everyone\") to see whether the site loads from somewhere else. Our guide on [how to tell if a website is down](/blog/is-my-website-down) walks through this.",
        ],
      },
      {
        type: "table",
        head: ["Result", "What it tells you", "Go to"],
        rows: [
          ["Fails on your computer, works on your phone's data", "The problem is your computer or your network", "Step 2: Fixes for visitors"],
          ["Fails on both, fails on outside checkers", "The website is down for everyone", "Wait and try later, or, if it is your site, Step 3"],
          ["Fails for you and your office, works for everyone else", "Your network, or the site's firewall has blocked your IP address", "Step 2, then \"Your IP is blocked\" in Step 3"],
        ],
      },
      { type: "h2", id: "visitor-fixes", text: "Step 2: Fixes when the problem is on your side" },
      {
        type: "p",
        text: "These are the fixes for \"site can't be reached but I have internet\": other sites open, this one does not. Try them in order and reload after each one. Most people are done by number four.",
      },
      { type: "h3", text: "1. Check the address and reload" },
      {
        type: "p",
        text: "Look for a typo, a missing letter or the wrong ending (`.co` instead of `.com`). Then reload the page with **Ctrl + Shift + R** on Windows or **Cmd + Shift + R** on a Mac. If you got there from a bookmark, type the address in by hand: old bookmarks sometimes point to an `http://` or `www` version that no longer exists.",
      },
      { type: "h3", text: "2. Restart your router and your device" },
      {
        type: "p",
        text: "Unplug the router for 30 seconds, plug it back in, and wait until the lights settle. Restart your computer or phone too. This clears stuck connections and gets you a fresh address from your internet provider, which fixes many timeouts and resets.",
      },
      { type: "h3", text: "3. Turn off VPN, proxy and \"secure browsing\" apps" },
      {
        type: "p",
        text: "Chrome's error page suggests **\"Checking the proxy and the firewall\"** for a reason: a VPN, a proxy or a security app sitting between you and the internet is the most common cause of refused, reset and closed connections on a single computer.",
      },
      {
        type: "ul",
        items: [
          "**VPN:** disconnect it and reload. If the site opens, the VPN's server is blocked by the website, or the VPN itself is having trouble. Try a different VPN location.",
          "**Proxy on Windows:** open **Settings → Network & internet → Proxy** and turn off any manual proxy you did not set up on purpose.",
          "**Proxy on Mac:** open **System Settings → Network**, choose your Wi-Fi or Ethernet, click **Details**, then **Proxies**, and switch off any you do not recognise.",
          "**Antivirus and firewall:** many include a \"web shield\" or HTTPS scanning that can reset connections. Pause it for a minute and reload. If the site opens, add it as an exception rather than leaving protection off.",
          "**Work or school network:** the network itself may block the site. Try from home or on mobile data.",
        ],
      },
      {
        type: "p",
        text: "Unexpected proxy settings you never made can be a sign of unwanted software. If you find one, run a full scan with your security software after you remove it.",
      },
      { type: "h3", text: "4. Clear Chrome's cache and flush DNS" },
      {
        type: "p",
        text: "Your computer remembers which server address each website lives at. If a site moved to a new server, your computer may still be knocking on the old door. Clear the memory in three places:",
      },
      {
        type: "ol",
        items: [
          "In Chrome, open **Settings → Privacy and security → Delete browsing data**, choose **Cached images and files**, and delete.",
          "Type `chrome://net-internals/#dns` in the address bar and click **Clear host cache**. Then open `chrome://net-internals/#sockets` and click **Flush socket pools**.",
          "Flush your computer's DNS with the command for your system (below), then reload the site.",
        ],
      },
      {
        type: "p",
        text: "On Windows, open **Command Prompt** as administrator and run:",
      },
      {
        type: "code",
        lang: "bash",
        code: "ipconfig /flushdns",
      },
      {
        type: "p",
        text: "On a Mac, open **Terminal** and run (it asks for your Mac password):",
      },
      {
        type: "code",
        lang: "bash",
        code: "sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder",
      },
      { type: "h3", text: "5. Try a different DNS server" },
      {
        type: "p",
        text: "Your internet provider's DNS service turns names into addresses, and sometimes it is slow or out of date. Switching your device, or your router, to a public DNS service such as Google Public DNS (`8.8.8.8`) or Cloudflare (`1.1.1.1`) often fixes sites that fail only on one network. This mostly helps with name errors; the [DNS_PROBE_FINISHED_NXDOMAIN guide](/blog/dns-probe-finished-nxdomain) has the step-by-step.",
      },
      { type: "h3", text: "6. Reset Windows networking (Windows only)" },
      {
        type: "p",
        text: "If connections keep resetting on every site, Windows' network settings may be damaged, often by an old VPN or security app. In Command Prompt as administrator, run these two commands, then restart:",
      },
      {
        type: "code",
        lang: "bash",
        code: "netsh winsock reset\nnetsh int ip reset",
      },
      { type: "h3", text: "7. Turn off extensions and try another browser" },
      {
        type: "p",
        text: "Ad blockers, privacy tools and \"VPN\" extensions can block a whole site. If Incognito worked in Step 1, open `chrome://extensions` and switch them off one at a time. If the site opens in another browser but never in Chrome, reset Chrome under **Settings → Reset settings**.",
      },
      { type: "h3", text: "Fixing ERR_QUIC_PROTOCOL_ERROR" },
      {
        type: "p",
        text: "QUIC is the newer, faster way browsers talk to servers (it is what HTTP/3 runs on; our [HTTP/3 and QUIC guide](/blog/http3-quic-guide) explains it). Some firewalls, antivirus programs and office networks do not understand it and break the connection. Turn off any VPN or HTTPS scanning first. If that does not help, type `chrome://flags` in the address bar, search for **Experimental QUIC protocol**, set it to **Disabled**, and relaunch Chrome. Chrome then uses the older connection type, which works everywhere. Set the flag back to **Default** once the network problem is solved.",
      },
      { type: "h3", text: "Fixing \"This site can't be reached\" on Android" },
      {
        type: "p",
        text: "The codes mean the same on a phone. The fixes just live in different menus (names vary a little between phone makers):",
      },
      {
        type: "ul",
        items: [
          "**Switch networks.** Toggle between Wi-Fi and mobile data, or turn **Airplane mode** on and off to reconnect.",
          "**Check Private DNS.** In **Settings → Network & internet** (on some phones under **Connections → More connection settings**), find **Private DNS**. If it is set to a provider name you do not recognise or no longer use, set it to **Automatic** and try again.",
          "**Turn off VPN and data saver apps,** including ones built into some security apps.",
          "**Clear Chrome's cache.** Open **Settings → Apps → Chrome → Storage**, tap **Clear cache** (not \"Clear storage\", which signs you out).",
          "**Update Chrome** from the Play Store and restart the phone.",
        ],
      },
      { type: "h2", id: "website-owners", text: "Step 3: When it's your own website that can't be reached" },
      {
        type: "p",
        text: "If your site fails from your phone's mobile data and from outside checkers, it is not your computer. The cause is somewhere between the domain and the server. Work through these in order; the error code tells you which one to start with.",
      },
      {
        type: "table",
        head: ["Code on your own site", "Check first"],
        rows: [
          ["`ERR_CONNECTION_REFUSED`", "Wrong A record (old server), web server stopped, or HTTPS not set up"],
          ["`ERR_CONNECTION_TIMED_OUT`", "Your IP blocked by the server firewall, server down, or wrong A record"],
          ["`ERR_CONNECTION_RESET` / `CLOSED`", "Server firewall, a CDN or proxy in front of the site, or SSL setup"],
          ["`ERR_EMPTY_RESPONSE`", "Overloaded or crashed web server or PHP process: ask your host"],
          ["`DNS_PROBE_FINISHED_NXDOMAIN`", "Expired domain or missing DNS records: see the [NXDOMAIN guide](/blog/dns-probe-finished-nxdomain)"],
        ],
      },
      { type: "h3", text: "Your domain points to the wrong server" },
      {
        type: "p",
        text: "This is the most common cause after a move to new hosting. The domain's **A record** is the line in DNS that says \"this website lives at this IP address\". If it still points to your old host, and the old account has been closed, visitors are sent to a server that refuses or ignores them.",
      },
      {
        type: "ol",
        items: [
          "Find your hosting server's IP address. In cPanel (Jupiter theme), it is listed in the **General Information** panel on the right of the home screen. Our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where to start.",
          "Look up which IP your domain points to right now with our free [DNS propagation checker](/dns-propagation-checker), choosing record type **A**.",
          "If the two do not match, update the A record where your DNS is managed (your registrar, your host, or Cloudflare). Our tutorial on [adding an A or CNAME record](/tutorials/add-a-or-cname-record) shows how.",
          "Give it time. Changes usually show within an hour but can take longer while old answers expire; [DNS propagation explained](/blog/dns-propagation-explained) says why.",
        ],
      },
      {
        type: "p",
        text: "Planning a move? Our guide to [moving a website without downtime](/blog/move-a-website-without-downtime) keeps the old site running until the new one is reachable everywhere.",
      },
      { type: "h3", text: "Your IP is blocked by the server's firewall" },
      {
        type: "p",
        text: "If the site works for everyone else (including your phone on mobile data) but times out or refuses from your office or home Wi-Fi, the server may have blocked your internet connection's IP address. Many cPanel servers run a firewall, such as CSF, that blocks an IP for a while after several failed logins. The failed logins are often not yours on purpose: a phone or Outlook still trying an old email password, an FTP program with a saved wrong password, or someone in the office mistyping the cPanel or WordPress password a few times.",
      },
      {
        type: "ol",
        items: [
          "Find your public IP address by searching \"what is my IP\" on the blocked network.",
          "Fix the cause first: update the saved email password on every phone and computer, and in your FTP program. Otherwise you will be blocked again.",
          "Ask your host to check the server firewall for your IP and remove the block. Some hosts let you do this yourself from the client area or cPanel.",
        ],
      },
      { type: "h3", text: "HTTPS is not set up (port 443 does not answer)" },
      {
        type: "p",
        text: "Websites answer on two doors: port 80 for `http://` and port 443 for `https://`. If `http://yourbrand.com` loads but `https://yourbrand.com` says refused or timed out, the HTTPS door is not answering for your domain, usually because no SSL certificate was ever installed for it, or the site was just added to the server. Install a certificate (on cPanel hosting, free AutoSSL usually does this automatically once the domain points to the server; see our [free SSL setup guide](/blog/free-ssl-setup)), and if you use Cloudflare or another CDN, check that its SSL setting matches the server. If the page loads but shows a certificate warning, that is the [Not secure warning](/blog/website-not-secure-warning) instead.",
      },
      { type: "h3", text: "The web server is down, or the host has an outage" },
      {
        type: "p",
        text: "If the A record is right, you are not blocked, and the error is the same from everywhere, the web server itself may be stopped or the whole server unreachable. On shared hosting, you cannot restart it yourself; on [managed hosting](/managed-hosting), a service that dies is restarted and investigated for you. Check your host's status page or announcements, then contact support. If you run your own VPS, log in by SSH and check that the web server is running and that the server's firewall allows ports 80 and 443.",
      },
      { type: "h3", text: "Other causes worth a quick look" },
      {
        type: "ul",
        items: [
          "**The domain expired.** An expired domain usually gives a name error or a parking page, not a refused connection, but check the expiry date anyway: [what happens when a domain expires](/blog/what-happens-when-a-domain-expires).",
          "**The hosting account was suspended,** for example after a missed payment. That usually shows a suspension page; see [what happens if you stop paying for web hosting](/blog/what-happens-if-you-stop-paying-for-web-hosting).",
          "**A CDN or proxy in front of the site.** With Cloudflare's proxy on, visitors see Cloudflare's own error pages rather than Chrome's, which point straight at your server.",
          "**Overload.** When a server is too busy to accept new connections, some visitors get timeouts or empty responses. If cPanel's Resource Usage shows faults, the fixes in our [503 guide](/blog/503-service-unavailable-error) apply.",
        ],
      },
      { type: "h3", text: "What to send your host" },
      {
        type: "p",
        text: "A ticket with these details can usually be answered in one reply instead of five:",
      },
      {
        type: "ul",
        items: [
          "The exact address that fails, for example `https://yourbrand.com/shop`.",
          "The exact code, for example `ERR_CONNECTION_TIMED_OUT`, and whether `http://` behaves differently.",
          "When it started, and anything that changed just before (a move, a DNS change, a new password).",
          "Your public IP address, and whether the site works from mobile data.",
          "The IP address your domain points to, from the [DNS propagation checker](/dns-propagation-checker).",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Serverlys hosting runs on cPanel with the Jupiter theme, so the server IP in General Information, the **Zone Editor** for DNS records and **SSL/TLS Status** for the free AutoSSL certificate are all there for you to check yourself. If your site can't be reached and the steps above do not explain why, open a ticket from your client area with the details in the list above. Our support team can check whether the server's firewall has blocked your IP, whether your domain points to the right server, and whether the site is answering on HTTPS. Moving from another host? Our [website migration service](/migrations) moves the site and handles the DNS switch, so the old and new site overlap instead of disappearing.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Why does a site say it can't be reached when I have internet?" },
      {
        type: "p",
        text: "Because your internet works, but the path to that one server does not. It is either the website (down, moved, or blocking your IP) or something on your device that affects only some sites, like a VPN, a proxy, an extension or old DNS data. Testing the site on mobile data tells you which.",
      },
      { type: "h3", text: "Is \"This site can't be reached\" a virus?" },
      {
        type: "p",
        text: "No. It is Chrome's normal message when a connection fails. The only link to malware is indirect: unwanted software sometimes adds a proxy to your computer, which then breaks connections. If you find a proxy you did not set up, remove it and run a security scan.",
      },
      { type: "h3", text: "Why does it work on my phone but not my computer?" },
      {
        type: "p",
        text: "The phone on mobile data uses a different network, DNS and browser cache. Work through Step 2 on the computer: VPN and proxy first, then Chrome's cache and DNS flush. If the phone fails on the same Wi-Fi too, the cause is the network or a firewall block on its IP address.",
      },
      { type: "h3", text: "How long does \"This site can't be reached\" last?" },
      {
        type: "p",
        text: "A short server outage or network hiccup usually clears within minutes. After a DNS change, some visitors can see the old address for a few hours. A blocked IP is often released after a set time, but it is faster to ask the host. A stopped server or a wrong A record lasts until someone fixes it.",
      },
      { type: "h3", text: "Does \"This site can't be reached\" hurt my SEO?" },
      {
        type: "p",
        text: "A few minutes does not. If Google cannot connect to your site for days, it slows its crawling and can start dropping pages until they work again. Once fixed, use **URL Inspection → Request indexing** in Search Console for your main pages; our guide on [why a website is not showing on Google](/blog/website-not-showing-on-google) covers the rest. An uptime monitor ([hosting uptime explained](/blog/hosting-uptime-explained)) tells you about an outage before Google or your customers notice.",
      },
    ],
  },
];
