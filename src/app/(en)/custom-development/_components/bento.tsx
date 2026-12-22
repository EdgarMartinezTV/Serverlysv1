import { Grid, Headline } from "@/components/ref/kit";
import { BENTO } from "../_content";
import { CrmMock, IntegrationsMock, PluginMock, SiteFixMock } from "./mocks";
import { t as tx } from "@/i18n/t";

/** Bento band — same geometry as /automations (see that page for measurements). */
export function Bento() {
  const [plugin, site, crm, integrations] = BENTO.cards;

  return (
    <section
      id="what-we-build"
      aria-labelledby="cd-bento-heading"
      className="scroll-mt-32 bg-canvas-dark py-12 xl:py-12"
    >
      <Grid>
        <Headline
          id="cd-bento-heading"
          title={tx(BENTO.title)}
          tone="dark"
          className="mb-10 xl:mb-12"
        />

        <div className="grid gap-4 xl:grid-cols-[524fr_740fr]">
          <Card title={tx(plugin.title)} body={tx(plugin.body)} art={<PluginMock />} />

          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card title={tx(site.title)} body={tx(site.body)} art={<SiteFixMock />} />
              <Card title={tx(crm.title)} body={tx(crm.body)} art={<CrmMock />} />
            </div>
            <Card title={tx(integrations.title)} body={tx(integrations.body)} art={<IntegrationsMock />} />
          </div>
        </div>
      </Grid>
    </section>
  );
}

function Card({ title, body, art }: { title: string; body: string; art: React.ReactNode }) {
  return (
    /* `overflow-hidden` is what lets the art meet the card's rounded corners
       without each piece having to carry its own clip path. */
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-surface-dark">
      <div className="flex grow flex-col [&>*]:flex-1">{tx(art)}</div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-[20px] leading-7 font-semibold tracking-[-0.1px] text-fg-on-dark lg:text-[24px] lg:leading-8 lg:tracking-[-0.12px]">
          {tx(title)}
        </h3>
        <p className="text-body text-fg-on-dark-secondary">{tx(body)}</p>
      </div>
    </article>
  );
}
