import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

// Old WordPress URLs that Google still lists. Each one goes to the closest page on the new site.
const legacyRedirects: [string, string][] = [
  ["/profhilo", "/en/treatments/profhilo"],
  ["/anti-wrinkle-botox", "/en/treatments/anti-wrinkles"],
  ["/our-services/anti-wrinkle-injections-botox", "/en/treatments/anti-wrinkles"],
  ["/tag/botox", "/en/treatments/anti-wrinkles"],
  ["/tag/botox-injections", "/en/treatments/anti-wrinkles"],
  ["/tag/anti-wrinkles", "/en/treatments/anti-wrinkles"],
  ["/tag/hyperhidrosis", "/en/treatments/anti-wrinkles"],
  ["/cryolipolysis-fat-freezing", "/en/treatments/cryolipolysis"],
  ["/tag/cryolipolysis-chelsea", "/en/treatments/cryolipolysis"],
  ["/tag/cryolipolysis-results", "/en/treatments/cryolipolysis"],
  ["/tag/cryolipolysis-london", "/en/treatments/cryolipolysis"],
  ["/cryotherapy-near-me", "/en/treatments/cryopen"],
  ["/exosome-exo-ox", "/en/treatments/exosome"],
  ["/our-services/prp-face-and-body", "/en/treatments/prp-face-body"],
  ["/tag/prp", "/en/treatments/prp-hair-loss"],
  ["/tag/alopecia", "/en/treatments/prp-hair-loss"],
  ["/tag/hair-loss-clinic-near-me", "/en/treatments/prp-hair-loss"],
  ["/our-services/phlebotomy-blood-drawn-centrifugal-service", "/en/treatments/phlebotomy"],
  ["/tag/blood-centrifugal", "/en/treatments/phlebotomy"],
  ["/our-services/vitamin-b12", "/en/treatments/vitamin-b12"],
  ["/our-services/microsclerotherapy-spider-veins", "/en/treatments/sclerotherapy"],
  ["/1st-customizable-biophotonic-mask", "/en/photobiodynamic-therapy"],
  ["/photobiodynamic-therapy/https-yourhealthfirst-uk-photobiodynamic-therapy", "/en/photobiodynamic-therapy"],
  ["/sofia-bouzian", "/en/about-us"],
  ["/dr-malgorzata-stanzek", "/en/about-us"],
  ["/refund-policy", "/en/price-list"],
  // Old WordPress pages that Search Console still lists and that used to end in a 404 (checked 1 Dec 2026)
  ["/polynucleotides", "/en/treatments/polynucleotides"],
  ["/sclerotherapy-spider-veins", "/en/treatments/sclerotherapy"],
  ["/sculptra", "/en/treatments/sculptra"],
  ["/sunekos-treatment", "/en/treatments/sunekos"],
  ["/our-services/profhilo", "/en/treatments/profhilo"],
  ["/find-us", "/en/contact-us"],
  ["/our-services", "/en/treatments"],
  ["/contactus", "/en/contact-us"],
  ["/hair-loss-treatment", "/en/treatments/prp-hair-loss"],
  ["/vitamin-b12-injections-near-me", "/en/treatments/vitamin-b12"],
  ["/prp-face-body-rejuvenation", "/en/treatments/prp-face-body"],
  ["/photodynamic-therapy", "/en/photobiodynamic-therapy"],
  ["/our-services/photodinamic-aesthetic-medicine", "/en/photobiodynamic-therapy"],
  ["/pricing", "/en/price-list"],
  ["/mesotherapy", "/en/treatments/mesotherapy"],
  ["/our-services/mesotherapy", "/en/treatments/mesotherapy"],
  ["/our-services/cryolipolysis-lose-weight", "/en/treatments/cryolipolysis"],
  ["/phlebotomy-blood-drawn-and-centrifugal-london", "/en/treatments/phlebotomy"],
  ["/phlebotomy-blood-drawn-centrifugal-service", "/en/treatments/phlebotomy"],
  ["/tag/phlebotomy-service", "/en/treatments/phlebotomy"],
  ["/tag/prp-clinic-in-harley-street", "/en/treatments/prp-hair-loss"],
  ["/tag/hair-loss-clinic-in-harley-street", "/en/treatments/prp-hair-loss"],
];

// Pages that Google already lists without a language in the address (for example /treatments/sculptra).
// The language middleware sends them to /en with a temporary 307, so Google keeps both addresses and splits the
// credit between them. A permanent redirect tells Google to use the /en address. The home page "/" is left alone
// because it chooses the language.
const noLocaleSections = [
  "treatments",
  "price-list",
  "about-us",
  "contact-us",
  "gallery",
  "press",
  "blogs",
  "blog",
  "photobiodynamic-therapy",
  "longevity",
  "home-skincare",
  "cookie-policy",
  "privacy-policy",
  "terms",
];
const noLocaleRedirects = noLocaleSections.flatMap((section) => [
  { source: `/${section}`, destination: `/en/${section}`, permanent: true },
  { source: `/${section}/:path*`, destination: `/en/${section}/:path*`, permanent: true },
]);

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 92],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async headers() {
    const isPreview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
    if (isPreview) {
      return [
        {
          source: "/:path*",
          headers: [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow",
            },
          ],
        },
      ];
    }
    return [];
  },
  async redirects() {
    return [
      {
        source: "/cryolipolysis",
        destination: "/en/treatments/cryolipolysis",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/cryolipolysis",
        destination: "/:locale/treatments/cryolipolysis",
        permanent: true,
      },
      {
        source: "/anti-wrinkles-injections",
        destination: "/en/treatments/anti-wrinkles",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/anti-wrinkles-injections",
        destination: "/:locale/treatments/anti-wrinkles",
        permanent: true,
      },
      {
        source: "/prp-hair-loss",
        destination: "/en/treatments/prp-hair-loss",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/prp-hair-loss",
        destination: "/:locale/treatments/prp-hair-loss",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/treatments/prp",
        destination: "/:locale/treatments/prp-hair-loss",
        permanent: true,
      },
      {
        source: "/our-services/anti-wrinkle-injections",
        destination: "/en/treatments/anti-wrinkles",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/our-services/anti-wrinkle-injections",
        destination: "/:locale/treatments/anti-wrinkles",
        permanent: true,
      },
      {
        source: "/phlebotomy",
        destination: "/en/treatments/phlebotomy",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/phlebotomy",
        destination: "/:locale/treatments/phlebotomy",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/en/blogs",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/blog",
        destination: "/:locale/blogs",
        permanent: true,
      },
      {
        source: "/testimonials",
        destination: "/en",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/testimonials",
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/images/about/collage-3.jpg1",
        destination: "/images/about/collage-3.jpg",
        permanent: true,
      },
      {
        source: "/dermal-fillers-and-its-uses",
        destination: "/en/treatments/dermal-fillers",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|ary|es|fr|ru)/dermal-fillers-and-its-uses",
        destination: "/:locale/treatments/dermal-fillers",
        permanent: true,
      },
      ...legacyRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      ...noLocaleRedirects,
      // Safety nets for old WordPress pages not listed above (specific rules above win)
      { source: "/our-services/:slug", destination: "/en/treatments", permanent: true },
      { source: "/tag/:slug", destination: "/en/blogs", permanent: true },
      {
        source: "/intent/:path*",
        destination: "/studio/intent/:path*",
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
