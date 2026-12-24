/**
 * One article published 2026-12-24 (Getting started).
 *
 *   · err-connection-timed-out
 *                         "err_connection_timed_out", "err connection timed
 *                         out fix", "this site can't be reached took too long
 *                         to respond", "err_timed_out", "connection timed out
 *                         chrome", "site times out only on my wifi", "website
 *                         timed out but works on phone", "cpanel connection
 *                         timed out", "ip blocked by hosting firewall"
 *                         (estimated targets, volumes not verified). The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Covers what a timeout means
 *                         (no answer at all vs. refused), deciding whether it
 *                         is you or everyone, three commands that show where
 *                         the connection stops (nslookup, Test-NetConnection,
 *                         nc / curl), visitor fixes (sign-in Wi-Fi pages,
 *                         VPN/proxy, DNS flush for Windows and macOS,
 *                         browser), and owner causes: IP blocked by the
 *                         server's brute-force protection, wrong A/AAAA record
 *                         after a move, server down or overloaded, port not
 *                         open. A separate section for "the site loads but
 *                         cPanel/webmail times out".
 *
 * Linked, not repeated:
 *   - this-site-cant-be-reached (the whole family of Chrome codes, Chrome
 *     net-internals steps, Windows winsock reset, QUIC, Android)
 *   - is-my-website-down (down for everyone or just you, outside checkers)
 *   - dns-probe-finished-nxdomain (name errors, changing DNS server)
 *   - how-to-clear-your-browser-cache (per-browser cache steps)
 *   - 500-internal-server-error, 502-bad-gateway-error,
 *     503-service-unavailable-error, 508-resource-limit-is-reached (the server
 *     answered with an error, which a timeout is not)
 *   - dns-propagation-explained, move-a-website-without-downtime,
 *     hosting-uptime-explained, web-application-firewall
 *   - tutorials: log-in-to-cpanel, add-a-or-cname-record, block-an-ip-address
 *
 * External facts (checked 2026-12-24):
 *   - Chrome error definitions: CONNECTION_TIMED_OUT (-118) "A connection
 *     attempt timed out", TIMED_OUT (-7) "An operation timed out",
 *     CONNECTION_REFUSED (-102) "A connection attempt was refused" —
 *     chromium.googlesource.com/chromium/src/+/HEAD/net/base/net_error_list.h
 *   - Chrome help: check URL, connection, restart router, public Wi-Fi may
 *     need a sign-in page, Incognito, extensions, firewall/antivirus —
 *     support.google.com/chrome/answer/6098869
 *   - iptables REJECT "is used to send back an error packet in response to
 *     the matched packet: otherwise it is equivalent to DROP" —
 *     man7.org/linux/man-pages/man8/iptables-extensions.8.html
 *   - Test-NetConnection -ComputerName / -Port, TcpTestSucceeded output,
 *     -TraceRoute — learn.microsoft.com/powershell/module/nettcpip/test-netconnection
 *   - tracert: hops that don't answer show a row of asterisks; Microsoft's own
 *     example shows "Request timed out" hops before the trace completes —
 *     learn.microsoft.com/windows-server/administration/windows-commands/tracert
 *   - ipconfig /flushdns "Flushes and resets the contents of the DNS client
 *     resolver cache" — learn.microsoft.com/.../windows-commands/ipconfig
 *   - macOS: sudo killall -HUP mDNSResponder (OS X 10.10.4 and later),
 *     restarting also refreshes — support.apple.com/en-us/101481 (archived
 *     Apple page) and docs.cpanel.net/knowledge-base/dns/how-to-clear-your-dns-cache/
 *     ("macOS X version 10.10.4 or above"). dscacheutil -flushcache from the
 *     local `man dscacheutil` page.
 *   - curl --connect-timeout, -v, -I — curl.se/docs/manpage.html and local
 *     man page; nc -v / -z — local `man nc`.
 *   - cPHulk: IP-based protection on by default, Maximum Failures per IP
 *     defaults to 5, one-day block after 30 failures (default), "Block IP
 *     addresses at the firewall level if they trigger a one-day block" writes
 *     an iptables rule and "defaults to selected"; blocked users see a
 *     generic "The login is invalid" — docs.cpanel.net/whm/security-center/cphulk-brute-force-protection/
 *   - CSF: original developers stopped maintaining it 2025-08-31; WebPros
 *     assumed stewardship and ships it as cpanel-csf; lfd blocks failed logins
 *     (SSH, IMAP/POP3) — docs.cpanel.net/release-notes/configserver-security-firewall-csf-release-notes/
 *   - cPanel ports: 2083 cPanel SSL, 2087 WHM SSL, 2096 Webmail SSL, 80, 443;
 *     firewalls must allow inbound 80 and 443 —
 *     docs.cpanel.net/knowledge-base/general-systems-administration/how-to-configure-your-firewall-for-cpanel-services/
 *
 * Serverlys facts and where they come from:
 *   - Hosting is managed through a cPanel control panel — src/data/faqs.ts
 *     ("managed the same way shared hosting is — a cPanel control panel").
 *   - Managed hosting: continuous uptime and service monitoring; firewall
 *     rule changes on request; server-side diagnosis — src/app/(en)/managed-hosting/page.tsx
 *   - Support by email or ConvoAI live chat that hands off to the team; "who
 *     else sees it" checklist — src/app/(en)/support/page.tsx
 *   - Free migration service — src/app/(en)/migrations, support page.
 *   - The firewall product on Serverlys servers is NOT named, and no
 *     self-service unblock tool is claimed (none found in faqs/tutorials):
 *     unblocking is "ask us to check".
 *
 * No prices quoted, no competitor named or disparaged, no invented statistics,
 * studies, customers or quotes. Example domains are fictional (.example).
 */
import type { Article } from "./types";

export const batch20261224GettingStarted: readonly Article[] = [
  {
    slug: "err-connection-timed-out",
    title: "ERR_CONNECTION_TIMED_OUT: how to fix \"This site can't be reached\" (took too long to respond)",
    seoTitle: "ERR_CONNECTION_TIMED_OUT: what it means and how to fix it",
    description:
      "ERR_CONNECTION_TIMED_OUT means the server never answered. Find out if it's just you, run three quick tests, then fix your network or your server.",
    category: "Getting started",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "Chrome spins for a long time, then gives up: **\"This site can't be reached. yourbrand.example took too long to respond.\"** Underneath sits the code `ERR_CONNECTION_TIMED_OUT`. Other sites open fine. Your own site, or a site you need, just hangs.",
      },
      {
        type: "p",
        text: "A timeout is the most frustrating of the connection errors because it tells you the least. Nothing refused you and nothing crashed: your request simply got no answer. This guide shows you how to find out where the silence comes from, in a few minutes, and what to do about it on each side, whether you are a visitor or the owner of the site.",
      },
      {
        type: "h2",
        id: "what-does-err-connection-timed-out-mean",
        text: "What does ERR_CONNECTION_TIMED_OUT mean?",
      },
      {
        type: "p",
        text: "ERR_CONNECTION_TIMED_OUT means your browser tried to open a connection to the website's server and got no reply at all before it gave up waiting. The cause is either your own network not getting the request out, or something on the way to the server (most often a firewall, or a server that is down or overloaded) silently dropping it.",
      },
      {
        type: "p",
        text: "Chrome's own source code defines the error in five words: [\"A connection attempt timed out\"](https://chromium.googlesource.com/chromium/src/+/HEAD/net/base/net_error_list.h) (error -118). The shorter `ERR_TIMED_OUT` (-7) is the more general \"An operation timed out\", and the advice below applies to both.",
      },
      {
        type: "p",
        text: "The difference from its close cousin, `ERR_CONNECTION_REFUSED`, is worth understanding, because it points you to the cause:",
      },
      {
        type: "table",
        head: ["What you see", "What happened", "What it usually points to"],
        rows: [
          ["`ERR_CONNECTION_REFUSED`: \"refused to connect\"", "The server's address answered straight away with \"no\"", "The machine is up, but nothing is listening for the site (web server stopped, wrong server, HTTPS not set up)"],
          ["`ERR_CONNECTION_TIMED_OUT`: \"took too long to respond\"", "Nothing answered at all, so Chrome waited and gave up", "A firewall dropping your traffic, a server that is off or swamped, a wrong address, or your own network"],
          ["A 500, 502, 503 or 504 page", "The server answered, with an error", "A problem inside the site or server, not the connection. See the [500](/blog/500-internal-server-error), [502](/blog/502-bad-gateway-error) and [503](/blog/503-service-unavailable-error) guides"],
        ],
      },
      {
        type: "p",
        text: "Why does a firewall cause a timeout and not a clear error? Because most firewalls are set to drop unwanted traffic silently. On Linux, the `REJECT` rule exists precisely to [\"send back an error packet\"](https://man7.org/linux/man-pages/man8/iptables-extensions.8.html); a `DROP` rule sends nothing back, so the visitor's browser waits until it runs out of patience. Silence is the whole point: it gives an attacker nothing to work with. It also means a blocked customer sees exactly the same thing as a dead server.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Open the site on your phone with Wi-Fi turned off. **If it loads there,** the problem is your network, your computer, or a firewall that has blocked your network's IP address: restart the router, turn off VPN and proxy, flush DNS, and if it still fails only on that Wi-Fi, ask the site's host to check for a block on your IP. **If it fails there too,** the site is down or unreachable for everyone: if it is yours, check the domain's A record, the server's status and its firewall, then contact your host with the details listed at the end of this guide.",
      },
      { type: "h2", id: "just-you-or-everyone", text: "Step 1: Is it just you, or everyone?" },
      {
        type: "p",
        text: "Every fix depends on this answer, so get it first. It takes two minutes and needs nothing technical.",
      },
      {
        type: "ol",
        items: [
          "**Load a big, reliable site** in the same browser. If that times out too, your internet connection is the problem, not the website.",
          "**Open the site on your phone with Wi-Fi off,** so it goes out over mobile data. Different device, different network, different IP address.",
          "**Check it from outside** with an \"is it down\" checker. Our guide on [how to tell if a website is down](/blog/is-my-website-down) explains how to read those results.",
          "**Ask someone on another network** (a colleague at home, a friend in another city) to open it.",
        ],
      },
      {
        type: "table",
        head: ["What you find", "What it means", "Where to go next"],
        rows: [
          ["Every site times out", "Your connection is down", "Restart the router; call your internet provider if it stays down"],
          ["Only this site fails, and only on your computer", "Something on that computer: VPN, proxy, security app, stale DNS", "Visitor fixes below"],
          ["Fails on every device on your Wi-Fi, loads on mobile data", "Your network, or the site's firewall has blocked your network's IP address", "Step 2, then \"Your IP address is blocked\""],
          ["Fails everywhere, including outside checkers", "The site is down or unreachable for everyone", "If it is your site: owner causes below"],
        ],
      },
      {
        type: "p",
        text: "The third row is the one people miss. If a whole office or household is timing out on one site while it works perfectly on a phone's mobile data, the website is very likely fine. It is refusing to talk to your network's IP address.",
      },
      { type: "h2", id: "pinpoint", text: "Step 2: Find where the connection stops (three quick tests)" },
      {
        type: "p",
        text: "These commands answer two questions a browser cannot: which address is my computer actually trying to reach, and does that address answer on the website's port? You can run them as a visitor or as an owner. Replace `yourbrand.example` with the real domain.",
      },
      { type: "h3", text: "Test 1: Which IP address does the domain point to?" },
      {
        type: "p",
        text: "This works the same in Windows Command Prompt and in the Mac Terminal:",
      },
      { type: "code", lang: "bash", code: "nslookup yourbrand.example" },
      {
        type: "p",
        text: "Note the address under \"Name\" / \"Address\" at the bottom. If you own the site, compare it with your hosting server's IP (in cPanel, it is listed under General Information on the home screen; our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where to start). A different address means your computer is knocking on the wrong door, which is covered under owner causes below. If `nslookup` cannot find the domain at all, you have a name problem instead, and the [DNS_PROBE_FINISHED_NXDOMAIN guide](/blog/dns-probe-finished-nxdomain) is the right one.",
      },
      { type: "h3", text: "Test 2: Does the server answer on the web port? (Windows)" },
      {
        type: "p",
        text: "Open PowerShell and run [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) against port 443, the port HTTPS websites use:",
      },
      { type: "code", lang: "powershell", code: "Test-NetConnection -ComputerName yourbrand.example -Port 443" },
      {
        type: "p",
        text: "Look at the last line. `TcpTestSucceeded : True` means the server accepted the connection, so the timeout is happening in the browser layer (extensions, proxy, cache). `False`, after a pause, means the connection itself is not getting through from your network. Try port 80 as well: if 80 answers and 443 does not, HTTPS is not being served for the domain.",
      },
      { type: "h3", text: "Test 2: Does the server answer on the web port? (Mac)" },
      {
        type: "p",
        text: "In Terminal, `nc` with `-v` (verbose) and `-z` (just check, send no data) does the same job. The second command asks curl to give up after 10 seconds instead of Chrome's long wait, using its [--connect-timeout option](https://curl.se/docs/manpage.html), and `-v` prints each step:",
      },
      {
        type: "code",
        lang: "bash",
        code: "nc -vz -w 10 yourbrand.example 443\ncurl -v -I --connect-timeout 10 https://yourbrand.example",
      },
      {
        type: "p",
        text: "\"succeeded\" or \"Connected to\" means the port answered. \"Operation timed out\" or \"Connection timed out\" means nothing came back from that address on that port, from your network.",
      },
      { type: "h3", text: "Test 3: Run the same test from mobile data" },
      {
        type: "p",
        text: "Tether your laptop to your phone's hotspot and repeat test 2. If it fails on your Wi-Fi and succeeds on the hotspot, the server is up and answering, just not to your Wi-Fi's IP address. That is the clearest sign of a firewall block, and it is exactly what your host needs to hear.",
      },
      {
        type: "callout",
        title: "About traceroute",
        text: "`tracert` (Windows) and `traceroute` (Mac) list each router on the way to the server. They are useful for your host, but easy to misread. Many routers simply do not reply to them, and Microsoft's own [tracert documentation](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert) shows an example with several \"Request timed out\" rows in the middle of a path that then completes normally. Stars in the middle mean nothing on their own; only a trace that never reaches the end is interesting.",
      },
      { type: "h2", id: "visitor-fixes", text: "Fixes when the problem is on your side" },
      {
        type: "p",
        text: "If Step 1 pointed at your computer or your network, work down this list and reload after each step. The broader [\"This site can't be reached\" guide](/blog/this-site-cant-be-reached) has more detail on Chrome's internal settings, Android and resetting Windows networking; these are the steps that matter most for timeouts.",
      },
      { type: "h3", text: "1. Restart the router, and look for a sign-in page" },
      {
        type: "p",
        text: "Unplug the router for 30 seconds and restart your computer. On hotel, airport or café Wi-Fi, a timeout often means the network is waiting for you to accept its terms first: Google's Chrome help notes that public Wi-Fi [may require you to sign in](https://support.google.com/chrome/answer/6098869) through a portal page. Open a plain `http://` site or the network's welcome page to bring up the sign-in screen.",
      },
      { type: "h3", text: "2. Turn off VPN, proxy and web-filtering apps" },
      {
        type: "p",
        text: "A VPN whose server is slow or blocked, a leftover proxy setting, or an antivirus \"web shield\" can each make one site hang while others load. Disconnect the VPN and reload. On Windows, check **Settings → Network & internet → Proxy**; on a Mac, **System Settings → Network → (your connection) → Details → Proxies**. Turn off anything you did not set up on purpose. If the site loads with the security app paused, add the site as an exception rather than leaving protection off.",
      },
      { type: "h3", text: "3. Flush your DNS cache" },
      {
        type: "p",
        text: "Your computer remembers which IP address each domain had last time. If the site has moved to a new server, it may still be trying the old one, and an old server that no longer hosts the site can easily time out. On Windows, open Command Prompt as administrator and run [ipconfig /flushdns](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig), which \"flushes and resets the contents of the DNS client resolver cache\":",
      },
      { type: "code", lang: "bash", code: "ipconfig /flushdns" },
      {
        type: "p",
        text: "On a Mac, open Terminal and run the command below; it asks for your Mac's password. `killall -HUP mDNSResponder` is the reset Apple documents for macOS since 10.10.4 ([Apple](https://support.apple.com/en-us/101481), [cPanel docs](https://docs.cpanel.net/knowledge-base/dns/how-to-clear-your-dns-cache/)), and `dscacheutil -flushcache` flushes the system's directory cache as well (see `man dscacheutil` in Terminal). Restarting the Mac does the same.",
      },
      { type: "code", lang: "bash", code: "sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder" },
      {
        type: "p",
        text: "Then run Test 1 again. If `nslookup` still shows an address you know is old, your router or internet provider is holding the old answer; it clears on its own once the record's TTL runs out, which [DNS propagation explained](/blog/dns-propagation-explained) covers.",
      },
      { type: "h3", text: "4. Rule out the browser" },
      {
        type: "p",
        text: "Try the site in a private (Incognito) window and in a second browser. If it loads there, an extension is the likely culprit: turn them off one by one. Clearing the cache rarely fixes a true timeout, because no page ever arrived to be cached, but it does no harm; our [guide to clearing your browser cache](/blog/how-to-clear-your-browser-cache) has the steps for each browser.",
      },
      { type: "h3", text: "5. Try a different network" },
      {
        type: "p",
        text: "Some work, school and public networks block certain sites or ports outright, and the result looks like a timeout. If the site works on mobile data and you are on a managed network, ask whoever runs that network. If the site works on mobile data and you are on your own home Wi-Fi, go to the next section: the website may have blocked you.",
      },
      { type: "h2", id: "owner-causes", text: "When it's your own website that times out" },
      {
        type: "p",
        text: "If Step 1 showed that the site fails for some or all visitors, the cause is between your domain and your server. These are the usual suspects, in the order worth checking.",
      },
      { type: "h3", text: "Your IP address is blocked by the server's firewall" },
      {
        type: "p",
        text: "This is the classic one when the site times out for you, or for your whole office, but loads for everyone else. Hosting servers watch for repeated failed logins and block the IP address they come from, usually at the firewall, which means every connection from that address is silently dropped, the website included.",
      },
      {
        type: "p",
        text: "On cPanel servers, two tools commonly do this. cPanel's built-in [cPHulk brute force protection](https://docs.cpanel.net/whm/security-center/cphulk-brute-force-protection/) tracks failures per IP address; by default it blocks an address after 5 failed logins, applies a one-day block after 30, and its option to add one-day blocks to the firewall \"defaults to selected\". It also does not announce itself: a blocked person just sees a generic \"The login is invalid\". Many cPanel servers also run CSF and its lfd service, which blocks repeated failed logins for services such as SSH and email; since the original developers stopped maintaining it in August 2025, [WebPros now ships it for cPanel servers as cpanel-csf](https://docs.cpanel.net/release-notes/configserver-security-firewall-csf-release-notes/). Exact thresholds and block lengths depend on how each host configures them.",
      },
      {
        type: "p",
        text: "The failed logins are rarely an attack from your own office. Sound familiar?",
      },
      {
        type: "ul",
        items: [
          "**You changed an email password,** but an old phone, a tablet or the office printer is still trying the old one every few minutes.",
          "**An FTP program has a saved password** that no longer works and keeps retrying.",
          "**Someone mistyped the cPanel, webmail or WordPress password** several times in a row.",
          "**A new employee set up their mail app** with the wrong password before asking for the right one.",
        ],
      },
      {
        type: "p",
        text: "Because every device behind your router shares one public IP address, one misconfigured phone can lock the whole office out of the website, the email and cPanel at the same time. The fix, in this order:",
      },
      {
        type: "ol",
        items: [
          "On the blocked network, search \"what is my IP\" and note the address.",
          "Fix the cause first: update the saved password on every phone, computer and app that checks that mailbox or connects by FTP. Remove old accounts you no longer use. If you skip this, the block comes back.",
          "Ask your host to check the server's firewall and brute-force logs for that IP and remove the block. Some hosts provide a self-service unblock tool in their client area; others do it by ticket.",
          "Until then, use mobile data to reach the site.",
        ],
      },
      {
        type: "p",
        text: "If you are the one doing the blocking, for example for a spammer, our [block an IP address tutorial](/tutorials/block-an-ip-address) shows the cPanel IP Blocker. Double-check you have not added your own address or a range that includes it.",
      },
      { type: "h3", text: "Your domain points to the wrong server" },
      {
        type: "p",
        text: "After a move to new hosting, the domain's **A record** (the DNS line that says \"this site lives at this IP address\") may still point to the old server. If the old account was closed or the old server has been switched off, visitors are sent into silence. Compare the address from Test 1 with your new server's IP, or check it from many locations at once with our [DNS propagation checker](/dns-propagation-checker). If they differ, update the A record where your DNS is managed; our tutorial on [adding an A or CNAME record](/tutorials/add-a-or-cname-record) shows how.",
      },
      {
        type: "p",
        text: "Check two more things while you are there. If the zone has an **AAAA record** (the IPv6 version of an A record), it must point to the new server too, or to nothing; a leftover AAAA record can send visitors who connect over IPv6 to the old machine. And check the `www` record as well as the bare domain, since they are separate entries. Planning a move? Our guide to [moving a website without downtime](/blog/move-a-website-without-downtime) keeps the old site answering until the new one is reachable everywhere.",
      },
      { type: "h3", text: "The server is down or overloaded" },
      {
        type: "p",
        text: "If the address is right, you are not blocked, and the site times out from every network, the server itself may be off, unreachable, or so busy that it cannot accept new connections in time. Overload usually shows up as a mix of symptoms: slow pages, some timeouts, and pages such as [503 Service Unavailable](/blog/503-service-unavailable-error) or, on cPanel hosting, [508 Resource Limit Is Reached](/blog/508-resource-limit-is-reached). On shared hosting you cannot restart the server yourself: check your host's announcements and contact support. An uptime monitor ([hosting uptime explained](/blog/hosting-uptime-explained)) tells you about an outage before your customers do, and shows whether it is a one-off or a pattern.",
      },
      { type: "h3", text: "The port is not open" },
      {
        type: "p",
        text: "A website needs ports 80 (`http://`) and 443 (`https://`) open to the world; cPanel's own firewall guide says firewalls must [\"allow inbound connections to ports 80 and 443\"](https://docs.cpanel.net/knowledge-base/general-systems-administration/how-to-configure-your-firewall-for-cpanel-services/). On managed shared hosting that is the host's job and is already done. On a VPS you run yourself, it is yours: if Test 2 times out on 443 from every network, check the server's own firewall and any firewall in your provider's control panel, and make sure the web server is actually running and listening. If 80 answers but 443 does not, the site has no HTTPS set up yet.",
      },
      {
        type: "table",
        head: ["What your tests show", "Most likely cause", "First thing to do"],
        rows: [
          ["Times out on your Wi-Fi, loads on mobile data and for others", "Your IP blocked by the server firewall", "Fix saved passwords, then ask your host to unblock your IP"],
          ["`nslookup` shows an IP that is not your server", "Old A or AAAA record", "Update DNS, flush your cache, wait for the TTL"],
          ["Times out everywhere, right IP, port 443 fails", "Server down, overloaded, or port closed", "Check host status and resource usage; on a VPS, the firewall and web server"],
          ["Port 80 works, 443 times out", "HTTPS not configured for the domain", "Install or reissue the SSL certificate"],
          ["Port 443 succeeds, browser still times out", "Something in your browser or proxy", "Incognito, extensions, VPN and proxy settings"],
        ],
      },
      { type: "h2", id: "cpanel-webmail-timeout", text: "The website loads, but cPanel or webmail times out" },
      {
        type: "p",
        text: "A common variation: the site opens fine, but the cPanel login, webmail or the email app hangs. Two causes explain almost all of these.",
      },
      {
        type: "ul",
        items: [
          "**Your network blocks the control panel's ports.** cPanel's secure login uses port 2083, webmail 2096 and WHM 2087, according to [cPanel's port list](https://docs.cpanel.net/knowledge-base/general-systems-administration/how-to-configure-your-firewall-for-cpanel-services/). Office, school and hotel networks sometimes allow only ordinary web ports, so `yourbrand.example:2083` times out there while the site on 443 works. Test 2 with `-Port 2083` confirms it. Try from mobile data, or ask your host whether they offer a login address that runs on the standard web port.",
          "**A partial block from failed email logins.** Brute-force tools can block a single service as well as the whole firewall, so the website may still load while mail or cPanel logins fail or hang. The fix is the same as above: correct every saved password, then ask your host to clear the block.",
        ],
      },
      { type: "h2", id: "what-to-send-your-host", text: "What to send your host" },
      {
        type: "p",
        text: "A timeout ticket with these details can usually be solved in one reply, because it already answers the questions a support engineer would ask first:",
      },
      {
        type: "ul",
        items: [
          "The exact address that times out, for example `https://yourbrand.example/shop`, and whether cPanel or webmail is affected too.",
          "The exact error, `ERR_CONNECTION_TIMED_OUT`, and when it started.",
          "Your public IP address on the network where it fails, and whether it works on mobile data.",
          "The IP address `nslookup` returned for your domain.",
          "The result of `Test-NetConnection` or `nc` on port 443 (copy and paste it).",
          "Anything that changed just before: a password change, a new phone, a DNS edit, a move.",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Serverlys hosting is managed through cPanel, so you can find your server's IP address and edit your DNS records yourself. If your site times out and the tests above point to the server or a blocked IP, send the details from the list above through our [support page](/support), by email or ConvoAI chat; anything the chat cannot settle goes straight to the team. Our support page asks the same first question this guide does, because it rules out half the causes: who else sees it, one device or everyone?",
      },
      {
        type: "p",
        text: "On our [managed hosting](/managed-hosting) plans, uptime and service monitoring runs continuously, firewall rule changes are made on request, and server-side problems are diagnosed and explained to you in plain language. Moving from another host? Our [free website migration](/migrations) handles the DNS switch so the old and new site overlap instead of leaving visitors timing out against a server that is gone. And if you want to know more about the filtering that sits in front of a site, our explainer on the [web application firewall](/blog/web-application-firewall) covers what it blocks and why.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "What is the difference between ERR_TIMED_OUT and ERR_CONNECTION_TIMED_OUT?" },
      {
        type: "p",
        text: "In Chrome's code, `ERR_CONNECTION_TIMED_OUT` (-118) means the connection attempt itself got no answer, while `ERR_TIMED_OUT` (-7) is a general \"an operation timed out\". In practice you troubleshoot them the same way: start with the phone test and Test 2.",
      },
      { type: "h3", text: "Why does the site time out on my Wi-Fi but work on my phone's data?" },
      {
        type: "p",
        text: "Your Wi-Fi and your mobile data reach the internet from different IP addresses. If every device on the Wi-Fi times out but mobile data works, either your router or provider has a problem reaching that server, or the server has blocked your Wi-Fi's IP address, most often after failed logins from a device with an old password.",
      },
      { type: "h3", text: "How long does a firewall IP block last?" },
      {
        type: "p",
        text: "It depends on the host's settings. cPanel's cPHulk, for example, blocks an address after a few failed logins and applies a one-day block after many more, and other tools can be set to block temporarily or permanently. Waiting may work, but asking your host is faster, and fixing the device with the wrong password is what stops it happening again.",
      },
      { type: "h3", text: "Can my internet provider cause ERR_CONNECTION_TIMED_OUT?" },
      {
        type: "p",
        text: "Yes. An outage, a routing problem or out-of-date DNS at your provider can make particular sites time out. If several unrelated sites hang and a phone on mobile data loads them, restart your router, and contact your provider if it persists.",
      },
      { type: "h3", text: "Does ERR_CONNECTION_TIMED_OUT hurt my SEO?" },
      {
        type: "p",
        text: "A short outage does not. If search engines cannot connect for days, they slow down crawling and may drop pages until the site responds again. Fix the cause, then follow the recovery steps in our [\"This site can't be reached\" guide](/blog/this-site-cant-be-reached).",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "ol",
        items: [
          "Do the phone test: mobile data on, Wi-Fi off.",
          "If it is only you, work through the visitor fixes, then check for an IP block.",
          "If it is everyone, run `nslookup` and the port test, compare the IP with your server, and check your host's status.",
          "Send your host the six details listed above, and fix any device still using an old password.",
        ],
      },
    ],
  },
];
