import Image from "next/image";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { getSanityAttribute } from "@/sanity/lib/dataAttribute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TreatmentFaqAccordion from "@/components/TreatmentFaqAccordion";
import ProcessDiagrams from "@/components/ProcessDiagrams";
import type { TreatmentDetail, TreatmentFaq } from "@/data/treatments";
import priceListRaw from "@/data/priceList_raw.json";
import { Icon, type IconName } from "../phlebotomy/icons";
import { ACCENTS, accentGradient } from "../phlebotomy/accents";
import TreatmentSteps, { type TreatmentStep } from "../antiwrinkle/TreatmentSteps";
import ZoomImage from "../dermalfillers/ZoomImage";

/**
 * English Sunekos page.
 *
 * Rule for this page: every word of the current live page is kept exactly as it is (the text
 * comes in through props from the same source the live page uses, so edits made in the content
 * editor still show), and new content is only ever added around it.
 *
 * SHOW_DRAFT_MARKERS: while true, the page shows a draft banner and highlights the wording Sofia
 * still has to confirm. Set it to false before this page goes to the live site.
 */
const SHOW_DRAFT_MARKERS = true;

const PHONE_TEL = "tel:02072253582";
const WHATSAPP_URL = "https://wa.me/447818474041";
const EMAIL_HREF = "mailto:info@yourhealthfirst.uk?subject=Sunekos%20consultation";
const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=YourHealthFirst+Clinic+2+Wimpole+Street+London+W1G+0EB";

type Props = {
  locale: string;
  docId: string;
  slug: string;
  title: string;
  tagline?: string;
  intro: string;
  body: string[];
  benefits: string[];
  suitableFor: string[];
  faqs: TreatmentFaq[];
  priceFrom?: string;
  results: string;
  category: string;
  bodyImage?: { src: string; alt: string; position?: string };
  comparisonImage?: { src: string; alt: string };
  diagrams?: TreatmentDetail["processDiagrams"];
  care?: TreatmentDetail["careInstructions"];
  gallery?: { folder: string; prefix: string; count: number; ext: string };
  related: { slug: string; title: string; intro: string }[];
  sanitySettings: Record<string, unknown> | null;
};

/* ---------------------------------------------------------------- helpers */

function Confirm({ children, note }: { children?: ReactNode; note?: string }) {
  if (!SHOW_DRAFT_MARKERS) return <>{children}</>;
  return (
    <mark className="rounded-[4px] border border-dashed border-[#d9a400] bg-[#fff3c4] px-1.5 py-0.5 text-[0.95em] text-[#6b4a00]">
      {children}
      {note ? <span className="font-semibold"> [{note}]</span> : null}
    </mark>
  );
}

function SectionBars({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="h-[3px] w-12 rounded-full bg-tan" />
      <h2
        className={`font-display text-[30px] font-bold leading-[36px] tracking-[-1px] uppercase lg:text-[36px] lg:leading-[42px] ${
          light ? "text-cream" : "text-forest"
        }`}
      >
        {children}
      </h2>
    </div>
  );
}

const primaryBtn =
  "inline-flex h-14 items-center gap-3 rounded-[10px] bg-tan px-7 font-nav text-[14px] font-semibold tracking-[0.5px] text-forest uppercase transition-opacity hover:opacity-90";
const ghostBtn =
  "inline-flex h-14 items-center gap-3 rounded-[10px] border border-white/35 px-7 font-nav text-[14px] font-semibold tracking-[0.5px] text-white uppercase transition-colors hover:border-tan hover:text-tan";
const creamBg = "relative w-full overflow-hidden bg-[linear-gradient(135deg,#faf4ea_0%,#f0e0c8_100%)] px-5";

const draftNote = (text: string) => (SHOW_DRAFT_MARKERS ? ` [Sofia to confirm: ${text}]` : "");

/* ------------------------------------------------------------ price data */

type PriceSection = { id: string; items: { service: string; price: string; note?: string }[] };
const priceSections = priceListRaw as unknown as PriceSection[];
const consultation = priceSections.find((s) => s.id === "general-fees")?.items[0];
const consultationPrice = consultation?.price ?? "";
const consultationNote = consultation?.note ?? "";
const sunekosRows = priceSections.find((s) => s.id === "sunekos")?.items ?? [];
const rawPrice = (re: RegExp) => sunekosRows.find((r) => re.test(r.service))?.price ?? "";
const amount = (p: string) => {
  const m = p.replace(/,/g, "").match(/£\s*(\d+)/);
  return m ? Number(m[1]) : NaN;
};

const singlePrice = rawPrice(/^Single treatment/i);
const faceCourse = rawPrice(/^Course of 4 \(face\)/i);
const neckCourse = rawPrice(/^Course of 4 \(neck\)/i);
const faceSaving = amount(singlePrice) * 4 - amount(faceCourse);

/* ---------------------------------------------------------------- content */

const whoForExtra: { icon: IconName; text: string }[] = [
  { icon: "eye", text: "You have dark circles, hollows or tired-looking skin under the eyes." },
  { icon: "sparkle", text: "Your skin looks dull, dehydrated or crepey and you would like it to look fresher." },
  { icon: "shield", text: "You are new to Sunekos and want to talk it through before you decide." },
];

type AreaCard = { icon: IconName; title: string; text: string; price?: string; confirm?: string; priceNote?: string };
const areaCardsBase: AreaCard[] = [
  {
    icon: "eye",
    title: "Sunekos under the eyes",
    text: "Sunekos can be used around the eye area to help reduce dark circles by thickening the skin, and its elastin-stimulating effect can help reduce the appearance of eye bags and hollowness. Our gallery includes a Sunekos Performa under-eye result.",
    confirm: "please confirm the price for the eye area",
  },
  {
    icon: "face",
    title: "Sunekos for the face",
    text: "Sunekos is particularly effective for fine lines, loss of elasticity and dullness in the face, with firmer, more hydrated and more luminous skin that does not look filled.",
  },
  {
    icon: "neck",
    title: "Sunekos for the neck",
    text: "Sunekos helps crepey skin and loss of elasticity on the neck, an area where skin quality can be hard to improve.",
  },
  {
    icon: "chest",
    title: "Sunekos for the décolleté",
    text: "Sunekos is suitable for the décolleté, to improve skin quality, firmness and hydration on the upper chest.",
    confirm: "please confirm the price for the décolleté",
  },
  {
    icon: "hand",
    title: "Sunekos for the hands",
    text: "Sunekos is suitable for the hands, where fine lines, crepey skin and loss of elasticity show with age.",
    confirm: "please confirm the price for the hands",
  },
  {
    icon: "arm",
    title: "Sunekos for the arms and body",
    text: "Sunekos is an effective treatment for areas including the neck, décolletage and arms, where skin quality and elasticity can be hard to restore.",
    confirm: "please confirm you treat the arms and body, and the price",
  },
];

const steps: TreatmentStep[] = [
  { icon: "consult", title: "Book", text: "Email us (preferred), or call or WhatsApp. Tell us which areas you would like to look at." },
  { icon: "assess", title: "Consultation", text: "At YourHealthFirst we take your medical history, look at your skin and agree with you whether Sunekos is right for you and which areas to treat." },
  { icon: "inject", title: "Treatment", text: "Sunekos is injected with very fine needles across the treatment area. The treatment itself takes around 30 minutes." },
  { icon: "repeat", title: "Your course", text: "A standard course is 4 sessions, spaced 7 to 10 days apart, so the formula builds up progressively." },
  { icon: "results", title: "Results", text: "Hydration and glow are often noticeable after the first session. Firmness and elasticity keep improving for several weeks after the full course." },
  { icon: "aftercare", title: "Aftercare and maintenance", text: "We give you before and aftercare advice, and a complimentary review six weeks after your final treatment. Results last 6 to 9 months, then a maintenance session every 3 to 6 months is recommended." },
];

type Moment = { when: string; text: string; icon: IconName; confirm?: string };
const moments: Moment[] = [
  { when: "Straight after", icon: "drop", text: "Mild redness or small bumps at the injection points are common. They typically settle within a few hours to a day." },
  { when: "After session 1", icon: "sparkle", text: "Skin hydration and glow are often noticeable after the first session." },
  { when: "Every 7 to 10 days", icon: "bolt", text: "You have 4 sessions in a standard course, spaced 7 to 10 days apart." },
  { when: "After the course", icon: "layers", text: "Firmness and elasticity continue to improve for several weeks after the full course is complete." },
  { when: "6 weeks after", icon: "clock", text: "Your complimentary review, six weeks after your final treatment. The treated area may feel tender and firm for up to eight weeks." },
  { when: "6 to 9 months", icon: "calendar", text: "Results from a full course typically last 6 to 9 months. A maintenance session every 3 to 6 months is recommended." },
];

const benefitIcons: IconName[] = ["sparkle", "layers", "drop", "face", "eye", "check", "shield", "neck"];

/* ------------------------------------------------------------------- page */

export default async function SunekosEnglish(props: Props) {
  const {
    locale,
    docId,
    slug,
    title,
    tagline,
    intro,
    body,
    benefits,
    suitableFor,
    faqs,
    priceFrom,
    results,
    category,
    bodyImage,
    comparisonImage,
    diagrams,
    care,
    gallery,
    related,
    sanitySettings,
  } = props;

  const t = await getTranslations({ locale, namespace: "TreatmentDetail" });
  const tHeader = await getTranslations({ locale, namespace: "Header" });

  const consultationLine = `${consultationPrice}${consultationNote ? `, and ${consultationNote.charAt(0).toLowerCase()}${consultationNote.slice(1)}` : ""}`;

  const areaCards: AreaCard[] = areaCardsBase.map((c, i) => ({
    ...c,
    price: i === 1 || i === 2 ? singlePrice : undefined,
  }));

  const extraFaqs: TreatmentFaq[] = [
    {
      question: "Is Sune Kos the same as Sunekos?",
      answer: `Yes. Sunekos is sometimes written as Sune Kos. It is the same treatment: an injectable of amino acids and hyaluronic acid that stimulates your skin's own collagen and elastin.`,
    },
    {
      question: "How much does Sunekos cost in London?",
      answer: `Our Sunekos London prices at YourHealthFirst are as follows. A single Sunekos treatment is ${singlePrice}. A course of 4 for the face is ${faceCourse}, and a course of 4 for the neck is ${neckCourse}.${Number.isFinite(faceSaving) && faceSaving > 0 ? ` A course of 4 for the face costs £${faceSaving} less than four single treatments.` : ""} A standard course is 4 sessions, spaced 7 to 10 days apart. The consultation is ${consultationLine}. See the price table on this page or our full price list.`,
    },
    {
      question: "What is the difference between Sunekos Performa (previously Sunekos 200) and Sunekos 1200?",
      answer: `Sunekos Performa was previously called Sunekos 200. It is suitable for clients with less visible wrinkles: it helps create elastin in the skin so it becomes tighter and smoother, and also improves collagen and fine lines. Sunekos 1200 is for more visible signs of ageing: an injectable with an antioxidant action for severe wrinkles and damaged skin, improving facial volume loss, reducing wrinkles and hydrating the skin. The two can also be combined. Both use a patent-protected formula of hyaluronic acid and amino acids. At your consultation at YourHealthFirst we explain which is suitable for you.${draftNote("please check this, and tell us which one you use for which area")}`,
    },
    {
      question: "Is Sunekos a skin booster?",
      answer: `Sunekos is often described as a skin booster. It is an injectable that improves skin quality, hydration and elasticity rather than adding volume, and it works by stimulating your own collagen and elastin. It is not a dermal filler.${draftNote("please check that you are happy to call Sunekos a skin booster")}`,
    },
    {
      question: "What is the difference between Sunekos and Profhilo?",
      answer: `Both improve skin quality rather than adding volume. Sunekos combines amino acids with hyaluronic acid to stimulate the skin's own collagen and elastin, with a standard course of 4 sessions spaced 7 to 10 days apart. Profhilo is a high concentration of hyaluronic acid that spreads through the tissue, with a standard course of 2 sessions, 4 weeks apart. At your consultation at YourHealthFirst we explain which is suitable for you.${draftNote("please check this comparison of Sunekos and Profhilo")}`,
    },
    {
      question: "What is the difference between Sunekos and polynucleotides?",
      answer: `Both are injectable skin treatments that support the skin's own repair rather than adding volume. Sunekos combines amino acids with hyaluronic acid to stimulate collagen and elastin. Polynucleotides are purified DNA fragments, commonly from salmon or trout, used to support tissue repair, and they are popular for the delicate under-eye area. A Sunekos course is 4 sessions spaced 7 to 10 days apart, and a polynucleotides course is typically 3 to 4 sessions spaced 2 to 4 weeks apart. At your consultation at YourHealthFirst we explain which is suitable for you.${draftNote("please check this comparison of Sunekos and polynucleotides")}`,
    },
    {
      question: "Does Sunekos work under the eyes?",
      answer: `Yes. Sunekos can be used around the eye area to help reduce dark circles by thickening the skin, and its elastin-stimulating effect can help reduce the appearance of eye bags and hollowness. Most patients tolerate it well, describing only mild discomfort, particularly in delicate areas like under the eyes. Our gallery includes a Sunekos Performa under-eye before and after.${draftNote("people search for Sunekos under the eyes, reviews and side effects. Please check this answer")}`,
    },
    {
      question: "Can Sunekos be used on the neck, décolleté, hands or body?",
      answer: `Yes. Sunekos is suitable for the face, neck, décolleté and hands, and it is an effective treatment for areas including the neck, décolletage and arms. A course of 4 for the neck is ${neckCourse}. At your consultation at YourHealthFirst we agree which areas to treat and confirm the price.${draftNote("please confirm which of these areas you treat, and the price of each")}`,
    },
    {
      question: "Can I see Sunekos before and after photos?",
      answer: `Yes. Our gallery shows real before and after results from patients who had Sunekos London treatment at YourHealthFirst Clinic, including under-eye results. Every skin is different, so your own results will vary, and at YourHealthFirst we will explain what is realistic for you at your consultation.`,
    },
    {
      question: "What aftercare is needed after Sunekos?",
      answer: `For 6 hours after treatment: no make-up, avoid alcohol, do not rub, massage or touch the treated area, and stay upright. For 24 hours: avoid vigorous exercise and extreme facial expressions, and have no facials for two weeks. For 2 weeks: avoid extreme heat or cold (saunas, ice, sunbeds) and laser or radiofrequency treatments in the treated area. Before treatment, avoid laser and chemical peels for 6 weeks, and ask your GP about stopping aspirin, ibuprofen, ginkgo biloba and ginseng one week before. Pain and discharge are not normal, so please call the clinic straight away if you have them. A complimentary review is booked six weeks after your final treatment.`,
    },
    {
      question: "Is Sunekos worth it?",
      answer: `Sunekos suits people who want better skin quality rather than more volume: firmer, more hydrated and more luminous skin, with fewer fine lines and less crepey texture. Results from a full course typically last 6 to 9 months, and a maintenance session every 3 to 6 months is recommended. Whether it is worth it for you depends on your skin and your goals, which is why we start with a consultation at YourHealthFirst and only recommend Sunekos if it is suitable for you.`,
    },
    {
      question: "Where is Sunekos injected?",
      answer: `Sunekos is injected with very fine needles across the treatment area, for example the face, the neck, the décolleté, the hands or around the eyes. At your consultation at YourHealthFirst we agree the areas with you and explain how the treatment is placed.${draftNote("please tell us how you place Sunekos (for example the technique and the number of points) for the face, under the eyes and the body")}`,
    },
    {
      question: "Do I need a consultation first?",
      answer: `Yes. At YourHealthFirst we take a full medical history and look at your skin before any treatment, so that we can agree whether Sunekos is right for you and which areas to treat. The consultation is ${consultationLine}.`,
    },
    {
      question: "Where can I have Sunekos in London? Is there a clinic near me?",
      answer:
        "For Sunekos London treatment, visit YourHealthFirst Clinic, 2 Wimpole Street, Marylebone, London W1G 0EB, in the Harley Street medical district of central London. We are a few minutes' walk from Oxford Circus and Bond Street stations, and you can book by email, phone or WhatsApp.",
    },
    {
      question: "Can I travel to you for Sunekos from outside London?",
      answer: `Yes. Our clinic is in central London, a few minutes' walk from Oxford Circus and Bond Street stations. A standard Sunekos course is 4 sessions spaced 7 to 10 days apart, so we plan your appointments with you at your consultation.${draftNote("many people search for Sunekos in Surrey, Kent, Essex, Hertfordshire and Scotland. Do patients travel to you, and can the sessions be planned around travel?")}`,
    },
    {
      question: "Who carries out the treatment?",
      answer: `Sofia Bouzian, Aesthetic Practitioner & Clinical Director, carries out your consultation and your treatment.${draftNote("please confirm how you want your title written")}`,
    },
  ];

  const allFaqs: TreatmentFaq[] = [...faqs, ...extraFaqs];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer.replace(/ \[Sofia to confirm:[^\]]*\]/g, "") },
    })),
  };

  const facts: { label: string; value: string; sub?: string; icon: IconName }[] = [
    { label: t("results"), value: results, icon: "calendar" },
    { label: t("startingFrom"), value: priceFrom ?? "", sub: `Neck course of 4: ${neckCourse}`, icon: "target" },
    { label: "Course", value: "4 sessions, 7 to 10 days apart", sub: "The treatment itself takes around 30 minutes", icon: "layers" },
    { label: t("location"), value: "2 Wimpole Street, London W1G 0EB", icon: "pin" },
  ];

  const galleryImages = gallery
    ? Array.from({ length: Math.min(4, gallery.count + 1) }, (_, i) => ({
        src: `${gallery.folder}/${gallery.prefix}-${i + 1}.${gallery.ext}`,
        alt: `${title} before and after in London — result ${i + 1}`,
      }))
    : [];

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Header sanitySettings={sanitySettings} />

      {/* Hero */}
      <section className="relative w-full bg-[linear-gradient(90deg,#7a6248_0%,#b49b7d_50%,#7a6248_100%)] pt-[111px]">
        <div className="mx-auto max-w-[1400px] px-5 pb-[110px] pt-[70px] lg:pb-[130px] lg:pt-[90px]">
          <div className="flex flex-col gap-4">
            {SHOW_DRAFT_MARKERS && (
              <div className="w-fit rounded-full border border-[#ffbe02]/60 bg-[#ffbe02]/15 px-4 py-2 text-[13px] font-semibold text-[#ffe08a]">
                Draft for approval. This version is not on the live website.
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/treatments"
                className="font-nav text-[13px] tracking-[1px] text-white/40 uppercase transition-colors hover:text-tan"
              >
                {tHeader("treatments")}
              </Link>
              <span className="text-white/30">/</span>
              <span className="font-nav text-[13px] tracking-[1px] text-tan/70 uppercase">{category}</span>
            </div>
            <h1 className="font-display text-[38px] leading-[42px] font-bold tracking-[-1px] text-cream uppercase lg:text-[58px] lg:leading-[64px]">
              {title} in London
            </h1>
            {tagline ? (
              <p className="max-w-[640px] font-serif text-[20px] leading-[30px] text-white/75 italic lg:text-[22px] lg:leading-[32px]">
                {tagline}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={EMAIL_HREF} className={primaryBtn}>
                <Icon name="mail" className="h-4 w-4" />
                Email to book
              </a>
              <a href={PHONE_TEL} className={ghostBtn}>
                <Icon name="phone" className="h-4 w-4" />
                Call 0207 225 3582
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                <Icon name="chat" className="h-4 w-4" />
                WhatsApp
              </a>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                <Icon name="pin" className="h-4 w-4" />
                Get directions
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-tan/40 to-transparent" />
      </section>

      {/* Key facts */}
      <section className="relative z-10 w-full px-5">
        <div className="mx-auto -mt-[60px] max-w-[1400px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-tan/30 bg-white shadow-xl sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-b border-tan/20 px-6 pt-4 pb-2 sm:col-span-2 lg:col-span-4">
              <h2 className="font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">{t("keyFacts")}</h2>
            </div>
            {facts.map((f, i) => (
              <div key={f.label} className="flex items-start gap-4 border-b border-tan/20 p-6 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm"
                  style={{ background: accentGradient(ACCENTS[i % ACCENTS.length]), color: ACCENTS[i % ACCENTS.length].ink }}
                >
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-nav text-[12px] font-semibold tracking-[2px] text-tan uppercase">{f.label}</span>
                  <span className="font-subheading text-[15px] font-semibold leading-[21px] text-forest">{f.value}</span>
                  {f.sub ? <span className="text-[13px] leading-[19px] text-body-text">{f.sub}</span> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content: the layout of the current page */}
      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] pt-[48px] pb-[48px] lg:pt-[56px] lg:pb-[56px]">
          <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
            <div className="flex flex-col gap-8 lg:flex-1">
              <div className="flow-root">
                {bodyImage ? (
                  <div className="relative float-right mb-4 ml-6 aspect-[4/5] w-[180px] overflow-hidden rounded-[14px] border border-black/8 shadow-md sm:w-[260px]">
                    <Image
                      src={bodyImage.src}
                      alt={bodyImage.alt}
                      fill
                      sizes="(min-width: 640px) 260px, 180px"
                      className="object-cover"
                      style={bodyImage.position ? { objectPosition: bodyImage.position } : undefined}
                    />
                  </div>
                ) : null}
                <p
                  className="mb-5 text-[18px] leading-[30px] font-medium tracking-[-0.3px] text-forest"
                  data-sanity={getSanityAttribute(docId, "treatment", "intro")}
                >
                  {intro}
                </p>
                {body.map((para, j) => (
                  <p
                    key={j}
                    className="mb-5 text-[16px] leading-[27px] tracking-[-0.2px] text-body-text"
                    data-sanity={getSanityAttribute(docId, "treatment", `bodyParagraphs[${j}]`)}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="flex flex-col gap-4 rounded-[14px] border border-tan/50 bg-tan/20 p-6">
                <h2 className="font-subheading text-[20px] leading-[26px] font-semibold tracking-[-0.8px] text-forest uppercase">
                  {t("suitableFor")}
                </h2>
                <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {suitableFor.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-[8px] h-[6px] w-[6px] shrink-0 rounded-full bg-forest" />
                      <span className="text-[16px] leading-[26px] tracking-[-0.2px] text-body-text">{item}</span>
                    </li>
                  ))}
                  {whoForExtra.map((w) => (
                    <li key={w.text} className="flex items-start gap-3">
                      <span className="mt-[8px] h-[6px] w-[6px] shrink-0 rounded-full bg-forest" />
                      <span className="text-[16px] leading-[26px] tracking-[-0.2px] text-body-text">{w.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-6 lg:w-[340px] lg:shrink-0">
              <div className="rounded-[12px] bg-cream p-6">
                <h3 className="font-subheading text-[14px] font-semibold tracking-[2px] text-forest uppercase">Sunekos prices</h3>
                <ul className="mt-3 flex flex-col">
                  {[
                    { label: "Single treatment", value: singlePrice },
                    { label: "Course of 4 (face)", value: faceCourse },
                    { label: "Course of 4 (neck)", value: neckCourse },
                  ]
                    .filter((r) => r.value)
                    .map((r) => (
                      <li key={r.label} className="flex items-baseline justify-between gap-3 border-b border-black/10 py-2.5 last:border-b-0">
                        <span className="text-[14px] leading-[20px] text-body-text">{r.label}</span>
                        <span className="shrink-0 text-right font-subheading text-[15px] font-semibold text-forest">{r.value}</span>
                      </li>
                    ))}
                </ul>
                <a href="#prices" className="mt-3 inline-block text-[14px] font-medium text-forest underline underline-offset-4 hover:text-tan">
                  See the full price table
                </a>
              </div>

              <div className="rounded-[12px] bg-[linear-gradient(135deg,#7a6248_0%,#b49b7d_50%,#7a6248_100%)] p-6">
                <h3 className="font-subheading text-[15px] font-semibold tracking-[1px] text-cream uppercase">{t("bookTitle")}</h3>
                <p className="mt-2 text-[14px] leading-[22px] text-white/60">{t("bookDesc")}</p>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={EMAIL_HREF}
                    className="flex h-12 items-center justify-center gap-2 rounded-[8px] bg-tan font-nav text-[14px] font-semibold tracking-[-0.3px] text-forest transition-opacity hover:opacity-90"
                  >
                    <Icon name="mail" className="h-4 w-4" />
                    Email to book
                  </a>
                  <a
                    href={PHONE_TEL}
                    className="flex h-12 items-center justify-center rounded-[8px] bg-tan font-nav text-[14px] font-semibold tracking-[-0.3px] text-forest transition-opacity hover:opacity-90"
                  >
                    {t("call")}
                  </a>
                  <a
                    href={`/${locale}/contact-us`}
                    className="flex h-12 items-center justify-center rounded-[8px] border border-white/40 font-nav text-[14px] font-semibold tracking-[-0.3px] text-cream transition-colors hover:border-tan hover:text-tan"
                  >
                    {t("sendEnquiry")}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The existing diagrams: why Performa, and the Performa 200 timeline */}
      {diagrams && diagrams.length > 0 ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] pb-[24px]">
            <ProcessDiagrams diagrams={diagrams} isRow howItWorks={false} />
          </div>
        </section>
      ) : null}

      {/* The existing comparison picture: Sunekos 1200 and Sunekos Performa */}
      {comparisonImage ? (
        <section className={creamBg}>
          <div className="pointer-events-none absolute -left-[8%] -top-[20%] h-[420px] w-[420px] rounded-full bg-tan/15 blur-[110px]" />
          <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 py-[56px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:py-[72px]">
            <div className="flex flex-col gap-4">
              <SectionBars>Sunekos Performa or Sunekos 1200?</SectionBars>
              <p className="text-[16px] leading-[26px] text-body-text">
                Sunekos comes in two types. The picture compares them: their main focus, who each is best for, the areas they treat and their consistency. Tap the picture to enlarge it. At your consultation at YourHealthFirst we explain which is suitable for you, and the two can also be combined.
                {SHOW_DRAFT_MARKERS ? (
                  <>
                    {" "}
                    <Confirm note="Sofia to check this wording" />
                  </>
                ) : null}
              </p>
            </div>
            <ZoomImage src={comparisonImage.src} alt={comparisonImage.alt} />
          </div>
        </section>
      ) : null}

      {/* Key benefits: all the existing points */}
      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <SectionBars>{t("keyBenefits")}</SectionBars>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <li
                  key={b}
                  className="flex flex-col items-start gap-3 rounded-[16px] border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  style={{ background: a.tint, borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm"
                    style={{ background: accentGradient(a), color: a.ink }}
                  >
                    <Icon name={benefitIcons[i % benefitIcons.length]} className="h-5 w-5" />
                  </span>
                  <span className="text-[15px] leading-[24px] text-body-text">{b}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Treatment areas (new) */}
      <section className={creamBg}>
        <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <div className="max-w-[760px]">
            <SectionBars>Sunekos treatment areas in London</SectionBars>
            <p className="mt-4 text-[16px] leading-[26px] text-body-text">
              At YourHealthFirst we offer Sunekos London treatment for the eye area, face, neck, décolleté, hands and arms. Book a consultation to talk through which areas are right for you. We are at 2 Wimpole Street in Marylebone, in the Harley Street medical district of central London, a few minutes&apos; walk from Oxford Circus and Bond Street.
              {SHOW_DRAFT_MARKERS ? (
                <>
                  {" "}
                  <Confirm note="Sofia to check the wording in these cards" />
                </>
              ) : null}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {areaCards.map((c, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <div
                  key={c.title}
                  className="flex flex-col gap-4 rounded-[18px] border bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  style={{ borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-sm"
                      style={{ background: accentGradient(a), color: a.ink }}
                    >
                      <Icon name={c.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="font-subheading text-[14px] font-bold tracking-[1.2px] uppercase" style={{ color: a.text }}>
                      {c.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[24px] text-body-text">
                    {c.text}
                    {c.confirm ? (
                      <>
                        {" "}
                        <Confirm note={`Sofia: ${c.confirm}`} />
                      </>
                    ) : null}
                  </p>
                  <p className="mt-auto text-[14px] text-body-text">
                    {c.price ? (
                      <>
                        Single treatment <strong className="font-subheading text-[16px] font-semibold text-forest">{c.price}</strong>
                      </>
                    ) : (
                      "Price confirmed at your consultation"
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery: before and after, placed high because it is what most people look for */}
      {galleryImages.length > 0 && (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] py-[70px] lg:py-[90px]">
            <p className="text-center font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">{t("galleryTitle")}</p>
            <h2 className="mt-2 text-center font-subheading text-[26px] leading-[32px] font-medium tracking-[-1px] text-forest uppercase lg:text-[32px] lg:leading-[38px]">
              {title} before and after in London
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-center text-[15px] leading-[24px] text-body-text">
              Real before &amp; after results from patients treated at YourHealthFirst Clinic.
            </p>
            <p className="mx-auto mt-2 max-w-[640px] text-center text-[14px] leading-[22px] text-body-text/80">
              Sunekos improves skin quality gradually, with firmness continuing to improve for several weeks after the full course. Every skin is different, so results vary.
            </p>
            <div className="mx-auto mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {galleryImages.map((g) => (
                <div
                  key={g.src}
                  className="group relative overflow-hidden rounded-[12px] bg-[#16100a] shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-square w-full">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href={`/gallery?treatment=${slug}`}
                className="inline-flex h-12 items-center justify-center rounded-[8px] bg-[#a8896a] px-7 font-nav text-[14px] font-semibold tracking-[-0.3px] text-cream transition-opacity hover:opacity-90"
              >
                {t("viewGalleryCta")}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* What to expect: the timeline of a course */}
      <section className="relative w-full overflow-hidden bg-[linear-gradient(120deg,#3a2c1a_0%,#241a0f_100%)] px-5">
        <Image src="/images/treatments/anti-wrinkles/linen-texture.jpg" alt="" fill sizes="100vw" className="object-cover opacity-[0.14]" />
        <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <SectionBars light>What to expect after Sunekos</SectionBars>
          <p className="mt-4 max-w-[640px] text-[16px] leading-[26px] text-white/80">
            Sunekos builds up over a course. This is how a standard course of 4 unfolds, from the first session to the months that follow.
          </p>
          <ol className="relative mt-10 grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-6">
            <span className="pointer-events-none absolute left-[22px] top-3 bottom-3 w-px bg-white/20 lg:left-6 lg:right-6 lg:top-[22px] lg:bottom-auto lg:h-px lg:w-auto" />
            {moments.map((m, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <li key={m.when} className="relative flex gap-4 lg:flex-col lg:gap-4">
                  <span
                    className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-md"
                    style={{ background: accentGradient(a), color: a.ink }}
                  >
                    <Icon name={m.icon} className="h-5 w-5" />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-subheading text-[16px] leading-[22px] font-semibold text-tan">{m.when}</h3>
                    <p className="text-[14px] leading-[22px] text-white/85">
                      {m.text}
                      {m.confirm ? (
                        <>
                          {" "}
                          <Confirm note={`Sofia: ${m.confirm}`} />
                        </>
                      ) : null}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Before and aftercare: the existing instructions, kept word for word */}
      {care ? (
        <section className={creamBg}>
          <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <div className="max-w-[760px]">
              <p className="mb-4 w-fit rounded-full border border-forest/40 px-4 py-2 font-nav text-[12px] font-semibold tracking-[3px] text-forest uppercase">
                Important
              </p>
              <SectionBars>{care.title}</SectionBars>
              {care.intro ? <p className="mt-4 text-[16px] leading-[26px] text-body-text">{care.intro}</p> : null}
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {care.groups.map((g, gi) => {
                const a = ACCENTS[gi % ACCENTS.length];
                return (
                  <div
                    key={g.heading}
                    className={`flex flex-col gap-3 rounded-[18px] border p-6 ${g.warning ? "border-2 bg-[#fdecea]" : "bg-white shadow-sm"}`}
                    style={g.warning ? { borderColor: "#c0392b" } : { borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}
                  >
                    <h3
                      className="font-subheading text-[14px] font-bold tracking-[1.2px] uppercase"
                      style={{ color: g.warning ? "#9b2620" : a.text }}
                    >
                      {g.heading}
                    </h3>
                    <ul className="flex flex-col gap-2">
                      {g.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-[15px] leading-[23px] text-body-text">
                          <span
                            className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full"
                            style={{ background: g.warning ? "#c0392b" : a.grad[0] }}
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Prices */}
      <section id="prices" className="relative w-full overflow-hidden bg-[linear-gradient(135deg,#f1e2c8_0%,#e3cba2_100%)] px-5">
        <div className="pointer-events-none absolute -right-[8%] -top-[20%] h-[460px] w-[460px] rounded-full bg-white/40 blur-[110px]" />
        <div className="pointer-events-none absolute -left-[8%] bottom-[-25%] h-[420px] w-[420px] rounded-full bg-tan/25 blur-[110px]" />
        <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionBars>
              {title} — {t("priceListTitle")} in London
            </SectionBars>
            <p className="inline-flex w-fit items-center gap-3 rounded-full border border-tan/50 bg-white/70 px-5 py-3 text-[14px] leading-[20px] text-body-text">
              <Icon name="chat" className="h-4 w-4 shrink-0 text-tan" />
              <span>
                Consultation <strong className="font-semibold text-forest">{consultationPrice}</strong>
                {consultationNote ? `. ${consultationNote}.` : "."}
              </span>
            </p>
          </div>
          <p className="mt-5 max-w-[680px] text-[15px] leading-[24px] text-body-text">
            A standard Sunekos course is 4 sessions, spaced 7 to 10 days apart.
            {Number.isFinite(faceSaving) && faceSaving > 0 ? ` A course of 4 for the face costs £${faceSaving} less than four single treatments.` : ""}
          </p>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[
              { title: "Single treatment", icon: "bolt" as IconName, accent: 1, rows: [{ l: "1 treatment", p: singlePrice }] },
              { title: "Course for the face", icon: "face" as IconName, accent: 2, rows: [{ l: "Course of 4 (face)", p: faceCourse }] },
              { title: "Course for the neck", icon: "neck" as IconName, accent: 4, rows: [{ l: "Course of 4 (neck)", p: neckCourse }] },
            ].map((g) => {
              const a = ACCENTS[g.accent];
              return (
                <div
                  key={g.title}
                  className="flex flex-col gap-4 rounded-[18px] border bg-white p-6 shadow-md"
                  style={{ borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                      style={{ background: accentGradient(a), color: a.ink }}
                    >
                      <Icon name={g.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-subheading text-[14px] font-bold tracking-[1.2px] uppercase" style={{ color: a.text }}>
                      {g.title}
                    </h3>
                  </div>
                  <ul className="flex flex-col">
                    {g.rows.map((r) => (
                      <li key={r.l} className="flex items-baseline justify-between gap-4 border-b border-black/8 py-2.5 last:border-b-0">
                        <span className="text-[15px] leading-[22px] text-body-text">{r.l}</span>
                        <span className="shrink-0 text-right font-subheading text-[16px] font-semibold text-forest">{r.p}</span>
                      </li>
                    ))}
                  </ul>
                  {g.title === "Course for the neck" && SHOW_DRAFT_MARKERS ? (
                    <p className="text-[13px] leading-[20px]">
                      <Confirm note="Sofia: £600 for 4 is £150 each, not £175. Which is right?" />
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div className="mt-5 flex flex-col justify-between gap-5 rounded-[18px] bg-[linear-gradient(135deg,#7a6248_0%,#b49b7d_50%,#7a6248_100%)] p-6 shadow-md sm:flex-row sm:items-center">
            <div className="flex flex-col gap-1">
              <h3 className="font-subheading text-[14px] font-bold tracking-[1.2px] text-cream uppercase">Start with a consultation</h3>
              <p className="font-subheading text-[28px] font-semibold text-white">{consultationPrice}</p>
              <p className="max-w-[640px] text-[14px] leading-[22px] text-white/80">
                At YourHealthFirst we take your medical history, look at your skin and agree with you whether Sunekos is right for you and which areas to treat.
              </p>
            </div>
            <a
              href={EMAIL_HREF}
              className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-tan px-6 font-nav text-[14px] font-semibold tracking-[-0.3px] text-forest transition-opacity hover:opacity-90"
            >
              <Icon name="mail" className="h-4 w-4" />
              Email to book
            </a>
          </div>
          <p className="mt-6 text-[14px] leading-[22px] text-body-text">
            Eye area, décolleté, hands and arms: the price is confirmed at your consultation. See our full{" "}
            <Link href="/price-list" className="font-medium text-forest underline underline-offset-4 hover:text-tan">
              price list
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Compare with other skin treatments (new) */}
      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <div className="max-w-[760px]">
            <SectionBars>Sunekos, Profhilo or polynucleotides?</SectionBars>
            <p className="mt-4 text-[16px] leading-[26px] text-body-text">
              These injectable skin treatments are often compared. All three improve skin quality rather than adding volume, and they work in different ways. At your consultation we explain which is suitable for you.
              {SHOW_DRAFT_MARKERS ? (
                <>
                  {" "}
                  <Confirm note="Sofia to check this comparison" />
                </>
              ) : null}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {[
              {
                name: "Sunekos",
                lead: true,
                href: "",
                does: "Amino acids with hyaluronic acid, to stimulate the skin's own collagen and elastin.",
                good: "Fine lines, crepey skin, loss of elasticity and dullness in the face, neck, eye area and hands.",
                course: "4 sessions, 7 to 10 days apart. Maintenance every 3 to 6 months.",
              },
              {
                name: "Profhilo",
                lead: false,
                href: "/treatments/profhilo",
                does: "A high concentration of hyaluronic acid that spreads through the tissue to improve skin hydration, firmness and quality.",
                good: "Dull, dehydrated skin, fine lines and early loss of firmness, in the face and neck.",
                course: "2 sessions, 4 weeks apart. A course lasts 6 to 9 months.",
              },
              {
                name: "Polynucleotides",
                lead: false,
                href: "/treatments/polynucleotides",
                does: "Purified DNA fragments, commonly from salmon or trout, to support tissue repair and improve skin quality.",
                good: "Dark circles, thin skin and aged or damaged skin, especially the delicate under-eye area.",
                course: "Typically 3 to 4 sessions, 2 to 4 weeks apart.",
              },
            ].map((c, i) => {
              const a = ACCENTS[(i + 1) % ACCENTS.length];
              return (
                <div
                  key={c.name}
                  className={`flex flex-col gap-4 rounded-[18px] border p-6 shadow-sm ${c.lead ? "bg-forest text-white" : "bg-white"}`}
                  style={c.lead ? { borderColor: "rgba(255,190,2,0.4)" } : { borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}
                >
                  <h3 className={`font-subheading text-[18px] font-semibold ${c.lead ? "text-tan" : "text-forest"}`}>{c.name}</h3>
                  <dl className="flex flex-col gap-3">
                    {[
                      { k: "What it does", v: c.does },
                      { k: "Good for", v: c.good },
                      { k: "Course", v: c.course },
                    ].map((r) => (
                      <div key={r.k} className={`border-t pt-3 ${c.lead ? "border-white/15" : "border-black/10"}`}>
                        <dt className={`text-[12px] font-semibold tracking-[1.5px] uppercase ${c.lead ? "text-tan" : "text-body-text/60"}`}>{r.k}</dt>
                        <dd className={`mt-1 text-[15px] leading-[23px] ${c.lead ? "text-white/85" : "text-body-text"}`}>{r.v}</dd>
                      </div>
                    ))}
                  </dl>
                  {c.href ? (
                    <Link href={c.href} className="mt-auto text-[14px] font-medium text-forest underline underline-offset-4 hover:text-tan">
                      Read about {c.name === "Profhilo" ? c.name : c.name.toLowerCase()}
                    </Link>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How treatment works (new) */}
      <TreatmentSteps
        title="How Sunekos treatment works in London"
        steps={steps}
        note={<>A standard course is 4 sessions, spaced 7 to 10 days apart</>}
        bookHref={EMAIL_HREF}
        bookLabel="Email to book"
      />

      {/* Our approach and your practitioner (new) */}
      <section className="relative w-full overflow-hidden bg-[linear-gradient(120deg,#3a2c1a_0%,#241a0f_100%)] px-5">
        <Image src="/images/treatments/anti-wrinkles/linen-texture.jpg" alt="" fill sizes="100vw" className="object-cover opacity-[0.16]" />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 py-[56px] lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-[72px]">
          <div className="flex flex-col gap-5">
            <span className="font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">Our approach</span>
            <blockquote className="font-serif text-[26px] leading-[36px] text-cream italic lg:text-[32px] lg:leading-[44px]">
              Skin that regenerates from within. Sunekos stimulates your own collagen and elastin, so the improvement looks structural rather than filled.
            </blockquote>
            <p className="text-[14px] text-white/60">YourHealthFirst Clinic, Harley Street</p>
          </div>
          <div className="flex items-center gap-5 rounded-[20px] border border-white/15 bg-white/[0.06] p-5">
            <div className="relative h-[110px] w-[110px] shrink-0 overflow-hidden rounded-full border-2 border-tan/60">
              <Image src="/images/hero-portrait.jpg" alt="Sofia Bouzian" fill sizes="110px" className="object-cover object-top" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-subheading text-[13px] font-semibold tracking-[2px] text-tan uppercase">Your practitioner</h3>
              <p className="font-subheading text-[16px] font-semibold text-cream">Sofia Bouzian</p>
              <p className="text-[14px] leading-[22px] text-tan">Aesthetic Practitioner &amp; Clinical Director</p>
              <p className="text-[14px] leading-[22px] text-white/75">
                Master of Science (MSc), Postgraduate Diploma (PGDip), and a Level 7 Qualification in Aesthetic Medicine. Founder of YourHealthFirst Clinic in Harley Street, London.
              </p>
              <p className="text-[14px] leading-[22px] text-white/85">
                At YourHealthFirst we carry out your consultation and treatment personally.
                {SHOW_DRAFT_MARKERS ? (
                  <>
                    {" "}
                    <Confirm note="Sofia to confirm" />
                  </>
                ) : null}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs: the existing questions first, then new ones */}
      <section id="faqs" className="w-full bg-cream px-5">
        <div className="mx-auto max-w-[900px] py-[80px] lg:py-[100px]">
          <h2 className="text-center font-subheading text-[26px] leading-[32px] font-medium tracking-[-1px] text-forest uppercase lg:text-[32px] lg:leading-[38px]">
            {t("faqsTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-[520px] text-center text-[15px] leading-[24px] text-body-text">
            Everything you need to know about {title.toLowerCase()} at YourHealthFirst Clinic.
          </p>
          <div className="mt-10">
            <TreatmentFaqAccordion items={allFaqs} docId={docId} />
          </div>
        </div>
      </section>

      {/* Prices, appointment and opening hours: the existing block, with contact tiles added */}
      <section className="relative w-full overflow-hidden bg-forest px-5">
        <div className="pointer-events-none absolute -right-[8%] -top-[30%] h-[460px] w-[460px] rounded-full bg-tan/10 blur-[110px]" />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-10 py-[56px] lg:grid-cols-[1.35fr_0.65fr] lg:gap-14 lg:py-[72px]">
          <div className="flex flex-col gap-5">
            <SectionBars light>YourHealthFirst Clinic, 2 Wimpole Street</SectionBars>
            <p className="max-w-[620px] text-[16px] leading-[26px] text-white/75">
              London W1G 0EB, in the Harley Street medical district. A few minutes&apos; walk from Oxford Circus and Bond Street stations.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { href: EMAIL_HREF, icon: "mail" as IconName, label: "Email (preferred)", value: "info@yourhealthfirst.uk", a: ACCENTS[0], ext: false },
                { href: PHONE_TEL, icon: "phone" as IconName, label: "Call", value: "0207 225 3582", a: ACCENTS[1], ext: false },
                { href: WHATSAPP_URL, icon: "chat" as IconName, label: "WhatsApp", value: "07818 474041", a: ACCENTS[5], ext: true },
                { href: DIRECTIONS_URL, icon: "pin" as IconName, label: "Directions", value: "Open in Maps", a: ACCENTS[2], ext: true },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-3 rounded-[16px] border border-white/15 bg-white/[0.06] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.12]"
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-md transition-transform duration-300 group-hover:scale-110"
                    style={{ background: accentGradient(c.a), color: c.a.ink }}
                  >
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-subheading text-[12px] font-semibold tracking-[1.5px] text-tan uppercase">{c.label}</span>
                    <span className="text-[14px] font-medium text-white">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-[20px] border border-white/15 bg-white/[0.06] p-6">
            <div className="flex flex-col gap-2">
              <h3 className="font-subheading text-[14px] font-semibold tracking-[2px] text-tan uppercase">{t("ourPrices")}</h3>
              <Link href={`/price-list`} className="text-[14px] text-tan underline-offset-4 hover:underline">
                {t("checkPriceList")}
              </Link>
            </div>
            <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
              <h3 className="font-subheading text-[14px] font-semibold tracking-[2px] text-tan uppercase">{t("getAppointment")}</h3>
              <p className="text-[14px] leading-[22px] text-white/80">
                By phone: 0207 225 3582 / 078 1847 4041
                <br />
                By email: info@yourhealthfirst.uk
              </p>
            </div>
            <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
              <h3 className="font-subheading text-[14px] font-semibold tracking-[2px] text-tan uppercase">{t("openingHours")}</h3>
              <p className="text-[14px] leading-[22px] text-white/80">
                {t("openingWeekdays")}
                <br />
                {t("openingSaturday")}
                <br />
                {t("openingSunday")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related treatments */}
      {related.length > 0 && (
        <section className="w-full bg-cream px-5">
          <div className="mx-auto max-w-[1400px] py-[70px] lg:py-[80px]">
            <h2 className="font-subheading text-[28px] leading-[34px] font-medium tracking-[-1.2px] text-forest uppercase">
              {t("relatedTreatments")}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => {
                const a = ACCENTS[(i + 1) % ACCENTS.length];
                return (
                  <Link
                    key={r.slug}
                    href={`/treatments/${r.slug}`}
                    className="group flex flex-col gap-3 rounded-[16px] border bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                    style={{ borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}
                  >
                    <p className="font-subheading text-[14px] font-semibold tracking-[-0.5px] text-forest uppercase">{r.title}</p>
                    <p className="line-clamp-3 text-[14px] leading-[22px] text-body-text">{r.intro}</p>
                    <span className="font-nav text-[13px] font-semibold tracking-[0.5px] text-tan uppercase transition-opacity group-hover:opacity-70">
                      {t("learnMore")}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* For Sofia only */}
      {SHOW_DRAFT_MARKERS && (
        <section className="w-full px-5">
          <div className="mx-auto flex max-w-[1000px] flex-col gap-8 py-[60px]">
            <div className="rounded-[20px] border-2 border-dashed border-[#d9a400] bg-[#fff8dc] p-8">
              <p className="font-nav text-[12px] font-semibold tracking-[3px] text-[#8a6200] uppercase">
                For Sofia only. Removed before this page goes live
              </p>
              <h2 className="mt-2 font-display text-[26px] leading-[32px] font-bold tracking-[-0.5px] text-forest">
                Why this page should work better in Google
              </h2>
              <p className="mt-4 text-[15px] leading-[24px] text-body-text">
                In Google Search Console the current page was shown 3,941 times in the last 3 months and clicked 0 times, averaging position 64 (about page six or seven). Many searches come from outside London too, for example Surrey, Essex, Hertfordshire and Glasgow. In the UK about 3,600 people a month search for Sunekos and another 3,600 search for &ldquo;Sune Kos&rdquo;, and about 1,600 a month search for Sunekos before and after photos. The new page keeps every word of the current page and adds what people look for before they book.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-subheading text-[13px] font-semibold tracking-[2px] text-[#8a6200] uppercase">What it is written to be found for</h3>
                  <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-[14px] leading-[22px] text-body-text">
                    <li>Sunekos, Sune Kos and Sunekos treatment, and Sunekos London and Harley Street</li>
                    <li>Sunekos under the eyes, with before and after, reviews and side effects</li>
                    <li>Sunekos before and after, and Sunekos Performa, Sunekos 200 and Sunekos 1200</li>
                    <li>Sunekos as a skin booster, and skin booster treatment in London</li>
                    <li>Sunekos compared with Profhilo and with polynucleotides</li>
                    <li>Sunekos cost and price, and the price of a course</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-subheading text-[13px] font-semibold tracking-[2px] text-[#8a6200] uppercase">What is better than the current page</h3>
                  <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-[14px] leading-[22px] text-body-text">
                    <li>The heading says &ldquo;in London&rdquo;, which is how people search</li>
                    <li>A clear price table, with the saving on a face course</li>
                    <li>A card for each area, including a card for under the eyes</li>
                    <li>Before and after photos higher up, now including the under-eye result</li>
                    <li>A timeline of what to expect, and the aftercare in an easy layout</li>
                    <li>A comparison with Profhilo and polynucleotides</li>
                    <li>{allFaqs.length} questions answered and set up so Google can show them directly (the current page has none set up)</li>
                    <li>All of your own words are still there</li>
                  </ul>
                </div>
              </div>
              <p className="mt-6 text-[14px] leading-[22px] text-body-text">
                <strong className="font-semibold text-forest">What we cannot promise:</strong> a ranking. Google decides that, and London is a competitive market for skin treatments. We are not changing the page title or description yet. After the page is live we will check Google Search Console after 4 to 6 weeks and show you what changed. Please read the page again and tell us anything that is wrong, especially the wording in yellow.
              </p>
            </div>

            <div className="rounded-[20px] border-2 border-dashed border-[#d9a400] bg-[#fff8dc] p-8">
              <p className="font-nav text-[12px] font-semibold tracking-[3px] text-[#8a6200] uppercase">
                For Sofia only. Removed before this page goes live
              </p>
              <h2 className="mt-2 font-display text-[26px] leading-[32px] font-bold tracking-[-0.5px] text-forest">
                Please confirm these before we publish
              </h2>
              <ol className="mt-6 flex flex-col gap-3">
                {[
                  "Your price list shows a course of 4 for the neck as \"£600 (£175 each)\", but £600 divided by 4 is £150, and 4 times £175 is £700. Which is right?",
                  "The price list only has a single treatment (£200) and a course of 4 for the face and the neck. What is the price for the eye area, the décolleté, the hands and the arms or body? And do you treat all of these areas?",
                  "Which Sunekos do you use, Performa (previously Sunekos 200), Sunekos 1200, or both, and for which areas? Is the price the same for each?",
                  "About 1,200 people a month search for Sunekos under the eyes, with before and after, reviews and side effects. We have written a card, a question and added your Sunekos Performa under-eye photo to the gallery. Please check the wording.",
                  "Please check the comparison of Sunekos, Profhilo and polynucleotides, and the three questions about them. We wrote them from the text on your own pages.",
                  "Is Sunekos a \"skin booster\"? People search for \"Sunekos skin booster\" and \"skin booster treatment\". Are you happy for the page to use this wording?",
                  "Your current page says the treatment takes around 30 minutes, a course is 4 sessions 7 to 10 days apart, and results last 6 to 9 months. Are these still right?",
                  "Please read the card for each area, the timeline and the steps under \"How Sunekos treatment works\". They are written from the text already on your page. Please correct anything that is not how you work.",
                  "The gallery photos have older clinic branding baked into the pictures (\"Health & Skin Clinic\"). Do you want us to replace them with updated versions?",
                  "The consultation is shown as £50, free of charge if you go ahead with treatment, as on your price list. Is this right for Sunekos?",
                  "Many people search for \"Sunekos body\" and \"Sunekos body protocol\", and \"where is Sunekos injected\". How do you place Sunekos on the face, under the eyes and on the body, and which body areas do you treat?",
                  "Do patients travel to you from outside London (many searches come from Surrey, Essex, Hertfordshire and Scotland)? Can the 4 sessions be planned around travel?",
                ].map((q, i) => (
                  <li key={q} className="flex gap-4 border-t border-[#d9a400]/40 pt-3 text-[15px] leading-[23px] text-body-text">
                    <span className="w-6 shrink-0 font-semibold text-forest">{i + 1}.</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      <Footer sanitySettings={sanitySettings} />
    </div>
  );
}
