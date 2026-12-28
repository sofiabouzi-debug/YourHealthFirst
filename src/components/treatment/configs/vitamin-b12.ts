import type { NewPageConfig } from "../types";
import { registerNewPage } from "../registry";
import { consultationLine, draftNote, priceOf } from "./util";

const single = priceOf("vitamin-b12", /^Single injection/i);
const double = priceOf("vitamin-b12", /^Double injection/i);
const course4 = priceOf("vitamin-b12", /^Course of 4 single/i);
const course4Double = priceOf("vitamin-b12", /^Course of 4 double/i);

const cfg: NewPageConfig = {
  status: "live",
  whoImage: { src: "/images/treatments/vitamin-b12/who-panel.jpg", alt: "A glass ampoule of deep rose-red liquid and a sterile syringe on ivory silk in warm golden light" },
  emailSubject: "Vitamin B12 injection",
  facts: [
    { label: "Results", value: "Noticeable within 24 hours, effects typically last about a week", icon: "calendar" },
    { label: "Starting from", value: `${single} for a single injection`, sub: `Course of 4 ${course4}`, icon: "target" },
    { label: "Appointment", value: "The injection takes just a few minutes", sub: "Effects typically last about a week", icon: "clock" },
    { label: "Location", value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ],
  sidebar: {
    title: "Vitamin B12 injection prices",
    rows: [
      { label: "Single injection (1ml)", value: single },
      { label: "Double injection (2ml)", value: double },
      { label: "Course of 4 single injections (1ml each)", value: course4 },
      { label: "Course of 4 double injections (2ml each)", value: course4Double },
    ],
  },
  whoForExtra: [
    "You have a confirmed or suspected vitamin B12 deficiency and want to talk through your options.",
    "You follow a vegan or vegetarian diet and want a reliable source of B12.",
    "You feel tired and low on energy, and want to find out whether a B12 injection could help.",
  ],
  areas: {
    title: "B12 injections in London: who they are for",
    intro:
      "At YourHealthFirst we offer a B12 injection London service, as single booster shots and as courses. A B12 injection goes straight into the muscle, bypassing the digestive system, so it can help people who do not absorb B12 well from food or tablets. Not everyone who feels tired needs one, so every patient is assessed first. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London.",
    cards: [
      {
        icon: "shield",
        title: "Vitamin B12 deficiency",
        text: "Adults with a confirmed or suspected B12 deficiency may benefit from vitamin B12 injections, which give a direct, highly bioavailable dose.",
        price: single,
        priceLabel: "From",
      },
      {
        icon: "user",
        title: "Vegans and vegetarians",
        text: "B12 is found naturally in animal products, so vegans, vegetarians and people with coeliac disease can find it hard to get enough from diet alone.",
        price: single,
        priceLabel: "From",
      },
      {
        icon: "bolt",
        title: "Tiredness, brain fog and low mood",
        text: "Low B12 reduces the body's ability to make healthy red blood cells, which can leave you tired, weak and low on energy. These symptoms can have other causes, so we assess them first.",
        price: single,
        priceLabel: "From",
      },
      {
        icon: "box",
        title: "Absorption problems and some medicines",
        text: "Some digestive conditions, pernicious anaemia and certain medicines, such as long-term heartburn medication and the contraceptive pill, can increase the risk of low B12.",
        price: single,
        priceLabel: "From",
      },
      {
        icon: "clock",
        title: "Older adults",
        text: "Low B12 is more common in older adults, and an injection bypasses the digestive system entirely.",
        price: single,
        priceLabel: "From",
      },
      {
        icon: "layers",
        title: "A wellness or weight management programme",
        text: "B12 injections are sometimes included in a wider wellness or weight management programme. They are not a standalone weight-loss solution, and work best alongside a healthy diet and regular exercise.",
        price: single,
        priceLabel: "From",
      },
    ],
  },
  moments: {
    title: "What to expect from a B12 injection",
    intro: "A B12 injection is a short appointment with no downtime. This is how it usually goes.",
    items: [
      { when: "Your appointment", icon: "clipboard", text: "The injection takes just a few minutes. It is usually given into the deltoid muscle of the arm, or into the thigh, hip or buttock, depending on what is most comfortable for you." },
      { when: "During the injection", icon: "check", text: "There is only brief, mild discomfort at the injection site." },
      { when: "Afterwards", icon: "drop", text: "Mild redness or tenderness at the injection site is the most commonly reported effect. Occasionally patients notice mild diarrhoea, itching or a feeling of swelling, which settles quickly." },
      { when: "Within about 24 hours", icon: "sparkle", text: "Many patients report a noticeable improvement in energy levels, mental clarity and overall wellbeing within around 24 hours." },
      { when: "About a week", icon: "calendar", text: "The effect of a single injection typically lasts about a week, although it varies between individuals. B12 is the one water-soluble vitamin your body can store." },
      { when: "Longer term", icon: "layers", text: "For a diagnosed deficiency, a typical protocol starts with more frequent injections and then tapers to a monthly maintenance shot. Others choose single top-up shots. Sofia advises a schedule that suits you." },
    ],
  },
  prices: {
    title: "Vitamin B12 injections — price list in London",
    intro: `B12 injections are priced per injection, or as a course of 4. The consultation is ${consultationLine()}.`,
    cards: [
      {
        title: "Single booster shot",
        icon: "bolt",
        accent: 1,
        rows: [
          { l: "Single injection (1ml)", p: single },
          { l: "Double injection (2ml)", p: double },
        ],
        note: "A quick energy lift, or a top-up between courses.",
      },
      {
        title: "Course of 4",
        icon: "layers",
        accent: 2,
        rows: [
          { l: "4 single injections (1ml each)", p: course4 },
          { l: "4 double injections (2ml each)", p: course4Double },
        ],
        note: "A course for sustained benefit, particularly for a confirmed deficiency.",
      },
    ],
    footnote: "How many injections you need, and how often, is agreed with Sofia after your consultation.",
    footnoteConfirm: `the live page says "£50 single shot / £190 course of 4 / £260 course of 6", but the price list says ${single} for a single injection and ${course4} for a course of 4, and has no course of 6. Which prices are current?`,
    consultationText: "At YourHealthFirst we take your medical history, talk through your symptoms and agree with you whether a B12 injection is right for you, and the schedule to follow.",
  },
  topic: {
    title: "Vitamin B12 injections during perimenopause and menopause",
    intro:
      "Tiredness, brain fog and low mood are common in perimenopause and menopause, and they can overlap with the symptoms of low vitamin B12. A B12 injection is not a hormone treatment. It helps when low B12, or trouble absorbing it, is part of the picture.",
    introConfirm: "this section is new, written from your note on B12 in perimenopause and menopause. Please check the wording and the claims",
    cards: [
      { icon: "bolt", title: "Energy and red blood cells", text: "B12 supports healthy red blood cells and energy metabolism, which can ease the exhaustion, weakness or breathlessness that low B12 or B12 deficiency anaemia can cause." },
      { icon: "target", title: "Brain fog and focus", text: "B12 plays a part in brain and nerve health, so correcting a low level may help with poor concentration or memory." },
      { icon: "user", title: "Mood support", text: "B12 is involved in making serotonin and dopamine, so low levels can add to low mood or irritability." },
      { icon: "hand", title: "Nerve health", text: "B12 protects the nerve sheath. If low B12 is behind tingling, pins and needles or numbness, which can overlap with menopause symptoms, correcting it can help." },
      { icon: "layers", title: "Hormone pathways", text: "B12 supports methylation, which helps the body break down homocysteine and metabolise hormones. It does not replace hormone replacement therapy (HRT)." },
    ],
    reports: "Some people also report more energy, less fatigue, clearer thinking and a better sense of wellbeing after B12 injections during menopause. Experiences vary, and results cannot be guaranteed.",
    note: "A B12 injection does not replace HRT. It helps most when you are actually low in B12, or do not absorb it well from food or tablets. We talk this through with you at your consultation.",
    nextStep: {
      title: "Practical next steps",
      lead: "Get tested first.",
      text: "Your GP or a menopause clinic can check your B12 level, and sometimes active B12 or related markers, so you know whether your symptoms come from low B12, from the menopause or from something else.",
    },
  },
  compare: {
    title: "B12 injection or B12 tablets?",
    intro: "There are two common ways to take extra vitamin B12. At your consultation we explain which is suitable for you.",
    cards: [
      {
        name: "B12 injection",
        lead: true,
        rows: [
          { k: "How it works", v: "An intramuscular injection bypasses the digestive system and delivers the vitamin directly into the bloodstream, so it is far more bioavailable." },
          { k: "Good for", v: "Patients with absorption problems, and anyone who wants a rapid, highly bioavailable boost." },
          { k: "Price", v: `${single} for a single injection, ${course4} for a course of 4` },
        ],
      },
      {
        name: "B12 tablets and food",
        rows: [
          { k: "How it works", v: "B12 from food and tablets has to be absorbed through the digestive system. It is found in meat, fish, eggs and dairy, and in some fortified foods." },
          { k: "Good for", v: "Treatment of deficiency depends on the cause. It may involve tablets or prescribed injections, and a clinician can recommend a plan after an assessment." },
        ],
      },
    ],
  },
  steps: {
    title: "How a B12 injection works in London",
    note: "A short appointment, with a schedule that suits you",
    items: [
      { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us whether you would like a single shot or a course." },
      { icon: "assess", title: "Consultation", text: "At YourHealthFirst we take your medical history and talk through your symptoms. Do not assume that tiredness means you need a B12 injection." },
      { icon: "prepare", title: "Your plan", text: "We agree whether a single shot or a course suits you, and how often to repeat it." },
      { icon: "inject", title: "Injection", text: "The injection takes just a few minutes, into the arm, thigh, hip or buttock, depending on what is most comfortable for you." },
      { icon: "aftercare", title: "Afterwards", text: "Mild redness or tenderness at the injection site is the most common effect, and it settles quickly." },
      { icon: "results", title: "Results", text: "Many patients notice more energy and mental clarity within about 24 hours. Sofia advises a schedule that suits you." },
    ],
  },
  approach: "A personalised approach. Sofia advises whether a B12 injection is suitable for you, and a schedule to match, and persistent or worsening symptoms should be discussed with a healthcare professional.",
  extraFaqs: [
    {
      question: "Are B12 shots the same as B12 injections?",
      answer: `Yes. B12 shots and vitamin B12 injections are the same treatment. At YourHealthFirst, B12 shots in London are given at 2 Wimpole Street. A single injection (1ml) is ${single} and a double injection (2ml) is ${double}.`,
    },
    {
      question: "Do you offer vitamin injections in London?",
      answer: "We offer vitamin B12 injections in London at 2 Wimpole Street. We take your medical history and talk through your symptoms, then agree with you whether a B12 injection is right for you before anything is given.",
    },
    {
      question: "How much does a B12 injection cost in London?",
      answer: `At YourHealthFirst a single B12 injection (1ml) is ${single} and a double injection (2ml) is ${double}. A course of 4 single injections is ${course4} and a course of 4 double injections is ${course4Double}. The consultation is ${consultationLine()}. See the price table on this page or our full price list.${draftNote("the live page says £50 single and £190 course of 4. Please confirm the current prices")}`,
    },
    {
      question: "Where can I have a B12 injection in London?",
      answer: "At YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "What are the symptoms of low vitamin B12?",
      answer: "Symptoms can include tiredness or weakness, pins and needles, problems with balance, and changes in memory, understanding or concentration. These symptoms do not necessarily mean you have a B12 deficiency, and a healthcare professional can advise whether testing is appropriate.",
    },
    {
      question: "Do I need a blood test before a B12 injection?",
      answer: `A healthcare professional will consider your symptoms and health history and may recommend blood tests. If you are concerned about possible B12 deficiency, book your consultation with Sofia at YourHealthFirst Clinic, and she will advise whether testing is appropriate.${draftNote("do you offer a B12 blood test, or refer patients for one? We can add a link to the phlebotomy page")}`,
    },
    {
      question: "Can I take B12 injections if I am vegan or vegetarian?",
      answer: "Yes. Vitamin B12 is found naturally in animal products such as meat, fish, eggs and dairy, and people following a vegan diet may need to plan a reliable source. Vegans, vegetarians and people with coeliac disease often find it hard to get enough from diet alone, and an injection bypasses the digestive system.",
    },
    {
      question: "How quickly does a B12 injection work?",
      answer: "Many patients report a noticeable improvement in energy levels, mental clarity and overall wellbeing within around 24 hours. The effect typically lasts about a week, although it varies between individuals.",
    },
    {
      question: "Are B12 injections safe?",
      answer: "Vitamin B12 injections are very well tolerated. Mild redness or tenderness at the injection site is the most commonly reported effect, and occasionally patients notice mild diarrhoea, itching or a feeling of swelling, which settles quickly. We take your medical history before any injection.",
    },
    {
      question: "Can B12 injections help with tiredness?",
      answer: "Low B12 reduces your body's ability to make healthy red blood cells, which can leave you tired, weak and low on energy. Tiredness has many other causes, though, so do not assume it means you need a B12 injection. Persistent or worsening symptoms should be discussed with a healthcare professional.",
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we take a medical history and talk through your symptoms, so that we can agree whether a B12 injection is right for you. The consultation is ${consultationLine()}.`,
    },
    {
      question: "Who gives the injection?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, advises you and gives your injection at YourHealthFirst Clinic.${draftNote("please confirm how you want your title written")}`,
    },
    {
      question: "Can vitamin B12 injections help with menopause symptoms?",
      answer: "Vitamin B12 injections during perimenopause or menopause mainly help if you actually have a B12 deficiency or trouble absorbing it. They can relieve overlapping symptoms such as fatigue, brain fog and low mood, but they do not act as a hormone replacement. Some people also report more energy, less fatigue and clearer thinking after B12 injections during menopause. Experiences vary, and results cannot be guaranteed.",
    },
    {
      question: "Do B12 injections replace HRT?",
      answer: "No. A B12 injection does not replace hormone replacement therapy (HRT). B12 supports methylation, which helps the body break down homocysteine and metabolise hormones, but it does not replace the hormones that fall during the menopause. If you are thinking about HRT, speak to your GP or a menopause clinic.",
    },
    {
      question: "Why do some women become low in B12 around the menopause?",
      answer: "Some women can become low in B12 around the menopause because of changes in diet or because their body absorbs B12 less well. Low B12 can add to tiredness, brain fog, low mood, and tingling or numbness, so it is worth checking whether it is part of the picture.",
    },
    {
      question: "Should I get tested before having a B12 injection for menopause symptoms?",
      answer: "Yes, get tested first. Your GP or a menopause clinic can check your B12 level, and sometimes active B12 or related markers, so you know whether your symptoms come from low B12, from the menopause or from something else. We talk this through with you at your consultation.",
    },
    {
      question: "Which menopause symptoms can low B12 make worse?",
      answer: "Low B12 can add to fatigue, brain fog and poor concentration, low mood or irritability, and tingling, pins and needles or numbness. Other common menopause symptoms, such as hot flushes, night sweats, sleep problems and vaginal dryness, are not caused by low B12, and a B12 injection does not treat them.",
    },
    {
      question: "What are the benefits of a B12 injection?",
      answer: "The benefits are mainly seen when your B12 is low or you do not absorb it well. B12 supports red blood cell production and energy metabolism, which can ease the exhaustion, weakness or breathlessness caused by low B12 or deficiency anaemia. It plays a part in brain and nerve health, so correcting a low level may help with concentration, memory and brain fog. It helps the body make brain chemicals such as serotonin and dopamine, which may ease low mood or irritability if low B12 is contributing. It also protects the nerve sheath (myelin), which can help with tingling, pins and needles or numbness. If your B12 level is already normal, you are less likely to notice a difference.",
    },
    {
      question: "What happens to my weight when I take B12?",
      answer: "Vitamin B12 does not directly make you gain or lose body fat. What you notice on the scales mostly depends on whether your B12 level is normal or low. If it is normal, extra B12 will not speed up your metabolism or burn fat, and because B12 is water-soluble your body clears any excess. If you are low or deficient, low B12 can drain your energy and sometimes dull your appetite, which can lead to weight loss. Correcting a deficiency can bring your appetite and energy back, so you may regain weight you lost while deficient, and it can be easier to stay active. Other weight changes after starting a B12 product usually come from other things, such as changes in diet or routine.",
    },
    {
      question: "Is there a B12 injection clinic near me in London?",
      answer: "Yes. If you are searching for a B12 injection near me in central London, at YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Can I have a private B12 injection at YourHealthFirst?",
      answer: "A private B12 injection is a short appointment, and the injection itself takes just a few minutes. You can book a single injection or a course, and we talk through whether treatment is appropriate for you at your consultation.",
    },
  ],
  sofia: {
    stats:
      'In Google Search Console the current page was shown 1,211 times since 16 October and clicked once, averaging position 37. The searches that include London already reach position 18 to 23, close to page 2, for example "b12 injection london" (84 times at position 23), "b12 injections london" and "vitamin b12 injection london". This is the page closest to page 1 of all the pages we have not yet rebuilt.',
    found: [
      "B12 injection London, B12 injections London and vitamin B12 injection London",
      "Vitamin B12 injections and B12 shots",
      "B12 injection cost and price",
      "B12 deficiency symptoms and B12 for vegans",
      "B12 injection or tablets",
    ],
    better: [
      '"B12 injection London" and "vitamin B12 injections" now appear in the headings and the text, which is how people search',
      "A clear price table from your price list",
      "Cards for who a B12 injection is for, a timeline of what to expect and a comparison with tablets",
      "Ten more questions, including symptoms, safety, vegans and blood tests",
    ],
    questions: [
      "I added a section on B12 in perimenopause and menopause, written from your note, with five cards (energy, brain fog, mood, nerve health, hormone pathways) and a line that B12 does not replace HRT. The five points now play as a scroll animation of a drawn figure (the fog clears, the mood lifts, the tingling settles). That shows the symptom easing, which hints at a result, so are you comfortable with it? I also added two FAQs from your latest notes: the benefits of B12 (mainly when deficient) and what happens to your weight when you take B12. The weight answer says B12 does not speed up metabolism or burn fat, but the old page FAQ \"Do B12 injections help with weight loss?\" says B12 can \"support metabolism\" and is popular in weight management programmes. I kept the old FAQ as it is. Should I replace its answer with the new one so they agree? I also added five menopause FAQs written from your note and the menopause article you sent, including that B12 does not treat hot flushes, night sweats, sleep problems or vaginal dryness. Please check them. Are you happy with the claims about mood and about hormone pathways, and with the line that some people report more energy and clearer thinking? Your note says to get tested first through a GP or menopause clinic. Do you offer the B12 blood test yourselves, so we can say so and link to the phlebotomy page?",
      "The live page says \"£50 single shot / £190 course of 4 / £260 course of 6\", but the price list says £60 for a single injection, £80 for a double, £220 for a course of 4 singles (1ml) and £300 for a course of 4 doubles (2ml), and there is no course of 6. Which is correct?",
      "Your page says B12 is \"popular as part of a broader wellness or weight management programme\", and lists benefits such as \"supports digestion, heart health and healthy cholesterol levels\" and \"helps reduce stress\". These are health claims, and advertising rules can be strict about them. We have not changed anything. Do you want to keep this wording or soften it?",
      "Do you offer a B12 blood test, or refer patients for one? If you do, we can link to the phlebotomy page.",
      "Is a prescription or a medical questionnaire needed before the injection? We have only written that we take a medical history.",
      "Please check the cards, the timeline, the steps and the comparison with tablets. They are written from the text already on your page. Please correct anything that is not how you work.",
    ],
  },
};

registerNewPage("vitamin-b12", cfg);
export default cfg;
