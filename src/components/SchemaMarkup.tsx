import React from "react";
import priceListRaw from "@/data/priceList_raw.json";

/**
 * Structured data (JSON-LD) helpers.
 *
 * Rules used here:
 * - Only mark up what the visitor can see on the page (prices, FAQs, opening hours, address).
 * - Prices come from src/data/priceList_raw.json, the same file that feeds the visible price list.
 * - The clinic itself is described once, in StructuredData.tsx (@id "/#clinic"); every other block points to it.
 */

const baseUrl = () => process.env.NEXT_PUBLIC_SITE_URL || "https://www.yourhealthfirst.uk";
export const clinicId = () => `${baseUrl()}/#clinic`;

/** Prints one JSON-LD block. "<" is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: c.path.startsWith("http") ? c.path : `${baseUrl()}${c.path}`,
        })),
      }}
    />
  );
}

export function FaqJsonLd({ items }: { items: { question: string; answer: string }[] }) {
  const clean = items.filter((f) => f.question && f.answer);
  if (clean.length === 0) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: clean.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }}
    />
  );
}

/* ------------------------------------------------------------------ prices */

type Row = { service: string; price: string; note?: string };
type Section = { id: string; items: Row[] };
const sections = priceListRaw as unknown as Section[];

/** Which price-list sections belong to which treatment page */
const priceSections: Record<string, string[]> = {
  "anti-wrinkles": ["anti-wrinkle"],
  "dermal-fillers": ["dermal-fillers"],
  sunekos: ["sunekos"],
  profhilo: ["profhilo"],
  polynucleotides: ["polynucleotides"],
  sculptra: ["sculptra"],
  "prp-face-body": ["prp-face-body"],
  "prp-hair-loss": ["hair-loss"],
  exosome: ["exosomes-facial", "exosomes-hair"],
  cryolipolysis: ["cryolipolysis"],
  "emsculpt-neo": ["emsculpt-neo"],
  aqualyx: ["aqualyx"],
  microneedling: ["microneedling"],
  mesotherapy: ["mesotherapy"],
  "photo-aging": ["photodynamic-therapy"],
  sclerotherapy: ["sclerotherapy"],
  cryopen: ["cryopen"],
  "vitamin-b12": ["vitamin-b12"],
  phlebotomy: ["phlebotomy-adults", "phlebotomy-children"],
};

const amountOf = (p: string): number => {
  const m = p.replace(/,/g, "").match(/£\s*(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : NaN;
};

/** Rows that are not the treatment itself (consultation fee, dissolving, per-tube centrifuge) */
const skipRow = (r: Row) => /consultation|dissolv|centrifug/i.test(r.service);

function offerFor(slug: string) {
  const ids = priceSections[slug];
  if (!ids) return null;
  const amounts = sections
    .filter((s) => ids.includes(s.id))
    .flatMap((s) => s.items.filter((r) => !skipRow(r)).map((r) => amountOf(r.price)))
    .filter((n) => Number.isFinite(n));
  if (amounts.length === 0) return null;
  return {
    "@type": "AggregateOffer",
    priceCurrency: "GBP",
    lowPrice: Math.min(...amounts),
    highPrice: Math.max(...amounts),
    offerCount: amounts.length,
    url: `${baseUrl()}/en/price-list`,
  };
}

/* --------------------------------------------------------------- treatments */

/** Treatment page: the service, who provides it, the lowest price from the price list, and the breadcrumb trail. */
export function TreatmentJsonLd({
  locale,
  slug,
  name,
  description,
  homeLabel = "Home",
  treatmentsLabel = "Treatments",
}: {
  locale: string;
  slug: string;
  name: string;
  description: string;
  homeLabel?: string;
  treatmentsLabel?: string;
}) {
  const url = `${baseUrl()}/${locale}/treatments/${slug}`;
  const offer = offerFor(slug);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name,
          serviceType: name,
          description,
          url,
          inLanguage: locale,
          provider: { "@type": "MedicalClinic", "@id": clinicId(), name: "YourHealthFirst Clinic" },
          areaServed: { "@type": "City", name: "London" },
          ...(offer ? { offers: offer } : {}),
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: homeLabel, path: `/${locale}` },
          { name: treatmentsLabel, path: `/${locale}/treatments` },
          { name, path: `/${locale}/treatments/${slug}` },
        ]}
      />
    </>
  );
}

/* ---------------------------------------------------------------- price list */

const sectionLabels: Record<string, string> = {
  "general-fees": "Consultation",
  "phlebotomy-adults": "Phlebotomy (adults)",
  "phlebotomy-children": "Phlebotomy (children)",
  "anti-wrinkle": "Anti-wrinkle injections",
  cryolipolysis: "Fat freezing (cryolipolysis)",
  "dermal-fillers": "Dermal fillers",
  "hair-loss": "PRP hair restoration",
  sunekos: "Sunekos",
  sculptra: "Sculptra",
  "emsculpt-neo": "Emsculpt Neo",
  sclerotherapy: "Sclerotherapy",
  "prp-face-body": "PRP facial",
  microneedling: "Microneedling",
  mesotherapy: "Mesotherapy",
  "photodynamic-therapy": "Chemical and photodynamic peels",
  cryopen: "CryoPen",
  profhilo: "Profhilo",
  aqualyx: "Aqualyx",
  "vitamin-b12": "Vitamin B12 injections",
  "exosomes-facial": "Exosomes (face)",
  "exosomes-hair": "Exosomes (hair)",
  polynucleotides: "Polynucleotides",
};

/** The visible price list, as a price catalogue. Mounjaro is left out until Sofia confirms the wording for it. */
export function PriceCatalogJsonLd({ locale }: { locale: string }) {
  const groups = sections
    .filter((s) => s.id !== "mounjaro" && sectionLabels[s.id])
    .map((s) => ({
      "@type": "OfferCatalog",
      name: sectionLabels[s.id],
      itemListElement: s.items
        .map((r) => {
          const amount = amountOf(r.price);
          if (!Number.isFinite(amount)) return null;
          const from = /from/i.test(r.price);
          return {
            "@type": "Offer",
            name: r.service,
            priceSpecification: from
              ? { "@type": "PriceSpecification", minPrice: amount, priceCurrency: "GBP" }
              : { "@type": "PriceSpecification", price: amount, priceCurrency: "GBP" },
            itemOffered: { "@type": "Service", name: r.service },
          };
        })
        .filter(Boolean),
    }));
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        "@id": `${baseUrl()}/${locale}/price-list#catalog`,
        name: "YourHealthFirst Clinic price list",
        url: `${baseUrl()}/${locale}/price-list`,
        provider: { "@type": "MedicalClinic", "@id": clinicId() },
        itemListElement: groups,
      }}
    />
  );
}

/* ------------------------------------------------------------- other pages */

export function WebSiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${baseUrl()}/#website`,
        name: "YourHealthFirst Clinic",
        url: baseUrl(),
        inLanguage: ["en", "ar", "es", "fr", "ru"],
        publisher: { "@id": clinicId() },
      }}
    />
  );
}

/** A plain page (about, contact, gallery, press, blog list, treatments list) tied to the clinic, plus its breadcrumb. */
export function PageJsonLd({
  type,
  locale,
  path,
  name,
  description,
  crumbs,
  extra,
}: {
  type: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";
  locale: string;
  path: string;
  name: string;
  description: string;
  crumbs: { name: string; path: string }[];
  extra?: Record<string, unknown>;
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": type,
          "@id": `${baseUrl()}${path}#webpage`,
          url: `${baseUrl()}${path}`,
          name,
          description,
          inLanguage: locale,
          isPartOf: { "@id": `${baseUrl()}/#website` },
          about: { "@id": clinicId() },
          ...(extra ?? {}),
        }}
      />
      <BreadcrumbJsonLd items={crumbs} />
    </>
  );
}
