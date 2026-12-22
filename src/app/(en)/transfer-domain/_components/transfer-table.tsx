import { billing } from "@/data/company";
import type { Tld } from "@/data/tlds";
import { Grid } from "@/components/ref/kit";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * Transfer prices by extension — the band only /transfer-domain has
 * (2026-12-22). Replaces the shared registration price table, which made this
 * page ~75% the same as /domain-name. Transfer prices are live WHMCS values
 * only (`Tld.transfer`); rows without one are left out, and the band renders
 * nothing if WHMCS is unreachable and only the static snapshot is available.
 */
export function TransferTable({ tlds }: { tlds: readonly Tld[] }) {
  const rows = tlds.filter((t) => typeof t.transfer === "number" && t.transfer > 0);
  if (!rows.length) return null;
  return (
    <section id="transfer-prices" aria-labelledby="td-table-heading" className="scroll-mt-24 bg-canvas py-16 lg:py-24">
      <Grid>
        <h2 id="td-table-heading" className="display-lg mx-auto max-w-[760px] text-center text-fg">
          {tx("Domain transfer prices")}
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-body-lg text-fg-secondary">
          {tx("A transfer is not a fee for nothing: the price includes one more year on your registration, added to the time you already have.")}
        </p>
        <div className="mx-auto mt-8 max-w-[860px] overflow-hidden rounded-2xl ring-1 ring-line">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{tx("Domain transfer prices by extension")}</caption>
            <thead className="bg-canvas-secondary">
              <tr>
                <th scope="col" className="px-4 py-4 text-small font-semibold text-fg sm:px-6">{tx("Extension")}</th>
                <th scope="col" className="px-4 py-4 text-small font-semibold text-fg sm:px-6">{tx("Transfer (adds 1 year)")}</th>
                <th scope="col" className="px-4 py-4 text-small font-semibold text-fg sm:px-6">{tx("Then renews at")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-subtle">
              {rows.map((t) => (
                <tr key={t.tld}>
                  <th scope="row" className="px-4 py-3 text-body-lg font-semibold text-fg sm:px-6">{tx(t.tld)}</th>
                  <td className="px-4 py-3 text-body font-medium text-fg sm:px-6">${tx((t.transfer as number).toFixed(2))}</td>
                  <td className="px-4 py-3 text-body text-fg-secondary sm:px-6">${tx(t.renew.toFixed(2))}{tx("/yr")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-center">
          <a
            href={lh(billing.transferDomain)}
            className="inline-flex min-h-11 items-center rounded-md bg-primary px-6 text-body font-semibold text-white transition-colors duration-fast hover:bg-primary-hover"
          >{tx("Start a transfer")}</a>
        </p>
      </Grid>
    </section>
  );
}
