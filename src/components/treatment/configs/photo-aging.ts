import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { consultationLine, draftNote, priceOf } from "./util";
import { peelHref, peels } from "./peels";

const wrinkles = priceOf("photodynamic-therapy", /^Anti Wrinkles Peel/i);
const spots = priceOf("photodynamic-therapy", /^Dark Spots Peel/i);
const rosacea = priceOf("photodynamic-therapy", /^Rosacea Peel/i);
const blemish = priceOf("photodynamic-therapy", /^Blemish Peel/i);
const one = priceOf("photodynamic-therapy", /^1 treatment/i);
const four = priceOf("photodynamic-therapy", /^4 treatments/i);

const cfg: NewPageConfig = {
  status: "draft",
  hideName: true,
  whoImage: { src: "/images/treatments/photo-aging/who-panel.jpg", alt: "A small amber glass bottle and a dish of pale peel solution on ivory silk, with a soft green and amber glow in warm golden light" },
  emailSubject: "Photodynamic peel consultation",
  facts: [
    { label: "Results", value: "Results last from 1 to 3 years depending on indication and patient habits", icon: "calendar" },
    { label: "Starting from", value: `${one} for one treatment`, sub: `Course of 4 treatments ${four}`, icon: "target" },
    { label: "Appointment", value: "About 45 minutes", sub: "Avoid the sun for 48 hours afterwards", icon: "clock" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Photodynamic peel prices",
    rows: [
      { label: "Anti Wrinkles Peel", value: wrinkles },
      { label: "Dark Spots Peel", value: spots },
      { label: "Rosacea Peel", value: rosacea },
      { label: "Blemish Peel", value: blemish },
      { label: "4 treatments, any of the above", value: four },
    ],
  },
  whoForExtra: [
    "You have sun damage, wrinkles or signs of photoaging that you would like to improve.",
    "You have dark spots on the face and neckline, or redness, that you want to treat without a harsh peel.",
    "You have type I or type II acne and want a non-invasive option.",
  ],
  taglineExtra: "Anti Wrinkle, Hyperpigmentation, Dark Spots, Blemish (Acne)",
  featureTitles: Object.fromEntries(peels.map((p) => [p.name, p.heading])),
  featureLinks: Object.fromEntries(peels.map((p) => [p.name, peelHref(p)])),
  areas: {
    title: "Chemical peels in London: four peels for four concerns",
    intro:
      "At YourHealthFirst we offer the photodynamic peel in London, a medical chemical peel using Skinox with the Fotoage LED mask. Each peel is activated by a different colour of light and chosen for a different concern: wrinkles, blemishes, dark spots or redness. It is a non-invasive technique that stimulates, regenerates and repairs the skin. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "face",
        title: "Anti Wrinkles Peel",
        text: "Skinox Wrinkles promotes neocollagenesis and is indicated as a facial rejuvenation therapy and for correcting wrinkles. It is activated by the red light of the Fotoage mask.",
        price: wrinkles,
        priceLabel: "From",
      },
      {
        icon: "target",
        title: "Blemish Peel",
        text: "Skinox Blemish is activated by the blue light of the Fotoage mask, and is used for acne-prone and blemished skin.",
        price: blemish,
        priceLabel: "From",
      },
      {
        icon: "sparkle",
        title: "Dark Spots Peel",
        text: "Skinox Dark Spots is activated by the green light of the Fotoage mask and targets dark spots on the face and neckline.",
        price: spots,
        priceLabel: "From",
      },
      {
        icon: "drop",
        title: "Rosacea Peel",
        text: "Skinox Redness improves the appearance of skin with redness. It is activated by the yellow light of the Fotoage mask.",
        price: rosacea,
        priceLabel: "From",
      },
      {
        icon: "layers",
        title: "Combined with other treatments",
        text: "The photodynamic peel can be combined with mesotherapy, fillers, anti-wrinkle treatment, microneedling, laser and carboxytherapy, among others.",
      },
      {
        icon: "chat",
        title: "Not sure which peel?",
        text: "Book a consultation and your practitioner will assess your skin and recommend the peel that suits your concern.",
      },
    ],
  },
  moments: {
    title: "What to expect from a photodynamic peel",
    intro: "The complete treatment takes about 45 minutes. This is how it usually goes.",
    items: [
      { when: "Your consultation", icon: "clipboard", text: "Your practitioner assesses your skin and recommends the peel for your concern, and tells you whether it is suitable." },
      { when: "The treatment", icon: "target", text: "The photosensitive peel is applied, then activated with the matching colour of light from the Fotoage LED mask." },
      { when: "Straight afterwards", icon: "drop", text: "Your practitioner gives you aftercare advice. It is advisable not to expose yourself to the sun for 48 hours after treatment." },
      { when: "Over the following weeks", icon: "sparkle", text: "The skin is stimulated, regenerated and repaired, and the improvement shows as it settles." },
      { when: "1 to 3 years", icon: "calendar", text: "Once treatment is finished, results can last from 1 to 3 years, depending on the indication and your habits." },
    ],
  },
  prices: {
    title: "Photodynamic peel prices in London",
    intro: `Each peel is priced per treatment, or as a course of 4. The consultation is ${consultationLine()}.`,
    cards: [
      {
        title: "Choose your peel",
        icon: "sparkle",
        accent: 1,
        rows: [
          { l: "Anti Wrinkles Peel", p: wrinkles },
          { l: "Dark Spots Peel", p: spots },
          { l: "Rosacea Peel", p: rosacea },
          { l: "Blemish Peel", p: blemish },
        ],
      },
      {
        title: "Treatment or course",
        icon: "layers",
        accent: 2,
        rows: [
          { l: "1 treatment", p: one },
          { l: "4 treatments, any peel", p: four },
        ],
        note: "Your practitioner advises how many treatments suit your skin.",
      },
    ],
    footnote: "Combining peels or treating several areas is agreed with your practitioner.",
    footnoteConfirm: `the live page says the price "varies by area treated, small, medium or large", but the price list has ${one} per treatment and ${four} for 4, whichever peel. Which is current?`,
    consultationText: "At YourHealthFirst we assess your skin and agree which peel suits your concern before any treatment.",
  },
  compare: {
    title: "Photodynamic peel or Fotoage?",
    intro: "These two pages are closely linked. The peel is the treatment, and the Fotoage mask is the light that activates it.",
    cards: [
      {
        name: "Photodynamic peel (Skinox)",
        lead: true,
        rows: [
          { k: "What it is", v: "A photosensitive medical peel, with a different peel for wrinkles, blemishes, dark spots and redness." },
          { k: "Duration", v: "About 45 minutes." },
          { k: "Price", v: `${one} for one treatment, ${four} for 4` },
        ],
      },
      {
        name: "Fotoage photodynamic therapy",
        href: "/photobiodynamic-therapy",
        linkLabel: "Read about Fotoage photodynamic therapy",
        rows: [
          { k: "What it is", v: "The customisable biophotonic LED mask that activates the peel with the right colour of light." },
          { k: "Technique", v: "Non-invasive photobiodynamic therapy that stimulates, regenerates and repairs the skin." },
        ],
      },
    ],
  },
  steps: {
    title: "How the photodynamic peel works in London",
    note: "About 45 minutes",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us what you would like to improve." },
      { icon: "assess", title: "Consultation", text: "Your practitioner assesses your skin and chooses the peel for your concern." },
      { icon: "prepare", title: "Preparation", text: "The skin is prepared and the peel is applied." },
      { icon: "inject", title: "Light activation", text: "The Fotoage LED mask activates the peel with the matching colour of light." },
      { icon: "aftercare", title: "Aftercare", text: "You are advised not to expose yourself to the sun for 48 hours after treatment." },
      { icon: "results", title: "Results", text: "Results can last from 1 to 3 years, depending on the indication and your habits." },
    ],
  },
  approach: "A personalised approach. Your practitioner chooses the peel for your concern, and treatment is only recommended if it is suitable for you.",
  // The answer saved in the content editor still mentions four phases; Sofia says that is wrong
  faqAnswerOverrides: {
    "What is the treatment procedure of Fotoage and Skinox?": "The complete treatment lasts about 45 minutes.",
  },
  extraFaqs: [
    {
      question: "How much does a chemical peel cost in London?",
      answer: `At YourHealthFirst the Anti Wrinkles, Dark Spots, Rosacea and Blemish peels are each ${one} per treatment, and a course of 4 treatments, using any of these peels, is ${four}. The consultation is ${consultationLine()}. See the price table on this page or our full price list.${draftNote("the live page says the price varies by small, medium or large area. Please confirm the current prices")}`,
    },
    {
      question: "Where can I have a chemical peel in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "What is a photodynamic peel?",
      answer: "A photodynamic peel is a medical peel using Skinox, a photosensitive product that is activated by coloured light from the Fotoage LED mask. It is a non-invasive technique that stimulates, regenerates and repairs the skin.",
    },
    {
      question: "How is it different from a normal chemical peel?",
      answer: "A photodynamic peel works with light. The peel is photosensitive and is activated by a specific colour of LED light, chosen for your concern. Your practitioner can explain how it compares with other peels at your consultation.",
    },
    {
      question: "Which peel should I choose?",
      answer: "It depends on your concern. The Anti Wrinkles peel is for wrinkles and rejuvenation, the Blemish peel for acne-prone skin, the Dark Spots peel for pigmentation on the face and neckline, and the Rosacea peel for redness.",
    },
    {
      question: "How many treatments do I need?",
      answer: "Your practitioner agrees this with you at your consultation. A course of 4 treatments is available on our price list, and results can last from 1 to 3 years after treatment.",
    },
    {
      question: "Can I have the peel with other treatments?",
      answer: "Yes. It can be combined with mesotherapy, fillers, anti-wrinkle treatment, microneedling, laser and carboxytherapy, among others. Your practitioner will advise on the order and spacing.",
    },
    {
      question: "Who carries out the treatment?",
      answer: `Our Aesthetic Practitioner & Clinical Director assesses you and carries out your treatment at YourHealthFirst Clinic.${draftNote("please confirm how you want your title written")}`,
    },
  ],
  sofia: {
    stats:
      'In Google Search Console this page was shown 47 times since 16 October at an average position of 8.9, so it already sits on page 1. We have kept the changes light so we do not disturb that ranking. "Chemical peel London" is the main search to add.',
    found: ["Photodynamic peel and photodynamic therapy", "Chemical peels and Skinox peel"],
    better: [
      '"Chemical peels London" and "photodynamic peel" now appear in the headings and the text',
      "A clear price table from your price list",
      "A card for each peel, a timeline of what to expect and a link to the Fotoage page",
      "Eight more questions, including cost, which peel to choose and combining treatments",
    ],
    questions: [
      `The live page says the price "varies by area treated, small, medium or large", but the price list has ${one} per treatment and ${four} for 4, whichever peel. Which is correct?`,
      'Your page says "no significant side effects" and "it does not have any side effects". We have not changed it, but advertising rules can be strict. Do you want to keep this wording?',
      "The page title says chemical peels. Do you also offer other chemical peels, or only the Skinox photodynamic peel?",
      "This page already ranks on page 1. Do you want us to leave it as it is until the other pages are live?",
      "Please check the cards, the timeline, the steps and the comparison. They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("photo-aging", cfg);
export default cfg;
