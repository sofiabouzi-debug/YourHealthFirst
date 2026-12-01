import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { amount, consultationLine, draftNote, priceOf } from "./util";

const one = priceOf("sculptra", /^1 session/i);
const two = priceOf("sculptra", /^2 sessions/i);
const save = amount(one) * 2 - amount(two);
const saving = Number.isFinite(save) && save > 0 ? ` A package of 2 sessions costs £${save} less than two single sessions.` : "";

const cfg: NewPageConfig = {
  status: "draft",
  whoImage: { src: "/images/treatments/sculptra/who-panel.jpg", alt: "A clear glass vial and a single droplet on ivory silk in warm golden light" },
  emailSubject: "Sculptra consultation",
  facts: [
    { label: "Results", value: "Gradual improvement over 3–6 months, lasting up to 2+ years", icon: "calendar" },
    { label: "Starting from", value: "From £600 per session", sub: `2 sessions (package) ${two}`, icon: "target" },
    { label: "Course", value: "2 to 3 sessions, about 6 weeks apart", sub: "Each session takes about 30 to 45 minutes", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Sculptra prices",
    rows: [
      { label: "1 session", value: one },
      { label: "2 sessions (package)", value: two },
    ],
  },
  whoForExtra: [
    "You have noticed your cheeks, temples or jawline have lost volume.",
    "You prefer results that build gradually and look natural to an immediate change.",
    "You have heard of the liquid facelift and want to talk it through before you decide.",
  ],
  areas: {
    title: "Sculptra treatment areas in London",
    intro:
      "At YourHealthFirst we offer Sculptra London treatment for the cheeks and mid face, the temples, the jawline and chin, and the lower face, as well as for creases, folds and skin laxity. Book a consultation to talk through which areas are right for you. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London, a few minutes' walk from Oxford Circus and Bond Street.",
    cards: [
      {
        icon: "cheek",
        title: "Sculptra for the cheeks and mid face",
        text: "Sculptra gradually rebuilds volume lost from the cheeks and mid face by stimulating your own collagen, for a softer, more youthful look.",
        price: one,
        priceLabel: "From, per session",
      },
      {
        icon: "target",
        title: "Sculptra for the temples",
        text: "Sculptra can restore volume lost at the temples, which can leave the upper face looking hollow.",
        price: one,
        priceLabel: "From, per session",
      },
      {
        icon: "jaw",
        title: "Sculptra for the jawline and chin",
        text: "Sculptra can support the jawline and chin, improving the appearance of facial contours over time.",
        price: one,
        priceLabel: "From, per session",
      },
      {
        icon: "face",
        title: "Sculptra for the lower face and skin laxity",
        text: "Sculptra can help with volume loss and skin laxity in the lower face, as part of a gradual facial rejuvenation.",
        price: one,
        priceLabel: "From, per session",
      },
      {
        icon: "layers",
        title: "Sculptra for nasolabial folds and marionette lines",
        text: "Sculptra can soften creases, folds and lines linked to changes in skin quality and facial volume, such as nasolabial folds and marionette lines.",
        price: one,
        priceLabel: "From, per session",
      },
      {
        icon: "eye",
        title: "Sculptra for scars and hollow under-eyes",
        text: "Sculptra is also effective for scars, hollow under-eyes and lip atrophy, where suitable.",
        confirm: "please confirm you use Sculptra for scars, under the eyes and the lips, and the price",
      },
    ],
  },
  gallery: {
    heading: "Sculptra before and after in London",
    note: "Sculptra results build gradually over 3 to 6 months, and an improvement in skin firmness is usually noticeable 2 to 3 weeks after treatment. Every face is different, so results vary.",
  },
  moments: {
    title: "What to expect after Sculptra",
    intro: "Sculptra works gradually, because it stimulates your own collagen. This is how a course usually unfolds.",
    items: [
      { when: "On the day", icon: "clipboard", text: "Each session takes about 30 to 45 minutes. A topical anaesthetic may be applied first, and Sculptra contains lidocaine. It is injected in a pattern across the area, then massaged for a few minutes to spread it evenly." },
      { when: "First few days", icon: "drop", text: "Swelling, redness and small bumps are common and usually settle within days. Massage the area 5 times a day for 5 minutes, for 5 days (the rule of 5s)." },
      { when: "2 to 3 weeks", icon: "sparkle", text: "An improvement in skin firmness is usually noticeable." },
      { when: "About 6 weeks", icon: "bolt", text: "Your next session. Most patients need 2 to 3 sessions, about 6 weeks apart, so each round of collagen builds on the last." },
      { when: "3 to 6 months", icon: "layers", text: "New collagen forms gradually, replacing lost tissue, so the result builds slowly and looks natural." },
      { when: "Up to 2 years", icon: "calendar", text: "Results can last up to 2 years or more. Follow-up appointments check your progress and whether you need more treatment." },
    ],
  },
  prices: {
    title: "Sculptra — price list in London",
    intro: `Our Sculptra London prices are per session. Most patients need 2 to 3 sessions, about 6 weeks apart.${saving}`,
    cards: [
      { title: "One session", icon: "bolt", accent: 1, rows: [{ l: "1 session", p: one }], note: "Each session takes about 30 to 45 minutes." },
      { title: "Package of 2 sessions", icon: "layers", accent: 2, rows: [{ l: "2 sessions (package)", p: two }], note: saving.trim() || undefined },
      {
        title: "Your course",
        icon: "calendar",
        accent: 4,
        rows: [
          { l: "Sessions advised", p: "2 to 3" },
          { l: "Gap between sessions", p: "About 6 weeks" },
          { l: "Results last", p: "Up to 2+ years" },
        ],
        confirm: "is the price per session or per vial, and is there a package for 3 sessions?",
      },
    ],
    footnote: "The number of sessions depends on how much volume you have lost, and is agreed at your consultation.",
    consultationText: "At YourHealthFirst we discuss your concerns, goals and expectations, assess your suitability for Sculptra and agree a treatment plan with you.",
  },
  compare: {
    title: "Sculptra, dermal fillers or Profhilo?",
    intro: "These treatments are often compared, and they work in different ways. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "Sculptra",
        lead: true,
        rows: [
          { k: "What it does", v: "Poly-L-lactic acid stimulates your own collagen, so volume and firmness return gradually over 3 to 6 months." },
          { k: "Good for", v: "Significant facial volume loss in the cheeks, temples, jawline and lower face, for a subtle, natural result." },
          { k: "Course", v: "2 to 3 sessions, about 6 weeks apart. Results last up to 2 years or more." },
        ],
      },
      {
        name: "Dermal fillers",
        href: "/treatments/dermal-fillers",
        linkLabel: "Read about dermal fillers",
        rows: [
          { k: "What it does", v: "Hyaluronic acid filler placed in a specific area to add volume or shape straight away." },
          { k: "Good for", v: "Lost volume, definition and contour in one area, for example the lips, cheeks, chin or under the eyes." },
          { k: "Course", v: "Results typically last 9 to 18 months, lips 6 to 12." },
        ],
      },
      {
        name: "Profhilo",
        href: "/treatments/profhilo",
        linkLabel: "Read about Profhilo",
        rows: [
          { k: "What it does", v: "A high concentration of hyaluronic acid that spreads through the tissue to improve skin hydration, firmness and quality, without adding volume." },
          { k: "Good for", v: "Dull, dehydrated skin, fine lines and early loss of firmness, in the face and neck." },
          { k: "Course", v: "2 sessions, 4 weeks apart. A course lasts 6 to 9 months." },
        ],
      },
    ],
  },
  steps: {
    title: "How Sculptra treatment works in London",
    note: "Most patients need 2 to 3 sessions, about 6 weeks apart",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which areas you would like to look at." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we discuss your concerns, goals and expectations, assess your suitability and agree a treatment plan with you." },
      { icon: "prepare", title: "Comfort", text: "A topical anaesthetic may be applied to the treatment area beforehand, and Sculptra itself contains lidocaine, so you may feel only a slight sting." },
      { icon: "inject", title: "Treatment", text: "Your practitioner carefully injects Sculptra in a pattern to evenly fill each area, then massages it for a few minutes. Each session takes about 30 to 45 minutes." },
      { icon: "aftercare", title: "Aftercare", text: "Massage the area 5 times a day for 5 minutes, for 5 days. Avoid strenuous exercise, sun and saunas for at least 24 hours." },
      { icon: "results", title: "Results", text: "Be patient: results build over several weeks to months as new collagen forms, and can last up to 2 years or more." },
    ],
  },
  approach: "A softer, more youthful version of yourself. Sculptra works gradually with your own collagen, so the result looks as if you have simply aged gracefully.",
  extraFaqs: [
    {
      question: "How much does Sculptra cost in London?",
      answer: `At YourHealthFirst Sculptra is ${one} for one session, and ${two} for a package of 2 sessions.${saving} Most patients need 2 to 3 sessions, about 6 weeks apart. The consultation is ${consultationLine()}. See the price table on this page or our full price list.`,
    },
    {
      question: "What is Sculptra, and what is poly-L-lactic acid?",
      answer: `Sculptra is an injectable treatment whose active ingredient is poly-L-lactic acid (PLLA, also written poly-l-lactic acid). It is a biocompatible, fully absorbable collagen stimulator that has a long track record of safe use in medicine, including suture thread and orthopaedic pins and screws. It gradually rebuilds lost facial volume and structure by stimulating your own collagen, rather than adding volume straight away.`,
    },
    {
      question: "What is the Sculptra liquid facelift?",
      answer: `The liquid facelift is a popular name for Sculptra. It is a gradual, non-surgical way to restore facial volume and contours, with subtle results that look natural. It is not a surgical facelift and it is not an instant lifting treatment: it works progressively over 3 to 6 months.`,
    },
    {
      question: "Can I see Sculptra before and after photos?",
      answer: `Yes. Our gallery shows real before and after results from patients who had Sculptra London treatment at YourHealthFirst Clinic. Sculptra works gradually, so results build over 3 to 6 months, and every face is different, so your own results will vary. At YourHealthFirst we will explain what is realistic for you at your consultation.`,
    },
    {
      question: "Which areas of the face can Sculptra treat?",
      answer: `Sculptra is ideal for facial volume loss in the cheeks, temples, jawline and lower face, and it is also effective for creases, wrinkles, folds, scars, hollow under-eyes, lip atrophy and general skin laxity. At your consultation at YourHealthFirst we agree which areas to treat.${draftNote("please check this list of areas, because it comes from your current page")}`,
    },
    {
      question: "What is the difference between Sculptra and Profhilo?",
      answer: `Sculptra uses poly-L-lactic acid to stimulate your own collagen and gradually rebuild lost facial volume and structure, with a course of 2 to 3 sessions about 6 weeks apart. Profhilo is a high concentration of hyaluronic acid that spreads through the tissue to improve skin hydration, firmness and quality without adding volume, with a course of 2 sessions 4 weeks apart. At your consultation at YourHealthFirst we explain which is suitable for you.${draftNote("please check this comparison of Sculptra and Profhilo")}`,
    },
    {
      question: "What aftercare is needed after Sculptra?",
      answer: `For the first few hours, avoid touching, rubbing or applying make-up to the treated area, and use ice packs wrapped in a cloth in short intervals to reduce swelling. For the first few days, massage the area 5 times a day for 5 minutes for the first 5 days (the rule of 5s), avoid strenuous exercise, excessive sun and extreme temperatures such as saunas for at least 24 hours, and avoid alcohol and blood-thinning medication such as aspirin or ibuprofen for a few days. Longer term, attend your follow-up appointments and use daily sunscreen.`,
    },
    {
      question: "Who should not have Sculptra?",
      answer: `Sculptra should not be used in women who are pregnant or breastfeeding. At YourHealthFirst we take a full medical history at your consultation to confirm whether Sculptra is suitable for you.`,
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we discuss your concerns, assess your suitability and explain the expected benefits, limitations and potential risks of treatment before any treatment. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Where can I have Sculptra in London? Is there a clinic near me?",
      answer: "For Sculptra London treatment, visit YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Can I travel to you for Sculptra from outside London?",
      answer: `Yes. Our clinic is in central London, a few minutes' walk from Oxford Circus and Bond Street stations. Sculptra is usually 2 to 3 sessions about 6 weeks apart, so we plan your appointments with you at your consultation.${draftNote("many people search for Sculptra in Surrey, South London and North London. Do patients travel to you?")}`,
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, carries out your consultation and your treatment.${draftNote("please confirm how you want your title written")}`,
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 3,180 times in the last 3 months and clicked 0 times, averaging position 65 (about page seven). In the UK about 18,100 people a month search for "Sculptra" and about 8,100 search for "Sculptra before and after", so this is one of the biggest opportunities after Profhilo. Google mostly shows the address without the language, which then redirects to the English page.',
    found: [
      "Sculptra, Sculptra London, Sculptra treatment and Sculptra UK",
      "Sculptra before and after",
      "Sculptra cost and price, and the price of a course",
      "Sculptra face, the Sculptra facelift and the liquid facelift",
      "Poly-L-lactic acid (PLLA)",
      "Sculptra Harley Street, and the areas around London",
      "Sculptra compared with dermal fillers and with Profhilo",
    ],
    better: [
      'The heading says "in London", which is how people search',
      "A price table with the package price and the saving",
      "A card for each area you treat",
      "Before and after photos higher up, and a timeline of what to expect",
      "A comparison with dermal fillers and Profhilo",
    ],
    questions: [
      "Is the price of £600 per session, per vial, or per area? Is there a package for 3 sessions? Your price list has 1 session at £600 and 2 sessions at £1,100.",
      "Which areas do you treat with Sculptra, and do the prices differ by area? Your page mentions scars, hollow under-eyes and lip atrophy. Do you treat these?",
      "People search for Sculptra on the buttocks about 110 times a month. Do you offer this, or only the face?",
      "People search for Sculptra face about 210 times a month and Sculptra side effects about 170. Your page already answers side effects. Is there anything else you would like to say?",
      "Your current page names celebrities (Bella Hadid, Demi Moore, Kendall Jenner, Ariana Grande and the Kardashians). Are you happy for this to stay on the page?",
      "Your page says no skin test is needed, and that Sculptra contains lidocaine. Are both still right for the product you use?",
      'Please check the card for each area, the timeline, the steps under "How Sculptra treatment works" and the comparison with dermal fillers and Profhilo. They are written from the text already on your page. Please correct anything that is not how you work.',
      "Do patients travel to you from outside central London? Many searches come from Surrey, South London and North London.",
    ],
  },
};

registerNewPage("sculptra", cfg);
export default cfg;
