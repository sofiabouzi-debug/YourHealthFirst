import { priceOf } from "./util";

/**
 * The four Skinox peels, one page each. Ingredients, light colour and timings come from the maker's
 * product pages (skymedic.eu, and skymedicuk.co.uk for who Dark Spots and Redness suit).
 */
export type Peel = {
  slug: string;
  /** Same as the picture card title on the Chemical Peels page */
  name: string;
  /** The heading shown on the site, with the search words for the concern */
  heading: string;
  image: string;
  price: string;
  light: { name: string; nm: number; colour: string; bright: string; tint: string };
  suitedTo: string;
  about: string;
  howItWorks: string[];
  benefits: string[];
  whoFor: string[];
  /** Home care in the maker's range for this peel */
  homeCare: string;
  peelText: string;
  serumText: string;
  /** Only Dark Spots has a fourth step */
  mask?: { text: string };
};

const price = (re: RegExp) => priceOf("photodynamic-therapy", re);

/** A course of four can use any of the peels */
export const coursePrice = price(/^4 treatments/i);

export const peels: Peel[] = [
  {
    slug: "anti-wrinkles-peel",
    name: "Anti Wrinkles Peel",
    heading: "Anti Wrinkle Peel",
    image: "/images/treatments/photo-aging/skinox-wrinkles.jpg",
    price: price(/^Anti Wrinkles Peel/i),
    light: { name: "Red", nm: 630, colour: "#b4121f", bright: "#ff7a7a", tint: "#fbeeed" },
    suitedTo: "Fine lines, wrinkles and signs of sun ageing on the face, neck and décolletage.",
    about: "The Anti Wrinkles Peel is made for the visible signs of ageing: fine lines, wrinkles, uneven texture and loss of firmness. It brings together a multi-acid peel, an active serum and red light in one structured treatment, with the focus on smoother, firmer, well hydrated and more radiant looking skin.",
    howItWorks: ["The treatment works in three phases. First, the peel exfoliates and refines the surface of the skin, which prepares it for the serum. Its blend of exfoliating and antioxidant acids is chosen with smoothness, luminosity and texture in mind.", "Second, the active serum is applied. It combines low and high molecular weight hyaluronic acid with colloidal gold, specialised peptides and plant ingredients to hydrate and condition the skin. Third, the red light of the Fotoage mask activates the serum, completing the photobiodynamic treatment."],
    benefits: ["The peel helps to soften the look of fine lines and wrinkles and leaves skin looking firmer and more supple. It helps refine uneven texture and improves the look of luminosity and radiance.", "The serum also hydrates and conditions the skin. Because two specialised formulations are combined with light in a single appointment, it fits naturally into a skincare routine aimed at the signs of ageing."],
    whoFor: ["This peel suits you if you are noticing fine lines or wrinkles, if your skin has lost some firmness, or if its texture looks uneven. It can be used on the face, neck and décolletage, including where the sun has left its mark over the years.", "It is also an option if you want to refresh your skin without injections or surgery. Your practitioner looks at your skin first and tells you whether it is the right peel for you."],
    homeCare: "Hyalurox Serum and Fotoskinox SPF 50+, used morning and afternoon for a month.",
    peelText: "Your session begins with the peel, which is applied for up to 3 minutes and then neutralised. It combines glycolic, mandelic, lactic, ferulic, salicylic, citric and kojic acids.",
    serumText: "Next, the light-activated serum is applied, covered and left to absorb for 10 minutes. It contains two weights of hyaluronic acid, colloidal gold, centella, Matrixyl and Argirelox peptides, and ALA, the ingredient that responds to the light.",
  },
  {
    slug: "blemish-peel",
    name: "Blemish Peel",
    heading: "Blemish (Acne) Peel",
    image: "/images/treatments/photo-aging/skinox-blemish.jpg",
    price: price(/^Blemish Peel/i),
    light: { name: "Blue", nm: 410, colour: "#17489c", bright: "#8cc2ff", tint: "#edf2fb" },
    suitedTo: "Blemish-prone skin, including type I and type II acne.",
    about: "The Blemish Peel is made for visible imperfections, excess shine and uneven texture, including type I and type II acne. It pairs a multi-acid peel with a hydrating, skin-conditioning serum and blue light, with the aim of a clearer, smoother and more balanced looking complexion.",
    howItWorks: ["The treatment works in three phases. First, the peel removes surface build-up and refines the texture of the skin, using azelaic, mandelic and salicylic acids.", "Second, the active serum is applied. It combines low and high molecular weight hyaluronic acid with plant-derived ingredients, to keep the skin moisturised, smooth and balanced. Third, the blue light of the Fotoage mask activates the serum, completing the photobiodynamic treatment."],
    benefits: ["The peel helps refine the look of visible imperfections and uneven texture, and helps the complexion look clearer and more balanced.", "Exfoliation is only half of it. The serum hydrates and conditions the skin and helps it keep its moisture and suppleness, so skin clarity is addressed without leaving hydration behind."],
    whoFor: ["This peel suits you if your skin is prone to blemishes, if you have type I or type II acne, or if your skin looks shiny, oily or uneven in texture.", "It is also an option if you are looking for a non-invasive treatment. Your practitioner looks at your skin first and tells you whether it is the right peel for you."],
    homeCare: "A Blemish cleansing soap and Blemish Serum, used morning and night for a month.",
    peelText: "Your session begins with the peel, which is applied for up to 3 minutes and then neutralised. It combines azelaic, mandelic and salicylic acids.",
    serumText: "Next, the light-activated serum is applied, covered and left to absorb for 10 minutes. It contains two weights of hyaluronic acid, tepezcohuite, turmeric and noni extracts, and ALA, the ingredient that responds to the light.",
  },
  {
    slug: "dark-spots-peel",
    name: "Dark Spots Peel",
    heading: "Hyperpigmentation & Dark Spot Peel",
    image: "/images/treatments/photo-aging/skinox-dark-spots.jpg",
    price: price(/^Dark Spots Peel/i),
    light: { name: "Green", nm: 530, colour: "#17702f", bright: "#7fe09a", tint: "#edf6ee" },
    suitedTo: "Hyperpigmentation, dark spots and uneven tone, including sun spots, melasma and marks left after inflammation.",
    about: "The Dark Spots Peel is a light-activated depigmenting treatment made for hyperpigmentation and dark spots, including sun spots, melasma and marks left after inflammation. It is designed to help the complexion look clearer, more even and more radiant.",
    howItWorks: ["The treatment brings together an exfoliating peel, a depigmenting serum and green light. The peel prepares the skin, and the serum is then applied to it.", "Green light helps carry the active ingredients into the upper layer of the skin, where the cells that make pigment sit. The ingredients are chosen to slow the enzymes involved in making melanin, including tyrosinase, and to break up clusters of pigment that are already there. A brightening mask completes the treatment."],
    benefits: ["The peel targets hyperpigmentation and dark spots and helps to even out skin tone. It addresses several kinds of pigmentation, including melasma, sun spots and marks left after inflammation.", "It works in two directions, on new pigment being produced as well as on the patches that are already visible, and it combines light with targeted ingredients in one professional treatment."],
    whoFor: ["This peel suits you if you have melasma, sun spots (solar lentigines) or marks left behind after inflammation or breakouts.", "It is also worth considering if creams on their own have not done enough, or if you have stubborn pigmentation and want light and active ingredients working together. Your practitioner looks at your skin first and tells you whether it is the right peel for you."],
    homeCare: "Fotoskinox Serum and Fotoskinox SPF 50+, used morning and afternoon for a month.",
    peelText: "Your session begins with the peel, which is applied for up to 3 minutes and then neutralised. It combines glycolic, mandelic, kojic, phytic, tranexamic and salicylic acids.",
    serumText: "Next, the light-activated serum is applied, covered and left to absorb for 10 minutes. It contains hyaluronic acid, niacinamide, tranexamic acid, colloidal gold, pomegranate extract, Albatin, Melanostatine and Tyrostat.",
    mask: { text: "A brightening mask with azelaic acid, arbutin, kojic acid and ferulic acid is applied in clinic and left on for 30 minutes to 8 hours. You can rinse it off at home." },
  },
  {
    slug: "rosacea-peel",
    name: "Rosacea Peel",
    heading: "Rosacea Peel",
    image: "/images/treatments/photo-aging/skinox-redness.jpg",
    price: price(/^Rosacea Peel/i),
    light: { name: "Yellow", nm: 590, colour: "#8a5d00", bright: "#ffd24d", tint: "#fcf4e2" },
    suitedTo: "Redness-prone and sensitive skin, including rosacea and couperose.",
    about: "The Rosacea Peel is made for skin that is prone to redness and sensitivity, including rosacea and couperose. It is designed to help the complexion look calmer and more even, and to improve the look of skin tone and texture.",
    howItWorks: ["The treatment brings together a peel, a soothing serum and yellow light, in a protocol designed around sensitive skin.", "The yellow light activates the serum and helps take its ingredients into the skin. They are chosen to support the walls of the small blood vessels, so that redness and flushing show less, to calm over-reactive skin and to strengthen the skin barrier against irritants and triggers."],
    benefits: ["The peel helps reduce visible redness and flushing and helps to even out skin tone and texture.", "It also strengthens the skin barrier, so that skin is more resilient, and improves the comfort and health of skin that reacts easily."],
    whoFor: ["This peel suits you if you have rosacea, erythema (persistent redness) or couperose (small visible vessels), or general redness and sensitivity.", "It is also an option if your skin reacts to weather, changes of temperature or skincare products, or if you want a gentle treatment and may not tolerate stronger procedures. Your practitioner looks at your skin first and tells you whether it is the right peel for you."],
    homeCare: "The Redness home care serum and Fotoskinox SPF 50+, used morning and afternoon for a month.",
    peelText: "Your session begins with the peel, which is applied for up to 3 minutes and then neutralised. It combines azelaic, mandelic, phytic and lactic acids.",
    serumText: "Next, the light-activated serum is applied, covered and left to absorb for 10 minutes. It contains hyaluronic acid, azeloglycine, colloidal silver, coralline and Arabian cotton.",
  },
];

export const peelHref = (p: Peel) => `/treatments/photo-aging/${p.slug}`;
