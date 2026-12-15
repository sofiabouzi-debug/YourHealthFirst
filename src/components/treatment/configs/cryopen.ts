import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { draftNote, priceOf } from "./util";

const consult = priceOf("cryopen", /^Consultation/i);
const tags = priceOf("cryopen", /^Skin tags/i);
const lentigo = priceOf("cryopen", /^Solar lentigo/i);
const age = priceOf("cryopen", /^Age spots/i);
const milia = priceOf("cryopen", /^Milia/i);
const warts = priceOf("cryopen", /^Warts/i);
const cherry = priceOf("cryopen", /^Cherry angioma/i);
const verrucae = priceOf("cryopen", /^Viral verrucae/i);

const cfg: NewPageConfig = {
  status: "draft",
  whoImage: { src: "/images/treatments/cryopen/who-panel.jpg", alt: "A slim precise steel instrument with a wisp of cold vapour on ivory silk beside eucalyptus in warm golden light" },
  emailSubject: "CryoPen consultation",
  facts: [
    { label: "Results", value: "Lesion falls away within 1–4 weeks post-treatment", icon: "calendar" },
    { label: "Starting from", value: `${tags} per lesion`, sub: `Age spots ${age}, verrucae ${verrucae}`, icon: "target" },
    { label: "Speed", value: "A 2mm lesion can be treated in as little as 10 seconds", sub: "Assessment and preparation come first", icon: "clock" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "CryoPen prices",
    rows: [
      { label: "Consultation", value: consult },
      { label: "Skin tags", value: tags },
      { label: "Age spots", value: age },
      { label: "Milia", value: milia },
      { label: "Warts", value: warts },
      { label: "Cherry angioma", value: cherry },
      { label: "Viral verrucae", value: verrucae },
    ],
  },
  whoForExtra: [
    "You have a skin tag, wart, verruca or age spot that you would like assessed for removal.",
    "You want a quick, precise, non-surgical way to treat a benign lesion.",
    "You would like a practitioner to check that a lesion is suitable before any treatment.",
  ],
  areas: {
    title: "CryoPen in London: which lesions it can treat",
    intro:
      "At YourHealthFirst we offer CryoPen treatment in London for selected benign skin lesions on the face and body. CryoPen is a precision cryosurgery device that delivers a controlled stream of extreme cold to a targeted lesion, so it is often chosen for skin tag removal, wart removal and age spot removal. Every lesion is assessed first, at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "target",
        title: "Skin tags",
        text: "Small, soft growths that often develop where skin rubs against skin or clothing, such as the neck, underarms and eyelids.",
        price: tags,
      },
      {
        icon: "sparkle",
        title: "Age spots, sun spots and liver spots",
        text: "Flat, pigmented spots (solar lentigines) that commonly appear on sun-exposed skin.",
        price: age,
      },
      {
        icon: "hand",
        title: "Warts",
        text: "Small, rough growths caused by a viral infection, which can appear on the hands, fingers and other areas.",
        price: warts,
      },
      {
        icon: "knee",
        title: "Verrucas",
        text: "Warts on the soles of the feet that can feel uncomfortable or painful when walking or standing.",
        price: verrucae,
      },
      {
        icon: "drop",
        title: "Cherry angiomas",
        text: "Small red or purple spots formed by clusters of tiny blood vessels.",
        price: cherry,
      },
      {
        icon: "eye",
        title: "Milia",
        text: "Tiny, firm, white or yellowish cysts that often appear on the face, particularly around the eyes and cheeks.",
        price: milia,
      },
    ],
  },
  gallery: {
    heading: "CryoPen before and after in London",
    note: "Every lesion is different, so results vary and cannot be guaranteed.",
  },
  moments: {
    title: "What to expect from CryoPen treatment",
    intro: "CryoPen is a quick in-clinic treatment. This is how it usually goes.",
    items: [
      { when: "Your appointment", icon: "clipboard", text: "The practitioner examines the lesion, confirms it is suitable and explains the procedure and aftercare." },
      { when: "The treatment", icon: "target", text: "The CryoPen is positioned close to the lesion, and a fine stream of cold is directed at it. You may feel a cold, stinging or sharp sensation." },
      { when: "Straight afterwards", icon: "drop", text: "The area may become red, swollen or tender, and a blister or scab may develop as part of healing." },
      { when: "The first days", icon: "clock", text: "Keep the area clean, avoid picking or scratching a blister or scab, and protect it from the sun." },
      { when: "1–4 weeks", icon: "calendar", text: "The treated lesion falls away. How long healing takes depends on the lesion and where it is." },
      { when: "If needed", icon: "layers", text: "Some lesions need further assessment or an extra session, depending on the type and how they respond." },
    ],
  },
  prices: {
    title: "CryoPen prices in London",
    intro: `CryoPen is priced by lesion type. The CryoPen consultation is ${consult}.`,
    cards: [
      {
        title: "Skin tags and spots",
        icon: "target",
        accent: 1,
        rows: [
          { l: "Skin tags", p: tags },
          { l: "Solar lentigo", p: lentigo },
          { l: "Age spots", p: age },
        ],
      },
      {
        title: "Warts and verrucae",
        icon: "hand",
        accent: 2,
        rows: [
          { l: "Warts", p: warts },
          { l: "Viral verrucae", p: verrucae },
        ],
      },
      {
        title: "Milia and cherry angioma",
        icon: "drop",
        accent: 3,
        rows: [
          { l: "Milia", p: milia },
          { l: "Cherry angioma", p: cherry },
        ],
      },
    ],
    footnote: "The final price depends on the lesion, which your practitioner confirms at your assessment.",
    footnoteConfirm: `the price list gives a ${consult} CryoPen consultation, while our general consultation is £50 (free if you go ahead). Which one applies to CryoPen? Is the consultation fee taken off if you treat the lesion?`,
    consultationText: "At YourHealthFirst the practitioner checks every lesion before treatment. Anything changing, bleeding, irregular or painful is referred for medical assessment first.",
  },
  compare: {
    title: "CryoPen or other ways to remove skin lesions?",
    intro: "There is more than one way to treat a benign lesion. At your assessment we explain which suits yours.",
    cards: [
      {
        name: "CryoPen",
        lead: true,
        rows: [
          { k: "How it works", v: "A fine stream of cold targets the lesion, which then dries, forms a scab or blister and heals." },
          { k: "Good for", v: "Skin tags, warts, verrucae, age spots, milia and cherry angiomas." },
          { k: "Surgery", v: "Non-surgical. The lesion is not cut out." },
          { k: "Price", v: `${tags} per lesion` },
        ],
      },
      {
        name: "Medical assessment first",
        rows: [
          { k: "When", v: "Any lesion that is changing, bleeding, irregular, painful or suspicious should be assessed by a doctor before removal." },
          { k: "Why", v: "Lesions must be correctly identified before cosmetic treatment. Actinic keratosis needs a specific medical assessment." },
        ],
      },
    ],
  },
  steps: {
    title: "How CryoPen treatment works in London",
    note: "A quick treatment, with assessment first",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us about the lesion you would like checked." },
      { icon: "assess", title: "Assessment", text: "The practitioner examines the lesion and confirms whether it is suitable for CryoPen." },
      { icon: "prepare", title: "Preparation", text: "The skin is prepared and the procedure is explained." },
      { icon: "inject", title: "Targeted freezing", text: "The CryoPen is positioned close to the lesion and the stream of cold is directed at it." },
      { icon: "aftercare", title: "Aftercare", text: "Your practitioner explains what to expect as the area heals and gives you aftercare advice." },
      { icon: "results", title: "Healing", text: "The lesion falls away within about 1–4 weeks." },
    ],
  },
  approach: "A careful approach. Every lesion is assessed before treatment, and anything suspicious is referred for medical assessment rather than treated.",
  extraFaqs: [
    {
      question: "How much does CryoPen treatment cost in London?",
      answer: `At YourHealthFirst skin tags are ${tags}, age spots ${age}, warts ${warts}, viral verrucae ${verrucae}, cherry angiomas ${cherry} and milia ${milia}. The CryoPen consultation is ${consult}. See the price table on this page or our full price list.${draftNote("please confirm the CryoPen consultation fee")}`,
    },
    {
      question: "Where can I have skin tag or wart removal in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Can CryoPen remove age spots?",
      answer: "CryoPen can treat selected flat pigmented spots such as solar lentigines, also called age spots, sun spots or liver spots. The practitioner assesses each spot first, because any spot that is changing or irregular needs a medical assessment before treatment.",
    },
    {
      question: "Does CryoPen work on skin tags?",
      answer: "Yes. Skin tags are one of the most common reasons patients come for CryoPen. The cold treats the tag, which then dries and falls away as the area heals.",
    },
    {
      question: "Is CryoPen the same as cryotherapy for warts?",
      answer: "CryoPen is a form of cryosurgery, which uses extreme cold to treat a lesion. It is designed to be precise, treating the lesion while limiting exposure to the surrounding healthy skin.",
    },
    {
      question: "What should I do after CryoPen treatment?",
      answer: "Keep the area clean, avoid picking, scratching or removing a blister or scab, avoid unnecessary rubbing, and protect the healing skin from the sun. If you notice increasing pain, spreading redness, worsening swelling or discharge, contact the clinic or seek medical advice.",
    },
    {
      question: "Who should not have CryoPen treatment?",
      answer: "CryoPen may not be suitable if you have a known sensitivity to cold, reduced skin sensation or circulation problems, a history of poor wound healing, an active infection or open wound in the area, or a lesion that is changing, bleeding, irregular or painful.",
    },
    {
      question: "Will CryoPen leave a mark?",
      answer: "A blister or scab can form as part of normal healing, and the area may look different for a while. Your practitioner will explain what to expect for your lesion and how to look after it.",
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, assesses you and carries out your treatment at YourHealthFirst Clinic.${draftNote("please confirm how you want your title written")}`,
    },
    {
      question: "Is there a CryoPen clinic near me in London?",
      answer: "Yes. If you are searching for CryoPen near me in central London, at YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the searches for CryoPen were shown about 234 times since 16 October, averaging position 44. People also search for the lesions themselves, such as skin tag removal, wart removal and age spot removal, so naming them in the headings is the easy win.',
    found: [
      "CryoPen and CryoPen treatment",
      "Skin tag removal, wart removal and age spot removal",
      "Verruca and milia treatment",
    ],
    better: [
      '"CryoPen London" and the lesion names now appear in the headings and the text',
      "A clear price table from your price list",
      "Cards for each lesion type, a timeline of what to expect and a note on when a medical assessment comes first",
      "Nine more questions, including price, aftercare and who should not have it",
    ],
    questions: [
      `The price list gives a ${consult} CryoPen consultation, while the general consultation is £50 (free if you go ahead). Which applies to CryoPen?`,
      'Your page says "-89°C", "725 PSI", "safe near the eyes" and "no follow-up care needed". These are technical and safety claims. Are they all from the manufacturer? We have not changed anything.',
      "Do you treat anything beyond the lesions listed, such as seborrhoeic keratosis or molluscum? The live page lists them. Do they have a price?",
      "Do you have before and after photos with written consent? CryoPen pages work well with them.",
      "Please check the cards, the timeline, the steps and the comparison. They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("cryopen", cfg);
export default cfg;
