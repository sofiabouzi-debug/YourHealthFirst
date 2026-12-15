import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { amount, consultationLine, draftNote, priceOf } from "./util";

const small = priceOf("mesotherapy", /^Small area/i);
const medium = priceOf("mesotherapy", /^Medium area/i);
const large = priceOf("mesotherapy", /^Large area/i);
const course = (price: string, n: number) => (Number.isFinite(amount(price)) ? `£${(amount(price) * n).toLocaleString("en-GB")}` : "");

const cfg: NewPageConfig = {
  status: "live",
  whoAfterRows: true,
  whoImage: { src: "/images/treatments/mesotherapy/who-panel.jpg", alt: "Two glass ampoules of pale golden serum and a fine syringe on ivory silk in warm golden light" },
  emailSubject: "Mesotherapy consultation",
  facts: [
    { label: "Results", value: "Visible improvement after 2–3 sessions; a course of 4–6 sessions is advised", icon: "calendar" },
    { label: "Starting from", value: `${small} per area`, sub: `Medium area ${medium}, large area ${large}`, icon: "target" },
    { label: "Course", value: "4–6 sessions, every two weeks", sub: "Then maintenance 1–2 times a year", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Mesotherapy prices",
    rows: [
      { label: "Small area", value: small },
      { label: "Medium area", value: medium },
      { label: "Large area", value: large },
    ],
  },
  whoForExtra: [
    "Your skin looks dull, tired or dehydrated, and you would like to improve hydration and radiance.",
    "You are concerned about fine lines, uneven texture, pigmentation or dark circles under the eyes.",
    "You have heard of mesotherapy and want to talk it through before you decide.",
  ],
  areas: {
    title: "Mesotherapy in London: face, scalp and body treatments",
    intro:
      "At YourHealthFirst we offer Mesotherapy London treatment for the face, the neck and décolletage, the hands, the scalp and other areas of the body, with the formulation chosen for your skin and your goal. The price depends on the size of the area. Book a consultation to talk through which treatment is right for you. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "face",
        title: "Mesotherapy for the face",
        text: "Mesotherapy for the full face improves hydration, radiance, texture and overall skin quality, and supports the skin's natural regenerative processes.",
        price: medium,
        priceLabel: "From",
      },
      {
        icon: "eye",
        title: "Mesotherapy for under-eyes, dark circles and pigmentation",
        text: "A small, precise area such as the under-eyes can be treated for dark circles, pigmentation, age spots and an uneven skin tone, with a formulation chosen for the concern.",
        price: small,
        priceLabel: "From",
      },
      {
        icon: "neck",
        title: "Mesotherapy for the neck, décolletage and hands",
        text: "The areas that show ageing first can be treated to improve hydration and texture, and to support firmness.",
        price: medium,
        priceLabel: "From",
      },
      {
        icon: "sparkle",
        title: "Hair mesotherapy for the scalp",
        text: "Hair mesotherapy with the U225 Meso Gun is used to nourish the scalp. A small area such as the crown or a receding hairline is priced as a small area, and the full scalp as a large area.",
        price: small,
        priceLabel: "From",
      },
      {
        icon: "target",
        title: "Mesotherapy for localised fat",
        text: "Mesox PPC is the formulation for localised fat and mesolipolysis. Larger areas such as the abdomen and inner thighs are priced as a large area.",
        price: large,
        priceLabel: "From",
      },
      {
        icon: "layers",
        title: "Mesotherapy with PRP, microneedling or injectables",
        text: "Mesotherapy can be part of a broader skin rejuvenation programme and may be combined with PRP, microneedling, anti-wrinkle injections or dermal fillers, where clinically appropriate.",
      },
    ],
  },
  moments: {
    title: "What to expect from mesotherapy",
    intro: "Mesotherapy has minimal downtime, and skin quality improves progressively over a course. This is how treatment usually unfolds.",
    items: [
      { when: "Your appointment", icon: "clipboard", text: "A treatment takes approximately 30 to 45 minutes, depending on the area. It is generally well tolerated, and an anaesthetic cream can be used if the skin is sensitive." },
      { when: "Straight after", icon: "check", text: "Temporary redness, mild swelling, tenderness or small areas of bruising can occur at the injection points. A little bruising and swelling should settle within 24 hours." },
      { when: "Soon after", icon: "drop", text: "Some patients notice an improvement in skin hydration and radiance relatively soon after treatment." },
      { when: "Every two weeks", icon: "calendar", text: "A course of 4 to 6 sessions, every two weeks, is advised the first time, although the number and frequency depend on your skin condition, the formulation and your goals." },
      { when: "Over the course", icon: "sparkle", text: "Skin becomes more radiant, hydrated and nourished, with firmer skin and an improved texture, developing progressively over the course." },
      { when: "Maintenance", icon: "layers", text: "After the course, maintenance treatments 1 to 2 times a year are advised." },
    ],
  },
  prices: {
    title: "Mesotherapy — price list in London",
    intro: `Mesotherapy is priced by the size of the area treated, and the amount of product used depends on that size. The consultation is ${consultationLine()}.`,
    cards: [
      { title: "Small area", icon: "eye", accent: 1, rows: [{ l: "Small area", p: small }], note: "For example under the eyes, dark circles, pigmentation and age spots. Up to 2.5 ml of product." },
      { title: "Medium area", icon: "face", accent: 2, rows: [{ l: "Medium area", p: medium }], note: "For example the full face, arms and lower back. Up to 5 ml of product." },
      { title: "Large area", icon: "target", accent: 4, rows: [{ l: "Large area", p: large }], note: "For example the full scalp and the full abdomen. Up to 10 ml of product." },
    ],
    footnote: `A course of 6 sessions comes to ${course(small, 6)} for a small area, ${course(medium, 6)} for a medium area and ${course(large, 6)} for a large area, at the prices above.`,
    footnoteConfirm: "please tell us whether there is a package price for a course, and confirm which size band the scalp, neck and hands belong to (the price list and the area guide on your page differ)",
    consultationText: "At YourHealthFirst we take your medical history, assess your skin and agree with you whether mesotherapy is right for you, which formulation and technique to use and how many sessions to plan.",
  },
  compare: {
    title: "Which mesotherapy technique?",
    intro: "Mesotherapy can be delivered in three ways at YourHealthFirst. The technique depends on your skin condition, the treatment area, the formulation and the result you want. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "U225 Meso Gun",
        lead: true,
        rows: [
          { k: "What it is", v: "A medical mesotherapy device that delivers a series of controlled, precise micro-injections into the superficial layers of the skin." },
          { k: "Good for", v: "Larger areas, treated evenly and efficiently with a consistent result." },
        ],
      },
      {
        name: "Manual micro-injections",
        rows: [
          { k: "What it is", v: "Mesotherapy given by hand with a very fine needle, for precise placement of the formulation." },
          { k: "Good for", v: "Certain areas and treatment protocols where precise placement matters." },
        ],
      },
      {
        name: "Microneedling pen",
        href: "/treatments/microneedling",
        linkLabel: "Read about microneedling",
        rows: [
          { k: "What it is", v: "Selected formulations can be used with a professional microneedling pen, which creates controlled microscopic channels in the skin." },
          { k: "Good for", v: "Where appropriate, to support the absorption of suitable formulations and the skin's natural regenerative response." },
        ],
      },
    ],
  },
  steps: {
    title: "How mesotherapy works in London",
    note: "A course of 4–6 sessions, every two weeks, then maintenance",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which area and which concern you would like to treat." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we take your medical history, assess your skin and agree with you whether mesotherapy is right for you." },
      { icon: "prepare", title: "Your formulation", text: "We choose the formulation and the technique for your skin, the area and your goal. An anaesthetic cream can be used if your skin is sensitive." },
      { icon: "inject", title: "Treatment", text: "A series of fine micro-injections is given into the superficial layers of the skin, with the U225 Meso Gun or by hand." },
      { icon: "aftercare", title: "Afterwards", text: "A little bruising and swelling may occur and should settle within 24 hours." },
      { icon: "results", title: "Results", text: "Skin quality improves progressively over the course, and maintenance treatments 1 to 2 times a year help to keep it." },
    ],
  },
  approach: "Mesotherapy delivered as part of a personalised aesthetic and regenerative skin approach, after an assessment of your skin and your goals, with the aim of natural-looking improvements in hydration, texture, radiance and overall skin quality.",
  faqAnswerOverrides: {
    "How many sessions will I need?": "A course of 4–6 sessions is advised every two weeks for the first time, with maintenance treatments 1–2 times a year.",
  },
  extraFaqs: [
    {
      question: "How much does mesotherapy cost in London?",
      answer: `At YourHealthFirst, mesotherapy is ${small} for a small area (for example under the eyes), ${medium} for a medium area (for example the full face) and ${large} for a large area (for example the full scalp or the full abdomen). The consultation is ${consultationLine()}. See the price table on this page or our full price list.`,
    },
    {
      question: "How much does a course of mesotherapy cost?",
      answer: `A course of 4 to 6 sessions, every two weeks, is advised the first time. A course of 6 sessions comes to ${course(small, 6)} for a small area, ${course(medium, 6)} for a medium area and ${course(large, 6)} for a large area, at the prices above. Maintenance treatments are advised 1 to 2 times a year.${draftNote("please tell us whether there is a package price for a course")}`,
    },
    {
      question: "Where can I have mesotherapy in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "What is mesotherapy?",
      answer: "Mesotherapy is a minimally invasive skin rejuvenation treatment. A series of precise micro-injections delivers a customised blend of active ingredients, such as hyaluronic acid, vitamins, minerals and amino acids, into the superficial layers of the skin. The aim is to improve hydration, radiance, texture and overall skin quality.",
    },
    {
      question: "What are mesotherapy injections used for?",
      answer: "Mesotherapy is used for dull or tired-looking skin, dehydration, uneven texture, fine lines and loss of radiance. Depending on the formulation, it can also form part of a plan for pigmentation, dark circles, acne scarring, localised fat and hair. Treatment is tailored to the area and your needs.",
    },
    {
      question: "Does mesotherapy hurt?",
      answer: "Mesotherapy is generally well tolerated. Because it involves many very fine injections, some patients feel mild discomfort, particularly in sensitive areas, and a topical anaesthetic cream can be used to improve comfort.",
    },
    {
      question: "What is the U225 Meso Gun?",
      answer: "The U225 Meso Gun is a medical mesotherapy device that delivers controlled, rapid micro-injections with a high degree of consistency and precision. It lets the practitioner deliver the formulation evenly and accurately, and treat larger areas efficiently.",
    },
    {
      question: "Is mesotherapy used for hair loss?",
      answer: "Hair mesotherapy with the U225 Meso Gun is used to nourish the scalp, for areas such as the crown, a receding hairline or the full scalp. Results vary, and at your consultation at YourHealthFirst we assess whether it is suitable for you.",
    },
    {
      question: "How long does mesotherapy take, and is there downtime?",
      answer: "A treatment takes approximately 30 to 45 minutes, depending on the area. Downtime is minimal. Temporary redness, mild swelling, tenderness or small areas of bruising can occur at the injection points, and they settle relatively quickly.",
    },
    {
      question: "What is the difference between mesotherapy and microneedling?",
      answer: "Mesotherapy delivers the formulation into the superficial layers of the skin with micro-injections, with the U225 Meso Gun or by hand. Microneedling creates controlled microscopic channels in the skin with a pen, and selected formulations can be used with it where appropriate. We explain which is suitable for you at your consultation.",
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we take a full medical history and assess your skin, so that we can agree whether mesotherapy is right for you and which formulation and technique to use. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Is there a mesotherapy clinic near me in London?",
      answer: "Yes. If you are searching for mesotherapy near me in central London, at YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 1,815 times since 16 October and clicked 0 times, averaging position 58. About 1,250 impressions come from 21 different searches, for example "mesotherapy london", "mesotherapy", "mesotherapy injections", "mesotherapy treatment" and "mesotherapy near me".',
    found: [
      "Mesotherapy London, mesotherapy treatment and mesotherapy injections",
      "Mesotherapy near me",
      "Mesotherapy cost and price",
      "Mesotherapy for the face, under-eyes, neck, hands and scalp",
      "Hair mesotherapy",
    ],
    better: [
      '"Mesotherapy London" and "mesotherapy injections" now appear in the headings and the text, which is how people search',
      "A clear price table by area size, from your price list, with the cost of a course",
      "A card for each area and concern you treat, with its starting price",
      "A timeline of what to expect, and a comparison of the three techniques",
      "Eleven more questions, including cost, hair and the U225 Meso Gun",
    ],
    questions: [
      "Exo Ox Clear is now in the product list with only what is on its box (skin repair, barrier function, soothing, anti-redness, balancing, regenerating). What is it used for, and do you want a description added?",
      "Exo Ox Intim is now in the product list. Your text says 75 trillion plant-based exosomes, but the Exo Ox card on the same page says 75 billion. Which number is right for each?",
      "The price list says small £200, medium £250 and large £275. Your area guide shows full scalp as both a medium area (\"scalp\") and a large area (\"full scalp\"), and neck and hands as medium, while the price list gives the full scalp as large and arms and lower back as medium. Can you confirm which size band each area is in?",
      "Is there a package price for a course of 4 to 6 sessions?",
      "Hair mesotherapy and mesotherapy for localised fat (Mesox PPC) are on your page. Do you offer them at the small, medium and large prices, and which formulations do you currently use?",
      "Your page mentions combining mesotherapy with \"PRP, Botox or fillers\" in one place. We have used the words \"anti-wrinkle injections\" in the new text, because brand names for prescription medicines cannot be used in advertising. Is that right?",
      "Do you have before and after photos, with consent? There are none on this page.",
      "Please check the cards, the timeline, the steps and the comparison of techniques. They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("mesotherapy", cfg);
export default cfg;
