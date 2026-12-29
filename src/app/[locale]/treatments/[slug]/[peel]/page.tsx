import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import PeelPage from "@/components/treatment/PeelPage";
import "@/components/treatment/configs";
import { getNewPageConfig } from "@/components/treatment/registry";
import { peels } from "@/components/treatment/configs/peels";
import { treatmentDetails } from "@/data/treatments";
import { sanityFetch } from "@/sanity/lib/fetch";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

// One page for each Skinox peel, under the Chemical Peels page.
type Props = { params: Promise<{ locale: string; slug: string; peel: string }> };

const PARENT = "photo-aging";
const find = (slug: string, peel: string) => (slug === PARENT ? peels.find((p) => p.slug === peel) : undefined);

// Rendered on each visit, like the other treatment pages: the header cannot be built ahead of time
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, peel } = await params;
  const item = find(slug, peel);
  if (!item) return {};
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.yourhealthfirst.uk";
  const url = `${baseUrl}/en/treatments/${PARENT}/${item.slug}`;
  const long = `${item.heading} London | YourHealthFirst Clinic`;
  const title = long.length > 60 ? `${item.heading} London | YourHealthFirst` : long;
  const description = `${item.heading} in London: Skinox photodynamic peel with ${item.light.name.toLowerCase()} LED light at 2 Wimpole Street. See what is in it and book a consultation.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [`${baseUrl}${item.image}`] },
  };
}

export default async function Page({ params }: Props) {
  const { locale, slug, peel } = await params;
  const item = find(slug, peel);
  // Follows the Chemical Peels page: hidden on the live website until that page is approved
  const cfg = getNewPageConfig(PARENT);
  if (!item || !cfg) notFound();
  // These pages are written in English only
  if (locale !== "en") redirect(`/${locale}/treatments/${PARENT}`);

  const treatment = treatmentDetails.find((t) => t.slug === PARENT);
  const sanitySettings = await sanityFetch<any>({ query: SITE_SETTINGS_QUERY, tags: ["siteSettings"] });

  return (
    <PeelPage
      peel={item}
      description={treatment?.featureImages?.find((f) => f.title === item.name)?.description ?? ""}
      notSuitable={treatment?.contraindications?.items ?? []}
      draft={cfg.status !== "live"}
      sanitySettings={sanitySettings}
    />
  );
}
