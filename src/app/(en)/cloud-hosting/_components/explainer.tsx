import Link from "next/link";
import { Check, Grid, Headline } from "@/components/ref/kit";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * "What is cloud hosting?" + "Shared, cloud, or VPS: which one fits you?" —
 * the two bands hostinger.com/cloud-hosting runs straight after its plans
 * (added 2026-12-11, structure audit docs/research/hostinger-structure-2026-12-11.md).
 *
 * ⚠ Honest status: cloud is the only one of the three on sale. Shared and VPS
 * have pages but no WHMCS product, so their cards say "Coming soon" and link
 * to those pages rather than to a cart. Resource wording is CloudLinux's
 * per-account limits, not dedicated hardware.
 */
const TIERS = [
  {
    name: "Shared hosting",
    status: "Coming soon",
    href: "/shared-hosting",
    link: "About shared hosting",
    fit: "A first small site on the lowest budget.",
    points: ["One simple website", "Managed for you", "Easy upgrade to cloud later"],
    featured: false,
  },
  {
    name: "Cloud hosting",
    status: "Available now",
    href: "#pricing",
    link: "See cloud plans",
    fit: "Business sites and stores that need speed and room to grow.",
    points: ["Fully managed: updates, security, backups", "Unlimited NVMe storage on LiteSpeed", "Free migration and a free domain for 1 year"],
    featured: true,
  },
  {
    name: "VPS hosting",
    status: "Coming soon",
    href: "/vps-hosting",
    link: "About VPS hosting",
    fit: "Developers who want root access and run the server themselves.",
    points: ["Full root access over SSH", "Install any stack", "You manage the server"],
    featured: false,
  },
] as const;

export function Explainer() {
  return (
    <>
      <section aria-labelledby="cloud-what-heading" className="bg-canvas py-16 lg:py-24">
        <Grid>
          <div className="grid gap-6 xl:grid-cols-[minmax(0,560px)_1fr] xl:gap-20">
            <h2 id="cloud-what-heading" className="display-lg text-fg">{tx("What is cloud hosting?")}</h2>
            <div className="flex flex-col gap-4 text-body-lg text-fg-secondary">
              <p>{tx("Cloud hosting runs your website on a server we manage, with its own set limits of CPU, memory and disk speed for your account, so a busy neighbour cannot take over the machine.")}</p>
              <p>{tx("You get the speed and stability of a bigger setup without running a server yourself: we handle updates, security, backups and caching, and you manage your site in cPanel.")}</p>
            </div>
          </div>
        </Grid>
      </section>

      <section aria-labelledby="cloud-fit-heading" className="bg-canvas-secondary py-16 lg:py-24">
        <Grid>
          <Headline
            id="cloud-fit-heading"
            title={tx("Shared, cloud, or VPS: which one fits you?")}
            description={tx("Three ways to host a site. Here is who each one is for, and which you can buy today.")}
            className="mb-10 xl:mb-12"
          />
          <ul className="grid gap-4 lg:grid-cols-3">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className={`flex flex-col rounded-2xl bg-white p-7 ${t.featured ? "ring-2 ring-primary" : "ring-1 ring-line"}`}
              >
                <p className={`w-fit rounded-full px-3 py-1 text-caption font-semibold ${t.featured ? "bg-primary text-white" : "bg-canvas-secondary text-fg-secondary"}`}>{tx(t.status)}</p>
                <h3 className="mt-5 text-h4 font-medium text-fg">{tx(t.name)}</h3>
                <p className="mt-2 text-body text-fg-secondary">{tx(t.fit)}</p>
                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-body text-fg">
                      <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                      {tx(p)}
                    </li>
                  ))}
                </ul>
                <Link
                  href={t.href.startsWith("#") ? t.href : lh(t.href)}
                  className={`mt-7 inline-flex w-fit items-center rounded-lg px-5 py-2.5 text-body font-semibold ${t.featured ? "bg-primary text-white hover:bg-primary-hover" : "text-primary ring-1 ring-primary hover:bg-brand-50"}`}
                >
                  {tx(t.link)}
                </Link>
              </li>
            ))}
          </ul>
        </Grid>
      </section>
    </>
  );
}
