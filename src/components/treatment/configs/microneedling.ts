import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { consultation, consultationLine, draftNote, priceOf } from "./util";

const session = priceOf("microneedling", /^Microneedling session/i);
const largeArea = "£250";
const sizeRows = [{ l: "Small area", p: `From ${session}` }, { l: "Large area", p: `From ${largeArea}` }];

const cfg: NewPageConfig = {
  status: "live",
  h1Suffix: ", collagen induction therapy in London",
  priceFrom: `From ${session}`,
  whoImage: { src: "/images/treatments/microneedling/who-panel.jpg", alt: "A slim steel microneedling pen and a gold-capped vial of serum on ivory silk beside eucalyptus in warm golden light" },
  emailSubject: "Microneedling consultation",
  facts: [
    { label: "Results", value: "Visible improvement over a course of sessions; full results within 6 months", icon: "calendar" },
    { label: "Starting from", value: `From ${session}`, sub: "Consultation is free if you go ahead", icon: "target" },
    { label: "Downtime", value: "1–3 days of visible redness", sub: "Light flaking through day 5, full surface healing in about 5–10 days", icon: "clock" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Microneedling prices",
    rows: [
      { label: "Microneedling session", value: `From ${session}` },
      { label: "Microneedling + Mesotherapy, small area", value: `From ${session}` },
      { label: "Microneedling + Mesotherapy, large area", value: `From ${largeArea}` },
      { label: "Consultation", value: consultation?.price ?? "" },
      { label: "Consultation if you go ahead", value: "Free of charge" },
    ],
  },
  whoForExtra: [
    "You would like to improve skin texture, fine lines or the look of acne scars.",
    "You want to stimulate your skin's own collagen rather than add volume.",
    "You are happy to have a course of sessions, with gradual results over several months.",
  ],
  areas: {
    title: "Microneedling in London: what it can help with",
    intro:
      "At YourHealthFirst we offer microneedling in London, also called collagen induction therapy. A professional microneedling pen makes tiny controlled channels in the skin, and the skin responds by repairing itself and remodelling collagen. It is used for texture, acne scars, fine lines and general rejuvenation, and it can be combined with other treatments. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "face",
        title: "Skin texture and tone",
        text: "To smooth uneven texture and improve radiance and the overall quality of the skin.",
        price: session,
        priceLabel: "From",
      },
      {
        icon: "target",
        title: "Acne scars",
        text: "Microneedling is one of the treatment options used for acne scarring. A course is usually needed, and results vary with the type and severity of the scars.",
        price: session,
        priceLabel: "From",
      },
      {
        icon: "eye",
        title: "Fine lines",
        text: "To support the look of fine lines and early wrinkles by encouraging collagen remodelling.",
        price: session,
        priceLabel: "From",
      },
      {
        icon: "layers",
        title: "Stretch marks and scars",
        text: "Selected scars and stretch marks may be assessed for microneedling at your consultation.",
        confirm: "does the clinic treat stretch marks or body areas with microneedling? Please confirm before we keep this card.",
      },
      {
        icon: "sparkle",
        title: "Combined with other treatments",
        text: "Microneedling can be combined with treatments such as mesotherapy, exosomes and PRP, depending on your plan.",
      },
      {
        icon: "chat",
        title: "Not sure what you need?",
        text: "Book a consultation and your practitioner will assess your skin and recommend a plan, including how many sessions.",
      },
    ],
  },
  moments: {
    title: "What to expect from microneedling",
    intro: "Microneedling is a short treatment with relatively little downtime. This is how it usually goes.",
    items: [
      { when: "Your consultation", icon: "clipboard", text: "Your practitioner assesses your skin and concerns and agrees a plan, including how many sessions you are likely to need." },
      { when: "The session", icon: "target", text: "A topical anaesthetic cream may be applied first, then the pen is passed over the area. You may feel warmth, vibration, pressure or mild prickling." },
      { when: "Straight afterwards", icon: "drop", text: "The skin may look red or flushed, feel warm, slightly swollen, sensitive and tight." },
      { when: "The first days", icon: "clock", text: "Expect 1–3 days of visible redness, with light flaking through day 5 and full surface healing in about 5–10 days. Your practitioner gives you aftercare advice." },
      { when: "Over the weeks", icon: "sparkle", text: "Many patients notice more radiance and smoothness first. Texture and firmness improve more gradually as the skin remodels collagen." },
      { when: "Within 6 months", icon: "calendar", text: "Full results develop over a course of sessions, and for acne scars improvement takes time." },
    ],
  },
  prices: {
    title: "Microneedling prices in London",
    intro: `Microneedling is priced per session. The consultation is ${consultationLine()}.`,
    cards: [
      {
        title: "Microneedling session",
        icon: "layers",
        accent: 1,
        rows: [{ l: "One session", p: `From ${session}` }],
        note: "A course of sessions is usually recommended.",
      },
      {
        title: "Microneedling + Mesotherapy",
        icon: "drop",
        accent: 2,
        rows: sizeRows,
        note: "Microneedling combined with mesotherapy.",
      },
    ],
    footnote: "The number of sessions depends on your skin, your goals and the area. Acne scarring and more established concerns may need a different plan.",
    footnoteConfirm: "is there a course price for several sessions? And do you add serums or PRP to a session at an extra cost?",
    consultationText: "At YourHealthFirst we assess your skin and agree your treatment plan with you before any treatment.",
  },
  compare: {
    title: "Microneedling or mesotherapy?",
    intro: "Both are used for skin quality, but they work differently. At your consultation we explain which suits you.",
    cards: [
      {
        name: "Microneedling",
        lead: true,
        rows: [
          { k: "How it works", v: "A pen makes tiny controlled channels in the skin, which prompts the skin to repair itself and remodel collagen." },
          { k: "Good for", v: "Texture, acne scars, fine lines and general rejuvenation." },
          { k: "Price", v: `From ${session} per session` },
        ],
      },
      {
        name: "Mesotherapy",
        href: "/treatments/mesotherapy",
        linkLabel: "Read about mesotherapy",
        rows: [
          { k: "How it works", v: "Tiny injections place a tailored solution into the skin to hydrate and nourish it." },
          { k: "Good for", v: "Dull, dehydrated or tired-looking skin, and dark circles." },
        ],
      },
    ],
  },
  steps: {
    title: "How microneedling works in London",
    note: "A consultation first, then a course of sessions",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us what you would like to improve." },
      { icon: "assess", title: "Consultation", text: "Your practitioner assesses your skin type, concerns and the area to be treated." },
      { icon: "prepare", title: "Preparation", text: "The skin is cleansed, and a topical anaesthetic cream may be applied for comfort." },
      { icon: "inject", title: "Treatment", text: "A professional microneedling pen is passed over the area, with the depth chosen for your skin and concern." },
      { icon: "aftercare", title: "Aftercare", text: "You receive aftercare advice. Visible redness usually lasts 1–3 days." },
      { icon: "results", title: "Your course", text: "Results build over several sessions as the skin remodels collagen." },
    ],
  },
  approach: "A personalised approach. Your treatment is chosen for your skin type, concerns, treatment area and the result you want, rather than a one-size-fits-all protocol.",
  extraFaqs: [
    {
      question: "How much does microneedling cost in London?",
      answer: `At YourHealthFirst a microneedling session starts from ${session}. Microneedling combined with mesotherapy starts from ${session} for a small area and ${largeArea} for a large area. The consultation is ${consultationLine()}. See the price table on this page or our full price list.${draftNote("please confirm whether there is a course price")}`,
    },
    {
      question: "Where can I have microneedling in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "What is medical microneedling?",
      answer: "Medical microneedling uses a professional pen with sterile single-use needles, in the hands of a trained practitioner, to make tiny controlled channels in the skin and prompt it to repair itself. It is also called collagen induction therapy.",
    },
    {
      question: "How long does a microneedling session take?",
      answer: "A microneedling session is a short appointment, and the exact time depends on the area being treated and whether a topical anaesthetic cream is used first. Your practitioner will tell you what to expect when you book.",
    },
    {
      question: "How soon will I see results from microneedling?",
      answer: "Some patients notice an initial improvement in radiance and smoothness, while changes in texture and firmness develop more gradually as the skin remodels collagen. Full results usually develop within about 6 months, over a course of treatments.",
    },
    {
      question: "Can microneedling be combined with other treatments?",
      answer: "Yes. Microneedling can be combined with other skin treatments such as mesotherapy, exosomes and PRP, depending on your plan. Your practitioner will tell you which combination is appropriate and how to space the sessions.",
    },
    {
      question: "Is microneedling safe for all skin types?",
      answer: "Your practitioner assesses your skin type and medical history before treatment, because microneedling is not suitable for everyone. Active infections, inflamed skin and certain medical conditions may mean treatment needs to wait.",
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. Your practitioner assesses your skin and agrees a plan before any treatment. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, assesses you and carries out your treatment at YourHealthFirst Clinic.${draftNote("please confirm how you want your title written")}`,
    },
    {
      question: "Is there a microneedling clinic near me in London?",
      answer: "Yes. If you are searching for microneedling near me in central London, at YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Can I see microneedling before and after photos?",
      answer: "Yes. The before and after photos on this page show results from patients treated with microneedling at YourHealthFirst Clinic in London. Results vary from person to person, and we talk through what to expect at your consultation.",
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the searches for microneedling were shown about 330 times since 16 October. The main search, "microneedling", averages position 62, and there are searches for "medical microneedling" and "microneedling harley street". There are no "microneedling London" searches yet, so putting it in the headings is the easy win.',
    found: [
      "Microneedling and microneedling treatment",
      "Medical microneedling",
      "Microneedling Harley Street and exosome microneedling",
    ],
    better: [
      '"Microneedling London" now appears in the headings and the text, which is how people search',
      "A clear price table from your price list",
      "Cards for what it can help with, a timeline of what to expect and a comparison with mesotherapy",
      "Nine more questions, including price, results and combining treatments",
    ],
    questions: [
      "Is there a course price, and are serums or PRP added to a session at an extra cost?",
      "How long does a session take? We have not stated a time.",
      "Do you treat stretch marks or body areas with microneedling? We have a yellow card for this.",
      "Your page has a before and after gallery. Do you have written consent for these photos to be used, and can we add more?",
      "Please check the cards, the timeline, the steps and the comparison. They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("microneedling", cfg);
export default cfg;
