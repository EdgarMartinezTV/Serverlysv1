import Link from "next/link";
import { footerNav, legalNav, socialLinks } from "@/data/navigation";
import { company, emailDisplay } from "@/data/company";
import { resolveNavTarget } from "@/data/nav-target";
import { Wordmark } from "./wordmark";
import { CurrentYear } from "./current-year";
import { SocialIcon } from "./social-icon";
import { CookieSettingsLink } from "@/components/consent/cookie-settings-link";
import { FooterColumn } from "./footer-column";
import { PaymentMarks } from "./payment-marks";
import { t as tx, tc } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * Site footer.
 *
 * Rebuilt to the reference footer's anatomy, which is three bands and nothing
 * else:
 *
 *   1. INDEX — six link columns spread edge to edge, uppercase titles at full
 *      text strength rather than muted. This is the site's own sitemap and on a
 *      hosting site it is genuinely navigated, not decoration.
 *   2. BRAND ROW — logo hard left, social icons hard right, then legal links
 *      and contact wrapping onto their own rows beneath. One flex container
 *      with wrap does all three rows; the reference does the same thing with
 *      flex-basis rather than a grid.
 *   3. COPYRIGHT — two lines pushed to opposite ends.
 *
 * ⚠ LIGHT, not dark. The footer used to share the header's abyss ground. The
 * reference footer is a light surface and the closing CTA above it is brand
 * blue, so the page now ends blue → white instead of blue → near-black. If this
 * is ever reverted to dark, every `text-fg-*` token here has to change with it:
 * fg-secondary (ink-600) fails on a dark ground, and fg-on-dark-muted (ink-400)
 * fails on this one. The surface and the text tokens are a pair.
 *
 * Container is 1600px with 80px gutters, matching the reference and the mega
 * menu panel — the footer and the open menu are the two widest surfaces on the
 * site and they line up.
 *
 * 2026-10-13, Edgar: stripped back to the reference's restraint — no help
 * strip (ConvoAI lives in the header), plain social glyphs instead of circles,
 * no tagline, no Client login pill (the header's account icon covers it),
 * tighter ~30px link rhythm. Phone and email moved to the bottom line.
 *
 * 2026-12-05, Edgar: "exactly like Hostinger". Mobile now uses Hostinger's
 * "+" accordion (footer-column.tsx; links stay in the DOM), card logos for the
 * methods WHMCS really takes replaced the trust tiles (payment-marks.tsx), and
 * the bottom line is copyright left + price note right.
 *
 * Unbuilt destinations render as text, not links, via `resolveNavTarget`.
 */
/* Link styling shared by every footer link: near-black, blue on hover with a
   growing underline (2026-10-03 footer, after the reference's type: DM Sans,
   16/600 uppercase titles, 14/400 links, #f5f5f6 ground). */
/* The footer renders ~41 links, and every class string ships twice (HTML plus
   the RSC payload). The full Tailwind lists cost ~32KB per page, so they live in
   globals.css as the `footer-link` / `footer-link-line` utilities instead. */
const LINK = "footer-link";
const UNDERLINE = "footer-link-line";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#f5f5f6] font-display text-[#18181a] [&_.text-fg]:text-[#18181a] [&_.footer-link]:text-[#18181a] [&_.footer-link:hover]:text-primary">
      <div className="mx-auto w-full max-w-mega px-5 sm:px-8 lg:px-20">
        {/* ── Index ───────────────────────────────────────────────────── */}
        <nav
          aria-label={tx("Footer")}
          className="flex flex-col pt-6 lg:grid lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12 lg:pt-16 xl:flex xl:flex-row xl:justify-between xl:gap-x-8"
        >
          {footerNav.map((col) => (
            <FooterColumn key={col.heading} heading={tx(col.heading)}>
              <ul className="flex flex-col lg:mt-2 xl:whitespace-nowrap">
                {col.links.map((link) => {
                  const target = resolveNavTarget(link.href);
                  const label = (
                    <span>
                      <span className="relative">
                        {tx(link.label)}
                        <span aria-hidden="true" className={UNDERLINE} />
                      </span>
                      {link.status === "soon" && (
                        <span className="ml-1.5 whitespace-nowrap text-micro text-fg-muted">{tx("· by request")}</span>
                      )}
                    </span>
                  );
                  return (
                    <li key={link.label}>
                      {target.mode === "link" ? (
                        <Link href={lh(target.href)} className={LINK}>
                          {tx(label)}
                        </Link>
                      ) : (
                        <span className="inline-block py-[5px] text-small leading-5 text-fg-muted">
                          {tx(label)}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </FooterColumn>
          ))}
        </nav>

        {/* ── Brand row: logo + social, then trust + legal ───────────── */}
        <div className="mt-10 flex flex-col gap-6 lg:mt-16">
          {/* Wraps on the narrowest phones (320px): the wordmark plus five 44px
              tap targets is ~9px wider than the screen and scrolled the page. */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <Wordmark tone="dark" className="h-9" />
            <ul className="flex items-center gap-1">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={lh(social.href)}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="inline-flex size-11 items-center justify-center rounded-md text-fg transition-colors duration-fast hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-10 [&_svg]:size-6"
                  >
                    <SocialIcon name={social.label} />
                    <span className="sr-only">
                      {tx(company.name)}{tx(" on ")}{tx(social.label)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Hostinger's card row: the methods the WHMCS checkout really
                takes (PayPal Advanced Card: Visa, Mastercard, Amex, Discover;
                plus PayPal itself). Checked 2026-12-05 in tblpaymentgateways. */}
            <PaymentMarks />

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-0 lg:justify-end">
              {legalNav.map((link) => {
                const target = resolveNavTarget(link.href);
                return (
                  <li key={link.label}>
                    {target.mode === "link" ? (
                      <Link href={lh(target.href)} className={LINK}>
                        <span className="relative">
                          {tc("footer", link.label)}
                          <span aria-hidden="true" className={UNDERLINE} />
                        </span>
                      </Link>
                    ) : (
                      <span className="inline-block py-[5px] text-small leading-5 text-fg-muted">
                        {tx(link.label)}
                      </span>
                    )}
                  </li>
                );
              })}
              {/* Consent must be withdrawable as easily as it was given. */}
              <li>
                <CookieSettingsLink />
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom line: copyright left, price note right (Hostinger) ── */}
        <div className="flex flex-col justify-between gap-3 py-8 text-small leading-5 text-fg lg:flex-row lg:items-start lg:gap-10 lg:pt-12">
          <div className="max-w-[760px]">
            <p>
              © <CurrentYear buildYear={tx(year)} /> {tx(company.legalName)}{tx(" – web hosting, domains, business email and websites built to bring in work, all in one place. Domain registrations are subject to the policies of ICANN and the relevant registry.")}
            </p>
            {/* min-h-6: 24px tap targets (WCAG 2.5.8). */}
            <p className="mt-2 flex flex-wrap items-center gap-x-4">
              <a href={lh(company.phoneHref)} className="tabular inline-flex min-h-6 items-center transition-colors hover:text-primary">
                {tx(company.phone)}
              </a>
              <a href={lh(`mailto:${company.email}`)} className="inline-flex min-h-6 items-center transition-colors hover:text-primary">
                {tx(emailDisplay)}
              </a>
            </p>
          </div>
          <p className="lg:max-w-[190px] lg:shrink-0">{tx("Prices in USD, plus applicable tax.")}</p>
        </div>
      </div>
    </footer>
  );
}
