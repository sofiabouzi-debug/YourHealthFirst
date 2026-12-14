import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { amount, consultationLine, draftNote, priceOf } from "./util";

const one = priceOf("emsculpt-neo", /^1 session/i);
const four = priceOf("emsculpt-neo", /^4 sessions/i);
const save = amount(one) * 4 - amount(four);
const saving = Number.isFinite(save) && save > 0 ? ` A course of 4 sessions costs £${save} less than four single sessions.` : "";

const cfg: NewPageConfig = {
  status: "draft",
  priceFrom: `From ${one} per session`,
  whoImage: { src: "/images/treatments/emsculpt-neo/who-panel.jpg", alt: "A sleek body-contouring applicator on a folded ivory towel on dark green marble" },
  emailSubject: "Emsculpt Neo consultation",
  facts: [
    { label: "Results", value: "Visible improvements after 2–4 sessions, optimal at 12 weeks", icon: "calendar" },
    { label: "Starting from", value: `From ${one} per session`, sub: `4 sessions ${four}`, icon: "target" },
    { label: "Course", value: "4 sessions, 5 to 10 days apart", sub: "Each session takes about 30 minutes", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Emsculpt Neo prices",
    rows: [
      { label: "1 session", value: one },
      { label: "4 sessions", value: four },
    ],
  },
  whoForExtra: [
    "You already exercise and want to enhance the results you are getting.",
    "You would like to tone and lift your buttocks without surgery.",
    "You want to talk through Emsculpt Neo before you decide.",
  ],
  notSuitable: {
    title: "Who is Emsculpt Neo not suitable for?",
    intro:
      "Emsculpt NEO isn't suitable if you are pregnant, have an implanted electronic device (like a pacemaker or defibrillator), or have metal implants, copper coils, or hernias in the treatment area. Because it combines radiofrequency heat with strong electromagnetic muscle contractions, UK clinics typically screen out or postpone treatment for several groups.",
    groups: [
      {
        title: "Implants and devices",
        items: [
          { k: "Electronic implants", v: "Pacemakers, internal defibrillators, neurostimulators, or implanted drug pumps rule treatment out regardless of where they sit." },
          { k: "Metal implants and coils", v: "Plates, screws, pins, joint replacements, or body piercings in or near the treatment zone can heat up or interfere with the energy. A metal copper coil (IUD) is usually a barrier for abdominal treatment, whereas non-metal hormonal coils require a case-by-case check with your clinic." },
        ],
      },
      {
        title: "Pregnancy, postpartum and age",
        items: [
          { k: "Pregnancy", v: "Treatment is avoided during pregnancy." },
          { k: "Breastfeeding", v: "Many clinics advise waiting until after breastfeeding, or until your doctor clears you and cycles return, due to hormonal shifts, sensitivity, and protocol preferences." },
          { k: "Under 18s", v: "Generally not treated unless specifically approved under clinical guidance." },
        ],
      },
      {
        title: "Medical conditions and healing",
        items: [
          { k: "Hernias or recent surgery", v: "Strong involuntary contractions can strain a hernia or disrupt tissue that is still healing; unhealed scars or surgical mesh near the site need medical review first." },
          { k: "Cancer, bleeding, or severe illness", v: "Active malignancy, bleeding disorders or blood thinners, epilepsy, significant heart or lung issues, impaired sensation, or an active fever/skin infection on the day usually mean avoiding or delaying sessions." },
        ],
      },
      {
        title: "Not a fit for every goal",
        items: [
          { k: "General weight loss", v: "It targets localised fat and muscle tone rather than whole-body weight loss on the scales." },
          { k: "Very thick fat layers", v: "If there is a thick layer of fat over the muscle, the stimulation may feel less effective, so clinicians sometimes suggest addressing fat first or looking at other options." },
        ],
      },
    ],
    confirm: "please check that this list matches how you screen patients at YourHealthFirst",
  },
  areas: {
    title: "Emsculpt Neo treatment areas in London",
    intro:
      "At YourHealthFirst we offer Emsculpt Neo for the abdomen, the buttocks, the arms, the thighs and the calves. We also offer double-area sessions, so two body parts can be treated in one appointment. Book a consultation to talk through which areas are right for you. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London, a few minutes' walk from Oxford Circus and Bond Street.",
    cards: [
      {
        icon: "target",
        title: "Emsculpt Neo for the abdomen",
        text: "Emsculpt Neo treats the abdomen (core), building muscle and reducing fat at the same time, for a more defined, athletic look.",
        price: one,
        priceLabel: "Per session, from",
      },
      {
        icon: "layers",
        title: "Emsculpt Neo for the buttocks",
        text: "Emsculpt Neo can be used for a non-surgical buttock lift, toning and lifting the muscles of the buttocks.",
        price: one,
        priceLabel: "Per session, from",
      },
      {
        icon: "arm",
        title: "Emsculpt Neo for the arms",
        text: "Emsculpt Neo treats the arms, including the biceps and the triceps, to tone and define them.",
        price: one,
        priceLabel: "Per session, from",
      },
      {
        icon: "knee",
        title: "Emsculpt Neo for the thighs",
        text: "Emsculpt Neo treats the outer, inner, front and back of the thighs, to tone the muscles and reduce fat.",
        price: one,
        priceLabel: "Per session, from",
      },
      {
        icon: "bolt",
        title: "Emsculpt Neo for the calves",
        text: "Emsculpt Neo can also be used on the calves, to build and define the muscle.",
        price: one,
        priceLabel: "Per session, from",
      },
      {
        icon: "check",
        title: "Double-area sessions",
        text: "Two body parts can be treated at the same time in one appointment, with no hidden fees.",
        price: one,
        priceLabel: "Per session, from",
      },
    ],
  },
  moments: {
    title: "What to expect from Emsculpt Neo",
    intro: "Emsculpt Neo has no downtime, and results build up over a course of 4 sessions. This is how it usually unfolds.",
    items: [
      { when: "During each session", icon: "bolt", text: "You feel intense but painless muscle contractions, and a warming sensation from the radiofrequency, often described as similar to a hot stone massage. Settings can be adjusted for your comfort. A session takes about 30 minutes." },
      { when: "Straight after", icon: "check", text: "You can return to your normal activities immediately. The treated area may look red or slightly swollen, but this subsides quickly." },
      { when: "The next day or two", icon: "drop", text: "Muscle soreness, similar to an intense workout, is common for a day or two." },
      { when: "After 2 to 4 weeks", icon: "sparkle", text: "Initial tone improvements often appear. Many people notice visible results after the first treatment, with the best results after a full course." },
      { when: "At 12 weeks", icon: "layers", text: "Fat reduction and muscle gain become more obvious, at around 3 months after treatment." },
      { when: "6 to 12 months", icon: "calendar", text: "Muscle benefits can last 6 to 12 months. Optional maintenance sessions every 3 to 6 months help sustain the results." },
    ],
  },
  prices: {
    title: "Emsculpt Neo — price list in London",
    intro: `Emsculpt Neo is priced per session, with clear pricing and no hidden fees. A course of 4 sessions is recommended, 5 to 10 days apart.${saving}`,
    cards: [
      { title: "One session", icon: "bolt", accent: 1, rows: [{ l: "1 session", p: one }], note: "Each session takes about 30 minutes." },
      { title: "Course of 4 sessions", icon: "layers", accent: 2, rows: [{ l: "4 sessions", p: four }], note: saving.trim() || undefined },
      {
        title: "Double-area session",
        icon: "check",
        accent: 4,
        rows: [{ l: "Two body parts, one appointment", p: "At consultation" }],
        confirm: "what does a double-area session cost?",
      },
    ],
    footnote: "The exact number of sessions may vary depending on your goals, body composition and the areas you want to treat. Optional maintenance sessions every 3 to 6 months help sustain results.",
    consultationText: "At YourHealthFirst we look at your goals and body, and agree with you whether Emsculpt Neo is right for you, and which areas to treat.",
  },
  compare: {
    title: "Emsculpt Neo or fat freezing?",
    intro: "Both are non-surgical body contouring treatments with no downtime, and they work in different ways. They can also be combined. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "Emsculpt Neo",
        lead: true,
        rows: [
          { k: "What it does", v: "Radiofrequency heating and high-intensity focused electromagnetic energy (HIFEM+) burn fat and build muscle at the same time." },
          { k: "Good for", v: "Defining and toning the body, building muscle while reducing fat, and non-surgical buttock lifting." },
          { k: "Course", v: "4 sessions, 5 to 10 days apart. Each session takes about 30 minutes." },
        ],
      },
      {
        name: "Fat freezing (cryolipolysis)",
        href: "/treatments/cryolipolysis",
        linkLabel: "Read about fat freezing",
        rows: [
          { k: "What it does", v: "Controlled cooling freezes fat cells, which your body then eliminates over the following weeks." },
          { k: "Good for", v: "Stubborn fat that resists diet and exercise, in adults at or near their ideal body weight." },
          { k: "Course", v: "Often one session per area. Results from 8 weeks, optimal at 12 to 16 weeks." },
        ],
      },
    ],
  },
  steps: {
    title: "How Emsculpt Neo works in London",
    note: "A course of 4 sessions is recommended, 5 to 10 days apart",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which areas you would like to look at." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we look at your goals and body, and agree with you whether Emsculpt Neo is right for you, which areas to treat, and how many sessions to plan." },
      { icon: "arrive", title: "Your session", text: "The applicator is placed on the area. You feel intense but painless muscle contractions and a warming sensation. A session takes about 30 minutes." },
      { icon: "repeat", title: "Your course", text: "A course of 4 sessions is recommended, spaced 5 to 10 days apart." },
      { icon: "aftercare", title: "Afterwards", text: "There is no downtime. You may feel muscle soreness like after a strenuous workout, and the area may look red or slightly swollen for a short while." },
      { icon: "results", title: "Results", text: "Many people notice visible results after the first treatment. The best results are at about 12 weeks, with optional maintenance sessions every 3 to 6 months." },
    ],
  },
  approach: "Build muscle and burn fat in the same 30-minute session. One session is equivalent to 20,000 muscle contractions, with no downtime.",
  extraFaqs: [
    {
      question: "How much does Emsculpt Neo cost in London?",
      answer: `At YourHealthFirst Emsculpt Neo is ${one} for one session and ${four} for a course of 4 sessions.${saving} We also offer double-area sessions, so two body parts can be treated in one appointment, with no hidden fees. The consultation is ${consultationLine()}. See the price table on this page or our full price list.`,
    },
    {
      question: "What is Emsculpt Neo?",
      answer: `Emsculpt Neo is a non-invasive treatment that burns fat and builds muscle at the same time. It combines radiofrequency heating with high-intensity focused electromagnetic energy (HIFEM+), and one 30-minute session is equivalent to 20,000 muscle contractions. It is sometimes written as Emsculpt or EM Sculpt.`,
    },
    {
      question: "What is the difference between Emsculpt and Emsculpt Neo?",
      answer: `Emsculpt Neo is the version that adds radiofrequency heating to the high-intensity focused electromagnetic energy, so it burns fat and builds muscle in the same session. The radiofrequency raises the temperature of fat cells to a level that damages them permanently, while the HIFEM+ energy makes the muscles contract at a level that is impossible to reach through voluntary exercise.${draftNote("people search for Emsculpt and Emsculpt London as well as Emsculpt Neo. Please check this answer and tell us whether you also offer the original Emsculpt")}`,
    },
    {
      question: "Does Emsculpt Neo work on the buttocks?",
      answer: `Yes. Emsculpt Neo is cleared for the buttocks, and it can be used for a non-surgical buttock lift as well as for muscle toning. It is also cleared for the abdomen (core), arms, outer, inner, front and back thighs, biceps, triceps and calves.`,
    },
    {
      question: "What is the difference between Emsculpt Neo and fat freezing?",
      answer: `Emsculpt Neo uses radiofrequency heating and high-intensity focused electromagnetic energy to burn fat and build muscle at the same time, with a course of 4 sessions. Fat freezing uses controlled cooling to freeze and permanently eliminate fat cells, often in a single session per area. They can be combined, with Emsculpt Neo used to tighten and tone the muscles after fat freezing. At your consultation at YourHealthFirst we explain which is suitable for you.`,
    },
    {
      question: "Who is not suitable for Emsculpt Neo?",
      answer: `Emsculpt Neo is not suitable for everyone. At your consultation at YourHealthFirst we take a full medical history to confirm whether it is suitable for you.${draftNote("please tell us who should not have Emsculpt Neo (for example pregnancy, metal implants or a pacemaker), so we can list it")}`,
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we look at your goals and body before any treatment, so that we can agree whether Emsculpt Neo is right for you and which areas to treat. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Where can I have Emsculpt Neo in London? Is there a clinic near me?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Who carries out the treatment?",
      answer: `Every treatment is carried out by fully certified, experienced practitioners, and Sofia Bouzian, Aesthetic Practitioner & Clinical Director, leads your consultation.${draftNote("please confirm who carries out the treatment, and how you want titles written")}`,
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 2,183 times in the last 3 months and clicked 0 times, averaging position 62 (about page six). In the UK about 1,900 people a month search for "Emsculpt Neo", and many searches are for "Emsculpt London" and "Emsculpt Neo near me".',
    found: [
      "Emsculpt Neo, Emsculpt and EM Sculpt",
      "Emsculpt Neo London, Harley Street and near me",
      "Emsculpt Neo cost and price, and the price of a course",
      "Emsculpt Neo for the abdomen, buttocks, arms and thighs",
      "Non-surgical body contouring London",
      "Emsculpt Neo compared with fat freezing",
    ],
    better: [
      'The heading says "in London", which is how people search',
      "A price table with the saving on a course of 4",
      "A card for each area, and a card for double-area sessions",
      "A timeline of what to expect, and the steps in an easy layout",
      "A comparison with fat freezing",
    ],
    questions: [
      "The single session is now £250 on every area card, including the double-area card. Is a double-area session also from £250? The course of 4 sessions stays at £600.",
      "Who should not have Emsculpt Neo (for example pregnancy, metal implants or a pacemaker)? It is not on your current page, so we have not listed it.",
      "People search for Emsculpt and Emsculpt London as well as Emsculpt Neo. Do you also offer the original Emsculpt, or only Emsculpt Neo?",
      "Your current page has no before and after photos. People search for Emsculpt Neo before and after about 210 times a month. Do you have patient photos (with consent) we can add?",
      "Your page quotes clinical studies (25% more muscle volume and 30% less fat). Are you happy for these figures to stay?",
      "Who carries out the treatment: you, or other practitioners? Your page says certified practitioners carry out every treatment.",
      'Please check the card for each area, the timeline, the steps under "How Emsculpt Neo works" and the comparison with fat freezing. They are written from the text already on your page. Please correct anything that is not how you work.',
    ],
  },
};

registerNewPage("emsculpt-neo", cfg);
export default cfg;
