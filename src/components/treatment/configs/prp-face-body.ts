import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { consultationLine, draftNote, priceOf } from "./util";

const perTreatment = (p: string) => p.replace(/\s*per treatment$/i, "");
const standardManualFull = priceOf("prp-face-body", /manual injections/i);
const standardFull = priceOf("prp-face-body", /injected with U225/i);
const advancedFull = priceOf("prp-face-body", /^A-PRP/i);
const manual = perTreatment(standardManualFull);
const standard = perTreatment(standardFull);
const advanced = perTreatment(advancedFull);

const cfg: NewPageConfig = {
  status: "live",
  emailSubject: "PRP consultation",
  whoImage: { src: "/images/treatments/prp-face-body/who-plasma.jpg", alt: "A droplet of golden platelet-rich plasma falling onto ivory silk in a clinic treatment room" },
  video: {
    src: "/videos/prp-face-body/prp-cellular-matrix.mp4",
    poster: "/videos/prp-face-body/prp-cellular-matrix-poster.jpg",
    label: "Watch: Biostimulator Treatment",
    heading: "PRP & A-PRP Cellular Matrix – Natural Skin Rejuvenation & Restoration",
    paragraphs: [
      "Harness the power of your own platelets and growth factors to support skin rejuvenation, improve skin quality and promote hair restoration.",
      "Our PRP and A-PRP Cellular Matrix HA treatment combines platelet-rich plasma with Hyaluronic Acid to support skin regeneration, collagen stimulation and a refreshed, healthier-looking appearance.",
    ],
    bullets: [
      "Facial skin rejuvenation",
      "Improved skin texture and elasticity",
      "Under-eye rejuvenation",
      "Neck and jawline skin quality",
      "Collagen stimulation and tissue repair",
    ],
    closing: "A personalised treatment approach using your body’s own regenerative potential.",
  },
  facts: [
    { label: "Results", value: "Visible from 2 weeks, full collagen regeneration at 3 months, lasting up to 12–18 months", icon: "calendar" },
    { label: "Starting from", value: `${manual.replace(/^From\s+/i, "")} per treatment`, sub: "Standard PRP, manual injections", icon: "target" },
    { label: "Course", value: "2 to 3 treatments, 4 to 6 weeks apart", sub: "Each treatment takes about 45 minutes", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "PRP prices (per treatment)",
    rows: [
      { label: "Standard PRP (manual injections)", value: manual },
      { label: "Standard PRP (injected with U225)", value: standard },
      { label: "A-PRP HA Cellular Matrix (injected with U225)", value: advanced },
    ],
  },
  whoForExtra: [
    "You have crinkling skin or dark circles around the eyes.",
    "You would like to improve the skin of your neck, décolletage or the backs of your hands.",
    "You have heard of the vampire facial and want to talk it through before you decide.",
  ],
  areas: {
    title: "PRP treatment areas in London",
    intro:
      "At YourHealthFirst we offer PRP for the face, around the eyes, the neck and décolletage, the hands and arms, and for scars, acne marks and stretch marks. PRP for hair loss has its own page. Book a consultation to talk through which areas, and which type of PRP, are right for you. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London, a few minutes' walk from Oxford Circus and Bond Street.",
    cards: [
      {
        icon: "face",
        title: "PRP facial (vampire facial)",
        text: "PRP skin rejuvenation uses your own platelet-rich plasma to stimulate collagen and elastin and improve skin texture, tone, fine lines and wrinkles. It is sometimes called the vampire facial, or the vampire facelift when it is injected.",
        prices: [
          { label: "Standard PRP, manual injections", price: `${manual} per treatment` },
          { label: "Standard PRP, injected with U225", price: `${standard} per treatment` },
          { label: "A-PRP HA Cellular Matrix, injected with U225", price: `${advanced} per treatment` },
        ],
      },
      {
        icon: "eye",
        title: "PRP under the eyes",
        text: "PRP can be used around the eye area, for crinkling skin and dark circles, to support skin quality where it is suitable.",
        prices: [
          { label: "Standard PRP, manual injections", price: `${manual} per treatment` },
          { label: "Standard PRP, injected with U225", price: `${standard} per treatment` },
          { label: "A-PRP HA Cellular Matrix, injected with U225", price: `${advanced} per treatment` },
        ],
      },
      {
        icon: "neck",
        title: "PRP for the neck and décolletage",
        text: "PRP may be considered for selected areas of the neck, chest and décolletage, to improve skin quality and the appearance of lines.",
        prices: [
          { label: "Standard PRP, manual injections", price: `${manual} per treatment` },
          { label: "Standard PRP, injected with U225", price: `${standard} per treatment` },
          { label: "A-PRP HA Cellular Matrix, injected with U225", price: `${advanced} per treatment` },
        ],
      },
      {
        icon: "hand",
        title: "PRP for the hands and arms",
        text: "PRP may be considered for the backs of the hands and the arms, to improve skin quality and texture.",
        prices: [
          { label: "Standard PRP, manual injections", price: `${manual} per treatment` },
          { label: "Standard PRP, injected with U225", price: `${standard} per treatment` },
          { label: "A-PRP HA Cellular Matrix, injected with U225", price: `${advanced} per treatment` },
        ],
      },
      {
        icon: "layers",
        title: "PRP for scars, acne marks and stretch marks",
        text: "PRP can be used to improve the appearance of selected superficial scars, acne marks and stretch marks, and to support healing.",
        prices: [
          { label: "Standard PRP, manual injections", price: `${manual} per treatment` },
          { label: "Standard PRP, injected with U225", price: `${standard} per treatment` },
          { label: "A-PRP HA Cellular Matrix, injected with U225", price: `${advanced} per treatment` },
        ],
      },
      {
        icon: "drop",
        title: "A-PRP HA Cellular Matrix",
        text: "Our advanced treatment combines your platelet-rich plasma with non-cross-linked hyaluronic acid, which helps bind water and contributes to skin hydration. It is injected with RegenLab (Switzerland) products and the U225 intradermal injector.",
        price: advanced,
        priceLabel: "A-PRP HA Cellular Matrix",
      },
    ],
  },
  moments: {
    title: "What to expect after PRP",
    intro: "PRP works gradually, because it stimulates your skin to repair itself. This is how a course of PRP usually unfolds.",
    items: [
      { when: "On the day", icon: "clipboard", text: "We assess the area and prepare the skin, take blood from your arm, then prepare and activate the PRP. Each treatment takes about 45 minutes." },
      { when: "First 12 to 24 hours", icon: "drop", text: "Expect minimal swelling, bruising and redness for 12 to 24 hours. A bruise at the needle site may be visible for 2 to 3 days." },
      { when: "Weeks 1 to 3", icon: "sparkle", text: "Swelling from the fluid is what you see first. Over a few weeks the PRP stimulates growth factors, which help more collagen to grow. Results are visible at about 2 weeks, and texture and tone are noticeably better within 3 weeks." },
      { when: "4 to 6 weeks", icon: "bolt", text: "Your next treatment. Normally 2 to 3 treatments are advised, 4 to 6 weeks apart, and your clinician decides your protocol." },
      { when: "3 months", icon: "layers", text: "Full collagen regeneration takes about 3 months." },
      { when: "12 to 18 months", icon: "calendar", text: "Results typically last up to 18 months. Top-up treatments at 6 to 24 months maintain the result." },
    ],
  },
  prices: {
    title: "PRP — price list in London",
    intro: "PRP is priced per treatment. Normally 2 to 3 treatments are advised, 4 to 6 weeks apart, and your clinician agrees your protocol with you.",
    cards: [
      { title: "Standard PRP", icon: "drop", accent: 1, rows: [{ l: "Manual injections", p: standardManualFull }, { l: "Injected with U225", p: standardFull }], note: 'Also known as the "vampire facial".' },
      { title: "A-PRP HA Cellular Matrix", icon: "sparkle", accent: 2, rows: [{ l: "Injected with U225", p: advancedFull }], note: "PRP with hyaluronic acid, with micro-needling." },
      {
        title: "Your course",
        icon: "calendar",
        accent: 4,
        rows: [
          { l: "Treatments advised", p: "2 to 3" },
          { l: "Gap between treatments", p: "4 to 6 weeks" },
          { l: "Top-ups", p: "6 to 24 months" },
        ],
        confirm: "is there a package price for a course of 3?",
      },
    ],
    footnote: "The exact number of treatments depends on the health and age of your skin and is agreed at your consultation.",
    consultationText: "At YourHealthFirst we take your medical history, look at your skin and agree with you whether PRP is right for you, which type, and which areas to treat.",
  },
  typeCompare: {
    afterRow: "How Does PRP Skin Rejuvenation Work?",
    eyebrow: "Key differences",
    title: "Standard PRP or RegenLab CellularMatrix?",
    intro:
      "Standard platelet-rich plasma (PRP) contains only concentrated platelets and plasma from your own blood, whereas RegenLab CellularMatrix combines that same autologous PRP with non-crosslinked hyaluronic acid (HA) in one closed preparation.",
    cards: [
      {
        name: "Standard PRP",
        lead: true,
        rows: [
          { k: "Composition", v: "Consists solely of plasma and concentrated platelets (which vary in platelet and white-blood-cell levels depending on the preparation kit and spin protocol)." },
          { k: "How it acts", v: "Relies on growth factors released by platelets to support tissue repair, collagen production, or healing signals." },
          { k: "Preparation and consistency", v: "Standard PRP protocols differ widely across clinics and systems." },
          { k: "Suitability", v: "Contains only autologous blood components." },
        ],
      },
      {
        name: "RegenLab CellularMatrix",
        rows: [
          { k: "Composition", v: "Adds linear, non-crosslinked hyaluronic acid directly to the PRP after centrifugation." },
          { k: "How it acts", v: "Pairs those platelet signals with HA, which binds water, provides immediate hydration or lubrication, and acts as a supportive matrix." },
          { k: "Preparation and consistency", v: "As noted on RegenLab, CellularMatrix uses a closed tube with an anticoagulant, separator gel, and HA so the separated plasma/platelets and HA can be mixed in a single workflow." },
          { k: "Suitability", v: "Because CellularMatrix includes HA, it is not suitable for people with an HA sensitivity or allergy." },
        ],
      },
    ],
    warning: "Clinical evidence and specific indications vary depending on whether the AESTHETIC goal is AND AFTER CARE.",
  },
  compare: {
    title: "PRP, Profhilo or Sunekos?",
    intro: "These treatments all improve skin quality rather than adding volume, and they work in different ways. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "PRP",
        lead: true,
        rows: [
          { k: "What it does", v: "Uses your own platelet-rich plasma and its growth factors to support the skin's natural repair and collagen." },
          { k: "Good for", v: "Fine lines, uneven texture, dull skin, selected scars and acne marks, and the skin around the eyes where suitable." },
          { k: "Course", v: "2 to 3 treatments, 4 to 6 weeks apart. Results last up to 12 to 18 months." },
        ],
      },
      {
        name: "Profhilo",
        href: "/treatments/profhilo",
        linkLabel: "Read about Profhilo",
        rows: [
          { k: "What it does", v: "A high concentration of hyaluronic acid that spreads through the tissue to improve skin hydration, firmness and quality." },
          { k: "Good for", v: "Dull, dehydrated skin, fine lines and early loss of firmness, in the face and neck." },
          { k: "Course", v: "2 sessions, 4 weeks apart. A course lasts 6 to 9 months." },
        ],
      },
      {
        name: "Sunekos",
        href: "/treatments/sunekos",
        linkLabel: "Read about Sunekos",
        rows: [
          { k: "What it does", v: "Amino acids with hyaluronic acid, to stimulate the skin's own collagen and elastin." },
          { k: "Good for", v: "Fine lines, crepey skin, loss of elasticity and dullness in the face, neck, eye area and hands." },
          { k: "Course", v: "4 sessions, 7 to 10 days apart. Maintenance every 3 to 6 months." },
        ],
      },
    ],
  },
  steps: {
    title: "How PRP treatment works in London",
    note: "Each treatment takes about 45 minutes",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which areas you would like to look at." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we take your medical history, look at your skin and agree with you whether PRP is right for you, which type, and which areas to treat." },
      { icon: "draw", title: "Blood sample", text: "A small amount of blood is taken from your arm, as it would be for a blood test." },
      { icon: "centrifuge", title: "Preparing your PRP", text: "The blood goes into a centrifuge, which separates the platelet-rich plasma from the red blood cells. The PRP is then prepared and activated." },
      { icon: "inject", title: "Treatment", text: "The PRP is injected into any obvious lines first, then across the rest of the area, often combined with micro-needling." },
      { icon: "results", title: "Results and top-ups", text: "Results are visible from about 2 weeks and build over 3 months. Further treatments are 4 to 6 weeks apart, with top-ups at 6 to 24 months." },
    ],
  },
  approach: "Skin renewal from your own blood. PRP uses your own platelets and growth factors to support your skin's natural repair, with no synthetic ingredients.",
  extraFaqs: [
    {
      question: "How much does PRP cost in London?",
      answer: `At YourHealthFirst Standard PRP (the "vampire facial") is ${manual} per treatment with manual injections and ${standard} per treatment injected with the U225, and the advanced A-PRP HA Cellular Matrix (PRP with hyaluronic acid, with micro-needling) is ${advanced} per treatment, injected with the U225. Normally 2 to 3 treatments are advised, 4 to 6 weeks apart. The consultation is ${consultationLine()}. See the price table on this page or our full price list.`,
    },
    {
      question: "What is a vampire facial?",
      answer: `A vampire facial is another name for PRP facial rejuvenation. A small amount of your own blood is taken, the platelet-rich plasma is separated in a centrifuge, and it is applied to or injected into the skin, often with micro-needling, to stimulate collagen and elastin. When it is injected it is sometimes called the vampire facelift. It is less invasive than plastic surgery, and each treatment takes about 45 minutes.`,
    },
    {
      question: "What is the difference between PRP and A-PRP-HA?",
      answer: `Traditional PRP is your platelet-rich plasma on its own, injected into selected areas to support the skin's natural repair. A-PRP-HA combines your platelet-rich plasma with non-cross-linked hyaluronic acid, which helps bind water and contributes to skin hydration. Both aim to improve the appearance of skin quality, and results vary between people. At your consultation at YourHealthFirst we explain which is suitable for you.`,
    },
    {
      question: "Does PRP work under the eyes?",
      answer: `PRP can be used around the eye area, for crinkling skin and dark circles, to support skin quality where it is suitable. Improvements develop gradually and vary between individuals. At your consultation at YourHealthFirst we assess whether PRP is suitable for the delicate eye area.${draftNote("people search for PRP under the eyes about 1,000 times a month. Please check this answer and tell us how you describe it")}`,
    },
    {
      question: "Does PRP hurt?",
      answer: `Our advanced PRP Cellular Matrix treatments use the latest U225 intradermal medical injector, which is designed to be pain-free. Some people feel mild discomfort, and we talk you through what to expect at your consultation at YourHealthFirst.${draftNote("please tell us how you manage comfort (for example numbing cream) and whether the U225 is used for every PRP treatment")}`,
    },
    {
      question: "What is the difference between PRP and dermal fillers?",
      answer: `Dermal fillers mainly add volume or enhance facial contours. PRP focuses on supporting skin quality and natural tissue repair, so improvements develop gradually and vary between individuals. PRP is not a surgical facelift and does not guarantee a specific degree of lifting or wrinkle reduction. At your consultation at YourHealthFirst we explain which is suitable for you.`,
    },
    {
      question: "Who should not have PRP?",
      answer: `PRP is not suitable for everyone. It should not be used for drug and alcohol users, or for people with platelet dysfunction syndrome, critical thrombocytopenia, hypofibrinogenaemia, haemodynamic instability, sepsis, acute or chronic infections, chronic liver pathology, anti-coagulation therapy, skin disease or cancer, or severe metabolic and systemic disorders. We take a full medical history at your consultation to confirm whether PRP is suitable for you.`,
    },
    {
      question: "What aftercare is needed after PRP?",
      answer: `Expect minimal swelling, bruising and redness for 12 to 24 hours, and a bruise at the needle site may be visible for 2 to 3 days. At your appointment at YourHealthFirst we explain what to do and what to avoid afterwards.${draftNote("please tell us your aftercare advice (for example exercise, make-up, sun, alcohol, touching the skin) so we can add it")}`,
    },
    {
      question: "Do you offer PRP for hair loss?",
      answer: `Yes. PRP is also used for hair loss, and we have a separate page for PRP hair loss treatment. This page is about PRP for the face and body.`,
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we take a full medical history and look at your skin before any treatment, so that we can agree whether PRP is right for you, which type, and which areas to treat. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Where can I have PRP in London? Is there a clinic near me?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, carries out your consultation and your treatment.${draftNote("please confirm how you want your title written")}`,
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 4,927 times in the last 3 months and clicked 0 times, averaging position 57 (about page six). In the UK about 3,600 people a month search for "vampire facial", 1,300 for "PRP facial" and 1,000 for "PRP under the eyes".',
    found: [
      "PRP, PRP treatment and PRP London, and PRP facial London",
      "Vampire facial, and PRP for the face and skin rejuvenation",
      "PRP under the eyes",
      "PRP cost and price, and the price of a course",
      "PRP Harley Street, Marylebone and near me",
      "Platelet-rich plasma London, and PRP compared with other treatments",
    ],
    better: [
      'The heading says "in London", which is how people search',
      "A price table for both types of PRP, and how a course works",
      "A card for each area, including under the eyes",
      "A timeline of what to expect, and the steps in an easy layout",
      "A comparison with Profhilo and Sunekos",
    ],
    questions: [
      "Is there a package price for a course of 3? How many treatments do you advise for scars, acne marks and stretch marks?",
      "About 1,000 people a month search for PRP under the eyes. Do you treat this area with PRP, and how would you describe it?",
      "What aftercare do you advise after PRP (for example exercise, make-up, sun, alcohol, touching the skin)? We have not written any, because it is not on your current page.",
      "Standard PRP is now shown from £250 with manual injections, and £399 injected with the U225. What does the manual \"from\" price depend on? Is the A-PRP HA Cellular Matrix always injected with the U225, since the price list also says micro-needling? How do you manage comfort (for example numbing cream)? Our advanced PRP text says the injector is pain-free.",
      "Some people search for PRF (platelet-rich fibrin). Do you offer PRF, or only PRP?",
      "Your current page has no before and after photos. People search for PRP facial before and after about 480 times a month. Do you have patient photos (with consent) we can add?",
      'Please check the card for each area, the timeline, the steps under "How PRP treatment works", and the comparison with Profhilo and Sunekos. They are written from the text already on your page. Please correct anything that is not how you work.',
    ],
  },
};

registerNewPage("prp-face-body", cfg);
export default cfg;
