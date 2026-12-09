/**
 * English search-result titles and descriptions.
 *
 * First version: Sofia's SEO sheets (30 Oct 2026). Rewritten 1 Dec 2026 after the Search Console review:
 * every title now leads with the phrase people search ("<treatment> London"), and every description gives
 * one concrete fact (a "from" price from src/data/priceList_raw.json, a session count or a time) plus a call to action.
 *
 * - Titles are used as-is (no brand suffix is added) and stay at 60 characters or fewer.
 * - Descriptions stay at 155 characters or fewer so Google does not cut them off.
 * - Only the English pages use these. Other languages keep their own translated titles.
 * - Not included on purpose: Mounjaro (waiting on Sofia's go-ahead for the wording), and the
 *   "coming soon" Longevity and Home Skincare pages, which are hidden from Google.
 * - When a price changes in priceList_raw.json, update the matching description here.
 */
export type SeoMeta = { title: string; description: string };

export const seoMeta = {
  home: {
    title: "Aesthetic Clinic London, Wimpole Street | YourHealthFirst",
    description:
      "YourHealthFirst Clinic, 2 Wimpole Street, Marylebone: anti-wrinkle, dermal fillers, Profhilo, PRP hair restoration and blood tests. Book a consultation.",
  },
  about: {
    title: "Sofia Bouzian | Aesthetic Practitioner, London",
    description:
      "Meet Sofia Bouzian, MSc-qualified founder of YourHealthFirst Clinic on Wimpole Street, offering personalised skin, hair and rejuvenation care.",
  },
  treatments: {
    title: "Aesthetic Treatments London | YourHealthFirst",
    description:
      "All treatments at YourHealthFirst Clinic, Wimpole Street: anti-wrinkle, dermal fillers, Profhilo, PRP hair, fat freezing, blood tests and more. See prices.",
  },
  priceList: {
    title: "Aesthetic Treatment Prices London | YourHealthFirst",
    description:
      "Price list for YourHealthFirst Clinic, London: anti-wrinkle from £100, dermal fillers from £200, Profhilo £300, PRP hair £400. £50 consultation.",
  },
  gallery: {
    title: "Before and After Gallery London | YourHealthFirst",
    description:
      "See before and after photos from YourHealthFirst Clinic in London, by treatment. Results vary, so book a consultation to discuss what is realistic for you.",
  },
  blogs: {
    title: "Aesthetic & Skincare Advice London | YourHealthFirst",
    description:
      "Guides from YourHealthFirst Clinic in London on PRP hair loss, fat freezing, dermal fillers, anti-wrinkle injections and private blood tests.",
  },
  press: {
    title: "YourHealthFirst Clinic in the Press | London",
    description:
      "Read news and media features about YourHealthFirst Clinic in London, its services and updates. Contact the clinic for press enquiries.",
  },
  contact: {
    title: "Contact YourHealthFirst | Wimpole Street, London",
    description:
      "Book a consultation at 2 Wimpole Street, London W1G 0EB. Email, call 0207 225 3582 or WhatsApp. A few minutes from Oxford Circus and Bond Street.",
  },
  treatment: {
    "anti-wrinkles": {
      title: "Anti-Wrinkle Injections London | From £100 | YourHealthFirst",
      description:
        "Anti-wrinkle injections in London at YourHealthFirst, from £100 an area. Appointments take 15 to 30 minutes and results show in about 2 weeks.",
    },
    "dermal-fillers": {
      title: "Dermal Fillers London | Lips, Cheeks, Chin | YourHealthFirst",
      description:
        "Dermal fillers in London at YourHealthFirst: lips from £200, chin from £250, cheeks from £350. Juvederm, Stylage, Teoxane, Restylane. Book a consultation.",
    },
    sunekos: {
      title: "Sunekos London | Skin Booster from £200 | YourHealthFirst",
      description:
        "Sunekos London (also searched as Sune Kos) at YourHealthFirst on Wimpole Street. A skin booster from £200, with courses of 4. Book a consultation.",
    },
    profhilo: {
      title: "Profhilo London | Skin Booster from £300 | YourHealthFirst",
      description:
        "Profhilo London at YourHealthFirst, Wimpole Street: 2 sessions 4 weeks apart, from £300 a treatment. See before and after photos and book a consultation.",
    },
    polynucleotides: {
      title: "Polynucleotides London | Eyes, Face, Neck | YourHealthFirst",
      description:
        "Polynucleotide treatment in London at YourHealthFirst: eyes £250, face £499, neck £499, hair £250. £50 consultation, free if you go ahead.",
    },
    sculptra: {
      title: "Sculptra London | Collagen Stimulator | YourHealthFirst",
      description:
        "Sculptra London at YourHealthFirst, Wimpole Street: gradual, natural-looking results over 2 to 3 sessions, from £600. Book a consultation.",
    },
    "prp-face-body": {
      title: "PRP Facial London | Vampire Facial | YourHealthFirst",
      description:
        "PRP facial London at YourHealthFirst: PRP (vampire facial) from £399, or A-PRP Cellular Matrix with hyaluronic acid from £599. Book a consultation.",
    },
    "prp-hair-loss": {
      title: "PRP Hair Loss Treatment London | From £400 | YourHealthFirst",
      description:
        "PRP for hair loss in London at YourHealthFirst: Standard £400, Advanced Cellular Matrix £600 or Supreme with exosomes £800. Book a hair consultation.",
    },
    exosome: {
      title: "Exosome Therapy London | Skin & Hair | YourHealthFirst",
      description:
        "Exosome therapy in London at YourHealthFirst for skin and hair: £800 for 1 session, or £500 each when you book 4 together. Book a consultation.",
    },
    cryolipolysis: {
      title: "Fat Freezing London | Cryolipolysis | YourHealthFirst",
      description:
        "Fat freezing (cryolipolysis) in London at YourHealthFirst: 1 area £400, 2 areas £800, 3 areas £1,000. Non-surgical, no downtime. Book a consultation.",
    },
    "emsculpt-neo": {
      title: "Emsculpt Neo London | Muscle & Fat | YourHealthFirst",
      description:
        "Emsculpt Neo London at YourHealthFirst: designed to build muscle and reduce fat, with no downtime. £200 a session, or 4 for £600. Book a consultation.",
    },
    aqualyx: {
      title: "Aqualyx Fat Dissolving London | YourHealthFirst",
      description:
        "Aqualyx fat-dissolving injections in London at YourHealthFirst, from £250 an area, including chin, jawline, abdomen and thighs. Book a consultation.",
    },
    microneedling: {
      title: "Microneedling London | £150 a Session | YourHealthFirst",
      description:
        "Microneedling in London at YourHealthFirst, £150 a session. Book a consultation to discuss your skin concerns, suitability and aftercare.",
    },
    mesotherapy: {
      title: "Mesotherapy London | Skin & Hair | YourHealthFirst",
      description:
        "Mesotherapy in London at YourHealthFirst: small areas £200, medium £250, large £275. Consultation free if you book treatment.",
    },
    "photo-aging": {
      title: "Chemical Peels London | YourHealthFirst",
      description:
        "Chemical and photodynamic peels in London at YourHealthFirst, from £200: anti-wrinkle, dark spots, rosacea and blemish peels. Book a consultation.",
    },
    sclerotherapy: {
      title: "Sclerotherapy London | Spider Veins | YourHealthFirst",
      description:
        "Sclerotherapy London for spider and thread veins at YourHealthFirst: £350 a session for up to 4 to 5 veins. Book a £50 consultation.",
    },
    cryopen: {
      title: "CryoPen Skin Tag Removal London | YourHealthFirst",
      description:
        "CryoPen in London at YourHealthFirst: skin tags from £20, age spots from £35, plus warts and milia. £20 assessment. Book an appointment.",
    },
    "vitamin-b12": {
      title: "Vitamin B12 Injections London | From £60 | YourHealthFirst",
      description:
        "Vitamin B12 injections in London at YourHealthFirst: £60 for a single injection or £200 for a course of 4. Consultation free with treatment.",
    },
    phlebotomy: {
      title: "Private Blood Tests & Phlebotomy London | YourHealthFirst",
      description:
        "Private blood draws in London at YourHealthFirst, from £80 for adults and £120 for children, plus a centrifuge service. Book by email, phone or WhatsApp.",
    },
  },
  blog: {
    "prp-and-exosome-therapy-advanced-rejuvenation-for-hair-face-and-body": {
      title: "PRP & Exosome Therapy: Hair, Face & Body | YourHealthFirst",
      description:
        "A guide to PRP and exosome therapy for hair, face and body from YourHealthFirst Clinic in London, to help you plan a consultation.",
    },
    "prp-injections-for-hair-loss-treatment": {
      title: "PRP Injections for Hair Loss London | YourHealthFirst",
      description:
        "What to know about PRP injections for hair loss in London: how the treatment works, who it suits and what to ask at your consultation.",
    },
    "cryolipolysis-fat-freezing": {
      title: "Fat Freezing (Cryolipolysis): How It Works | YourHealthFirst",
      description:
        "How fat freezing (cryolipolysis) works, who it suits and what to expect, explained by YourHealthFirst Clinic in London.",
    },
    "anti-wrinkles-injections": {
      title: "Anti-Wrinkle Injections: What to Know | YourHealthFirst",
      description:
        "Everything to know about anti-wrinkle injections: how they work, what to expect and how to prepare, from YourHealthFirst Clinic in London.",
    },
    "prp-hair-loss": {
      title: "PRP for Hair Loss: A Complete Guide | YourHealthFirst",
      description:
        "A complete guide to PRP for hair loss: how it works, who it suits, sessions and results, from YourHealthFirst Clinic in London.",
    },
    "dermal-fillers-and-its-uses": {
      title: "Dermal Fillers and Their Uses: Full Guide | YourHealthFirst",
      description:
        "A complete guide to dermal fillers and their uses, including areas, how long they last and aftercare, from YourHealthFirst Clinic in London.",
    },
    "private-phlebotomy-london-blood-collection": {
      title: "Private Phlebotomy in London: Your Guide | YourHealthFirst",
      description:
        "A guide to private phlebotomy and blood collection at YourHealthFirst Clinic in London: how it works and how to book.",
    },
    "how-to-prepare-for-a-blood-test": {
      title: "How to Prepare for a Blood Test | YourHealthFirst",
      description:
        "How to prepare for a blood test: fasting, water, medication and what to bring, from the phlebotomy team at YourHealthFirst Clinic in London.",
    },
    "blood-tests-adults-children-london": {
      title: "Blood Tests for Adults & Children London | YourHealthFirst",
      description:
        "What to expect from blood tests for adults and children at YourHealthFirst Clinic in London, and how to book.",
    },
    "what-to-expect-home-phlebotomy-visit": {
      title: "Home Phlebotomy Visit: What to Expect | YourHealthFirst",
      description:
        "What to expect during a home phlebotomy visit, from preparation to aftercare, explained by YourHealthFirst Clinic in London.",
    },
    "manage-anxiety-during-blood-collection": {
      title: "Managing Anxiety During Blood Tests | YourHealthFirst",
      description:
        "Practical tips for managing anxiety during blood collection, from the phlebotomy team at YourHealthFirst Clinic in London.",
    },
    "why-book-private-phlebotomy-london": {
      title: "Why Book Private Phlebotomy in London? | YourHealthFirst",
      description:
        "Why choose private phlebotomy in London: appointment times, privacy and care at YourHealthFirst Clinic.",
    },
  },
} satisfies {
  [key: string]: SeoMeta | { [slug: string]: SeoMeta };
};

export type SeoTreatmentSlug = keyof typeof seoMeta.treatment;

export function getEnglishTreatmentSeo(slug: string): SeoMeta | undefined {
  return (seoMeta.treatment as Record<string, SeoMeta>)[slug];
}

export function getEnglishBlogSeo(slug: string): SeoMeta | undefined {
  return (seoMeta.blog as Record<string, SeoMeta>)[slug];
}
