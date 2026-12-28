import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { amount, consultationLine, draftNote, priceOf } from "./util";

const standard = priceOf("hair-loss", /manual injections/i);
const stdAmt = standard.replace(/^From\s+/i, "");
const standardU225 = priceOf("hair-loss", /U225/i);
const advanced = priceOf("hair-loss", /^Advanced/i);
const supreme = priceOf("hair-loss", /^Supreme/i);
const course3 = (p: string) => (Number.isFinite(amount(p)) ? `£${(amount(p) * 3).toLocaleString("en-GB")}` : "");

const cfg: NewPageConfig = {
  status: "live",
  priceFrom: `From ${stdAmt} per treatment`,
  whoImage: { src: "/images/treatments/prp-hair-loss/who-panel.jpg", alt: "A wooden hair comb and a vial of golden plasma on ivory silk" },
  emailSubject: "PRP hair loss consultation",
  facts: [
    { label: "Results", value: "Reduced shedding from 4–6 weeks, density improvement from 3 months", icon: "calendar" },
    { label: "Starting from", value: `${stdAmt} per treatment`, icon: "target" },
    { label: "Course", value: "3 sessions, 4–6 weeks apart", sub: "Annual maintenance sessions help sustain the results", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "PRP hair loss prices",
    rows: [
      { label: "Standard PRP (manual injections)", value: standard },
      { label: "Standard PRP full scalp (injected with U225)", value: standardU225 },
      { label: "Advanced PRP Cellular Matrix + Biotin (injected with U225)", value: advanced },
      { label: "Supreme + (Advanced Exosomes) (injected with U225)", value: supreme },
    ],
  },
  whoForExtra: [
    "You have noticed thinning hair or reduced density and would like to talk through your options.",
    "You would like a treatment that uses your own blood and does not involve surgery.",
    "You have heard of PRP for hair loss and want to talk it through before you decide.",
  ],
  areas: {
    title: "PRP hair loss treatment: who it is used for",
    intro:
      "At YourHealthFirst we offer PRP hair restoration for men and women with thinning hair and early to intermediate-stage hair loss, and as support after a hair transplant. Every patient is assessed individually before treatment, because hair loss has many causes. Book a consultation to talk through whether PRP is right for you. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "target",
        title: "PRP for thinning hair and reduced density",
        text: "PRP is used to support the scalp environment and the hair follicles that are still active, when hair is thinning or has lost density and thickness.",
        price: stdAmt,
        priceLabel: "From",
      },
      {
        icon: "face",
        title: "PRP for male pattern hair loss",
        text: "PRP has been studied in androgenetic alopecia, which includes male pattern hair loss. It works best in the early to intermediate stages (I–V on the Norwood scale), on follicles that are thinning but still active.",
        price: stdAmt,
        priceLabel: "From",
      },
      {
        icon: "sparkle",
        title: "PRP for hair loss in women",
        text: "Female pattern hair thinning is also a form of androgenetic alopecia. PRP may be considered for suitable women as part of an individual plan, after an assessment of the cause of the thinning.",
        price: stdAmt,
        priceLabel: "From",
      },
      {
        icon: "layers",
        title: "PRP after a hair transplant",
        text: "PRP can be used alongside a hair transplant, for example after FUE, to support the healing of the scalp and the recovery of the transplanted follicles. The timing is agreed with your transplant surgeon.",
        price: stdAmt,
        priceLabel: "From",
      },
      {
        icon: "shield",
        title: "PRP for alopecia areata",
        text: "Platelet-rich plasma (PRP) therapy uses a concentrated portion of your own blood platelets, rich in growth factors, injected into the scalp to help calm follicle inflammation and encourage hair regrowth in alopecia areata. Evidence suggests it can help some people with patchy alopecia areata, though results vary and it is generally considered a supportive or alternative option rather than a guaranteed cure.",
        price: stdAmt,
        priceLabel: "From",
      },
      {
        icon: "bolt",
        title: "Advanced options for more advanced thinning",
        text: "For selected patients we offer Advanced PRP Cellular Matrix with Biotin, and a Supreme option that adds exosomes, after an individual assessment.",
        price: advanced,
        priceLabel: "From",
      },
    ],
  },
  gallery: {
    heading: "PRP hair loss before and after in London",
    note: "PRP results build gradually, so the photos show change over several months. Every scalp is different, so results vary and cannot be guaranteed.",
  },
  moments: {
    title: "What to expect from PRP hair treatment",
    intro: "PRP hair restoration has no downtime. Hair growth is gradual, so changes develop over several months. This is how a course usually unfolds.",
    items: [
      { when: "Your appointment", icon: "clipboard", text: "The full appointment, including the consultation and the injections, takes around 60 to 90 minutes. A numbing cream or cold air device is used on the scalp beforehand, and most patients tolerate the injections well." },
      { when: "Straight after", icon: "check", text: "There is no downtime, so you can return to your normal activities straight away if you wish." },
      { when: "First 24 hours", icon: "drop", text: "It is not recommended to wash your hair, apply ice or take anti-inflammatory medication within 24 hours of treatment. Mild tenderness, redness or minor swelling is common for a day or two." },
      { when: "4 to 6 weeks", icon: "calendar", text: "Reduced shedding is often noticed from this point. Your next session is due 4 to 6 weeks after the first." },
      { when: "From 3 months", icon: "sparkle", text: "Visible improvement in hair density and thickness is typically seen from around 3 months onward." },
      { when: "6 months and beyond", icon: "layers", text: "Density and thickness continue to build over about 6 months. Annual maintenance sessions are recommended to sustain the improvement." },
    ],
  },
  prices: {
    title: "PRP hair loss treatment — price list in London",
    intro: `PRP hair restoration is priced per treatment, in four options. A course of 3 sessions, 4 to 6 weeks apart, is recommended. The consultation is ${consultationLine()}.`,
    cards: [
      { title: "Standard PRP", icon: "drop", accent: 1, rows: [{ l: "Manual injections", p: standard }, { l: "Full scalp, injected with U225", p: standardU225 }], note: "Up to 10 mL platelet preparation." },
      { title: "Advanced PRP Cellular Matrix + Biotin", icon: "layers", accent: 2, rows: [{ l: "1 treatment", p: advanced }], note: "PRP with a Cellular Matrix and Biotin, which can be given with the U225 intradermal injector. Up to 10 mL platelet preparation, full scalp." },
      { title: "Supreme PRP Cellular Matrix + Biotin + Exosomes", icon: "sparkle", accent: 4, rows: [{ l: "1 treatment", p: supreme }], note: "Our most comprehensive option, adding exosomes. Only recommended after a full consultation." },
    ],
    footnote: "Which option is right for you is agreed at your consultation, after an assessment of your hair loss.",
    footnoteConfirm: "please tell us whether there is a package price for a course of 3 sessions, or whether each session is charged at the price above",
    consultationText: "At YourHealthFirst we take your medical history, assess your scalp and your hair loss, and agree with you whether PRP is right for you and which option to choose.",
  },
  compare: {
    title: "Standard PRP, Advanced PRP Cellular Matrix or Supreme?",
    intro: "These are the three PRP options at YourHealthFirst. They can look similar on a price list, so this is how they differ. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "Standard PRP",
        lead: true,
        rows: [
          { k: "What it is", v: "The traditional form of PRP. Your own blood is processed to prepare platelet-rich plasma, which is injected manually into the scalp." },
          { k: "Good for", v: "Thinning hair and early to intermediate hair loss, in patients who are suitable for PRP." },
          { k: "Price", v: `${standard} for manual injections, ${standardU225} for the full scalp injected with U225` },
        ],
      },
      {
        name: "Advanced PRP Cellular Matrix + Biotin",
        rows: [
          { k: "What it is", v: "A next-generation PRP. It contains a greater concentration of growth factors, and the Cellular Matrix acts as scaffolding to keep them in the treated area for longer." },
          { k: "Good for", v: "Patients looking for a more advanced approach. It can be given with the U225 intradermal injector, which is designed to reduce discomfort." },
          { k: "Price", v: advanced },
        ],
      },
      {
        name: "Supreme PRP Cellular Matrix + Biotin + Exosomes",
        rows: [
          { k: "What it is", v: "The Advanced protocol with exosomes added, subject to individual assessment and suitability." },
          { k: "Good for", v: "Patients for whom the most comprehensive option is appropriate. The evidence and regulation of exosome-based hair treatments vary, so we recommend it only after a full consultation." },
          { k: "Price", v: supreme },
        ],
      },
    ],
  },
  steps: {
    title: "How PRP hair treatment works in London",
    note: "A course of 3 sessions is recommended, with annual maintenance",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us about your hair loss and whether you have had a hair transplant." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we take your medical history, assess your scalp and your hair loss, and agree with you whether PRP is right for you and which option to choose." },
      { icon: "prepare", title: "Blood collection", text: "A small amount of blood is taken from your arm." },
      { icon: "inject", title: "PRP preparation and treatment", text: "Your blood is processed to concentrate the platelet-rich plasma, which is then injected into the selected areas of the scalp, manually or with the U225 injector." },
      { icon: "aftercare", title: "Afterwards", text: "There is no downtime. Do not wash your hair, apply ice or take anti-inflammatory medication within 24 hours." },
      { icon: "results", title: "Results", text: "Reduced shedding is often noticed from 4 to 6 weeks, with visible improvement in density and thickness from around 3 months." },
    ],
  },
  approach: "A personalised medical-aesthetic approach to hair loss. Sofia has over 10 years of experience in hair loss and PRP hair restoration.",
  extraFaqs: [
    {
      question: "Do you offer PRP injections for hair loss in London?",
      answer: `Yes. PRP injections for hair loss are given at 2 Wimpole Street. A small amount of blood is taken from your arm, processed to concentrate the platelet-rich plasma and injected into the scalp. Standard PRP with manual injections is from ${stdAmt}.`,
    },
    {
      question: "How much does PRP hair loss treatment cost in London?",
      answer: `At YourHealthFirst PRP hair restoration is from ${stdAmt} for Standard PRP with manual injections, ${standardU225} for Standard PRP of the full scalp injected with U225, ${advanced} for Advanced PRP Cellular Matrix + Biotin, and ${supreme} for Supreme PRP Cellular Matrix + Biotin + Exosomes. The consultation is ${consultationLine()}. See the price table on this page or our full price list.`,
    },
    {
      question: "How much does a full course of PRP hair treatment cost?",
      answer: `A course of 3 sessions, 4 to 6 weeks apart, is recommended, with annual maintenance sessions afterwards. At the prices above, three sessions of Standard PRP with manual injections start from ${course3(standard)}, three of the full scalp injected with U225 come to ${course3(standardU225)}, three of Advanced PRP Cellular Matrix + Biotin come to ${course3(advanced)}, and three of Supreme come to ${course3(supreme)}.${draftNote("please tell us whether there is a package price for a course of 3, and what a maintenance session costs")}`,
    },
    {
      question: "What is the difference between Standard PRP, Advanced PRP Cellular Matrix and Supreme?",
      answer: `Standard PRP is the traditional form, injected manually. Advanced PRP Cellular Matrix + Biotin contains a greater concentration of growth factors, and the Cellular Matrix acts as scaffolding that keeps them in the treated area for longer; it can be given with the U225 injector. Supreme adds exosomes to the Advanced protocol, subject to individual assessment. At your consultation at YourHealthFirst we explain which is suitable for you.`,
    },
    {
      question: "What is the U225 injector, and does it hurt?",
      answer: `The U225 is an intradermal medical injector that can deliver up to 500 micro-injections per minute, with control over the depth and volume of each one. It is designed to reduce discomfort, and some patients find it virtually painless. A numbing cream or cold air device is also used on the scalp beforehand, and most patients tolerate the injections well.`,
    },
    {
      question: "Is PRP or exosome therapy better for hair loss?",
      answer: `They are different treatments, and they can be combined. PRP uses your own platelets and growth factors. Exosomes are added in our Supreme option, and the evidence and regulation of exosome-based hair treatments vary, so we recommend that option only after a full consultation at YourHealthFirst. We explain which is suitable for you.`,
    },
    {
      question: "Can PRP be used for alopecia areata?",
      answer: `PRP has been looked at in alopecia areata, an autoimmune condition that causes patchy hair loss, but the evidence is less established than for androgenetic alopecia (male and female pattern hair loss). Patients with suspected or diagnosed alopecia areata should have an appropriate medical assessment before treatment.`,
    },
    {
      question: "How long do the results of PRP for hair loss last?",
      answer: `Density and thickness continue to build over about 6 months, and annual maintenance sessions are recommended to sustain the improvement. Hair growth is gradual, results vary from person to person, and PRP cannot be guaranteed to restore hair in every patient.${draftNote("please confirm how long you tell patients the results last")}`,
    },
    {
      question: "Can I see PRP hair loss before and after photos?",
      answer: `Yes. Our gallery shows real before and after results from patients treated with PRP for hair loss at YourHealthFirst Clinic in London. Hair growth is gradual and every scalp is different, so your own results will vary. At YourHealthFirst we will explain what is realistic for you at your consultation.`,
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we take a full medical history and assess your scalp and your hair loss, so that we can agree whether PRP is right for you and which option to choose. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Where can I have PRP hair loss treatment in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, carries out your consultation and your treatment. Sofia has over 10 years of experience in hair loss and PRP hair restoration, and was a speaker on alopecia and hair loss at Sharm Derma 2022 in Cairo.${draftNote("please confirm how you want your title written")}`,
    },
    {
      question: "Is there a PRP hair loss clinic near me in London?",
      answer: "Yes. If you are searching for PRP hair treatment near me in central London, at YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 840 times in the last 3 months and clicked 0 times, averaging position 85 (about page nine). Your blog "PRP for Hair Loss" is shown 9,339 times at position 29, so Google already likes the topic: this page needs to catch up with it. About 8,600 impressions across 111 searches are about PRP and hair, for example "prp hair treatment", "prp hair loss", "prp for hair loss" and "prp injections for hair loss".',
    found: [
      "PRP hair treatment, PRP hair loss and PRP for hair loss",
      "PRP injections for hair loss, and does PRP work for hair loss",
      "PRP for hair loss in women, and PRP for thinning hair",
      "PRP hair loss cost and price",
      "PRP after a hair transplant",
      "Standard PRP, Advanced PRP Cellular Matrix and Supreme compared",
    ],
    better: [
      'The heading says "in London", which is how people search',
      "A clear price table for the three options, with the cost of a full course",
      "A card for who PRP is used for, including women and after a hair transplant",
      "A timeline of what to expect, and a comparison of the three options",
      "Eleven more questions, on top of the ones already on your page",
    ],
    questions: [
      "Standard PRP with manual injections is now from £250, and Standard PRP of the full scalp injected with U225 is £400. What does the manual \"from\" price depend on (the area treated, or the amount of PRP)? Are Advanced (£600) and Supreme (£800) still right? A course of 3 is recommended. Is there a package price for a course, and what does an annual maintenance session cost?",
      "Your page says PRP is \"the only non-surgical and non-pharmaceutical treatment that has proven its efficacy and safety\", \"Clinically proven\", \"no risk of allergic reaction\" and \"no risk of infection\". These are strong claims, and advertising rules can be strict about them. We have not changed anything. Do you want to keep this wording or soften it?",
      "Is the Supreme option with exosomes still offered at £800? Your page says it is only recommended after a full consultation, and we have kept that.",
      "How long do you tell patients the results last? We have only used the annual maintenance wording from your page.",
      "The gallery has 3 photos of men. Do you have photos of women's results, with consent?",
      "Are there any people who should not have PRP for hair loss (for example blood conditions or certain medicines)? We have not written anything because it is not on your page.",
      'Please check the cards, the timeline, the steps under "How PRP hair treatment works" and the comparison of the three options. They are written from the text already on your page. Please correct anything that is not how you work.',
    ],
  },
};

registerNewPage("prp-hair-loss", cfg);
export default cfg;
