import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { priceOf } from "./util";

const d25 = priceOf("mounjaro", /Mounjaro 2\.5mg/i);
const d5 = priceOf("mounjaro", /Mounjaro 5mg/i);
const d75 = priceOf("mounjaro", /Mounjaro 7\.5mg/i);
const d10 = priceOf("mounjaro", /Mounjaro 10mg/i);
const d125 = priceOf("mounjaro", /Mounjaro 12\.5mg/i);
const d15 = priceOf("mounjaro", /Mounjaro 15mg/i);

const cfg: NewPageConfig = {
  status: "draft",
  hideName: true,
  priceFrom: `From ${d25} per pen`,
  emailSubject: "Mounjaro weight management consultation",
  facts: [
    { label: "Results", value: "Significant weight reduction over 12–72 weeks", icon: "calendar" },
    { label: "Starting from", value: `From ${d25} per pen`, sub: "Doses from 2.5mg to 15mg", icon: "target" },
    { label: "How it is given", value: "A once-weekly injection", sub: "Starting at 2.5mg, then increased in steps", icon: "drop" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Mounjaro prices (per pen)",
    rows: [
      { label: "2.5mg", value: d25 },
      { label: "5mg", value: d5 },
      { label: "7.5mg", value: d75 },
      { label: "10mg", value: d10 },
      { label: "12.5mg", value: d125 },
      { label: "15mg", value: d15 },
    ],
  },
  whoForExtra: [
    "You would like a medical assessment before you decide on treatment.",
    "You want support with nutrition, physical activity and lifestyle alongside medication.",
    "You want to talk through whether Mounjaro is right for you.",
  ],
  whoInColumn: true,
  gallery: {
    heading: "Mounjaro before and after in London",
    note: "Individual results vary, and these photos are not a guarantee of the weight an individual patient will lose.",
  },
  prices: {
    title: "Mounjaro — price list in London",
    intro:
      "Mounjaro is priced per pen. Treatment normally starts at 2.5mg once weekly, and your prescriber agrees the dose with you after your assessment. Prices are for prescription medicine, supplied only if you are eligible.",
    cards: [
      {
        title: "Starting doses",
        icon: "drop",
        accent: 1,
        rows: [
          { l: "Mounjaro 2.5mg", p: d25 },
          { l: "Mounjaro 5mg", p: d5 },
          { l: "Mounjaro 7.5mg", p: d75 },
        ],
        note: "Treatment starts at 2.5mg once a week for four weeks, then 5mg.",
      },
      {
        title: "Higher doses",
        icon: "layers",
        accent: 2,
        rows: [
          { l: "Mounjaro 10mg", p: d10 },
          { l: "Mounjaro 12.5mg", p: d125 },
          { l: "Mounjaro 15mg", p: d15 },
        ],
        note: "If clinically appropriate, your prescriber may increase the dose in 2.5mg steps, at least four weeks apart.",
      },
    ],
    footnote:
      "Individual results vary, and clinical-trial results are not a guarantee of the weight an individual patient will lose. Mounjaro is a prescription-only medicine and is supplied only after a medical assessment.",
    consultationText: "Our clinicians assess your medical history, current medicines, health conditions, BMI and weight-management goals before deciding whether prescription treatment is appropriate.",
  },
  steps: {
    title: "How Mounjaro weight management works at YourHealthFirst",
    note: "Medical-led care, starting with an individual clinical assessment",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp, to arrange your assessment at 2 Wimpole Street." },
      { icon: "assess", title: "Initial assessment", text: "We review your health history, BMI, current medication, relevant medical conditions and weight-management goals." },
      { icon: "arrive", title: "Suitability", text: "A qualified prescriber determines whether Mounjaro is clinically appropriate for you." },
      { icon: "repeat", title: "Your treatment plan", text: "If prescribed, you receive guidance on the starting dose, how to inject, lifestyle measures and monitoring." },
      { icon: "aftercare", title: "Ongoing monitoring", text: "Your progress, response, side effects and dose can be reviewed throughout your journey." },
      { icon: "results", title: "Long-term weight management", text: "Nutrition, physical activity, behaviour and sustainable lifestyle changes remain important parts of treatment." },
    ],
  },
  approach: "Medical-led weight management. Treatment begins with an individual clinical assessment, and dosing is based on your circumstances and response.",
  extraFaqs: [
    {
      question: "How much does Mounjaro cost in London?",
      answer: `At YourHealthFirst Mounjaro is priced per pen: 2.5mg ${d25}, 5mg ${d5}, 7.5mg ${d75}, 10mg ${d10}, 12.5mg ${d125} and 15mg ${d15}. It is a prescription-only medicine, supplied only after a medical assessment.`,
    },
    {
      question: "Do I need a consultation before starting Mounjaro?",
      answer:
        "Yes. Our clinicians assess your medical history, current medicines, health conditions, BMI and weight-management goals before deciding whether prescription treatment is appropriate, and a qualified prescriber confirms whether Mounjaro is clinically appropriate for you.",
    },
    {
      question: "Where can I get medical weight management in London?",
      answer:
        "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London, through our Wimpole Street Weight Management Service.",
    },
  ],
  sofia: {
    stats: "This page is rebuilt in the new design. Every word of your current Mounjaro page is kept, including the Retatrutide section and its questions.",
    found: [
      "The price list as a table, per pen and per dose",
      "The steps of a consultation, from booking to long-term weight management",
      "A short list of questions with the clinic address",
    ],
    better: [
      "The page ranks for Mounjaro, which is a prescription-only medicine. We have kept your wording and made no new claims.",
      "The prices are shown per pen, as in your price list.",
    ],
    questions: [
      "Mounjaro is a prescription-only medicine, and UK advertising rules do not allow it to be advertised to the public. Your current page names Mounjaro and quotes prices. Are you happy for the page to stay as it is, or would you like the brand name and the prices handled differently?",
      "Is the price for each pen, with the consultation and follow-up included, or are those charged separately?",
      "Do you offer all six doses (2.5mg to 15mg), and is the price list correct for each?",
      "Your page includes a section on Retatrutide, which is not yet approved. Do you want to keep it on the page?",
      "Please check the price table and the steps under \"How Mounjaro weight management works\". They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("mounjaro", cfg);
export default cfg;
