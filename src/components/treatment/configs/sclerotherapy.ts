import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { consultationLine, draftNote, priceOf } from "./util";

const session = priceOf("sclerotherapy", /^Treatment/i);

const cfg: NewPageConfig = {
  status: "draft",
  whoImage: { src: "/images/treatments/sclerotherapy/who-panel.jpg", alt: "A folded compression sock and rolled white towel on a pale bench with eucalyptus" },
  emailSubject: "Sclerotherapy consultation",
  facts: [
    { label: "Results", value: "Visible improvement from 4 weeks, true effect at 2–3 months", icon: "calendar" },
    { label: "Starting from", value: "£350 per session (up to 4–5 veins)", icon: "target" },
    { label: "Course", value: "1 to 3 sessions, 4 to 6 weeks apart", sub: "Normally around 80% disappearance is expected", icon: "layers" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Sclerotherapy prices",
    rows: [{ label: "Per session (up to 4–5 veins)", value: session }],
  },
  whoForExtra: [
    "You have spider veins or thread veins on your legs that you would like removed.",
    "You would like a non-surgical option, using only small injections.",
    "You want to talk it through before you decide.",
  ],
  areas: {
    title: "Sclerotherapy treatment areas in London",
    intro:
      "At YourHealthFirst we use sclerotherapy for spider veins and small varicose veins on the legs, for larger veins with foam sclerotherapy, and for visible veins on other areas of the body. Book a consultation to talk through which veins are right to treat. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London, a few minutes' walk from Oxford Circus and Bond Street.",
    cards: [
      {
        icon: "target",
        title: "Spider vein removal on the legs",
        text: "Sclerotherapy is one of the most effective treatments for spider veins on the legs. A very fine needle injects a solution into the vein, which closes and is gradually absorbed by the body over a few weeks.",
        price: session,
        priceLabel: "Per session, up to 4–5 veins:",
      },
      {
        icon: "layers",
        title: "Thread veins and microsclerotherapy",
        text: "Microsclerotherapy treats small thread veins close to the surface of the skin, sometimes called bug veins, and improves the overall appearance of the leg.",
        price: session,
        priceLabel: "Per session, up to 4–5 veins:",
      },
      {
        icon: "knee",
        title: "Small varicose veins",
        text: "Sclerotherapy treats small varicose veins on the legs, with a solution that makes the vein collapse so that blood is rerouted to healthier veins nearby.",
        price: session,
        priceLabel: "Per session, up to 4–5 veins:",
      },
      {
        icon: "bolt",
        title: "Larger veins: foam sclerotherapy",
        text: "For bigger veins, the solution is turned into a foam before it is injected, because foam covers a larger surface area than fluid.",
        confirm: "please confirm the price of foam sclerotherapy",
      },
      {
        icon: "user",
        title: "Visible veins on other parts of the body",
        text: "Most often used on the legs, sclerotherapy can also treat visible veins on other areas of the body.",
        confirm: "please confirm which other areas you treat, and the price",
      },
      {
        icon: "face",
        title: "Thread veins on the face",
        text: "People often ask about thread veins on the face. At your consultation we assess whether sclerotherapy is suitable for the veins you would like treated.",
        confirm: "about 1,000 people a month search for thread veins on the face. Do you treat facial veins with sclerotherapy, and how would you describe it?",
      },
    ],
  },
  gallery: {
    heading: "Sclerotherapy before and after in London",
    note: "Veins fade as the body absorbs them. Improvement is often visible after about 4 weeks, with the true effect seen at 2 to 3 months. Every person is different, so results vary.",
  },
  moments: {
    title: "What to expect after sclerotherapy",
    intro: "Veins close and fade gradually as your body absorbs them, and they can look worse before they look better. This is how it usually unfolds.",
    items: [
      { when: "On the day", icon: "clipboard", text: "You lie down while a solution is injected into the veins with a very fine needle. Compression is then applied to close the veins. Take a 10-minute walk straight after." },
      { when: "First days", icon: "drop", text: "Wear your compression stockings as advised. Legs may feel slightly tender. Normal exercise, including swimming, can resume after 24 hours, and air travel is best at least 48 hours after treatment." },
      { when: "Bruising", icon: "layers", text: "Marks and bruising are normal and can last from two weeks to three months, depending on the size of the vessels. The treated areas can look worse before they improve, and veins may change colour from red or blue to black or brown." },
      { when: "From 4 weeks", icon: "sparkle", text: "Improvement is often visible after about 4 weeks. If you need another session on the same area, leave a two-week gap between treatments." },
      { when: "2 to 3 months", icon: "check", text: "The true effect is seen between 2 and 3 months, with normally around 80% disappearance as the veins are absorbed." },
      { when: "Up to 6 months", icon: "calendar", text: "Larger, darker flares may take up to 6 months to fade." },
    ],
  },
  prices: {
    title: "Sclerotherapy — price list in London",
    intro: "Sclerotherapy is priced per session. The total cost and the number of sessions depend on the extent and number of veins treated. Most patients achieve optimal clearance in 1 to 3 sessions, spaced 4 to 6 weeks apart.",
    cards: [
      { title: "One session", icon: "bolt", accent: 1, rows: [{ l: "Per session (up to 4–5 veins)", p: session }] },
      {
        title: "Your course",
        icon: "calendar",
        accent: 2,
        rows: [
          { l: "Sessions", p: "1 to 3" },
          { l: "Spaced", p: "4 to 6 weeks apart" },
          { l: "Expected result", p: "About 80%" },
        ],
      },
      {
        title: "Larger veins",
        icon: "knee",
        accent: 4,
        rows: [{ l: "Foam sclerotherapy", p: "At consultation" }],
        confirm: "is foam sclerotherapy priced differently from the £350 per session?",
      },
    ],
    footnote: "The veins to treat, and how many sessions you need, are agreed at your consultation.",
    consultationText: "At YourHealthFirst we talk through your expectations, review your medical history and agree with you whether sclerotherapy is right for you, and which veins to treat.",
  },
  compare: {
    title: "Microsclerotherapy or foam sclerotherapy?",
    intro: "Both close unwanted veins with an injection, and which is used depends on the size of the vein. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "Microsclerotherapy",
        lead: true,
        rows: [
          { k: "What it does", v: "A solution is injected with a very fine needle, superficially into the vein. The lining becomes sticky, the vein is closed with compression and is gradually absorbed." },
          { k: "Good for", v: "Small varicose veins near the surface of the skin, spider veins and thread veins, sometimes called bug veins." },
          { k: "Course", v: "The number of sessions depends on the extent and number of veins treated. Most patients achieve optimal clearance in 1 to 3 sessions." },
        ],
      },
      {
        name: "Foam sclerotherapy",
        rows: [
          { k: "What it does", v: "The solution is turned into a foam before it is injected, because foam covers a larger surface area than fluid." },
          { k: "Good for", v: "Bigger veins." },
          { k: "Course", v: "The number of sessions depends on the extent and number of veins treated." },
        ],
      },
    ],
  },
  steps: {
    title: "How sclerotherapy works in London",
    note: "Most patients achieve optimal clearance in 1 to 3 sessions, spaced 4 to 6 weeks apart",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which veins you would like to look at." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we talk through your expectations of the cosmetic effect, review your medical history and ask you to sign a consent form that confirms you understand the procedure and its potential side effects." },
      { icon: "inject", title: "Treatment", text: "You lie down while a solution is injected with a very fine needle, superficially into the veins. The lining of the vein becomes sticky and swells." },
      { icon: "aftercare", title: "Compression", text: "Compression is applied to close the veins. Take a 10-minute walk straight after, and wear your graduated compression stockings as advised." },
      { icon: "repeat", title: "Healing", text: "Over time the vein heals closed, is absorbed and fades. It can look worse before it improves, and bruising can last from two weeks to three months." },
      { icon: "results", title: "Results", text: "Improvement is often visible after about 4 weeks, with the true effect at 2 to 3 months." },
    ],
  },
  approach: "Spider vein removal with only small, superficial injections. Older surgical vein stripping has been replaced by modern, minimally invasive sclerotherapy, and Sofia is a member of the British Association of Sclerotherapists.",
  extraFaqs: [
    {
      question: "How much does sclerotherapy cost in London?",
      answer: `At YourHealthFirst sclerotherapy is ${session} per session, for up to 4 to 5 veins. The total cost and the number of sessions depend on the extent and number of veins treated, and most patients achieve optimal clearance in 1 to 3 sessions spaced 4 to 6 weeks apart. The consultation is ${consultationLine()}. See the price table on this page or our full price list.`,
    },
    {
      question: "How does spider vein removal work?",
      answer: `Sclerotherapy is one of the most effective treatments for spider veins and thread veins on the legs. A very fine needle injects a sclerosing solution into the vein, which irritates its lining so that the walls stick together. Blood stops flowing through the vein, and the body gradually absorbs it over a few weeks. It uses only small, superficial injections rather than incisions.`,
    },
    {
      question: "What is microsclerotherapy?",
      answer: `Microsclerotherapy is sclerotherapy for small veins near the surface of the skin, such as thread veins, spider veins and small varicose veins, sometimes called bug veins. The solution used is sodium tetradecyl sulfate, injected with a very fine needle. Compression is then applied, and over time the vein heals closed, is absorbed and fades away.`,
    },
    {
      question: "What is foam sclerotherapy, and is it used for varicose veins?",
      answer: `For bigger veins, foam sclerotherapy is used instead. The sclerosant is turned into a foam before it is injected, because foam covers a larger surface area than fluid. At your consultation at YourHealthFirst we assess which veins are suitable for treatment and which technique is right for them.`,
    },
    {
      question: "Can sclerotherapy treat thread veins on the face?",
      answer: `Sclerotherapy is most commonly used on the legs, and it can also be used to treat visible veins on other areas of the body. At your consultation at YourHealthFirst we assess whether sclerotherapy is suitable for the veins you would like treated.${draftNote("people search for thread veins on the face about 1,000 times a month. Please tell us whether you treat facial veins and how you describe it")}`,
    },
    {
      question: "Can I see sclerotherapy before and after photos?",
      answer: `Yes. Our gallery shows real before and after results from patients treated with sclerotherapy at YourHealthFirst Clinic in London. We may also take photographs for a before and after comparison of your own results. Veins fade gradually, and every person is different, so your own results will vary.`,
    },
    {
      question: "What aftercare is needed after sclerotherapy?",
      answer: `Take a 10-minute walk straight after treatment, and wear your graduated medical compression stockings as advised. Do not be alarmed if the veins look worse at first, because this is normal. Avoid sun exposure on the treated area for the first few weeks, as suntanning can extend how long the dark colour takes to fade. Legs may feel tender for the first few days, and Arnica can help bruising. Normal exercise, including swimming, can resume after 24 hours, and air travel is best at least 48 hours after treatment. On journeys over four hours, drink plenty of water and wear class 2 medical compression stockings.`,
    },
    {
      question: "How long do compression stockings need to be worn after sclerotherapy?",
      answer: `High-compression stockings are worn for up to three days to help reduce bruising, and graduated medical compression stockings worn during the day for up to 3 weeks help achieve the best outcome. They may be taken off at night and for showers or baths. Your practitioner will tell you what is right for you.${draftNote("your page says up to 3 days in one place and up to 3 weeks in another. Which should we show?")}`,
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we talk through your expectations and review your medical history before any treatment, so that we can confirm sclerotherapy is suitable for you. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Where can I have sclerotherapy in London? Is there a clinic near me?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Can I travel to you for sclerotherapy from outside London?",
      answer: `Yes. Our clinic is in central London, a few minutes' walk from Oxford Circus and Bond Street stations. Most patients achieve optimal clearance in 1 to 3 sessions spaced 4 to 6 weeks apart, so we plan your appointments with you at your consultation.${draftNote("many people search for sclerotherapy in Hertfordshire and North London. Do patients travel to you?")}`,
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, carries out your consultation and your treatment. Sofia is a member of the British Association of Sclerotherapists.${draftNote("please confirm how you want your title written")}`,
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 3,105 times in the last 3 months and clicked 3 times, averaging position 67 (about page seven). In the UK about 5,400 people a month search for "sclerotherapy", 2,400 for "spider vein treatment" and 1,000 for "thread veins face". Many searches come from outside London too, for example Hertfordshire.',
    found: [
      "Sclerotherapy, sclerotherapy London and sclerotherapy cost",
      "Spider vein removal and spider vein treatment, on the legs",
      "Microsclerotherapy and foam sclerotherapy",
      "Thread vein removal London and thread veins on the face",
      "Varicose vein treatment London",
      "Sclerotherapy before and after, side effects and aftercare",
    ],
    better: [
      'The heading says "in London", which is how people search',
      "A price table and how a course works",
      "A card for each type of vein",
      "Before and after photos higher up, and a timeline of what to expect",
      "A comparison of microsclerotherapy and foam sclerotherapy",
    ],
    questions: [
      "Is foam sclerotherapy the same price as the £350 per session (up to 4 to 5 veins), or priced differently? Do you treat varicose veins larger than \"small\" ones?",
      "About 1,000 people a month search for thread veins on the face. Do you treat facial veins with sclerotherapy, and how would you describe it?",
      "Which other areas of the body besides the legs do you treat, and at what price?",
      "Your page says in one place to leave a two-week gap between treatments on the same area, and in your FAQ that most patients need 1 to 3 sessions spaced 4 to 6 weeks apart. Which is right? We have used the FAQ wording.",
      "This page says you are open Monday to Friday 10am to 7pm and Saturday 12pm to 4pm. Your other treatment pages say Monday to Friday 10am to 6pm, Saturday 12pm to 4pm (doctor appointments only). Which hours are right? We have kept this page's own hours for now.",
      "Your page says compression stockings are worn for up to three days in one place and up to 3 weeks in another. Which is right?",
      "People search for laser spider vein treatment. Do you want the page to say how sclerotherapy compares with laser, or leave it out?",
      "Your page says normally around 80% disappearance is expected. Are you happy for this to stay on the page?",
      "The gallery has 4 photos. Do you have more (with consent) we can add?",
      'Please check the card for each type of vein, the timeline, the steps under "How sclerotherapy works" and the comparison of microsclerotherapy and foam sclerotherapy. They are written from the text already on your page. Please correct anything that is not how you work.',
      "Do patients travel to you from outside central London? Many searches come from Hertfordshire.",
    ],
  },
};

registerNewPage("sclerotherapy", cfg);
export default cfg;
