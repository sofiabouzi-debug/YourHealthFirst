import type { NewPageConfig } from "../types";
import { amount, consultationLine, draftNote, priceOf } from "./util";
import { registerNewPage } from "../registry";

const one = priceOf("exosomes-facial", /^1 session/i);
const two = priceOf("exosomes-facial", /^2 sessions/i);
const three = priceOf("exosomes-facial", /^3 sessions/i);
const four = priceOf("exosomes-facial", /^4 sessions/i);
const hairOne = priceOf("exosomes-hair", /^1 session/i);
const hairTwo = priceOf("exosomes-hair", /^2 sessions/i);
const hairThree = priceOf("exosomes-hair", /^3 sessions/i);
const hairFour = priceOf("exosomes-hair", /^4 sessions/i);
/** The face courses are priced as a total, so the words "in total" are dropped where the price is used on its own */
const total = (v: string) => v.replace(/\s*in total$/i, "");
const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
const fourTotal = total(four);
const fourSingles = Number.isFinite(amount(one)) ? gbp(amount(one) * 4) : "";
const fourSave = Number.isFinite(amount(one)) && Number.isFinite(amount(four)) ? gbp(amount(one) * 4 - amount(four)) : "";
const hairFourTotal = Number.isFinite(amount(hairFour)) ? gbp(amount(hairFour) * 4) : "";
const hairFourSingles = Number.isFinite(amount(hairOne)) ? gbp(amount(hairOne) * 4) : "";
const hairFourSave = Number.isFinite(amount(hairOne)) && Number.isFinite(amount(hairFour)) ? gbp((amount(hairOne) - amount(hairFour)) * 4) : "";

const cfg: NewPageConfig = {
  status: "draft",
  priceFrom: `From ${one} for 1 session`,
  whoAfterRows: true,
  pairTextRows: true,
  whoImage: { src: "/images/treatments/exosome/who-panel.jpg", alt: "A clear glass vial with a gold cap holding a pearlescent liquid, beside a glass dish of droplets on ivory silk" },
  emailSubject: "Exosome therapy consultation",
  facts: [
    { label: "Results", value: "Initial improvement within a few weeks, progressing further over 3–6 months", icon: "calendar" },
    { label: "Starting from", value: `${one} for 1 session`, sub: `Course of 4 ${total(four)}`, icon: "target" },
    { label: "Course", value: "A short course, spaced several weeks apart", sub: "Progress is reviewed at each visit", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Exosome microneedling prices",
    rows: [
      { label: "1 session", value: one },
      { label: "Course of 2", value: total(two) },
      { label: "Course of 3", value: total(three) },
      { label: "Course of 4", value: total(four) },
    ],
  },
  whoForExtra: [
    "You would like to improve your skin quality, texture or radiance, and want to talk through regenerative options.",
    "You have noticed thinning hair or reduced density and want to look beyond PRP alone.",
    "You have heard of exosome therapy and want to talk it through before you decide.",
  ],
  areas: {
    title: "Exosome therapy in London: skin and hair treatments",
    intro:
      "At YourHealthFirst we offer Exosome therapy London with EXO OX, for skin rejuvenation and for hair restoration. Every patient is assessed individually before treatment, and the evidence for exosome treatments is still developing, so we explain what is and is not known. Book a consultation to talk through which option is right for you. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "face",
        title: "Exosomes for skin rejuvenation",
        text: "EXO OX can be part of a personalised plan for skin that looks dull, tired, dehydrated or uneven, to support skin quality, texture, hydration and radiance.",
        price: one,
        priceLabel: "From",
      },
      {
        icon: "sparkle",
        title: "Exosomes for fine lines and loss of elasticity",
        text: "Delivered with microneedling, exosomes are researched for their role in collagen and elastin activity, and may help the appearance of fine lines and signs of photoageing.",
        price: one,
        priceLabel: "From",
      },
      {
        icon: "eye",
        title: "Exosomes for pigmentation and uneven skin tone",
        text: "Exosome-based treatments are being investigated for pigmentation, including melasma and dark circles, as part of an individual plan.",
        price: one,
        priceLabel: "From",
      },
      {
        icon: "shield",
        title: "Exosomes for acne scarring and redness",
        text: "Research has also explored exosomes for skin recovery, inflammation and the skin barrier, which is why they are considered for acne-prone skin, acne scarring and redness.",
        price: one,
        priceLabel: "From",
      },
      {
        icon: "target",
        title: "Exosome hair treatment for thinning hair",
        text: "Exosomes are used for male and female pattern hair loss, thinning hair and reduced density. The aim is to support the scalp environment and the existing follicles, not to create new ones.",
        price: hairOne,
        priceLabel: "From",
      },
      {
        icon: "layers",
        title: "Exosomes with PRP, or after a hair transplant",
        text: "Exosome therapy can be used on its own or combined with PRP, and may be considered for selected patients following hair transplantation.",
        price: hairOne,
        priceLabel: "From",
      },
    ],
  },
  gallery: {
    heading: "Exosome therapy before and after in London",
    note: "Results from exosome therapy build gradually over several months. Every patient is different, so results vary and cannot be guaranteed.",
  },
  moments: {
    title: "What to expect from exosome therapy",
    intro: "Exosome therapy is a regenerative treatment, so improvement is progressive. This is how a course usually unfolds.",
    items: [
      { when: "Your appointment", icon: "clipboard", text: "After your consultation, Sofia Bouzian assesses your skin or scalp and chooses the delivery method. For the scalp a numbing agent is used before injection, and for the skin exosomes are applied with microneedling and a topical anaesthetic, which makes the treatment comfortable for most patients." },
      { when: "Straight after", icon: "check", text: "Downtime is reduced compared with other regenerative treatments. After microneedling you may have temporary redness, similar to a mild sunburn." },
      { when: "Day 1 to 2", icon: "drop", text: "Mild redness or scalp tenderness is common, and typically settles within a day or two." },
      { when: "Within a few weeks", icon: "calendar", text: "Initial improvement can be seen within a few weeks." },
      { when: "3 to 6 months", icon: "sparkle", text: "Improvement is progressive, typically developing over 3 to 6 months as the regenerative signalling takes effect on the skin or the follicles." },
      { when: "Between sessions", icon: "layers", text: "Most patients follow a short course of sessions spaced several weeks apart, with progress reviewed at each visit." },
    ],
  },
  prices: {
    title: "Exosome therapy — price list in London",
    intro: `Exosome therapy is priced per session, and each session uses one vial of HA solution and one vial of exosomes. For exosome microneedling, courses of 2, 3 and 4 sessions are priced as a total. For exosome hair treatment, the price per session falls when sessions are bought together. The consultation is ${consultationLine()}.`,
    cards: [
      {
        title: "Exosome microneedling",
        icon: "face",
        accent: 1,
        rows: [
          { l: "1 session", p: one },
          { l: "Course of 2", p: total(two) },
          { l: "Course of 3", p: total(three) },
          { l: "Course of 4", p: total(four) },
        ],
        note: "Each session uses 1 vial of HA solution and 1 vial of exosomes.",
      },
      {
        title: "Exosome hair",
        icon: "target",
        accent: 2,
        rows: [
          { l: "1 session", p: hairOne },
          { l: "2 sessions, each", p: hairTwo },
          { l: "3 sessions, each", p: hairThree },
          { l: "4 sessions, each", p: hairFour },
        ],
        note: "Each session uses 1 vial of HA solution and 1 vial of exosomes.",
      },
    ],
    footnote: `For exosome microneedling, a course of 4 sessions comes to ${fourTotal} instead of ${fourSingles}, a saving of ${fourSave}. For exosome hair treatment, 4 sessions bought together come to ${hairFourTotal} instead of ${hairFourSingles}, a saving of ${hairFourSave}. How many sessions to plan is agreed at your consultation.`,
    footnoteConfirm: `the live page says "From £699 per session", but the price list now says ${one} for 1 exosome microneedling session and ${hairOne} for 1 exosome hair session. Which is correct?`,
    consultationText: "At YourHealthFirst we take your medical history, assess your skin or scalp and agree with you whether exosome therapy is right for you and how many sessions to plan.",
  },
  compare: {
    title: "Exosome therapy or PRP?",
    intro: "Both are regenerative treatments, and they work differently. They can also be combined. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "Exosome therapy (EXO OX)",
        lead: true,
        rows: [
          { k: "What it is", v: "A standardised, highly concentrated product, with 75 billion exosomes per vial. Exosomes are not stem cells. They are tiny vesicles that carry signalling molecules between cells." },
          { k: "Good for", v: "Patients who have not achieved the results they wanted from PRP alone, and those looking for a more powerful regenerative treatment, for skin or for hair." },
          { k: "Price", v: `Exosome microneedling: ${one} for 1 session, ${total(four)} for 4. Exosome hair: ${hairOne} for 1 session, ${hairFour} for 4 when bought together.` },
        ],
      },
      {
        name: "PRP",
        href: "/treatments/prp-face-body",
        linkLabel: "Read about PRP",
        rows: [
          { k: "What it is", v: "Your own platelets, concentrated from a sample of your blood. The platelet count varies from person to person." },
          { k: "Good for", v: "Patients who prefer a treatment prepared from their own blood. It is used for the face and body, and for hair loss." },
          { k: "Together", v: "Many patients combine exosomes with PRP for a synergistic effect, particularly for more advanced hair restoration goals." },
        ],
      },
    ],
  },
  steps: {
    title: "How exosome therapy works in London",
    note: "A short course, with sessions spaced several weeks apart",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us whether you are interested in skin, hair or both." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst Sofia Bouzian takes your medical history, assesses your skin or scalp and agrees with you whether exosome therapy is right for you." },
      { icon: "prepare", title: "Preparation", text: "A numbing agent is used for the scalp, and a topical anaesthetic for the skin, so the treatment is comfortable." },
      { icon: "inject", title: "Treatment", text: "EXO OX is delivered by microneedling or another selected method, to the skin or to the scalp." },
      { icon: "aftercare", title: "Afterwards", text: "Mild redness or tenderness is common and typically settles within a day or two." },
      { icon: "results", title: "Results", text: "Improvement is progressive over 3 to 6 months, and your progress is reviewed at each visit." },
    ],
  },
  approach: "A personalised medical-aesthetic approach, not a one-size-fits-all protocol. Sofia has over 10 years of experience with hair loss and a particular interest in regenerative approaches to hair restoration.",
  extraFaqs: [
    {
      question: "How much does exosome therapy cost in London?",
      answer: `At YourHealthFirst, an exosome microneedling session is ${one}, and an exosome hair session is ${hairOne}. Each session uses 1 vial of HA solution and 1 vial of exosomes. For exosome microneedling, a course of 2 sessions is ${total(two)}, a course of 3 is ${total(three)} and a course of 4 is ${total(four)}. For exosome hair treatment, when sessions are bought together the price per session is ${hairTwo} for 2, ${hairThree} for 3 and ${hairFour} for 4. The consultation is ${consultationLine()}. See the price table on this page or our full price list.${draftNote("the live page says From £699 per session. Please confirm which price is current")}`,
    },
    {
      question: "Is exosome treatment in London worth it?",
      answer: "Exosome-based treatments are a rapidly developing area of aesthetic medicine. Recent reviews report promising findings for skin rejuvenation and for hair restoration, but researchers also say that larger, well-designed trials are still needed. At your consultation at YourHealthFirst we explain what is known, what is not, and what is realistic for you.",
    },
    {
      question: "Where can I have exosome therapy in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "What is the difference between exosome therapy and stem cell therapy?",
      answer: "Exosomes are not stem cells. They are extracellular vesicles that act as biological messengers, carrying signalling molecules between cells. EXO OX does not introduce any live stem cells into your body.",
    },
    {
      question: "What is exosome microneedling?",
      answer: "Exosomes can be applied to the skin during microneedling, which creates tiny controlled channels in the skin and increases cell turnover. A topical anaesthetic is used, and most patients find it comfortable. Temporary redness, similar to a mild sunburn, typically settles within a day or two.",
    },
    {
      question: "Does exosome therapy work for hair loss?",
      answer: "Exosomes are being investigated for androgenetic alopecia, which includes male and female pattern hair loss. Early clinical studies report improvements in hair density and hair shaft thickness, but the evidence is limited by small studies and different preparations. The aim is to support the scalp and the existing follicles. Results vary and cannot be guaranteed.",
    },
    {
      question: "What does EXO OX contain?",
      answer: "EXO OX is an exosome-based treatment with 75 billion exosomes per vial. In each session at YourHealthFirst it is used with a vial of HA solution.",
    },
    {
      question: "How much does a course of exosome therapy cost?",
      answer: `Most patients follow a short course of sessions, spaced several weeks apart. For exosome microneedling, a course of 4 sessions comes to ${fourTotal} instead of ${fourSingles}, a saving of ${fourSave}. For exosome hair treatment, 4 sessions bought together come to ${hairFourTotal} (${hairFour} each) instead of ${hairFourSingles}. How many sessions to plan is agreed at your consultation.`,
    },
    {
      question: "Can I see exosome therapy before and after photos?",
      answer: "Yes. Our gallery shows before and after photos from patients treated at YourHealthFirst Clinic in London. Results build gradually and every patient is different, so your own results will vary. At your consultation we explain what is realistic for you.",
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we take a full medical history and assess your skin or scalp, so that we can agree whether exosome therapy is right for you. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, carries out your consultation and your treatment. Sofia has over 10 years of experience with patients with hair loss and thinning hair, and was a speaker on alopecia and hair loss at Sharm Derma 2022 in Cairo.${draftNote("please confirm how you want your title written")}`,
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 2,132 times since 16 October and clicked once, averaging position 52. About 1,400 impressions come from 37 different searches that include "exosome", for example "exosomes london", "exosomes treatment", "exosome stem cell therapy london" and "exosome therapy london".',
    found: [
      "Exosomes London, exosome treatment London and exosome therapy London",
      "Exosome stem cell therapy",
      "Exosome hair treatment",
      "Exosome microneedling",
      "Exosome cost and price",
      "Exosomes compared with PRP",
    ],
    better: [
      '"Exosome therapy London" and "exosomes London" now appear in the headings and the text, which is how people search',
      "A clear price table, from your price list, with the saving when sessions are bought together",
      "Cards for the skin and hair concerns you treat, each with its starting price",
      "A timeline of what to expect, and a comparison with PRP",
      "Eleven more questions, including exosomes against stem cell therapy and exosome microneedling",
    ],
    questions: [
      "The live page says \"From £699 per session\". The price list now has exosome microneedling at £600 for 1 session, £1,000 for a course of 2, £1,400 for 3 and £2,000 for 4, and exosome hair at £800 for 1 session, £650 each for 2, £550 each for 3 and £500 each for 4. Are these right? A course of 3 (£1,400) works out cheaper per session than a course of 4 (£2,000), so please check those two.",
      "Your page says exosomes are \"up to 1,000 times more potent than PRP\", that they increase collagen \"by up to 600% and elastin by up to 300%\", and that the treatment is often used for \"psoriasis, atopic dermatitis and other inflammatory skin conditions\". These are strong claims, and advertising rules can be strict about them. We have not changed anything. Do you want to keep this wording or soften it?",
      "Your page says exosomes are \"safe\" and carry \"no risk of immune rejection\". Do you want to keep that wording?",
      "Exosome products are regulated in different ways, and the rules are changing. Is EXO OX supplied for use in the UK, and is there a statement you would like us to add?",
      "How long does a session take, and how many sessions do you usually recommend? Your page says \"a short course\" only, so we have not written a number.",
      "Please check the cards, the timeline, the steps and the comparison with PRP. They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("exosome", cfg);
export default cfg;
