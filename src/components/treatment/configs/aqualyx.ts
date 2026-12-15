import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { consultationLine, priceOf } from "./util";

const p = (re: RegExp) => priceOf("aqualyx", re);
const chin = p(/^Chin/i);
const jaw = p(/^Jaw/i);
const fromless = (v: string) => v.replace(/^From\s+/i, "");
const chinAmt = fromless(chin);
const jawAmt = fromless(jaw);
const lowerAbdomen = p(/^Lower abdomen/i);
const upperAbdomen = p(/^Upper abdomen/i);
const bothAbdomen = p(/^Upper \/ lower/i);
const arms = p(/^Arms/i);
const armpit = p(/^Armpit/i);
const braStrap = p(/^Bra strap/i);
const muffin = p(/^Muffin/i);
const underButtock = p(/^Under buttock/i);
const hips = p(/^Hips/i);
const outerThighs = p(/^Outer thighs/i);
const innerThighs = p(/^Inner thighs/i);
const knee = p(/^Knee/i);
const ankle = p(/^Ankle/i);

const cfg: NewPageConfig = {
  status: "live",
  whoAfterRows: true,
  whoImage: { src: "/images/treatments/aqualyx/who-panel.jpg", alt: "A clear glass vial with a gold cap and a fine cannula on ivory silk in warm golden light" },
  emailSubject: "Aqualyx consultation",
  priceFrom: `From ${chinAmt} (chin/jaws) / From ${fromless(lowerAbdomen)} (abdomen)`,
  facts: [
    { label: "Results", value: "Progressive fat reduction over 6–8 weeks per session, sustained long-term", icon: "calendar" },
    { label: "Starting from", value: `${chinAmt} for the chin`, sub: `Lower abdomen ${lowerAbdomen}`, icon: "target" },
    { label: "Course", value: "1–3 sessions for small areas, 2–8 for larger areas", sub: "About 6 weeks apart", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Aqualyx prices",
    rows: [
      { label: "Chin", value: chin },
      { label: "Jaw lines", value: jaw },
      { label: "Lower abdomen", value: lowerAbdomen },
      { label: "Arms", value: arms },
      { label: "Inner thighs", value: innerThighs },
      { label: "Outer thighs", value: outerThighs },
    ],
  },
  whoForExtra: [
    "You have a small pocket of fat, such as a double chin or jowls, that does not respond to diet and exercise.",
    "You want to refine your shape in a precise area, and you are not looking for weight loss.",
    "You have heard of Aqualyx fat dissolving injections and want to talk it through before you decide.",
  ],
  areas: {
    title: "Aqualyx fat dissolving injections: treatment areas in London",
    intro:
      "At YourHealthFirst we offer Aqualyx London treatment for small, defined pockets of fat on the face, body and legs. Because the solution is injected through a thin cannula, Aqualyx can reach areas that a fat freezing applicator cannot easily hold. Book a consultation to talk through which areas are right for you. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "jaw",
        title: "Aqualyx for the double chin and jowls",
        text: "The chin and jawline are the most popular areas for Aqualyx. A small, targeted pocket of fat under the chin or along the jowls is treated with a thin cannula.",
        price: chinAmt,
        priceLabel: "From",
      },
      {
        icon: "target",
        title: "Aqualyx for the abdomen",
        text: "Small abdominal pockets that resist diet and exercise can be treated, upper or lower or both, depending on where the fat sits.",
        price: fromless(upperAbdomen),
        priceLabel: "From",
      },
      {
        icon: "arm",
        title: "Aqualyx for the arms, armpit and bra strap bulge",
        text: "Localised fat on the upper arms, in the armpit area and along the bra strap line can be refined with small, precise treatments.",
        price: fromless(armpit),
        priceLabel: "From",
      },
      {
        icon: "layers",
        title: "Aqualyx for the waist, hips and buttocks",
        text: "Muffin tops, the hips and the area under the buttock can be treated where fat is localised and stable.",
        price: fromless(muffin),
        priceLabel: "From",
      },
      {
        icon: "bolt",
        title: "Aqualyx for the inner and outer thighs",
        text: "Inner and outer thigh pockets can be treated, usually over a short course of sessions, spaced around 6 weeks apart.",
        price: fromless(outerThighs),
        priceLabel: "From",
      },
      {
        icon: "knee",
        title: "Aqualyx for the knees and ankles",
        text: "Smaller areas around the knees and ankles can also be treated where there is a localised pocket of fat.",
        price: fromless(knee),
        priceLabel: "From",
      },
    ],
  },
  gallery: {
    heading: "Aqualyx before and after in London",
    note: "Aqualyx results develop gradually as your body clears the treated fat, so the photos show change over several weeks. Every body is different, so results vary and cannot be guaranteed.",
  },
  moments: {
    title: "What to expect from Aqualyx treatment",
    intro: "Aqualyx is not a one-day change. The treated fat is cleared by your body over the following weeks, and swelling for a few days is a normal sign that the treatment is working. This is how a session usually unfolds.",
    items: [
      { when: "Your appointment", icon: "clipboard", text: "The solution is injected into the fat through a thin, flexible cannula. A local anaesthetic (lidocaine) can be added to the solution to improve comfort, and most patients tolerate the injections well with only mild stinging." },
      { when: "First 12 hours", icon: "drop", text: "Avoid make-up or skincare on the treated area for 12 hours." },
      { when: "3 to 5 days", icon: "calendar", text: "Swelling and redness in the treated area is expected for several days. It is a normal sign that your body is processing the treated fat cells. Bruising can also occur. Avoid extreme temperatures, swimming pools, spas and saunas for 3 days." },
      { when: "10 to 14 days", icon: "clock", text: "Avoid strenuous exercise for 10 days, and laser, cryolipolysis or radiofrequency treatments for 14 days." },
      { when: "Up to 8 weeks", icon: "sparkle", text: "The treated area may feel tender and firm for up to eight weeks. Fat reduction develops progressively over 6 to 8 weeks after each session as the body clears the treated tissue." },
      { when: "Between sessions", icon: "layers", text: "Sessions are spaced around 6 weeks apart, so your body has time to clear each round before the next treatment. We review your progress at each visit." },
    ],
  },
  prices: {
    title: "Aqualyx fat dissolving injections — price list in London",
    intro: `Aqualyx is priced by the area treated, and the price shown is where it starts. The exact price depends on the size of the area and how much fat is being treated, and is confirmed at your consultation, which is ${consultationLine()}.`,
    cards: [
      {
        title: "Chin and jaw lines",
        icon: "jaw",
        accent: 1,
        rows: [
          { l: "Chin", p: chin },
          { l: "Jaw lines", p: jaw },
        ],
        note: "The most popular Aqualyx areas.",
      },
      {
        title: "Abdomen",
        icon: "target",
        accent: 2,
        rows: [
          { l: "Upper abdomen", p: upperAbdomen },
          { l: "Lower abdomen", p: lowerAbdomen },
          { l: "Upper and lower abdomen", p: bothAbdomen },
        ],
      },
      {
        title: "Arms and upper body",
        icon: "arm",
        accent: 4,
        rows: [
          { l: "Arms", p: arms },
          { l: "Armpit", p: armpit },
          { l: "Bra strap bulge", p: braStrap },
        ],
      },
      {
        title: "Waist, hips and buttocks",
        icon: "layers",
        accent: 3,
        rows: [
          { l: "Muffin tops", p: muffin },
          { l: "Hips", p: hips },
          { l: "Under buttock", p: underButtock },
        ],
      },
      {
        title: "Legs",
        icon: "knee",
        accent: 5,
        rows: [
          { l: "Outer thighs", p: outerThighs },
          { l: "Inner thighs", p: innerThighs },
          { l: "Knee", p: knee },
          { l: "Ankle", p: ankle },
        ],
      },
    ],
    footnote: "Most areas need more than one session, so the total depends on how many sessions are agreed at your consultation.",
    footnoteConfirm: "please tell us whether any package or course price applies, and what 'From' depends on (size of the area, or amount of product used)",
    consultationText: "At YourHealthFirst we take your medical history, look at the areas you would like to treat and agree with you whether Aqualyx is right for you, how many sessions to plan and how far apart.",
  },
  compare: {
    title: "Aqualyx, fat freezing or liposuction?",
    intro: "These are three ways to reduce localised fat, and they suit different situations. Aqualyx and fat freezing are non-surgical and are often used together. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "Aqualyx fat dissolving injections",
        lead: true,
        rows: [
          { k: "What it does", v: "An injectable solution dissolves the fat cell membrane, and your body then eliminates the released fat naturally over the following weeks." },
          { k: "Good for", v: "Small, precisely defined pockets such as the chin, jowls and small abdominal areas, in patients who already keep a stable weight." },
          { k: "Course", v: "1–3 sessions for small areas, 2–8 for larger areas, around 6 weeks apart." },
        ],
      },
      {
        name: "Fat freezing (cryolipolysis)",
        href: "/treatments/cryolipolysis",
        linkLabel: "Read about fat freezing",
        rows: [
          { k: "What it does", v: "Controlled cooling freezes fat cells in the treated area, and your body then eliminates them over the following weeks." },
          { k: "Good for", v: "Larger areas that an applicator can hold, such as the belly, inner and outer thighs and back." },
          { k: "Together", v: "The two treatments are often used together for comprehensive body contouring." },
        ],
      },
      {
        name: "Liposuction",
        rows: [
          { k: "What it does", v: "A surgical procedure that removes large amounts of fat in one operation." },
          { k: "Compared with Aqualyx", v: "Aqualyx results should not be compared with liposuction. Aqualyx refines the contour in small areas and is not a weight-loss treatment." },
        ],
      },
    ],
  },
  steps: {
    title: "How Aqualyx treatment works in London",
    note: "1–3 sessions for small areas, 2–8 for larger areas, around 6 weeks apart",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which area you would like to treat." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we take your medical history, look at the area and agree with you whether Aqualyx is right for you." },
      { icon: "prepare", title: "Your plan", text: "We agree the areas, the number of sessions and how far apart, so you know the course before you start." },
      { icon: "inject", title: "Treatment", text: "The solution is injected into the fat with a thin, flexible cannula. A local anaesthetic can be added to improve comfort." },
      { icon: "aftercare", title: "Aftercare", text: "Swelling for 3 to 5 days is normal. Avoid heat, exercise and other treatments for the periods we explain." },
      { icon: "results", title: "Results", text: "Fat reduction develops progressively over 6 to 8 weeks after each session. We review your progress at each visit." },
    ],
  },
  approach: "A personalised approach to body contouring, in a medical clinic on Wimpole Street. Each treatment starts with a consultation, and the plan is agreed with you before any injection.",
  hideFaqs: ["How does the treatment work?"],
  extraFaqs: [
    {
      question: "How much do Aqualyx fat dissolving injections cost in London?",
      answer: `At YourHealthFirst, Aqualyx starts from ${chinAmt} for the chin and ${jawAmt} for the jaw lines. The abdomen starts from ${fromless(upperAbdomen)} (upper) or ${fromless(lowerAbdomen)} (lower), the arms from ${fromless(arms)}, the hips from ${fromless(hips)} and the thighs from ${fromless(outerThighs)} (outer) or ${fromless(innerThighs)} (inner). The exact price depends on the area and is confirmed at your consultation, which is ${consultationLine()}. See the price table on this page or our full price list.`,
    },
    {
      question: "How much does a full course of Aqualyx cost?",
      answer: `Small areas such as the jowls usually need 1 to 3 sessions, and larger areas such as the thighs 2 to 8, around 6 weeks apart. The total depends on the area and the number of sessions agreed at your consultation at YourHealthFirst.`,
    },
    {
      question: "Where can I have Aqualyx in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Does Aqualyx work for a double chin?",
      answer: "The chin and jawline are the most popular Aqualyx areas at YourHealthFirst. Aqualyx is used for a small, localised pocket of fat under the chin or along the jowls, and typically 1 to 3 sessions are needed for small areas. Results vary, and at your consultation we explain what is realistic for you.",
    },
    {
      question: "Is Aqualyx a weight-loss treatment?",
      answer: "No. Aqualyx is intended for localised fatty deposits that do not respond to diet or exercise. It improves and refines the body contour in a small area, and it is not a weight-loss treatment.",
    },
    {
      question: "How soon will I see results from Aqualyx fat dissolving injections?",
      answer: "A reduction in the treated fat can be seen after one treatment, and it develops progressively over 6 to 8 weeks after each session as the body clears the treated tissue. Between 1 and 8 sessions may be needed for the optimal effect, depending on the area.",
    },
    {
      question: "What is the difference between Aqualyx and liposuction?",
      answer: "Liposuction is a surgical procedure that removes large amounts of fat in one operation. Aqualyx is an injection, with no incisions or stitches, that refines small, precise areas, and its results should not be compared with liposuction.",
    },
    {
      question: "Can Aqualyx be combined with fat freezing?",
      answer: "Yes. Aqualyx is injected, so it suits small or precisely defined areas, and fat freezing suits larger areas an applicator can hold. The two are often used together for comprehensive body contouring, and we explain the plan at your consultation. Wait 14 days after Aqualyx before cryolipolysis.",
    },
    {
      question: "Does Aqualyx hurt?",
      answer: "A thin cannula is used to minimise discomfort, and a local anaesthetic (lidocaine) can be added to the solution. Most patients tolerate the injections well with only mild stinging. The treated area may then feel tender and firm for up to eight weeks.",
    },
    {
      question: "Who should not have Aqualyx?",
      answer: "Aqualyx is not suitable if you are pregnant or breastfeeding, have an auto-immune disease, are diabetic, have a history of severe anaphylactic reactions or allergies, or have been diagnosed with lipodystrophy or another pathological condition. We check this with you at your consultation.",
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we take a full medical history and look at the area you would like to treat, so that we can agree whether Aqualyx is right for you. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Is there an Aqualyx clinic near me in London?",
      answer: "Yes. If you are searching for Aqualyx near me in central London, at YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Can I see Aqualyx before and after photos?",
      answer: "Yes. The before and after photos on this page show results from patients treated with Aqualyx at YourHealthFirst Clinic in London. Results vary from person to person, and we talk through what to expect at your consultation.",
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 2,089 times since 16 October and clicked only 4 times, averaging position 41, which is page 5. That is the closest to page 1 of the pages we have not yet rebuilt. People search for "aqualyx fat dissolving injections", "aqualyx injections", "aqualyx treatment" and "aqualyx london".',
    found: [
      "Aqualyx fat dissolving injections, Aqualyx injections and Aqualyx treatment",
      "Aqualyx London",
      "Aqualyx for the double chin, the jowls, the abdomen, the arms and the thighs",
      "Aqualyx cost and price",
      "Aqualyx compared with fat freezing and with liposuction",
    ],
    better: [
      '"Aqualyx London" and "Aqualyx fat dissolving injections" now appear in the headings and the text, which is how people search',
      "A clear price table grouped by body area, from your price list",
      "A card for each area you treat, with its starting price",
      "A timeline of what to expect, taken from your aftercare advice",
      "A comparison of Aqualyx, fat freezing and liposuction, and eleven more questions",
    ],
    questions: [
      "The price list says \"From\" for most areas. What does the final price depend on: the size of the area, or the amount of product used? Is there a package price for a course?",
      "How long does an Aqualyx session take? It is not on your page, so we have not written it.",
      "Your page says Aqualyx is \"clinically proven\", \"permanently\" destroys fat cells, and refers to \"two million vials in two years and no major side effects\". These are strong claims, and advertising rules can be strict about them. We have not changed anything. Do you want to keep this wording or soften it?",
      "The price list has a Cheeks area on the page but no price for it. Do you treat the cheeks, and at what price?",
      "Do you have more before and after photos? There are only two on the page now, and we need consent for each.",
      "Please check the area cards, the timeline, the steps and the comparison. They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("aqualyx", cfg);
export default cfg;
