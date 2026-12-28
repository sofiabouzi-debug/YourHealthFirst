import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { consultationLine, draftNote, priceOf } from "./util";

const eyes = priceOf("polynucleotides", /^Eyes/i);
const face = priceOf("polynucleotides", /^Face/i);
const neck = priceOf("polynucleotides", /^Neck/i);
const hair = priceOf("polynucleotides", /^Hair/i);

const cfg: NewPageConfig = {
  status: "live",
  priceFrom: `From ${eyes}`,
  hideName: true,
  whoImage: { src: "/images/treatments/polynucleotides/who-panel.jpg", alt: "A gold-capped glass vial of clear serum and a fine sterile syringe on ivory silk beside eucalyptus in warm golden light" },
  emailSubject: "Polynucleotides consultation",
  facts: [
    { label: "Results", value: "Initial improvement in 2–4 weeks, full results over a few months, lasting 6–12 months", icon: "calendar" },
    { label: "Starting from", value: `${eyes} for eyes or hair`, sub: `Face ${face}, neck ${neck}`, icon: "target" },
    { label: "Course", value: "3–4 sessions, 2–4 weeks apart", sub: "Agreed at your consultation", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Polynucleotide prices",
    rows: [
      { label: "Eyes", value: eyes },
      { label: "Face", value: face },
      { label: "Neck", value: neck },
      { label: "Hair", value: hair },
    ],
  },
  whoForExtra: [
    "You would like to improve skin quality, hydration and texture rather than add volume.",
    "You are bothered by fine lines or crepey skin around the eyes, on the neck or on the décolletage.",
    "You want a gradual, natural-looking improvement, and you are happy to have a course of sessions.",
  ],
  areas: {
    title: "Polynucleotides in London: where they can be used",
    intro:
      "At YourHealthFirst we offer polynucleotide injections in London as a skin rejuvenation treatment, also known as PDRN. A polynucleotides treatment works on the quality of the skin rather than adding volume, so it is often chosen for the delicate under-eye area, the face, the neck and the hair and scalp. Every plan starts with a consultation at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "eye",
        title: "Under-eyes",
        text: "The delicate skin around the eyes can show fine lines, crepiness and fatigue marks. Polynucleotides may improve hydration, elasticity and the look of the area, in selected patients.",
        price: eyes,
        priceLabel: "From",
      },
      {
        icon: "face",
        title: "Face and cheeks",
        text: "For fine lines and early wrinkles, uneven texture, dull or tired-looking skin and changes in elasticity.",
        price: face,
        priceLabel: "From",
      },
      {
        icon: "neck",
        title: "Neck",
        text: "To support the look of fine lines, uneven texture and reduced elasticity on the neck.",
        price: neck,
        priceLabel: "From",
      },
      {
        icon: "chest",
        title: "Décolletage",
        text: "Often exposed to sunlight, the décolletage can develop fine lines and uneven texture. Polynucleotides may be an option for selected patients.",
        confirm: "the price list has no décolletage price. Is it priced as the neck, or confirmed at consultation?",
      },
      {
        icon: "hand",
        title: "Hands",
        text: "Ageing hands can show changes in texture, fine lines and reduced elasticity. Treatment can form part of a personalised plan.",
        confirm: "the price list has no price for hands. Do you treat hands, and at what price?",
      },
      {
        icon: "sparkle",
        title: "Hair and scalp",
        text: "Polynucleotides are also used to support hair follicles and the condition of the scalp.",
        price: hair,
        priceLabel: "From",
      },
    ],
  },
  moments: {
    title: "What to expect from polynucleotide treatment",
    intro: "Polynucleotide treatment is usually a course of sessions. This is how it tends to go.",
    items: [
      { when: "Your consultation", icon: "clipboard", text: "Your practitioner assesses your skin, reviews your medical history, allergies and goals, and tells you whether polynucleotides are right for you." },
      { when: "The session", icon: "target", text: "The area is cleansed, and a topical anaesthetic cream is applied beforehand for comfort. Small amounts of product are then injected with a fine needle." },
      { when: "Straight afterwards", icon: "drop", text: "Small raised bumps at the injection sites, redness and mild swelling are common, and they usually settle over a few days." },
      { when: "After 2–4 weeks", icon: "sparkle", text: "Most patients notice an improvement in skin texture and moisture. This is also when a follow-up session is usually due." },
      { when: "Over a few months", icon: "layers", text: "Full results develop as collagen forms. A course is typically 3–4 sessions, spaced 2–4 weeks apart." },
      { when: "6–12 months", icon: "calendar", text: "Results typically last 6–12 months, depending on your skin and lifestyle. Maintenance treatments are recommended to prolong them." },
    ],
  },
  prices: {
    title: "Polynucleotides prices in London",
    intro: `Polynucleotides are priced by area. The consultation is ${consultationLine()}.`,
    cards: [
      {
        title: "Face and neck",
        icon: "face",
        accent: 1,
        rows: [
          { l: "Face", p: face },
          { l: "Neck", p: neck },
        ],
        note: "For skin quality, texture and elasticity.",
      },
      {
        title: "Eyes and hair",
        icon: "eye",
        accent: 2,
        rows: [
          { l: "Eyes", p: eyes },
          { l: "Hair", p: hair },
        ],
        note: "For the under-eye area, and for hair and scalp.",
      },
    ],
    footnote: "A course is typically 3–4 sessions, 2–4 weeks apart. Your practitioner confirms what you need after your consultation.",
    footnoteConfirm: `the live page says "From £399 per session", but the price list has ${eyes} for eyes, ${face} for face, ${neck} for neck and ${hair} for hair. Which is current? Is there a course price?`,
    consultationText: "At YourHealthFirst we assess your skin, review your medical history and agree a plan with you before any treatment.",
  },
  compare: {
    title: "Polynucleotides or dermal fillers?",
    intro: "Both treatments involve injections, but they have different purposes. At your consultation we explain which suits your concern.",
    cards: [
      {
        name: "Polynucleotides",
        lead: true,
        rows: [
          { k: "Aim", v: "To improve the quality of the skin: hydration, texture and elasticity." },
          { k: "Result", v: "Gradual and natural-looking, building up over a few months." },
          { k: "Sessions", v: "A course of about 3–4 sessions, 2–4 weeks apart." },
          { k: "Price", v: `From ${eyes} for eyes or hair, ${face} for face or neck` },
        ],
      },
      {
        name: "Dermal fillers",
        href: "/treatments/dermal-fillers",
        linkLabel: "Read about dermal fillers",
        rows: [
          { k: "Aim", v: "To add volume or contour facial features." },
          { k: "Result", v: "Visible straight away." },
          { k: "Good for", v: "Lips, cheeks, jawline and other areas that need shape or volume." },
        ],
      },
    ],
  },
  steps: {
    title: "How polynucleotide treatment works in London",
    note: "A consultation first, then a course of sessions",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which area you would like to treat." },
      { icon: "assess", title: "Consultation", text: "Your practitioner assesses your skin and reviews your medical history, allergies, previous treatments and goals." },
      { icon: "prepare", title: "Preparation", text: "The area is cleansed, and a topical anaesthetic may be offered to help comfort." },
      { icon: "inject", title: "Injections", text: "Small amounts of the polynucleotide product are injected into the skin with a fine needle." },
      { icon: "aftercare", title: "Aftercare", text: "You receive personalised aftercare advice, including how to manage temporary swelling, redness or bruising." },
      { icon: "results", title: "Review", text: "A follow-up may be arranged to assess progress and discuss further sessions." },
    ],
  },
  approach: "A personalised approach. Your practitioner assesses your skin and agrees how many sessions you need, and treatment is only recommended if it is appropriate for you.",
  extraFaqs: [
    {
      question: "How much do polynucleotides cost in London?",
      answer: `At YourHealthFirst polynucleotides are ${eyes} for the eyes, ${face} for the face, ${neck} for the neck and ${hair} for hair. The consultation is ${consultationLine()}. See the price table on this page or our full price list.${draftNote("the live page says From £399 per session. Please confirm the current prices")}`,
    },
    {
      question: "Where can I have polynucleotide injections in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "What is the difference between polynucleotides and PDRN?",
      answer: "They are the same treatment. PDRN stands for polydeoxyribonucleotide, and polynucleotides are the purified DNA fragments used in it. You will see both names for the same skin booster.",
    },
    {
      question: "What are polynucleotides made from?",
      answer: "Polynucleotides are purified DNA fragments, commonly sourced from fish such as salmon or trout, depending on the product. If you have a known fish or seafood allergy, tell your practitioner before your appointment so the product can be checked.",
    },
    {
      question: "Are polynucleotides better than dermal fillers?",
      answer: "They do different jobs. Dermal fillers add volume or contour, while polynucleotides focus on skin quality, hydration and elasticity. Some patients have both, and your practitioner can advise which suits your concern.",
    },
    {
      question: "Are polynucleotides better than Botox?",
      answer: "Polynucleotides aren't universally better than Botox. They do completely different jobs, so which one wins depends on what's actually causing your lines or skin concerns. Polynucleotides focus on skin quality, hydration and elasticity, while Botox relaxes the muscles that create expression lines. Your practitioner can advise which suits your concern.",
    },
    {
      question: "Can polynucleotides help with crepey skin?",
      answer: "Yes. Polynucleotides work best on thin, crepey or dehydrated skin, such as under the eyes, neck or chest, making it look smoother and firmer. They can also help firm and subtly tighten mild skin laxity, mainly by boosting collagen, elastin and skin elasticity over time, rather than giving an instant lifted or surgical result.",
    },
    {
      question: "Can polynucleotides be used under the eyes?",
      answer: "Yes. Under-eye polynucleotide treatment may be considered for fine lines, crepey skin and texture around the eyes in appropriately selected patients. Where traditional fillers are not suitable, it can be a gentler option.",
    },
    {
      question: "Can polynucleotides help with hair?",
      answer: "Polynucleotides are also used on the scalp to support the follicles and the condition of the scalp. Hair is priced separately on our price list, and your practitioner will explain what to expect at your consultation.",
    },
    {
      question: "Is 2 sessions of polynucleotides enough?",
      answer: "Two sessions of polynucleotides can be enough for mild concerns or a subtle boost, though 4 sessions, spaced roughly 2–4 weeks apart, are more commonly used for fuller, cumulative skin quality results. Your practitioner will agree the number with you at your consultation.",
    },
    {
      question: "Who should not have polynucleotide treatment?",
      answer: "Treatment may need to be postponed or avoided in pregnancy or breastfeeding, with an active infection or inflammation at the injection site, or with a known hypersensitivity to the product. A consultation is required to establish whether treatment is appropriate for you.",
    },
    {
      question: "Who gives the treatment?",
      answer: `Our Aesthetic Practitioner & Clinical Director assesses you and gives your treatment at YourHealthFirst Clinic.${draftNote("please confirm how you want your title written")}`,
    },
    {
      question: "Is there a polynucleotide treatment clinic near me in London?",
      answer: "Yes. If you are searching for polynucleotides near me in central London, at YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
  ],
  sofia: {
    stats:
      'In Google Search Console, the searches for polynucleotides were shown about 790 times since 16 October. The main search, "polynucleotides", averages position 46, and "polynucleotide", "polynucleotides treatment" and "polynucleotide injection" all sit on page 4 to 5. There are no London searches yet, so adding "polynucleotides London" to the headings is the easy win.',
    found: [
      "Polynucleotides and polynucleotide (singular)",
      "Polynucleotides treatment and polynucleotide injection",
      "What is a polynucleotide",
      "PDRN and PDRN skin booster",
    ],
    better: [
      '"Polynucleotides London" and "polynucleotide injections" now appear in the headings and the text',
      "A clear price table from your price list",
      "Cards for each area, a timeline of what to expect and a comparison with dermal fillers",
      "Ten more questions, including PDRN, hair and who should not have it",
    ],
    questions: [
      `The live page says "From £399 per session", but the price list has ${eyes} for eyes, ${face} for face, ${neck} for neck and ${hair} for hair. Which is correct? Is there a course price?`,
      "The price list has no price for the décolletage or the hands. Do you treat them, and at what price?",
      "Your page describes polynucleotides as regenerative and says they \"modify DNA expression\", and lists benefits like \"reduces pigmentation\". These are strong claims, and advertising rules can be strict. We have not changed anything. Do you want to keep this wording or soften it?",
      "Do you use a particular product, and is it made from salmon or trout? We have only written that it is commonly fish-derived.",
      "Please check the cards, the timeline, the steps and the comparison. They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("polynucleotides", cfg);
export default cfg;
