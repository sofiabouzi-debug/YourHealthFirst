import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SafeImage from "@/components/SafeImage";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { getAllLocalizedBlogPosts } from "@/data/localizedBlogs";
import { sanityFetch } from "@/sanity/lib/fetch";
import { BLOGS_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import { getSanityAttribute } from "@/sanity/lib/dataAttribute";
import { seoMeta } from "@/data/seoMeta";
import { PageJsonLd } from "@/components/SchemaMarkup";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.yourhealthfirst.uk";
  const t = await getTranslations({ locale, namespace: "BlogPage" });
  const seo = locale === "en" ? seoMeta.blogs : undefined;
  const title = seo?.title ?? `${t("heading")} | Medical & Aesthetics Articles — YourHealthFirst Clinic`;
  const description = seo?.description ?? t("subtitle");
  const canonicalUrl = `${baseUrl}/${locale}/blogs`;
  const imageUrl = `${baseUrl}/images/hero-desk.jpg`;

  return {
    title: seo ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "YourHealthFirst Clinic — Harley Street London",
      locale: locale === "en" ? "en_GB" : locale,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "Health & Aesthetics Blog — YourHealthFirst Clinic London",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

const categoryColorBySlug: Record<string, string> = {
  "private-phlebotomy-london-blood-collection": "text-[#7a6248] bg-[#7a6248]/10",
  "how-to-prepare-for-a-blood-test": "text-[#7a6248] bg-[#7a6248]/10",
  "blood-tests-adults-children-london": "text-[#7a6248] bg-[#7a6248]/10",
  "what-to-expect-home-phlebotomy-visit": "text-[#7a6248] bg-[#7a6248]/10",
  "manage-anxiety-during-blood-collection": "text-[#7a6248] bg-[#7a6248]/10",
  "why-book-private-phlebotomy-london": "text-[#7a6248] bg-[#7a6248]/10",
  "prp-and-exosome-therapy-advanced-rejuvenation-for-hair-face-and-body": "text-tan bg-tan/10",
  "prp-injections-for-hair-loss-treatment": "text-tan bg-tan/10",
  "cryolipolysis-fat-freezing": "text-rust bg-rust/10",
  "anti-wrinkles-injections": "text-[#5c4425] bg-[#5c4425]/10",
  "prp-hair-loss": "text-tan bg-tan/10",
  "dermal-fillers-and-its-uses": "text-[#5c4425] bg-[#5c4425]/10",
  "prp-and-exosome-therapy": "text-tan bg-tan/10",
  "prp-injections-for-hair-loss": "text-tan bg-tan/10",
};

async function BlogsPageContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";
  const t = await getTranslations({ locale, namespace: "BlogPage" });

  const [sanityBlogs, sanitySettings] = await Promise.all([
    sanityFetch<any>({
      query: BLOGS_PAGE_QUERY,
      tags: ["blogsPage"],
    }),
    sanityFetch<any>({
      query: SITE_SETTINGS_QUERY,
      tags: ["siteSettings"],
    }),
  ]);
  const docId = "blogsPage";

  const heroBadge = (isEn && sanityBlogs?.badgeText) || t("badge");
  const heroTitle = (isEn && sanityBlogs?.heroTitle) || t("heading");
  const heroSubtitle = (isEn && sanityBlogs?.heroSubtitle) || t("subtitle");
  const questionTitle = (isEn && sanityBlogs?.questionTitle) || t("questionTitle");
  const questionDesc = (isEn && sanityBlogs?.questionDesc) || t("questionDesc");
  const contactUsText = (isEn && sanityBlogs?.contactUsText) || t("contactUs");

  const allLocalized = getAllLocalizedBlogPosts(locale);
  const posts = allLocalized.map((b) => ({
    slug: b.slug,
    title: b.title,
    excerpt: b.excerpt,
    date: b.date,
    category: b.category,
    image: b.image,
    href: `/blog/${b.slug}`,
  }));

  return (
    <div className="flex flex-col">
      <Header sanitySettings={sanitySettings} />

      {/* Page hero */}
      <section className="relative w-full bg-[linear-gradient(90deg,#7a6248_0%,#b49b7d_50%,#7a6248_100%)] pt-[111px]">
        <div className="mx-auto max-w-[1400px] px-5 py-[80px] lg:py-[100px]">
          <div className="w-fit rounded-full border-[0.8px] border-white/20 px-3 py-2">
            <p
              className="text-[13px] font-semibold leading-[20.8px] tracking-[3px] text-tan uppercase"
              data-sanity={getSanityAttribute(docId, "blogsPage", "badgeText")}
            >
              {heroBadge}
            </p>
          </div>
          <h1
            className="mt-4 font-display text-[42px] leading-[46px] font-bold tracking-[-1px] text-cream uppercase lg:text-[64px] lg:leading-[70px]"
            data-sanity={getSanityAttribute(docId, "blogsPage", "heroTitle")}
          >
            {heroTitle}
          </h1>
          <p
            className="mt-3 max-w-[560px] font-nav text-[16px] leading-[26px] text-white/60"
            data-sanity={getSanityAttribute(docId, "blogsPage", "heroSubtitle")}
          >
            {heroSubtitle}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-tan/40 to-transparent" />
      </section>

      {/* Blog posts */}
      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] py-[80px] lg:py-[100px]">
          {/* Featured post */}
          <div className="mb-12">
            <Link
              href={posts[0].href}
              className="group flex flex-col overflow-hidden rounded-[14px] border border-black/8 bg-white transition-shadow hover:shadow-lg lg:flex-row"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-cream lg:aspect-auto lg:h-[380px] lg:w-[560px] lg:shrink-0 flex items-center justify-center">
                <SafeImage
                  src={posts[0].image}
                  alt={posts[0].title}
                  className="h-full w-full object-contain bg-[#f7f5f0] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center gap-5 p-8 lg:p-12">
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[12px] font-semibold tracking-[0.5px] uppercase ${
                      categoryColorBySlug[posts[0].slug] ?? "text-body-text bg-body-text/10"
                    }`}
                  >
                    {posts[0].category}
                  </span>
                  <span className="text-[13px] text-body-text/50">{posts[0].date}</span>
                </div>
                <h2 className="font-subheading text-[24px] font-medium leading-[30px] tracking-[-1px] text-forest uppercase lg:text-[30px] lg:leading-[36px]">
                  {posts[0].title}
                </h2>
                <p className="text-[15px] leading-[25px] text-body-text">
                  {posts[0].excerpt}
                </p>
                <span className="font-nav text-[13px] font-semibold tracking-[0.5px] text-tan uppercase transition-opacity group-hover:opacity-70">
                  {t("readMore")}
                </span>
              </div>
            </Link>
          </div>

          {/* Remaining posts grid */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(1).map((post) => (
              <Link
                key={post.slug}
                href={post.href}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-black/8 bg-white transition-shadow hover:shadow-lg"
              >
                {/* Image */}
                <div className="aspect-[16/9] w-full overflow-hidden bg-cream">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.5px] uppercase ${
                        categoryColorBySlug[post.slug] ?? "text-body-text bg-body-text/10"
                      }`}
                    >
                      {post.category}
                    </span>
                    <span className="text-[12px] text-body-text/50">{post.date}</span>
                  </div>
                  <h3 className="font-subheading text-[16px] font-semibold leading-[22px] tracking-[-0.6px] text-forest uppercase">
                    {post.title}
                  </h3>
                  <p className="flex-1 text-[14px] leading-[22px] text-body-text line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="font-nav text-[12px] font-semibold tracking-[0.5px] text-tan uppercase transition-opacity group-hover:opacity-70">
                    {t("readMore")}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="w-full bg-cream px-5">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-6 py-[80px] text-center">
          <h2
            className="font-subheading text-[28px] font-medium leading-[34px] tracking-[-1.2px] text-forest uppercase lg:text-[36px] lg:leading-[42px]"
            data-sanity={getSanityAttribute(docId, "blogsPage", "questionTitle")}
          >
            {questionTitle}
          </h2>
          <p
            className="max-w-[440px] text-[16px] leading-[27px] text-body-text"
            data-sanity={getSanityAttribute(docId, "blogsPage", "questionDesc")}
          >
            {questionDesc}
          </p>
          <Link
            href="/contact-us"
            className="inline-flex h-14 items-center justify-center rounded-[8px] bg-[#a8896a] px-8 font-nav text-[15px] font-semibold tracking-[-0.3px] text-cream transition-opacity hover:opacity-90"
            data-sanity={getSanityAttribute(docId, "blogsPage", "contactUsText")}
          >
            {contactUsText}
          </Link>
        </div>
      </section>

      <Footer sanitySettings={sanitySettings} />
    </div>
  );
}

/** Adds the structured data for this page around the page itself. */
export default async function BlogsPage(props: Parameters<typeof BlogsPageContent>[0]) {
  const { locale } = await props.params;
  return (
    <>
      <PageJsonLd
        type="CollectionPage"
        locale={locale}
        path={`/${locale}/blogs`}
        name="Blogs | YourHealthFirst Clinic"
        description="Blogs at YourHealthFirst Clinic, 2 Wimpole Street, London."
        crumbs={[{ name: "Home", path: `/${locale}` }, { name: "Blogs", path: `/${locale}/blogs` }]}
      />
      <BlogsPageContent {...props} />
    </>
  );
}
