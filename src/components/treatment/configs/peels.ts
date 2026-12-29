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
    peel: ["Azelaic acid", "Mandelic acid", "Salicylic acid"],
    serum: ["Two weights of hyaluronic acid", "Tepezcohuite extract", "Turmeric extract", "Noni extract", "ALA, which responds to the light"],
  },
  {
    slug: "dark-spots-peel",
    name: "Dark Spots Peel",
    image: "/images/treatments/photo-aging/skinox-dark-spots.jpg",
    price: price(/^Dark Spots Peel/i),
    light: { name: "Green", nm: 530, colour: "#17702f", bright: "#7fe09a", tint: "#edf6ee" },
    suitedTo: "Dark spots and uneven tone, including sun spots, melasma and marks left after inflammation.",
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
    peel: ["Azelaic acid", "Mandelic acid", "Phytic acid", "Lactic acid"],
    serum: ["Hyaluronic acid", "Azeloglycine", "Colloidal silver", "Coralline", "Arabian cotton"],
  },
];

export const peelHref = (p: Peel) => `/treatments/photo-aging/${p.slug}`;
