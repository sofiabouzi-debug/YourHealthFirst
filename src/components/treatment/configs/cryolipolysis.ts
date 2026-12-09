import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { amount, consultationLine, draftNote, priceOf } from "./util";

const one = priceOf("cryolipolysis", /^1 area/i);
const two = priceOf("cryolipolysis", /^2 areas/i);
const three = priceOf("cryolipolysis", /^3 areas/i);
const four = priceOf("cryolipolysis", /^4 areas/i);
const save3 = amount(one) * 3 - amount(three);
const save4 = amount(one) * 4 - amount(four);
const saving =
  Number.isFinite(save3) && Number.isFinite(save4) && save3 > 0 && save4 > 0
    ? ` Three areas cost £${save3} less, and four areas cost £${save4} less, than paying for each area separately.`
    : "";

const cfg: NewPageConfig = {
  status: "draft",
  whoImage: { src: "/images/treatments/cryolipolysis/who-panel.jpg", alt: "Frosted ice crystals on polished dark green stone with a soft pearl glow" },
  emailSubject: "Fat freezing consultation",
  facts: [
    { label: "Results", value: "Visible from 8 weeks, optimal results at 12–16 weeks", icon: "calendar" },
    { label: "Starting from", value: "£400 per area", sub: `2 areas ${two}, 3 areas ${three}, 4 areas ${four}`, icon: "target" },
    { label: "Sessions", value: "Often one session per area", sub: "Two areas can be treated in one session. A second session after 8 to 12 weeks is optional", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Fat freezing prices",
    rows: [
      { label: "1 area", value: one },
      { label: "2 areas", value: two },
      { label: "3 areas", value: three },
      { label: "4 areas", value: four },
    ],
  },
  whoForExtra: [
    "You have stubborn fat on your stomach, flanks, thighs or back that does not respond to diet and exercise.",
    "You would like a non-surgical alternative to liposuction, with no downtime.",
    "You want to talk through whether fat freezing is right for you before you decide.",
  ],
  areas: {
    title: "Fat freezing treatment areas in London",
    intro:
      "At YourHealthFirst we offer fat freezing (cryolipolysis) for the abdomen, flanks, inner and outer thighs, upper arms, bra area, back, knees, chin and small fatty deposits. Book a consultation to talk through which areas are right for you, and how many. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London, a few minutes' walk from Oxford Circus and Bond Street.",
    cards: [
      {
        icon: "target",
        title: "Fat freezing for the stomach",
        text: "Fat freezing treats stubborn fat on the upper or lower abdomen. The upper or lower abdomen counts as one area.",
        price: one,
        priceLabel: "One area",
      },
      {
        icon: "layers",
        title: "Fat freezing for love handles and flanks",
        text: "Fat freezing can reduce stubborn fat on the love handles and flanks. Love handles are a paired area, so both sides count as two areas.",
        price: two,
        priceLabel: "Two areas",
      },
      {
        icon: "knee",
        title: "Fat freezing for the inner and outer thighs",
        text: "Fat freezing treats the inner thighs and the outer thighs, which are paired areas. Many people search for fat freezing on the thighs.",
        price: two,
        priceLabel: "Two areas",
      },
      {
        icon: "arm",
        title: "Fat freezing for the upper arms",
        text: "Fat freezing can treat stubborn fat on the upper arms. The arms are a paired area, so both arms count as two areas.",
        price: two,
        priceLabel: "Two areas",
      },
      {
        icon: "chest",
        title: "Fat freezing for the back and bra area",
        text: "Fat freezing can be used on the back and the bra area, where stubborn fat can be hard to shift. The back and bra area has a right and a left side, so it counts as two areas.",
        price: two,
        priceLabel: "Two areas",
      },
      {
        icon: "jaw",
        title: "Fat freezing for the chin",
        text: "Fat freezing can treat stubborn fat under the chin. The chin counts as one area.",
        price: one,
        priceLabel: "One area",
      },
      {
        icon: "knee",
        title: "Fat freezing for the knees",
        text: "Fat freezing can treat the knees. The knees are a paired area, so both knees count as two areas.",
        price: two,
        priceLabel: "Two areas",
      },
      {
        icon: "sparkle",
        title: "Fat freezing for small fatty deposits",
        text: `Fat freezing can also treat small fatty deposits. One place counts as one area. If the small fatty deposits are in two places, that counts as two areas, ${two}.`,
        price: one,
        priceLabel: "One place",
      },
    ],
  },
  gallery: {
    heading: "Fat freezing before and after in London",
    note: "Fat freezing results build gradually, from about 8 weeks, with the optimal result at 12 to 16 weeks. Every body is different, so results vary.",
    pick: [10, 11, 15, 17, 18, 19],
  },
  moments: {
    title: "What to expect from fat freezing",
    intro: "Fat freezing has no downtime, and your body clears the treated fat cells over several weeks. This is how it usually unfolds.",
    items: [
      { when: "During treatment", icon: "bolt", text: "You feel an intense cold and pulling sensation for the first 5 to 10 minutes as the area numbs. After that most people feel little to nothing for the rest of the session." },
      { when: "Straight after", icon: "check", text: "You can return to your normal activities right away." },
      { when: "First 1 to 2 weeks", icon: "drop", text: "Temporary redness, numbness, tingling, bruising or mild swelling in the treated area is common and typically resolves within 1 to 2 weeks." },
      { when: "From 8 weeks", icon: "sparkle", text: "Your body gradually clears the treated fat cells, and initial results become visible from around 8 weeks." },
      { when: "12 to 16 weeks", icon: "layers", text: "The optimal result is seen at 12 to 16 weeks. A second session on the same area after 8 to 12 weeks is optional, for larger or more stubborn fat pockets." },
      { when: "Long term", icon: "calendar", text: "The treated fat cells are permanently eliminated and do not come back, provided you maintain a stable weight." },
    ],
  },
  prices: {
    title: "Fat freezing — price list in London",
    intro: `Fat freezing is priced by the number of areas. One area is any unpaired part of the body, for example the upper or lower abdomen. Two areas are paired parts of the body, for example the arms, inner thighs, outer thighs or love handles. Every right and left side counts as two areas.${saving}`,
    cards: [
      { title: "One area", icon: "target", accent: 1, rows: [{ l: "1 area", p: one }], note: "Any unpaired part of the body, for example the upper or lower abdomen." },
      { title: "Two areas", icon: "layers", accent: 2, rows: [{ l: "2 areas", p: two }], note: "Paired parts of the body, for example the arms, inner thighs, outer thighs or love handles." },
      {
        title: "Three or four areas",
        icon: "bolt",
        accent: 4,
        rows: [
          { l: "3 areas", p: three },
          { l: "4 areas", p: four },
        ],
        note: "Multiple areas can be treated in one session.",
      },
    ],
    footnote: "Which areas to treat, and how many, is agreed at your consultation.",
    consultationText: "At YourHealthFirst we take your medical history, look at the areas you would like to treat and agree with you whether fat freezing is right for you, and how many areas to treat.",
  },
  compare: {
    title: "Fat freezing or Emsculpt Neo?",
    intro: "Both are non-surgical body contouring treatments with no downtime, and they work in different ways. They can also be combined. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "Fat freezing (cryolipolysis)",
        lead: true,
        rows: [
          { k: "What it does", v: "Controlled cooling freezes fat cells, which your body then eliminates over the following weeks. Treated fat cells do not return, provided you keep a stable weight." },
          { k: "Good for", v: "Stubborn fat that resists diet and exercise, in adults at or near their ideal body weight." },
          { k: "Course", v: "Often one session per area. Results from 8 weeks, optimal at 12 to 16 weeks." },
        ],
      },
      {
        name: "Emsculpt Neo",
        href: "/treatments/emsculpt-neo",
        linkLabel: "Read about Emsculpt Neo",
        rows: [
          { k: "What it does", v: "Radiofrequency heating and high-intensity focused electromagnetic energy (HIFEM+) burn fat and build muscle at the same time." },
          { k: "Good for", v: "Defining and toning the body, building muscle while reducing fat, and non-surgical buttock lifting." },
          { k: "Course", v: "A course of 4 sessions, 5 to 10 days apart. Each session takes about 30 minutes." },
        ],
      },
    ],
  },
  steps: {
    title: "How fat freezing works in London",
    note: "Many people see excellent results from a single session per area",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which areas you would like to look at." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we take your medical history, look at the areas you would like to treat and agree with you whether fat freezing is right for you, and how many areas to treat." },
      { icon: "prepare", title: "Prepare", text: "In the days before, stay out of the sun, avoid blood thinners such as ibuprofen and aspirin, eat a light meal and drink plenty of water. Our guide on this page has the full list." },
      { icon: "arrive", title: "Your session", text: "A specialised applicator draws the fatty tissue into contact with controlled cooling panels. The fat cells crystallise, and the area numbs after the first 5 to 10 minutes." },
      { icon: "aftercare", title: "Afterwards", text: "You can return to your normal activities right away. Temporary redness, numbness or bruising usually resolves within 1 to 2 weeks." },
      { icon: "results", title: "Results", text: "Your body clears the treated fat cells over several weeks. Results are visible from about 8 weeks, with the optimal result at 12 to 16 weeks." },
    ],
  },
  approach: "Targeted fat reduction without surgery and without downtime. Sofia has worked with cryolipolysis since its early days at one of Harley Street's pioneering clinics.",
  extraFaqs: [
    {
      question: "How much does fat freezing cost in London?",
      answer: `At YourHealthFirst fat freezing is ${one} for one area, ${two} for two areas, ${three} for three areas and ${four} for four areas.${saving} One area is any unpaired part of the body, for example the upper or lower abdomen. Two areas are paired parts of the body, for example the arms, inner thighs, outer thighs or love handles. Every right and left side counts as two areas. The consultation is ${consultationLine()}. See the price table on this page or our full price list.`,
    },
    {
      question: "Is cryolipolysis the same as fat freezing?",
      answer: `Yes. Cryolipolysis is the clinical name for fat freezing. It is a non-surgical treatment that uses controlled cooling to freeze fat cells, which your body then eliminates naturally over the following weeks. It is sometimes written as criolipolisis.`,
    },
    {
      question: "What is the difference between fat freezing and CoolSculpting?",
      answer: `Fat freezing, or cryolipolysis, is the name of the treatment. CoolSculpting is a well-known brand of cryolipolysis machine. At YourHealthFirst our advanced cryolipolysis machine freezes the fat and also offers Colour Light Therapy, which uses coloured LEDs to stimulate, activate or calm the skin and muscles.${draftNote("people search for CoolSculpting London about 320 times a month. Please tell us which machine you use and whether you are happy for the page to mention CoolSculpting")}`,
    },
    {
      question: "Does fat freezing work on the thighs, stomach, chin or back?",
      answer: `Yes. Fat freezing targets problem areas including the belly, the inner and outer thighs, the back and more. Areas commonly treated include the abdomen, flanks, inner and outer thighs, upper arms, bra area, back, knees, chin and small fatty deposits. At your consultation at YourHealthFirst we agree which areas to treat.`,
    },
    {
      question: "Can fat freezing help me lose weight?",
      answer: `Fat freezing is not a weight-loss treatment for people who are significantly overweight. It is designed for adults at or near their ideal body weight who have stubborn fat in specific areas that does not respond to diet and exercise. It typically reduces the fat layer in the treated area by 20 to 25% per session.`,
    },
    {
      question: "What is the difference between fat freezing and Emsculpt Neo?",
      answer: `Fat freezing uses controlled cooling to freeze and permanently eliminate fat cells. Emsculpt Neo uses radiofrequency heating and high-intensity focused electromagnetic energy (HIFEM+) to burn fat and build muscle at the same time, with a course of 4 sessions. They can be combined, with Emsculpt Neo used to tighten and tone the muscles after fat freezing. At your consultation at YourHealthFirst we explain which is suitable for you.`,
    },
    {
      question: "Can I see fat freezing before and after photos?",
      answer: `Yes. Our gallery shows real before and after results from patients treated with fat freezing at YourHealthFirst Clinic in London. Results build gradually from about 8 weeks, and every body is different, so your own results will vary. At YourHealthFirst we will explain what is realistic for you at your consultation.`,
    },
    {
      question: "How long does a fat freezing session take?",
      answer: `You feel an intense cold and pulling sensation for the first 5 to 10 minutes as the area numbs, after which most people feel little to nothing for the rest of the session. At your consultation at YourHealthFirst we tell you how long your session will take, depending on how many areas are treated.${draftNote("please tell us how long a session takes for one area and for two areas")}`,
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we take a full medical history and look at the areas you would like to treat, so that we can agree whether fat freezing is right for you and how many areas to treat. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Where can I have fat freezing in London? Is there a clinic near me?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, carries out your consultation and your treatment. Sofia has worked with cryolipolysis since its early days at one of Harley Street's pioneering clinics, and has successfully treated thousands of patients.${draftNote("please confirm how you want your title written")}`,
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 3,547 times in the last 3 months and clicked 0 times, averaging position 62 (about page six). In the UK about 4,400 people a month search for "fat freezing", 2,400 for "fat freezing near me" and 880 for "fat freezing before and after".',
    found: [
      "Fat freezing, fat freezing London and fat freezing near me",
      "Cryolipolysis, cryolipolysis London and the misspelling criolipolisis",
      "Fat freezing for the thighs, stomach, chin and back",
      "Fat freezing cost and price",
      "Fat freezing before and after",
      "Fat freezing compared with CoolSculpting and with Emsculpt Neo",
    ],
    better: [
      'The heading says "in London", which is how people search',
      "A clear price table by number of areas, with the saving on three and four areas",
      "A card for each area, including the thighs",
      "Before and after photos higher up, and a timeline of what to expect",
      "A comparison with Emsculpt Neo",
    ],
    questions: [
      "The price list is per area: 1 area £400, 2 areas £800, 3 areas £1,000, 4 areas £1,200. Please check the cards. We have counted the stomach and the chin as one area, and the love handles, thighs, arms, back and bra area and knees as two areas, because every right and left side counts as two areas. Small fatty deposits count as one area, or two areas if they are in two places. Is this right?",
      "How long does a fat freezing session take, for one area and for two areas? We have not put a time on the page.",
      "People search for CoolSculpting London about 320 times a month. Which machine do you use, and are you happy for the page to mention CoolSculpting?",
      "Your page says treatment is typically a single session per area, and that a second session after 8 to 12 weeks is optional. Is this still right?",
      "Your page says fat cells are reduced by typically 20 to 25% per session. Are you happy for this to stay on the page?",
      "The gallery has 19 photos. We show 6 on the page from different areas (arms, lower back and love handles, flanks, outer thighs, inner thighs, and outer thighs and under the glutes), with a link to all of them. Do you want a different selection?",
      'Please check the card for each area, the timeline, the steps under "How fat freezing works" and the comparison with Emsculpt Neo. They are written from the text already on your page. Please correct anything that is not how you work.',
    ],
  },
};

registerNewPage("cryolipolysis", cfg);
export default cfg;
