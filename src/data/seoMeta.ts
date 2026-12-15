/**
 * English search-result titles and descriptions (from Sofia's SEO sheets, 30 Oct 2026).
 *
 * - Titles are used as-is (no brand suffix is added) and stay at 60 characters or fewer.
 * - Descriptions stay at 160 characters or fewer so Google does not cut them off.
 * - Only the English pages use these. Other languages keep their own translated titles.
 * - Not included on purpose: Mounjaro (waiting on Sofia's go-ahead for the wording), and the
 *   "coming soon" Longevity and Home Skincare pages, which are hidden from Google.
 */
export type SeoMeta = { title: string; description: string };

export const seoMeta = {
  home: {
    title: "Aesthetic Clinic London | YourHealthFirst Clinic",
    description:
      "Discover YourHealthFirst Clinic on Wimpole Street, London, for personalised aesthetic treatments, skin rejuvenation and hair restoration. Book a consultation.",
  },
  about: {
    title: "Sofia Bouzian | Aesthetic Practitioner London",
    description:
      "Meet Sofia Bouzian, an experienced aesthetic practitioner in London. Learn about YourHealthFirst Clinic’s personalised skin, hair and rejuvenation care.",
  },
  treatments: {
    title: "Aesthetic Treatments London | YourHealthFirst",
    description:
      "Explore aesthetic treatments at YourHealthFirst Clinic in London, including skin rejuvenation, facial aesthetics, PRP and hair restoration. Find your treatment.",
  },
  priceList: {
    title: "Aesthetic Treatment Prices London | YourHealthFirst",
    description:
      "Explore treatment prices at YourHealthFirst Clinic in London. Review aesthetic, skin rejuvenation and hair restoration treatments before you book.",
  },
  gallery: {
    title: "Aesthetic Treatment Gallery London | YourHealthFirst",
    description:
      "View images from YourHealthFirst Clinic in London to learn about aesthetic treatments and areas. Results vary; book a consultation to discuss your goals.",
  },
  blogs: {
    title: "Aesthetic & Skincare Advice | YourHealthFirst Clinic",
    description:
      "Read skincare, aesthetic treatment and rejuvenation advice from YourHealthFirst Clinic in London to help you prepare questions for a professional consultation.",
  },
  press: {
    title: "YourHealthFirst Clinic in the Press | London",
    description:
      "Read news and media features about YourHealthFirst Clinic in London, its services and updates. Contact the clinic for press enquiries and further information.",
  },
  contact: {
    title: "Contact YourHealthFirst Clinic | Wimpole Street, London",
    description:
      "Contact YourHealthFirst Clinic at Wimpole Street, London, to ask about treatments, prices and appointments. Get in touch by phone, email or through the website.",
  },
  treatment: {
    "anti-wrinkles": {
      title: "Anti-Wrinkle Injections London | YourHealthFirst",
      description:
        "Anti-wrinkle injections in London near Harley Street at YourHealthFirst Clinic, for forehead lines, frown lines and crow's feet. Book a consultation.",
    },
    "dermal-fillers": {
      title: "Dermal Fillers London | Harley Street | YourHealthFirst",
      description:
        "Dermal fillers in London at YourHealthFirst Clinic near Harley Street, including cheeks, chin, jawline and tear troughs. Book a consultation.",
    },
    sunekos: {
      title: "Sunekos London | Skin Booster Treatment | YourHealthFirst",
      description:
        "Sunekos treatment in London for the eyes, face and neck at YourHealthFirst Clinic. Book a consultation to discuss suitability and a personalised plan.",
    },
    profhilo: {
      title: "Profhilo London | Skin Booster Treatment | YourHealthFirst",
      description:
        "Profhilo treatment at YourHealthFirst Clinic in London, near Harley Street. Find out how many sessions you may need and discuss suitability at a consultation.",
    },
    polynucleotides: {
      title: "Polynucleotides London | Skin Treatment | YourHealthFirst",
      description:
        "Polynucleotide injections in London at YourHealthFirst Clinic, including under the eyes. Book a consultation to discuss suitability and your options.",
    },
    sculptra: {
      title: "Sculptra London | Collagen Booster | YourHealthFirst",
      description:
        "Sculptra treatment at YourHealthFirst Clinic in London. Find out how long it lasts, then discuss your goals and suitability at a consultation.",
    },
    "prp-face-body": {
      title: "PRP London | PRP Facial & Body Treatment | YourHealthFirst",
      description:
        "PRP treatment in London, including the PRP facial known as the vampire facial, at YourHealthFirst Clinic. Book a consultation to discuss suitability.",
    },
    "prp-hair-loss": {
      title: "PRP Hair Treatment London | Hair Loss | YourHealthFirst",
      description:
        "PRP hair treatment in London for thinning hair and hair loss at YourHealthFirst Clinic. Book a consultation to discuss whether PRP may be right for you.",
    },
    exosome: {
      title: "Exosome Therapy London | Skin & Hair | YourHealthFirst",
      description:
        "Exosome therapy in London for skin and hair, including exosome microneedling, at YourHealthFirst Clinic. Book a consultation to discuss suitability.",
    },
    cryolipolysis: {
      title: "Fat Freezing London | Cryolipolysis | YourHealthFirst",
      description:
        "Fat freezing (cryolipolysis) near Harley Street in central London at YourHealthFirst Clinic. Discuss suitability and body-contouring options at a consultation.",
    },
    "emsculpt-neo": {
      title: "Emsculpt Neo London | Body Sculpting | YourHealthFirst",
      description:
        "Emsculpt Neo body-contouring treatment in London at YourHealthFirst Clinic. Discuss your goals, suitability and options at a consultation.",
    },
    aqualyx: {
      title: "Aqualyx London | Fat Dissolving Injections | YourHealthFirst",
      description:
        "Aqualyx fat dissolving injections in London at YourHealthFirst Clinic. Arrange a consultation to discuss localised areas, suitability and considerations.",
    },
    microneedling: {
      title: "Microneedling London | Skin Treatment | YourHealthFirst",
      description:
        "Microneedling in London at YourHealthFirst Clinic. See before and after photos, then book a consultation to discuss your skin concerns and aftercare.",
    },
    mesotherapy: {
      title: "Mesotherapy London | Skin & Body Treatment | YourHealthFirst",
      description:
        "Mesotherapy in London for the face, neck, hair and body at YourHealthFirst Clinic. Discuss your concerns, options and suitability at a consultation.",
    },
    "photo-aging": {
      title: "Chemical Peels London | Photodynamic Peel | YourHealthFirst",
      description:
        "Chemical peels in London, including the photodynamic peel, at YourHealthFirst Clinic. Arrange a consultation to discuss skin concerns, options and aftercare.",
    },
    sclerotherapy: {
      title: "Sclerotherapy London | Spider Veins | YourHealthFirst",
      description:
        "Sclerotherapy in London for spider veins and thread veins at YourHealthFirst Clinic. Book a consultation to discuss suitability and treatment options.",
    },
    cryopen: {
      title: "CryoPen London | Skin Tag & Wart Removal | YourHealthFirst",
      description:
        "CryoPen treatment in London for skin tags and warts at YourHealthFirst Clinic. Arrange an assessment to discuss the skin concern, suitability and options.",
    },
    "vitamin-b12": {
      title: "B12 Injection London | Vitamin B12 Shots | YourHealthFirst",
      description:
        "Learn about B12 injections and the menopause at YourHealthFirst Clinic in London. Arrange a consultation to discuss your needs and if treatment suits you.",
    },
    phlebotomy: {
      title: "Private Blood Tests London | Phlebotomy | YourHealthFirst",
      description:
        "Private blood tests in London at YourHealthFirst Clinic near Harley Street, with phlebotomy appointments. Contact the clinic about tests and preparation.",
    },
  },
} satisfies {
  [key: string]: SeoMeta | { [slug: string]: SeoMeta };
};

export type SeoTreatmentSlug = keyof typeof seoMeta.treatment;

export function getEnglishTreatmentSeo(slug: string): SeoMeta | undefined {
  return (seoMeta.treatment as Record<string, SeoMeta>)[slug];
}
