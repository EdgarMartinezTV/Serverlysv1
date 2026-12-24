import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Band } from "../../hosting/_components/band";
import { JsonLd } from "@/components/ui/json-ld";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { HtmlLang } from "@/app/(en)/restaurant-websites/_components/html-lang";
import { breadcrumbGraph, canonical, pageMetadata } from "@/lib/seo";
import { breadcrumbTrail } from "@/data/routes";
import { INDUSTRY_HUB, industries, industryPath } from "@/data/industries";
import { photosFor } from "@/data/industries/photos";
import type { Locale } from "@/data/industries/types";
import { designFromPrice, formatDesignPrice } from "@/data/design-plans";

/**
 * Index of every industry website page, in each language. Also lists the two
 * industries built before this template existed (restaurants, cleaning), which
 * have their own richer pages and URLs.
 */
const COPY = {
  en: {
    title: "Website Design by Industry | Serverlys",
    description: "Websites designed for your trade: salons, law firms, contractors, dentists, accountants and more, each built around what that business needs.",
    h1: "Website design for your industry",
    lede: "Every trade needs different things from a website. Pick yours to see what we build for it and what it costs.",
    intro: (from: string) =>
      `A roofer needs inspection requests after a storm, a dentist needs new-patient forms and insurance answered up front, a law firm needs intake that screens cases. Each page below is written for one trade: the features that trade's website needs, the pages it usually has, the tools it connects and the questions owners ask before hiring a designer. Every one is built on the same custom website design plans, from ${from}.`,
    plansLink: "See the website design plans",
    covers: "What it covers",
    pagesCount: (n: number) => `${n} typical pages`,
    sectionTitle: "What every industry page covers",
    sections: [
      { title: "The features that trade needs", text: "Five or six features written for that business, such as booking for salons, emergency calls first for electricians or intake that screens cases for lawyers. Nothing generic." },
      { title: "The pages a typical site has", text: "The site map we usually build for that trade, from the homepage to services, team, gallery and contact, so you can see the scope before you ask." },
      { title: "The tools it connects", text: "Booking, scheduling, payments, CRM and review platforms that businesses in that trade already use, linked or embedded rather than replaced." },
      { title: "The rules that shape the site", text: "Where they apply, the advertising, privacy or licensing rules that affect what the website can say, such as patient privacy for medical practices." },
      { title: "The questions owners ask", text: "Four or five questions that trade asks before hiring a designer, such as what it costs and how long it takes, answered with the real plan prices." },
    ],
    extra: [
      {
        href: "/restaurant-websites",
        name: "Restaurants",
        image: "/restaurant/diners.jpg",
        covers: ["Digital menu", "Online ordering and reservations", "Local SEO and a bilingual AI assistant"],
      },
      {
        href: "/cleaning-company-websites",
        name: "Cleaning companies",
        image: "/cleaning/window-cleaner.jpg",
        covers: ["Quote requests", "Booking integrations", "Mobile-friendly design and local SEO"],
      },
    ],
  },
  es: {
    title: "Diseño web por sector | Serverlys",
    description: "Sitios web diseñados para su sector: salones, bufetes, contratistas, dentistas, contadores y más, cada uno construido según lo que necesita ese negocio.",
    h1: "Diseño web para su sector",
    lede: "Cada sector necesita cosas distintas de un sitio web. Elija el suyo para ver qué construimos y cuánto cuesta.",
    intro: (from: string) =>
      `Un techador necesita solicitudes de inspección después de una tormenta, un dentista necesita formularios para pacientes nuevos y los seguros explicados desde el principio, un bufete necesita un formulario de consulta que filtre los casos. Cada página de abajo está escrita para un sector: las funciones que necesita su sitio web, las páginas que suele tener, las herramientas que conecta y las preguntas que hacen los dueños antes de contratar a un diseñador. Todas usan los mismos planes de diseño web a medida, desde ${from}.`,
    plansLink: "Ver los planes de diseño web",
    covers: "Qué incluye",
    pagesCount: (n: number) => `${n} páginas típicas`,
    sectionTitle: "Qué cubre cada página por sector",
    sections: [
      { title: "Las funciones que necesita ese sector", text: "Cinco o seis funciones escritas para ese negocio, como reservas para salones, llamadas de emergencia primero para electricistas o formularios que filtran casos para abogados. Nada genérico." },
      { title: "Las páginas de un sitio típico", text: "El mapa del sitio que solemos construir para ese sector, desde el inicio hasta servicios, equipo, galería y contacto, para que veas el alcance antes de preguntar." },
      { title: "Las herramientas que conecta", text: "Reservas, agendas, pagos, CRM y plataformas de reseñas que ya usan los negocios de ese sector, enlazadas o integradas en lugar de reemplazadas." },
      { title: "Las reglas que dan forma al sitio", text: "Cuando aplican, las reglas de publicidad, privacidad o licencias que afectan lo que el sitio puede decir, como la privacidad de los pacientes para consultorios médicos." },
      { title: "Las preguntas de los dueños", text: "Cuatro o cinco preguntas que ese sector hace antes de contratar a un diseñador, como cuánto cuesta y cuánto tarda, respondidas con los precios reales de los planes." },
    ],
    extra: [
      {
        href: "/es/restaurant-websites",
        name: "Restaurantes",
        image: "/restaurant/diners.jpg",
        covers: ["Menú digital", "Pedidos en línea y reservaciones", "SEO local y asistente con IA bilingüe"],
      },
      {
        href: "/es/cleaning-company-websites",
        name: "Empresas de limpieza",
        image: "/cleaning/window-cleaner.jpg",
        covers: ["Solicitudes de cotización", "Integración de reservas", "Diseño para celular y SEO local"],
      },
    ],
  },
} as const;

/** The design-plans page each hub links back to (no /es twin exists for it). */
const PLANS_PATH = "/website-design";

export function hubMetadata(locale: Locale): Metadata {
  const c = COPY[locale];
  const meta = pageMetadata({ title: c.title, description: c.description, path: INDUSTRY_HUB[locale] });
  return {
    ...meta,
    alternates: {
      ...meta.alternates,
      languages: {
        "en-US": canonical(INDUSTRY_HUB.en),
        "es-US": canonical(INDUSTRY_HUB.es),
        "x-default": canonical(INDUSTRY_HUB.en),
      },
    },
  };
}

export function IndustryHub({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const items = [
    ...industries.map((i) => ({
      href: industryPath(i.slug, locale),
      name: i[locale].name,
      image: photosFor(i.slug)[0]?.src as string | undefined,
      covers: i[locale].needs.slice(0, 3).map((n) => n.title) as readonly string[],
      pages: i[locale].pages.length as number | undefined,
    })),
    ...c.extra.map((e) => ({ ...e, pages: undefined as number | undefined })),
  ].sort((a, b) => a.name.localeCompare(b.name, locale));
  return (
    <>
      {locale !== "en" && <HtmlLang lang={locale} />}
      <JsonLd data={breadcrumbGraph(breadcrumbTrail(INDUSTRY_HUB[locale]))} />
      <Band tone="dark" labelledBy="hub-heading">
        <div className="mx-auto max-w-[760px] text-center">
          <h1 id="hub-heading" className="display-lg text-white">{c.h1}</h1>
          <p className="mx-auto mt-5 max-w-[60ch] text-body-lg text-fg-on-dark-secondary">{c.lede}</p>
        </div>
      </Band>
      <Band tone="subtle" className="py-12 lg:py-16">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-body-lg text-fg-secondary">{c.intro(formatDesignPrice(designFromPrice))}</p>
          <p className="mt-5">
            <Link href={PLANS_PATH} className="text-body font-semibold text-primary underline underline-offset-4 hover:text-primary-hover">
              {c.plansLink}
            </Link>
          </p>
        </div>
      </Band>
      <Band labelledBy="hub-list">
        <h2 id="hub-list" className="sr-only">{c.h1}</h2>
        <ul className="mx-auto grid max-w-[1080px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i, n) => (
            <li key={i.href}>
              <Link
                href={i.href}
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-canvas-secondary text-body font-semibold text-fg transition-colors duration-fast hover:bg-brand-50"
              >
                {i.image && (
                  /* Decorative (the card text names the trade). The first row
                     can sit in the first viewport, so it is not lazy. */
                  <span className="relative block aspect-[16/9] w-full">
                    <Image
                      src={i.image}
                      alt=""
                      fill
                      sizes="(min-width: 1080px) 350px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, calc(100vw - 32px)"
                      loading={n < 3 ? "eager" : "lazy"}
                      className="object-cover"
                    />
                  </span>
                )}
                <span className="flex flex-1 flex-col p-5">
                  <span>{i.name}</span>
                  <span className="mt-3 text-small font-normal text-fg-secondary">
                    <span className="sr-only">{c.covers}: </span>
                    {i.covers.join(" · ")}
                  </span>
                  {i.pages !== undefined && (
                    <span className="mt-2 text-small font-normal text-fg-muted">{c.pagesCount(i.pages)}</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>
      <Band tone="subtle" labelledBy="hub-covers">
        <div className="mx-auto max-w-[1080px]">
          <h2 id="hub-covers" className="text-center display-md text-fg">{c.sectionTitle}</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.sections.map((s) => (
              <li key={s.title} className="rounded-2xl bg-canvas p-6">
                <h3 className="text-body font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 text-body text-fg-secondary">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>
      <PageBreadcrumbs trail={breadcrumbTrail(INDUSTRY_HUB[locale])} />
    </>
  );
}
