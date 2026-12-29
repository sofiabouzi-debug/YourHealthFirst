import { priceOf } from "./util";

/**
 * The four Skinox peels, one page each. Ingredients, light colour and timings come from the maker's
 * product pages (skymedic.eu, and skymedicuk.co.uk for who Dark Spots and Redness suit).
 */
export type Peel = {
  slug: string;
  /** Same as the picture card title on the Chemical Peels page */
  name: string;
  image: string;
  price: string;
  light: { name: string; nm: number; colour: string; bright: string; tint: string };
  suitedTo: string;
  howItWorks: string[];
  benefits: string[];
  whoFor: string[];
  /** Home care in the maker's range for this peel */
  homeCare: string;
  peel: string[];
  serum: string[];
  /** Only Dark Spots has a fourth step */
  mask?: { ingredients: string[]; text: string };
};

const price = (re: RegExp) => priceOf("photodynamic-therapy", re);

/** A course of four can use any of the peels */
export const coursePrice = price(/^4 treatments/i);

export const peels: Peel[] = [
  {
    slug: "anti-wrinkles-peel",
    name: "Anti Wrinkles Peel",
    image: "/images/treatments/photo-aging/skinox-wrinkles.jpg",
    price: price(/^Anti Wrinkles Peel/i),
    light: { name: "Red", nm: 630, colour: "#b4121f", bright: "#ff7a7a", tint: "#fbeeed" },
    suitedTo: "Fine lines, wrinkles and signs of sun ageing on the face, neck and décolletage.",
    howItWorks: ["The Anti Wrinkles Peel is made for the visible signs of ageing: fine lines, wrinkles, uneven texture and loss of firmness. It brings together a multi-acid peel, an active serum and red light, with the focus on smoothness, hydration, firmness and radiance.", "First the peel exfoliates and refines the surface, which prepares the skin. The serum then adds hyaluronic acid, colloidal gold, peptides and plant ingredients, and the red light of the Fotoage mask activates it."],
    benefits: ["Helps soften the look of fine lines and wrinkles", "Helps skin look firmer and more supple", "Improves the look of luminosity and radiance", "Helps refine uneven skin texture", "Hydrates and conditions the skin", "Supports a skincare routine aimed at signs of ageing", "Combines two specialised formulations in one structured treatment"],
    whoFor: ["You are noticing fine lines or wrinkles", "Your skin has lost some firmness", "Your skin texture looks uneven", "You have signs of sun ageing on the face, neck or décolletage", "You want facial rejuvenation without injections or surgery"],
    homeCare: "Hyalurox Serum and Fotoskinox SPF 50+, used morning and afternoon for a month.",
    peel: ["Glycolic acid", "Mandelic acid", "Lactic acid", "Ferulic acid", "Salicylic acid", "Citric acid", "Kojic acid"],
    serum: ["Two weights of hyaluronic acid", "Colloidal gold", "Centella", "Matrixyl peptide", "Argirelox peptide", "ALA, which responds to the light"],
  },
  {
    slug: "blemish-peel",
    name: "Blemish Peel",
    image: "/images/treatments/photo-aging/skinox-blemish.jpg",
    price: price(/^Blemish Peel/i),
    light: { name: "Blue", nm: 410, colour: "#17489c", bright: "#8cc2ff", tint: "#edf2fb" },
    suitedTo: "Blemish-prone skin, including type I and type II acne.",
    howItWorks: ["The Blemish Peel is made for visible imperfections, excess shine and uneven texture. It pairs a multi-acid peel with a hydrating, skin-conditioning serum, with the aim of a clearer, smoother and more balanced-looking complexion.", "First the peel removes surface build-up and refines the texture of the skin. The serum then adds hyaluronic acid and plant ingredients, and the blue light of the Fotoage mask activates it."],
    benefits: ["Helps refine the look of visible imperfections", "Helps the complexion look clearer and more balanced", "Helps improve uneven skin texture", "Hydrates and conditions the skin", "Helps the skin keep its moisture and suppleness", "Supports a skincare routine aimed at skin clarity", "Combines two specialised formulations in one structured treatment"],
    whoFor: ["Your skin is prone to blemishes", "You have type I or type II acne", "Your skin looks shiny or oily", "Your skin texture is uneven", "You want a non-invasive option"],
    homeCare: "A Blemish cleansing soap and Blemish Serum, used morning and night for a month.",
    peel: ["Azelaic acid", "Mandelic acid", "Salicylic acid"],
    serum: ["Two weights of hyaluronic acid", "Tepezcohuite extract", "Turmeric extract", "Noni extract", "ALA, which responds to the light"],
  },
  {
    slug: "dark-spots-peel",
    name: "Dark Spots Peel",
    image: "/images/treatments/photo-aging/skinox-dark-spots.jpg",
    price: price(/^Dark Spots Peel/i),
    light: { name: "Green", nm: 530, colour: "#17702f", bright: "#7fe09a", tint: "#edf6ee" },
    suitedTo: "Hyperpigmentation, dark spots and uneven tone, including sun spots, melasma and marks left after inflammation.",
    howItWorks: ["The Dark Spots Peel is a depigmenting treatment that is activated by light. It is made for hyperpigmentation and dark spots, to help the complexion look clearer, more even and more radiant.", "The light helps carry the active ingredients into the upper layer of the skin, where the pigment cells sit. The ingredients are chosen to slow the enzymes that make melanin, including tyrosinase, and to break up clusters of pigment that are already there."],
    benefits: ["Targets hyperpigmentation and dark spots", "Light activation helps the brightening ingredients go deeper into the skin", "Addresses several kinds of pigmentation: melasma, sun spots and marks left after inflammation", "Works on new pigment production as well as existing patches", "Helps even out skin tone", "Combines light with targeted ingredients in a professional treatment"],
    whoFor: ["You have melasma", "You have sun spots (solar lentigines)", "You have marks left after inflammation or breakouts", "Creams on their own have not done enough", "You have stubborn pigmentation and want light and active ingredients together"],
    homeCare: "Fotoskinox Serum and Fotoskinox SPF 50+, used morning and afternoon for a month.",
    peel: ["Glycolic acid", "Mandelic acid", "Kojic acid", "Phytic acid", "Tranexamic acid", "Salicylic acid"],
    serum: ["Hyaluronic acid", "Niacinamide", "Tranexamic acid", "Colloidal gold", "Pomegranate extract", "Albatin", "Melanostatine", "Tyrostat"],
    mask: {
      ingredients: ["Azelaic acid", "Arbutin", "Kojic acid", "Ferulic acid"],
      text: "Applied in clinic and left on for 30 minutes to 8 hours. You can rinse it off at home.",
    },
  },
  {
    slug: "rosacea-peel",
    name: "Rosacea Peel",
    image: "/images/treatments/photo-aging/skinox-redness.jpg",
    price: price(/^Rosacea Peel/i),
    light: { name: "Yellow", nm: 590, colour: "#8a5d00", bright: "#ffd24d", tint: "#fcf4e2" },
    suitedTo: "Redness-prone and sensitive skin, including rosacea and couperose.",
    howItWorks: ["The Rosacea Peel is made for skin that is prone to redness and sensitivity. It helps the complexion look calmer and more even, and improves the look of skin tone and texture.", "The yellow light activates the serum and helps take its soothing ingredients into the skin. They are chosen to support the walls of the small blood vessels, so that redness and flushing show less, to calm over-reactive skin and to strengthen the skin barrier against irritants and triggers."],
    benefits: ["Made for redness and sensitive skin", "Helps reduce visible redness and flushing", "Strengthens the skin barrier so skin is more resilient", "Improves the comfort and health of reactive skin", "Helps even out skin tone and texture", "A professional treatment designed around redness-prone skin"],
    whoFor: ["You have rosacea", "You have erythema (persistent redness)", "You have couperose (small visible vessels)", "Your skin reacts to weather, temperature changes or skincare products", "You want a gentle treatment and may not tolerate stronger procedures"],
    homeCare: "The Redness home care serum and Fotoskinox SPF 50+, used morning and afternoon for a month.",
    peel: ["Azelaic acid", "Mandelic acid", "Phytic acid", "Lactic acid"],
    serum: ["Hyaluronic acid", "Azeloglycine", "Colloidal silver", "Coralline", "Arabian cotton"],
  },
];

export const peelHref = (p: Peel) => `/treatments/photo-aging/${p.slug}`;
