import Image from "next/image";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { getSanityAttribute } from "@/sanity/lib/dataAttribute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TreatmentFaqAccordion from "@/components/TreatmentFaqAccordion";
import ProcessDiagrams from "@/components/ProcessDiagrams";
import type { TreatmentFaq } from "@/data/treatments";
import priceListRaw from "@/data/priceList_raw.json";
import { Icon, type IconName } from "../phlebotomy/icons";
import { ACCENTS, accentGradient } from "../phlebotomy/accents";
import TreatmentSteps from "../antiwrinkle/TreatmentSteps";
import ZoomImage from "../dermalfillers/ZoomImage";
import TopicScroll from "./TopicScroll";
import type { TemplateProps } from "./types";

/**
 * Shared English treatment page (PRP, fat freezing, Sculptra, sclerotherapy, Emsculpt Neo).
 *
 * Rule for these pages: every word of the current live page is kept exactly as it is. The text comes
 * in through props and the page's own data, so edits made in the content editor still show. New
 * content (areas, prices, timeline, comparison, steps, questions) is only ever added around it.
 *
 * Draft markers: while a page's config has status "draft", the page shows a draft banner and highlights
 * the wording Sofia still has to confirm. Set the status to "live" when a page goes to the live site.
 */
const PHONE_TEL = "tel:02072253582";
const WHATSAPP_URL = "https://wa.me/447818474041";
const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=YourHealthFirst+Clinic+2+Wimpole+Street+London+W1G+0EB";

/* ---------------------------------------------------------------- helpers */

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
const darkBg = "relative w-full overflow-hidden bg-[linear-gradient(120deg,#3a2c1a_0%,#241a0f_100%)] px-5";

const KNOWN_ICONS: IconName[] = [
  "user", "shield", "bolt", "clipboard", "calendar", "child", "truck", "drop", "target", "building", "pin", "box",
  "phone", "tubes", "chat", "mail", "check", "lips", "eye", "cheek", "jaw", "nose", "hand", "undo", "neck", "chest",
  "arm", "knee", "sparkle", "layers", "clock", "face",
];
const ICON_ALIAS: Record<string, IconName> = { leaf: "sparkle", heart: "chest", hair: "user", body: "user", bone: "knee", wave: "layers", dots: "target", bandage: "shield" };
const icon = (n: string): IconName => ((KNOWN_ICONS as string[]).includes(n) ? (n as IconName) : (ICON_ALIAS[n] ?? "sparkle"));

type PriceSection = { id: string; items: { service: string; price: string; note?: string }[] };
const consultation = (priceListRaw as unknown as PriceSection[]).find((s) => s.id === "general-fees")?.items[0];
const consultationPrice = consultation?.price ?? "";
const consultationNote = consultation?.note ?? "";

/** Grid placement that centres a short last row (for example 4 cards in a 3-column grid) instead of leaving a gap at the right */
const cs = (bp: "lg" | "xl", i: number, n: number) => {
  if (n === 4 && bp === "lg") return "";
  /* two cards (or four at xl) share the full width in halves so nothing is left empty at the sides */
  if (n === 2 || (n === 4 && bp === "xl")) return bp === "lg" ? "lg:col-span-3" : "xl:col-span-3";
  const r = n % 3;
  let c = bp === "lg" ? "lg:col-span-2" : "xl:col-span-2";
  if (r === 1 && i === n - 1) c += bp === "lg" ? " lg:col-start-3" : " xl:col-start-3";
  if (r === 2 && i === n - 2) c += bp === "lg" ? " lg:col-start-2" : " xl:col-start-2";
  return c;
};

const draftBoxes = "rounded-[20px] border-2 border-dashed border-[#d9a400] bg-[#fff8dc] p-8";

/* ------------------------------------------------------------------- page */

/** A short line ending in a colon that introduces a list of boxes, such as "Skin:" or "Hair:", shown as a clear heading */
const isRowLabel = (p: string) => /^[A-Za-z][A-Za-z &]{1,18}:$/.test(p.trim());

/** A paragraph that opens with a **bold question** is shown as a small heading followed by the rest of the paragraph */
const boldLead = (p: string) => p.match(/^\*\*(.+?)\*\*\s*(.*)$/);

export default async function TreatmentEnglish(props: TemplateProps) {
  const { locale, docId, slug, treatment, title, tagline, intro, body, benefits, suitableFor, faqs, priceFrom, category, related, sanitySettings, cfg, extra, extraAfterRows, lead, faqsEyebrow, contact } = props;

  const draft = cfg.status !== "live";
  const SHOW_DRAFT_MARKERS = draft;
  const Confirm = ({ children, note }: { children?: ReactNode; note?: string }) =>
    draft ? (
      <mark className="rounded-[4px] border border-dashed border-[#d9a400] bg-[#fff3c4] px-1.5 py-0.5 text-[0.95em] text-[#6b4a00]">
        {children}
        {note ? <span className="font-semibold"> [{note}]</span> : null}
      </mark>
    ) : (
      <>{children}</>
    );

  const t = await getTranslations({ locale, namespace: "TreatmentDetail" });
  const tHeader = await getTranslations({ locale, namespace: "Header" });

  const EMAIL_HREF = `mailto:info@yourhealthfirst.uk?subject=${encodeURIComponent(cfg.emailSubject)}`;

  const stripDraft = (s: string) => s.replace(/ \[Sofia to confirm:[^\]]*\]/g, "");
  const allFaqs: TreatmentFaq[] = [...faqs.filter((f) => !cfg.hideFaqs?.includes(f.question)).map((f) => (cfg.faqAnswerOverrides?.[f.question] ? { ...f, answer: cfg.faqAnswerOverrides[f.question] } : f)), ...cfg.extraFaqs.map((f) => (draft ? f : { ...f, answer: stripDraft(f.answer) }))];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: stripDraft(f.answer) },
    })),
  };

  const galleryImages = treatment.gallery
    ? (cfg.gallery?.pick ?? Array.from({ length: Math.min(6, treatment.gallery.count) }, (_, i) => i + 1)).map((n) => ({
        src: `${treatment.gallery!.folder}/${treatment.gallery!.prefix}-${n}.${treatment.gallery!.ext}`,
        alt: `${title} before and after in London — result ${n}`,
      }))
    : [];

  const iconVariant = Boolean(treatment.treatmentAreaIcons);
  const headingVariant = Boolean(treatment.treatmentAreasHeading && treatment.treatmentAreasImage);
  const rows = treatment.introRows ?? [];
  // Rows with no picture and at most one list item: when the page asks for it, neighbouring ones are shown as cards side by side, so there is no empty space
  const isTextOnlyRow = (r: (typeof rows)[number]) => !r.image && !r.video && !r.fullImage && (r.items?.length ?? 0) <= 1;
  const rowGroups: { i?: number; run?: number[]; cmp?: boolean }[] = [];
  rows.forEach((r, i) => {
    if (cfg.pairTextRows && isTextOnlyRow(r)) {
      const last = rowGroups[rowGroups.length - 1];
      if (last?.run) last.run.push(i);
      else rowGroups.push({ run: [i] });
    } else rowGroups.push({ i });
    if (cfg.typeCompare && r.heading === cfg.typeCompare.afterRow) rowGroups.push({ cmp: true });
  });
  const showLegacyBody = !rows.length || treatment.introRowsShowLegacyBody;
  /* A short intro beside a tall sidebar leaves an empty block, so those pages stack the price and booking cards under the intro */
  const stackedMain = !lead && !showLegacyBody && !treatment.videoId && !treatment.videoUrl;
  const care = treatment.careInstructions;
  const contra = treatment.contraindications;
  const adv = treatment.advantages;
  const cmp = treatment.comparisonTable;
  /** The comparison picture and the advantages picture sit side by side in one row, with the table and the cards below at full width */
  const pairImages = Boolean(cmp?.image && cmp.showAdvantagesImageBeside && adv?.image);
  const advImage = pairImages ? undefined : adv?.image;
  const prem = treatment.premiumFeatures;
  const tech = treatment.technologyShowcase;
  const hiw = treatment.howItWorks;

  const taglineParts =
    treatment.taglineInHeading && treatment.taglineHeadingAccent && tagline?.endsWith(treatment.taglineHeadingAccent)
      ? { main: tagline.slice(0, tagline.length - treatment.taglineHeadingAccent.length), accent: treatment.taglineHeadingAccent }
      : null;

  const renderItem = (it: string | { title: string; description: string }, i: number) =>
    typeof it === "string" ? (
      <li key={i} className="flex items-start gap-3">
        <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-tan" />
        <span className="text-[16px] leading-[26px] text-body-text">{it}</span>
      </li>
    ) : (
      <li key={it.title} className="flex items-start gap-3">
        <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-tan" />
        <span className="text-[16px] leading-[26px] text-body-text">
          <strong className="font-semibold text-forest">{it.title}:</strong> {it.description}
        </span>
      </li>
    );

  const whoPanel =
  suitableFor.length + cfg.whoForExtra.length > 0 ? (
    <div className="relative mt-10 overflow-hidden rounded-[22px] lg:mt-14 bg-[linear-gradient(135deg,#0d2519_0%,#1d4430_100%)] shadow-xl">
      <div className="pointer-events-none absolute -right-[10%] -top-[30%] h-[320px] w-[320px] rounded-full bg-tan/20 blur-[90px]" />
      <div className={`relative grid grid-cols-1 ${cfg.whoImage ? "lg:grid-cols-[0.7fr_1.3fr]" : ""}`}>
        {cfg.whoImage ? (
          <div className="relative min-h-[240px] w-full bg-[#d9c3a1] lg:min-h-full">
            <Image src={cfg.whoImage.src} alt={cfg.whoImage.alt} fill sizes="(min-width: 1024px) 28vw, 100vw" loading="eager" className="object-cover object-[42%_50%]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,37,25,0)_55%,rgba(13,37,25,0.9)_100%)] max-lg:bg-[linear-gradient(0deg,rgba(13,37,25,0.9)_0%,rgba(13,37,25,0)_60%)]" />
          </div>
        ) : null}
        <div className="flex flex-col gap-5 p-7 lg:p-9">
          <div className="flex flex-col gap-2">
            <span className="font-nav text-[11px] font-semibold tracking-[3px] text-tan uppercase">
              {headingVariant ? `Is ${title} Right For You?` : iconVariant ? t("idealCandidates") : t("suitableFor")}
            </span>
            <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.8px] text-cream uppercase lg:text-[32px] lg:leading-[38px]">
              {iconVariant || headingVariant ? t("whoIsItFor") : t("suitableFor")}
            </h2>
            {iconVariant ? (
              <p className="text-[13px] tracking-[0.5px] text-white/55 uppercase">
                {title} {t("isIdealFor")}
              </p>
            ) : null}
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[...suitableFor, ...cfg.whoForExtra].map((item, i, all) => {
              const a = ACCENTS[i % ACCENTS.length];
              const lastOdd = all.length % 2 === 1 && i === all.length - 1;
              return (
                <li key={item} className={`flex items-start gap-3 rounded-[14px] border border-white/12 bg-white/[0.07] p-4 ${lastOdd ? "sm:col-span-2" : ""}`}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm" style={{ background: accentGradient(a), color: a.ink }}>
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <span className="text-[15px] leading-[23px] text-white/90">{item}</span>
                </li>
              );
            })}
          </ul>
          {iconVariant || headingVariant ? (
            <Link href="/contact-us" className={`${primaryBtn} h-12 w-fit px-6 text-[13px]`}>
              {t("bookConsultationNow")}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  ) : null;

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
              <Link href="/treatments" className="font-nav text-[13px] tracking-[1px] text-white/40 uppercase transition-colors hover:text-tan">
                {tHeader("treatments")}
              </Link>
              <span className="text-white/30">/</span>
              <span className="font-nav text-[13px] tracking-[1px] text-tan/70 uppercase">{category}</span>
            </div>
            <h1 className="font-display text-[38px] leading-[42px] font-bold tracking-[-1px] text-cream uppercase lg:text-[58px] lg:leading-[64px]">
              {title}
              {cfg.h1Suffix ?? " in London"}
            </h1>
            {tagline ? (
              taglineParts ? (
                <p className="max-w-[760px] font-serif text-[20px] leading-[30px] text-white/75 italic lg:text-[22px] lg:leading-[32px]">
                  {taglineParts.main}
                  <span className="text-white">{taglineParts.accent}</span>
                </p>
              ) : (
                <p className="max-w-[760px] font-serif text-[20px] leading-[30px] text-white/75 italic lg:text-[22px] lg:leading-[32px]">{tagline}</p>
              )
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
            {cfg.facts.map((f, i) => (
              <div key={f.label} className="flex items-start gap-4 border-b border-tan/20 p-6 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm"
                  style={{ background: accentGradient(ACCENTS[i % ACCENTS.length]), color: ACCENTS[i % ACCENTS.length].ink }}
                >
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-nav text-[12px] font-semibold tracking-[2px] text-tan uppercase">{f.label}</span>
                  <span className="font-subheading text-[15px] font-semibold leading-[21px] whitespace-pre-line text-forest">{f.value}</span>
                  {f.sub ? <span className="text-[13px] leading-[19px] text-body-text">{f.sub}</span> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content: the existing text, the existing lists and a sidebar */}
      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] pt-[48px] pb-[48px] lg:pt-[56px] lg:pb-[56px]">
          <div className={stackedMain ? "flex flex-col gap-10" : "flex flex-col gap-12 lg:flex-row lg:gap-16"}>
            <div className="flex flex-col gap-8 lg:flex-1">
              {lead ? (
                lead
              ) : intro ? (
                <p
                  className={`text-[18px] leading-[30px] font-medium tracking-[-0.3px] text-forest ${stackedMain ? "max-w-[1000px]" : ""}`}
                  data-sanity={getSanityAttribute(docId, "treatment", "intro")}
                >
                  {intro}
                </p>
              ) : null}
              {!lead && showLegacyBody ? (
                <div className="flex flex-col gap-5">
                  {body.map((para, j) => (
                    <p
                      key={j}
                      className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text"
                      data-sanity={getSanityAttribute(docId, "treatment", `bodyParagraphs[${j}]`)}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              ) : null}

              {treatment.videoId ? (
                <div className="relative w-full overflow-hidden rounded-[14px] shadow-md" style={{ aspectRatio: "16/9" }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${treatment.videoId}`}
                    title={`${title} — explainer video`}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : null}
              {treatment.videoUrl ? (
                <video src={treatment.videoUrl} controls playsInline className="max-h-[480px] w-auto max-w-full rounded-[14px] bg-black" />
              ) : null}
              {cfg.whoInColumn ? <div className="[&>div]:mt-0">{whoPanel}</div> : null}

            </div>

            <div className={stackedMain ? "grid grid-cols-1 gap-6 md:grid-cols-2" : "flex flex-col gap-6 lg:w-[340px] lg:shrink-0"}>
              <div className="rounded-[12px] bg-cream p-6">
                <h3 className="font-subheading text-[14px] font-semibold tracking-[2px] text-forest uppercase">{cfg.sidebar.title}</h3>
                <ul className="mt-3 flex flex-col">
                  {cfg.sidebar.rows.map((r) => (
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
                  <a href={EMAIL_HREF} className="flex h-12 items-center justify-center gap-2 rounded-[8px] bg-tan font-nav text-[14px] font-semibold tracking-[-0.3px] text-forest transition-opacity hover:opacity-90">
                    <Icon name="mail" className="h-4 w-4" />
                    Email to book
                  </a>
                  <a href={PHONE_TEL} className="flex h-12 items-center justify-center rounded-[8px] bg-tan font-nav text-[14px] font-semibold tracking-[-0.3px] text-forest transition-opacity hover:opacity-90">
                    {t("call")}
                  </a>
                  <a href={`/${locale}/contact-us`} className="flex h-12 items-center justify-center rounded-[8px] border border-white/40 font-nav text-[14px] font-semibold tracking-[-0.3px] text-cream transition-colors hover:border-tan hover:text-tan">
                    {t("sendEnquiry")}
                  </a>
                </div>
              </div>
            </div>
          </div>
        {!cfg.whoAfterRows && !cfg.whoInColumn ? whoPanel : null}
        {cfg.notSuitable ? (
          <div className="mt-10 overflow-hidden rounded-[22px] border border-[#e3b8b0] bg-[linear-gradient(135deg,#fdf1ee_0%,#f8e3de_100%)] p-6 shadow-[0_16px_40px_-26px_rgba(120,40,30,0.4)] lg:mt-14 lg:p-10">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#b5362a] text-white shadow-sm">
                <Icon name="shield" className="h-5 w-5" />
              </span>
              <div className="flex flex-col gap-3">
                <h2 className="font-subheading text-[24px] leading-[30px] font-semibold tracking-[-0.5px] text-[#8c2a20] uppercase lg:text-[28px] lg:leading-[34px]">{cfg.notSuitable.title}</h2>
                <p className="max-w-[900px] text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">
                  {cfg.notSuitable.intro}
                  {cfg.notSuitable.confirm ? (
                    <>
                      {" "}
                      <Confirm note={`Sofia: ${cfg.notSuitable.confirm}`} />
                    </>
                  ) : null}
                </p>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {cfg.notSuitable.groups.map((g) => (
                <div key={g.title} className="flex flex-col gap-4 rounded-[18px] border border-[#e8c9c3] bg-white/85 p-6" style={{ borderTop: "4px solid #b5362a" }}>
                  <h3 className="font-subheading text-[14px] font-bold tracking-[1.2px] text-[#8c2a20] uppercase">{g.title}</h3>
                  <ul className="flex flex-col gap-3">
                    {g.items.map((it) => (
                      <li key={it.k} className="flex items-start gap-3">
                        <span className="mt-[9px] h-[7px] w-[7px] shrink-0 rounded-full bg-[#b5362a]" />
                        <span className="text-[15px] leading-[24px] text-body-text">
                          <strong className="font-semibold text-forest">{it.k}:</strong> {it.v}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : null}

          {cfg.video ? (
            <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-[22px] bg-cream p-6 lg:mt-14 lg:grid-cols-[auto_1fr] lg:gap-12 lg:p-10">
              <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[18px] bg-black shadow-xl lg:mx-0" style={{ aspectRatio: "9/16" }}>
                <video src={cfg.video.src} poster={cfg.video.poster} controls playsInline preload="metadata" className="h-full w-full object-cover" aria-label={cfg.video.label} />
              </div>
              <div className="flex flex-col gap-4">
                <span className="font-nav text-[11px] font-semibold tracking-[3px] text-tan uppercase">{cfg.video.label}</span>
                <h2 className="font-display text-[26px] leading-[32px] font-bold tracking-[-0.6px] text-forest lg:text-[30px] lg:leading-[36px]">{cfg.video.heading}</h2>
                {cfg.video.paragraphs.map((p) => (
                  <p key={p} className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{p}</p>
                ))}
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {cfg.video.bullets.map((b, i, all) => {
                    const a = ACCENTS[i % ACCENTS.length];
                    return (
                      <li key={b} className={`flex items-center gap-3 rounded-[14px] border bg-white p-3.5 ${all.length % 2 === 1 && i === all.length - 1 ? "sm:col-span-2" : ""}`} style={{ borderColor: a.line }}>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm" style={{ background: accentGradient(a), color: a.ink }}>
                          <Icon name="check" className="h-4 w-4" />
                        </span>
                        <span className="text-[15px] leading-[22px] text-forest">{b}</span>
                      </li>
                    );
                  })}
                </ul>
                {cfg.video.closing ? <p className="text-[16px] leading-[27px] font-medium tracking-[-0.2px] text-forest">{cfg.video.closing}</p> : null}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* The existing intro rows (image or video beside headed text), kept word for word */}
      {rows.length > 0 ? (
        <section className="w-full px-5">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-14 pb-[56px] lg:gap-16 lg:pb-[72px]">
            {rowGroups.map((g, gi) => {
              if (g.cmp && cfg.typeCompare) {
                const tc = cfg.typeCompare;
                return (
                  <div key="type-compare" className="overflow-hidden rounded-[24px] border border-tan/30 bg-[linear-gradient(135deg,#fbf6ec_0%,#f3e7d2_100%)] shadow-[0_18px_44px_-24px_rgba(60,45,20,0.35)]">
                    <div className={tc.image ? "grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : "grid grid-cols-1"}>
                      {tc.image ? (
                        <div className="relative min-h-[260px] lg:min-h-full">
                          <Image src={tc.image.src} alt={tc.image.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f2a1d]/85 to-transparent p-5 pt-16">
                            <p className="font-subheading text-[13px] font-semibold tracking-[1.6px] text-white uppercase">{tc.image.caption}</p>
                          </div>
                        </div>
                      ) : null}
                      <div className="flex flex-col gap-5 p-7 lg:p-10">
                        <p className="font-subheading text-[12px] font-semibold tracking-[2.4px] text-tan uppercase">{tc.eyebrow}</p>
                        <h2 className="font-subheading text-[24px] leading-[30px] font-semibold tracking-[-0.5px] text-forest uppercase lg:text-[28px] lg:leading-[34px]">{tc.title}</h2>
                        <p className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{tc.intro}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-5 px-5 pb-5 md:grid-cols-2 lg:px-8 lg:pb-8">
                      {tc.cards.map((card) => (
                        <div key={card.name} className={`flex flex-col gap-4 rounded-[18px] border bg-white p-6 ${card.lead ? "border-tan/40" : "border-forest/20"}`} style={{ borderTop: `4px solid ${card.lead ? "#c8a46a" : "#1f5a3d"}` }}>
                          <h3 className="font-subheading text-[15px] font-bold tracking-[1.2px] text-forest uppercase">{card.name}</h3>
                          <dl className="flex flex-col gap-3">
                            {card.rows.map((row) => (
                              <div key={row.k} className="flex flex-col gap-1 border-t border-tan/20 pt-3 first:border-t-0 first:pt-0">
                                <dt className="font-subheading text-[12px] font-semibold tracking-[1.2px] text-tan uppercase">{row.k}</dt>
                                <dd className="text-[15px] leading-[24px] text-body-text">{row.v}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      ))}
                    </div>
                    {tc.warning || tc.noteConfirm ? (
                      <div className="mx-5 mb-5 flex items-start gap-3 rounded-[14px] border border-[#d9b25f]/50 bg-[#fff7e1] p-4 lg:mx-8 lg:mb-8">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8b93b] text-white">
                          <Icon name="shield" className="h-4 w-4" />
                        </span>
                        <p className="text-[15px] leading-[24px] text-body-text">
                          {tc.warning}
                          {tc.noteConfirm ? (
                            <>
                              {" "}
                              <Confirm note={`Sofia: ${tc.noteConfirm}`} />
                            </>
                          ) : null}
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              }
              if (g.run) {
                return (
                  <div key={`run-${gi}`} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {g.run.map((rIdx, k, run) => {
                      const r = rows[rIdx];
                      const a = ACCENTS[rIdx % ACCENTS.length];
                      const outro = r.outro ? (Array.isArray(r.outro) ? r.outro : [r.outro]) : [];
                      return (
                        <div
                          key={rIdx}
                          className={`flex flex-col gap-4 rounded-[20px] border p-7 lg:p-9 ${run.length % 2 === 1 && k === run.length - 1 ? "lg:col-span-2" : ""}`}
                          style={{ background: a.tint, borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}
                        >
                          {r.heading ? <h2 className="font-subheading text-[22px] leading-[28px] font-semibold tracking-[-0.5px] text-forest uppercase lg:text-[26px] lg:leading-[32px]">{r.heading}</h2> : null}
                          {r.subheading ? <p className="text-[15px] leading-[24px] text-body-text/80 italic">{r.subheading}</p> : null}
                          {[...(r.text ?? []), ...(r.body ?? [])].map((p, i) => (
                            isRowLabel(p)
                              ? <p key={i} className="mt-2 inline-block self-start border-b-[3px] border-gold pb-1 font-subheading text-[26px] leading-[32px] font-semibold tracking-[-0.5px] text-forest lg:text-[32px] lg:leading-[38px]">{p.replace(/:$/, "")}</p>
                              : <p key={i} className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{p}</p>
                          ))}
                          {(r.items ?? []).map((it, i) => (
                            <div key={i} className="flex items-start gap-3 rounded-[14px] bg-white/70 p-4">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-sm" style={{ background: accentGradient(a), color: a.ink }}>
                                <Icon name="check" className="h-[18px] w-[18px]" />
                              </span>
                              <span className="text-[15px] leading-[23px] text-body-text">
                                {typeof it === "string" ? it : (<><strong className="font-semibold text-forest">{it.title}</strong>{it.description ? `: ${it.description}` : ""}</>)}
                              </span>
                            </div>
                          ))}
                          {outro.map((p, i) => (
                            <p key={i} className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{p}</p>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                );
              }
              const ri = g.i as number;
              const r = rows[ri];
              const left = (r.imageSide ?? (ri % 2 === 0 ? "right" : "left")) === "left";
              const hasMedia = Boolean(r.image || r.video);
              const outro = r.outro ? (Array.isArray(r.outro) ? r.outro : [r.outro]) : [];
              // A row with no picture and only a little text beside a list: stack it, so the left column is not mostly empty
              const leftChars = (r.heading?.length ?? 0) + (r.subheading?.length ?? 0) + [...(r.text ?? []), ...(r.body ?? []), ...outro].join("").length;
              const stack = !hasMedia && Boolean(r.items && r.items.length > 0) && (leftChars < 380 || (r.items?.length ?? 0) >= 5);
              if (r.fullImage) {
                return (
                  <div key={ri} className="flex flex-col gap-4">
                    {r.heading ? <h2 className="font-subheading text-[26px] leading-[32px] font-semibold tracking-[-0.8px] text-forest uppercase">{r.heading}</h2> : null}
                    <div className="mx-auto w-full" style={{ maxWidth: r.fullImage.maxWidth ?? 1100 }}>
                      <ZoomImage src={r.fullImage.src} alt={r.fullImage.alt} className="w-full" sizes="(min-width: 1024px) 1300px, 100vw" />
                    </div>
                  </div>
                );
              }
              return (
                <div
                  key={ri}
                  className={`grid grid-cols-1 gap-8 ${
                    hasMedia
                      ? r.video
                        ? "lg:grid-cols-2 lg:items-center lg:gap-12"
                        : `${r.imageAspect ? (left ? "lg:grid-cols-[auto_1fr]" : "lg:grid-cols-[1fr_auto]") : left ? "lg:grid-cols-[0.75fr_1.25fr]" : "lg:grid-cols-[1.25fr_0.75fr]"} ${r.imageAspect ? "lg:items-center" : "lg:items-stretch"} lg:gap-12`
                      : r.items && r.items.length > 0 && !stack
                        ? "lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12"
                        : ""
                  }`}
                >
                  {hasMedia ? (
                    <div className={`${left ? "lg:order-1" : "lg:order-2"} ${r.video || r.imageAspect ? "" : "lg:h-full"}`}>
                      {r.video ? (
                        <div className="relative w-full overflow-hidden rounded-[16px] shadow-md" style={{ aspectRatio: "16/9" }}>
                          <iframe
                            src={r.video.id ? `https://www.youtube.com/embed/${r.video.id}` : r.video.src}
                            title={r.video.title}
                            className="absolute inset-0 h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      ) : r.image ? (
                        <div
                          className={`relative mx-auto w-full overflow-hidden rounded-[16px] border border-black/8 shadow-md ${r.imageContain ? "bg-black" : ""} ${
                            r.imageAspect ? "lg:self-start" : "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[240px]"
                          }`}
                          style={r.imageAspect ? { aspectRatio: r.imageAspect, width: Math.min(r.imageMaxWidth ?? 460, 900), maxWidth: "100%" } : undefined}
                        >
                          <Image
                            src={r.image.src}
                            alt={r.image.alt}
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className={r.imageContain ? "object-contain" : "object-cover"}
                          />
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                  <div className={`flex flex-col gap-4 ${hasMedia ? (left ? "lg:order-2" : "lg:order-1") : ""}`}>
                    {r.heading ? (
                      <h2 className="font-subheading text-[24px] leading-[30px] font-semibold tracking-[-0.6px] text-forest uppercase lg:text-[28px] lg:leading-[34px]">{r.heading}</h2>
                    ) : null}
                    {r.subheading ? <p className="text-[15px] leading-[24px] text-body-text/80 italic">{r.subheading}</p> : null}
                    {(r.text ?? []).map((p, i) => (
                      <p key={i} className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{p}</p>
                    ))}
                    {(r.body ?? []).map((p, i) => (
                      boldLead(p)
                        ? (
                          <div key={i} className="mt-2 flex flex-col gap-2">
                            <h3 className="font-subheading text-[22px] leading-[29px] font-semibold tracking-[-0.4px] text-forest">{boldLead(p)![1]}</h3>
                            <p className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{boldLead(p)![2]}</p>
                          </div>
                        )
                        : isRowLabel(p)
                        ? <p key={i} className="mt-2 inline-block self-start border-b-[3px] border-gold pb-1 font-subheading text-[26px] leading-[32px] font-semibold tracking-[-0.5px] text-forest lg:text-[32px] lg:leading-[38px]">{p.replace(/:$/, "")}</p>
                        : <p key={i} className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{p}</p>
                    ))}
                    {hasMedia && r.items && r.items.length > 0 ? (
                      r.itemsLayout === "boxes" ? (
                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {r.items.map((it, i, all) => (
                            <li key={i} className={`rounded-[12px] border border-tan/30 bg-cream/60 p-4 text-[15px] leading-[23px] text-body-text ${all.length % 2 === 1 && i === all.length - 1 ? "sm:col-span-2" : ""}`}>
                              {typeof it === "string" ? it : (<><strong className="font-semibold text-forest">{it.title}:</strong> {it.description}</>)}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className={`flex flex-col gap-3 ${r.itemsColumns === 2 ? "sm:grid sm:grid-cols-2 sm:gap-x-8" : ""}`}>{r.items.map(renderItem)}</ul>
                      )
                    ) : null}
                    {!stack
                      ? outro.map((p, i) => (
                          <p key={i} className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{p}</p>
                        ))
                      : null}
                    {r.link ? (
                      <a href={r.link.href} target="_blank" rel="noopener noreferrer" className="text-[15px] font-medium text-forest underline underline-offset-4 hover:text-tan">
                        {r.link.text}
                      </a>
                    ) : null}
                  </div>
                  {!hasMedia && r.items && r.items.length > 0 ? (
                    <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${stack && (r.items.length === 3 || r.items.length >= 5) ? "lg:grid-cols-3" : ""}`}>
                      {r.items.map((it, i) => {
                        const a = ACCENTS[i % ACCENTS.length];
                        const cnt = r.items!.length;
                        const threeCol = stack && (cnt === 3 || cnt >= 5);
                        const last = i === cnt - 1;
                        const twoSpan = cnt % 2 === 1 ? "sm:col-span-2" : "";
                        const threeSpan = cnt % 3 === 1 ? "lg:col-span-3" : cnt % 3 === 2 ? "lg:col-span-2" : "lg:col-span-1";
                        const span = last ? (threeCol ? `${twoSpan} ${threeSpan}` : twoSpan) : "";
                        return (
                          <li
                            key={i}
                            className={`flex items-start gap-3 rounded-[16px] border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${span}`}
                            style={{ background: a.tint, borderColor: a.line, borderLeft: `4px solid ${a.grad[0]}` }}
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-sm" style={{ background: accentGradient(a), color: a.ink }}>
                              <Icon name="check" className="h-[18px] w-[18px]" />
                            </span>
                            <span className="text-[15px] leading-[23px] text-body-text">
                              {typeof it === "string" ? it : (<><strong className="font-semibold text-forest">{it.title}:</strong> {it.description}</>)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                  {stack
                    ? outro.map((p, i) => (
                        <p key={i} className="text-[16px] leading-[27px] tracking-[-0.2px] text-body-text">{p}</p>
                      ))
                    : null}
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {extraAfterRows}

      {/* "Who is it for" panel, moved below the intro rows on pages with little text above it */}
      {cfg.whoAfterRows ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] pb-[56px] lg:pb-[72px] [&>div]:mt-0">{whoPanel}</div>
        </section>
      ) : null}

      {/* Technology showcase */}
      {tech ? (
        <section className={darkBg}>
          <div className="pointer-events-none absolute -right-[8%] -top-[20%] h-[460px] w-[460px] rounded-full bg-tan/15 blur-[110px]" />
          <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 py-[56px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-[72px]">
            <div className="flex flex-col gap-5">
              <span className="font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">{tech.eyebrow}</span>
              <h2 className="font-display text-[32px] leading-[38px] font-bold tracking-[-1px] text-cream uppercase lg:text-[42px] lg:leading-[48px]">
                {tech.heading.main} <span className="text-tan">{tech.heading.accent}</span>
              </h2>
              <p className="max-w-[620px] text-[16px] leading-[27px] text-white/85">{tech.description}</p>
              {tech.badge ? (
                <div className="relative h-[90px] w-[260px] overflow-hidden rounded-[10px]">
                  <Image src={tech.badge.src} alt={tech.badge.alt} fill sizes="260px" className="object-contain object-left" />
                </div>
              ) : null}
              <ul className="mt-2 grid grid-cols-2 gap-3">
                {tech.features.map((f, i) => (
                  <li key={f.label} className="flex items-center gap-3 rounded-[14px] border border-white/15 bg-white/[0.06] p-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ background: accentGradient(ACCENTS[i % ACCENTS.length]), color: ACCENTS[i % ACCENTS.length].ink }}>
                      <Icon name={icon(f.icon)} className="h-5 w-5" />
                    </span>
                    <span className="text-[14px] font-medium text-white">{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-tan/40 bg-white/5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <Image src={tech.image.src} alt={tech.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain" />
            </div>
          </div>
        </section>
      ) : null}

      {/* Comparison table */}
      {cmp ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <SectionBars>{cmp.title}</SectionBars>
            {cmp.intro ? <p className="mt-4 max-w-[760px] text-[16px] leading-[26px] text-body-text">{cmp.intro}</p> : null}
            {pairImages && cmp.image && adv?.image ? (
              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                <ZoomImage src={cmp.image.src} alt={cmp.image.alt} sizes="(min-width: 1024px) 720px, 100vw" />
                <ZoomImage src={adv.image.src} alt={adv.image.alt} sizes="(min-width: 1024px) 720px, 100vw" />
              </div>
            ) : null}
            <div className={`mt-8 grid grid-cols-1 gap-8 ${cmp.image && !pairImages ? "lg:grid-cols-[1.1fr_1fr] lg:items-start" : ""}`}>
              {cmp.image && !pairImages ? (
                <div className="mx-auto w-full" style={{ maxWidth: cmp.imageMaxWidth ?? 640 }}>
                  <ZoomImage src={cmp.image.src} alt={cmp.image.alt} sizes="(min-width: 1024px) 800px, 100vw" />
                </div>
              ) : null}
              <div className="overflow-x-auto rounded-[16px] border border-tan/30 bg-white shadow-sm">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="bg-forest text-cream">
                      <th className="px-5 py-3 font-subheading text-[13px] tracking-[1.5px] uppercase"> </th>
                      <th className="px-5 py-3 font-subheading text-[13px] tracking-[1.5px] uppercase">{cmp.columnLabels[0]}</th>
                      <th className="px-5 py-3 font-subheading text-[13px] tracking-[1.5px] text-tan uppercase">{cmp.columnLabels[1]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cmp.rows.map((r) => (
                      <tr key={r.feature} className="border-t border-black/8 align-top">
                        <th scope="row" className="w-[22%] px-5 py-4 font-subheading text-[14px] font-semibold text-forest">{r.feature}</th>
                        <td className="px-5 py-4 text-[14px] leading-[22px] text-body-text">{r.a}</td>
                        <td className="bg-tan/10 px-5 py-4 text-[14px] leading-[22px] text-body-text">{r.b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Premium features */}
      {prem ? (
        <section className={creamBg}>
          <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <span className="font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">{prem.eyebrow}</span>
            <h2 className="mt-2 font-display text-[30px] leading-[36px] font-bold tracking-[-1px] text-forest uppercase lg:text-[36px] lg:leading-[42px]">
              {prem.main} <span className="text-tan">{prem.accent}</span>
            </h2>
            {prem.subtitle ? <p className="mt-3 max-w-[760px] text-[16px] leading-[26px] text-body-text">{prem.subtitle}</p> : null}
            {prem.image ? (
              <div className="mx-auto mt-8 w-full" style={{ maxWidth: prem.imageMaxWidth ?? 1100 }}>
                <ZoomImage src={prem.image.src} alt={prem.image.alt} />
              </div>
            ) : null}
            <ul className={`mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 ${prem.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-6"}`}>
              {prem.items.map((it, i) => {
                const a = ACCENTS[i % ACCENTS.length];
                return (
                  <li key={it.title} className={`flex flex-col gap-3 rounded-[16px] border bg-white p-5 shadow-sm ${cs("lg", i, prem.items.length)}`} style={{ borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full" style={{ background: accentGradient(a), color: a.ink }}>
                      <Icon name={icon(it.icon)} className="h-5 w-5" />
                    </span>
                    <h3 className="font-subheading text-[16px] font-semibold text-forest">{it.title}</h3>
                    <p className="text-[15px] leading-[23px] text-body-text">{it.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Advantages */}
      {adv ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <SectionBars>{adv.title}</SectionBars>
            {adv.intro ? <p className="mt-4 max-w-[760px] text-[16px] leading-[26px] text-body-text">{adv.intro}</p> : null}
            <div className={advImage ? "mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,var(--adv-w))_1fr] lg:gap-10" : ""} style={advImage ? ({ "--adv-w": `${Math.min(adv.imageMaxWidth ?? 560, 760)}px` } as React.CSSProperties) : undefined}>
              {advImage ? (
                <div className="mx-auto w-full lg:self-center" style={{ maxWidth: Math.min(adv.imageMaxWidth ?? 900, 900) }}>
                  <ZoomImage src={advImage.src} alt={advImage.alt} sizes="(min-width: 1024px) 800px, 100vw" />
                </div>
              ) : null}
              <div className={advImage ? "grid grid-cols-1 auto-rows-fr gap-4 sm:grid-cols-2" : `mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 ${adv.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-6"}`}>
                {adv.items.map((it, i) => {
                  const a = ACCENTS[i % ACCENTS.length];
                  return (
                    <div key={it.title} className={`flex flex-col justify-center gap-2 rounded-[16px] border p-5 ${advImage ? (adv.items.length % 2 === 1 && i === adv.items.length - 1 ? "sm:col-span-2" : "") : cs("lg", i, adv.items.length)}`} style={{ background: a.tint, borderColor: a.line, borderLeft: `4px solid ${a.grad[0]}` }}>
                      <h3 className="font-subheading text-[16px] font-semibold text-forest">{it.title}</h3>
                      <p className="text-[15px] leading-[23px] text-body-text">{it.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Image and text sections */}
      {treatment.imageTextSections && treatment.imageTextSections.length > 0 ? (
        <section className="w-full px-5">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-12 py-[56px] lg:py-[72px]">
            {treatment.imageTextSections.map((s, i) => {
              const left = (s.imagePosition ?? (i % 2 === 0 ? "left" : "right")) === "left";
              return (
                <div key={s.heading} className={`grid grid-cols-1 gap-8 lg:items-stretch lg:gap-12 ${left ? "lg:grid-cols-[0.75fr_1.25fr]" : "lg:grid-cols-[1.25fr_0.75fr]"}`}>
                  <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-black/8 shadow-md lg:aspect-auto lg:min-h-[240px] ${left ? "lg:order-1" : "lg:order-2"}`}>
                    <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className={`flex flex-col justify-center gap-4 ${left ? "lg:order-2" : "lg:order-1"}`}>
                    <h2 className="font-subheading text-[24px] leading-[30px] font-semibold tracking-[-0.6px] text-forest uppercase lg:text-[28px] lg:leading-[34px]">{s.heading}</h2>
                    {s.body.map((p, j) => (
                      <p key={j} className="text-[16px] leading-[27px] text-body-text">{p}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* How it works and diagrams (existing) */}
      {hiw ? (
        <section className={creamBg}>
          <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <h2 className="text-center font-subheading text-[26px] leading-[32px] font-medium tracking-[-1px] text-forest uppercase lg:text-[32px] lg:leading-[38px]">{hiw.title}</h2>
            <p className="mx-auto mt-3 max-w-[720px] text-center text-[15px] leading-[24px] text-body-text">{hiw.intro}</p>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {hiw.steps.map((step, i) => {
                const a = ACCENTS[i % ACCENTS.length];
                return (
                  <div key={step.title} className="flex flex-col items-center gap-4 rounded-[16px] border bg-white p-7 text-center shadow-sm" style={{ borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-tan/12">
                      <Image src={step.icon} alt={step.title} width={40} height={40} className="h-10 w-10 object-contain" />
                    </div>
                    <h3 className="font-subheading text-[14px] font-semibold tracking-[1px] text-forest uppercase">{step.title}</h3>
                    <p className="text-[14px] leading-[22px] text-body-text">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}
      {treatment.processDiagrams && treatment.processDiagrams.length > 0 ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] py-[24px]">
            <ProcessDiagrams diagrams={treatment.processDiagrams} isRow={treatment.processDiagramsRow} dark={treatment.processDiagramsDark} howItWorks={false} />
          </div>
        </section>
      ) : null}
      {treatment.diagramImage ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[900px] py-[40px]">
            <ZoomImage src={treatment.diagramImage.src} alt={treatment.diagramImage.alt} />
          </div>
        </section>
      ) : null}

      {/* Key benefits: all the existing points */}
      {benefits.length > 0 ? (
      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <SectionBars>{t("keyBenefits")}</SectionBars>
          <ul className={`mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 ${benefits.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-6"}`}>
            {benefits.map((b, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <li key={b} className={`flex items-start gap-4 rounded-[16px] border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${cs("lg", i, benefits.length)}`} style={{ background: a.tint, borderColor: a.line, borderLeft: `4px solid ${a.grad[0]}` }}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm" style={{ background: accentGradient(a), color: a.ink }}>
                    <Icon name={(["sparkle", "layers", "drop", "check", "shield", "face", "target"] as IconName[])[i % 7]} className="h-5 w-5" />
                  </span>
                  <span className="text-[15px] leading-[24px] text-body-text">{b}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      ) : null}

      {/* The existing treatment areas list, kept word for word */}
      {treatment.treatmentAreas && treatment.treatmentAreas.length > 0 && !treatment.hideTreatmentAreasCard ? (
        <section className={creamBg}>
          <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            {treatment.treatmentAreasHeading ? (
              <div className="max-w-[760px]">
                <h2 className="font-display text-[30px] leading-[36px] font-bold tracking-[-1px] text-forest uppercase lg:text-[36px] lg:leading-[42px]">
                  {treatment.treatmentAreasHeading.main} <span className="text-tan">{treatment.treatmentAreasHeading.accent}</span>
                </h2>
                <p className="mt-3 text-[16px] leading-[26px] text-body-text">{treatment.treatmentAreasHeading.subtitle}</p>
              </div>
            ) : (
              <div className="max-w-[760px]">
                {iconVariant ? <span className="font-nav text-[11px] font-semibold tracking-[2px] text-tan uppercase">{t("treatmentAreas")}</span> : null}
                <SectionBars>{t("whatAreas")}</SectionBars>
                {iconVariant ? (
                  <p className="mt-3 text-[15px] leading-[24px] text-body-text">
                    {title} {t("treatmentAreasDesc")}
                  </p>
                ) : null}
              </div>
            )}
            <div className={`mt-8 grid grid-cols-1 gap-8 ${treatment.treatmentAreasImage ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}>
              <div className="flex flex-col gap-4">
              {headingVariant ? (
                <>
                  <span className="font-nav text-[11px] font-semibold tracking-[2px] text-tan uppercase">Treatment Areas</span>
                  <h3 className="font-subheading text-[19px] leading-[24px] font-semibold text-forest">Where {title} Can Be Used</h3>
                </>
              ) : null}
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {treatment.treatmentAreas.map((area, i) => {
                  const a = ACCENTS[i % ACCENTS.length];
                  const ic = treatment.treatmentAreaIcons?.[area];
                  return (
                    <li key={area} className="flex items-center gap-3 rounded-[14px] border bg-white p-3.5 shadow-sm" style={{ borderColor: a.line }}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ background: accentGradient(a), color: a.ink }}>
                        <Icon name={icon(ic ?? "sparkle")} className="h-5 w-5" />
                      </span>
                      <span className="text-[15px] leading-[22px] text-body-text">{area}</span>
                    </li>
                  );
                })}
              </ul>
              </div>
              {treatment.treatmentAreasImage ? (
                <div className="relative min-h-[300px] w-full overflow-hidden rounded-[16px] border border-black/8 shadow-md">
                  <Image src={treatment.treatmentAreasImage.src} alt={treatment.treatmentAreasImage.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
              ) : null}
            </div>
            {treatment.trustBadges && treatment.trustBadges.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-3">
                {treatment.trustBadges.map((b) => (
                  <li key={b.label} className="inline-flex items-center gap-2 rounded-full border border-tan/40 bg-white px-4 py-2 text-[14px] text-body-text">
                    <Icon name={icon(b.icon)} className="h-4 w-4 text-tan" />
                    {b.label}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* New: the areas we treat, with a card each */}
      {cfg.areas ? (
      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <div className="max-w-[760px]">
            <SectionBars>{cfg.areas.title}</SectionBars>
            <p className="mt-4 text-[16px] leading-[26px] text-body-text">
              {cfg.areas.intro}
              {SHOW_DRAFT_MARKERS ? (
                <>
                  {" "}
                  <Confirm note={cfg.areas.introConfirm ?? "Sofia to check the wording in these cards"} />
                </>
              ) : null}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-6">
            {cfg.areas.cards.map((c, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <div key={c.title} className={`flex flex-col gap-4 rounded-[18px] border bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${cs("xl", i, cfg.areas?.cards.length ?? 0)}`} style={{ borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-sm" style={{ background: accentGradient(a), color: a.ink }}>
                      <Icon name={c.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="font-subheading text-[14px] font-bold tracking-[1.2px] uppercase" style={{ color: a.text }}>{c.title}</h3>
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
                    {c.prices && c.prices.length > 0 ? (
                      c.prices.map((pr) => (
                        <span key={pr.label} className="block">
                          {pr.label} <strong className="font-subheading text-[16px] font-semibold text-forest">{pr.price}</strong>
                        </span>
                      ))
                    ) : c.price ? (
                      <>
                        {(c.priceLabel ?? "From") === "From" && /^From|–/.test(c.price) ? null : <>{c.priceLabel ?? "From"} </>}<strong className="font-subheading text-[16px] font-semibold text-forest">{c.price}</strong>
                      </>
                    ) : c.noPrice ? null : (
                      "Price confirmed at your consultation"
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      ) : null}

      {/* An extra topic section: heading, intro, a card each and an optional note */}
      {cfg.topic ? (
      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <div className="max-w-[760px]">
            <SectionBars>{cfg.topic.title}</SectionBars>
            <p className="mt-4 text-[16px] leading-[26px] text-body-text">
              {cfg.topic.intro}
              {SHOW_DRAFT_MARKERS ? (
                <>
                  {" "}
                  <Confirm note={cfg.topic.introConfirm ?? "Sofia to check the wording in this section"} />
                </>
              ) : null}
            </p>
          </div>
          <TopicScroll cards={cfg.topic.cards} />
          {cfg.topic.reports ? (
            <p className="mt-6 text-[16px] leading-[26px] text-body-text">{cfg.topic.reports}</p>
          ) : null}
          {cfg.topic.note ? (
            <p className="mt-4 rounded-[14px] border border-tan/40 bg-cream px-5 py-4 text-[15px] leading-[24px] text-body-text">{cfg.topic.note}</p>
          ) : null}
          {cfg.topic.nextStep ? (
            <div className="mt-4 flex items-start gap-4 rounded-[14px] border border-forest/15 bg-white px-5 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                <Icon name="check" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-subheading text-[14px] font-bold tracking-[1.2px] text-forest uppercase">{cfg.topic.nextStep.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-body-text"><strong className="font-semibold text-forest">{cfg.topic.nextStep.lead}</strong> {cfg.topic.nextStep.text}</p>
              </div>
            </div>
          ) : null}
        </div>
      </section>
      ) : null}

      {/* Gallery */}
      {galleryImages.length > 0 && cfg.gallery ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] py-[70px] lg:py-[90px]">
            <p className="text-center font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">{t("galleryTitle")}</p>
            <h2 className="mt-2 text-center font-subheading text-[26px] leading-[32px] font-medium tracking-[-1px] text-forest uppercase lg:text-[32px] lg:leading-[38px]">{cfg.gallery.heading}</h2>
            <p className="mx-auto mt-3 max-w-[560px] text-center text-[15px] leading-[24px] text-body-text">Real before &amp; after results from patients treated at YourHealthFirst Clinic.</p>
            <p className="mx-auto mt-2 max-w-[640px] text-center text-[14px] leading-[22px] text-body-text/80">{cfg.gallery.note}</p>
            <div className={`mx-auto mt-10 grid grid-cols-1 gap-5 ${galleryImages.length === 1 ? "max-w-[430px]" : galleryImages.length === 2 ? "max-w-[880px] sm:grid-cols-2" : galleryImages.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
              {galleryImages.map((g) => (
                <div key={g.src} className="group relative overflow-hidden rounded-[12px] bg-[#16100a] shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-square w-full">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                </div>
              ))}
              {/* With five pictures, a sixth tile completes the second row and carries the gallery link */}
              {galleryImages.length === 5 ? (
                <Link href={`/gallery?treatment=${slug}`} className="group flex min-h-[220px] flex-col items-center justify-center gap-5 rounded-[12px] bg-[#16100a] p-8 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">{t("galleryTitle")}</span>
                  <span className="font-subheading text-[24px] leading-[32px] font-medium tracking-[-0.5px] text-cream uppercase">See more real results</span>
                  <span className="inline-flex h-12 items-center justify-center rounded-[8px] bg-[#a8896a] px-7 font-nav text-[14px] font-semibold tracking-[-0.3px] text-cream transition-opacity group-hover:opacity-90">
                    {t("viewGalleryCta")}
                  </span>
                </Link>
              ) : null}
            </div>
            <div className={galleryImages.length === 5 ? "hidden" : "mt-8 text-center"}>
              <Link href={`/gallery?treatment=${slug}`} className="inline-flex h-12 items-center justify-center rounded-[8px] bg-[#a8896a] px-7 font-nav text-[14px] font-semibold tracking-[-0.3px] text-cream transition-opacity hover:opacity-90">
                {t("viewGalleryCta")}
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* What to expect: a timeline */}
      {cfg.moments ? (
        <section className={darkBg}>
          <Image src="/images/treatments/anti-wrinkles/linen-texture.jpg" alt="" fill sizes="100vw" className="object-cover opacity-[0.14]" />
          <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <SectionBars light>{cfg.moments.title}</SectionBars>
            {cfg.moments.intro ? <p className="mt-4 max-w-[640px] text-[16px] leading-[26px] text-white/80">{cfg.moments.intro}</p> : null}
            <ol className={`relative mt-10 grid grid-cols-1 gap-x-6 gap-y-8 ${cfg.moments.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-6"}`}>
              <span className="pointer-events-none absolute left-[22px] top-3 bottom-3 w-px bg-white/20 lg:left-6 lg:right-6 lg:top-[22px] lg:bottom-auto lg:h-px lg:w-auto" />
              {cfg.moments.items.map((m, i) => {
                const a = ACCENTS[i % ACCENTS.length];
                return (
                  <li key={m.when} className="relative flex gap-4 lg:flex-col lg:gap-4">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-md" style={{ background: accentGradient(a), color: a.ink }}>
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
      ) : null}

      {/* Before and aftercare: the existing instructions, kept word for word */}
      {care ? (
        <section className={creamBg}>
          <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <div className={`grid grid-cols-1 gap-x-14 gap-y-4 ${care.intro ? "lg:grid-cols-[1fr_1fr] lg:items-end" : ""}`}>
              <div>
                <p className="mb-4 w-fit rounded-full border border-forest/40 px-4 py-2 font-nav text-[12px] font-semibold tracking-[3px] text-forest uppercase">Important</p>
                <SectionBars>{care.title}</SectionBars>
              </div>
              {care.intro ? <p className="border-tan/60 text-[17px] leading-[28px] text-body-text lg:border-l-4 lg:pl-7">{care.intro}</p> : null}
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-6 xl:items-stretch">
              {care.groups.map((g, gi) => {
                const a = ACCENTS[gi % ACCENTS.length];
                return (
                  <div key={g.heading} className={`flex flex-col gap-4 rounded-[20px] border p-6 lg:p-7 ${g.warning ? "border-2 bg-[#fdecea]" : "bg-white shadow-md"} ${cs("xl", gi, care.groups.length)}`} style={g.warning ? { borderColor: "#c0392b" } : { borderColor: a.line, borderTop: `5px solid ${a.grad[0]}` }}>
                    <h3 className="font-subheading text-[15px] font-bold tracking-[1.4px] uppercase" style={{ color: g.warning ? "#9b2620" : a.text }}>{g.heading}</h3>
                    {/* rows share the card height, so both cards end level with no empty block under the shorter one */}
                    <ul className="flex flex-1 flex-col gap-2.5">
                      {g.points.map((p) => (
                        <li key={p} className="flex flex-1 items-center gap-3 rounded-[12px] px-4 py-3 text-[15px] leading-[23px] text-body-text" style={{ background: g.warning ? "rgba(192,57,43,0.08)" : a.tint }}>
                          <span className="h-[8px] w-[8px] shrink-0 rounded-full" style={{ background: g.warning ? "#c0392b" : a.grad[0] }} />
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

      {/* Who should not have the treatment: the existing list */}
      {contra ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <div className={`grid grid-cols-1 gap-8 ${contra.image ? "lg:grid-cols-[1.2fr_0.8fr]" : ""}`}>
              <div className="rounded-[18px] border-2 bg-[#fdecea] p-7" style={{ borderColor: "#c0392b" }}>
                <span className="font-nav text-[11px] font-semibold tracking-[2px] text-[#9b2620] uppercase">{t("importantInformation")}</span>
                <h2 className="mt-2 font-subheading text-[22px] leading-[28px] font-semibold text-[#9b2620]">{contra.title}</h2>
                <p className="mt-3 text-[15px] leading-[24px] text-body-text">{t("contraindicationsNotice")}</p>
                <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                  {contra.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-[15px] leading-[23px] text-body-text">
                      <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#c0392b]" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-2 rounded-[14px] border border-tan/30 bg-white/80 p-5">
                  <h3 className="font-subheading text-[16px] font-semibold text-forest">{t("notSureSuitable")}</h3>
                  <p className="text-[14px] leading-[22px] text-body-text">{t("notSureSuitableDesc")}</p>
                  <Link href="/contact-us" className="mt-1 inline-flex h-11 w-fit items-center rounded-[8px] bg-tan px-5 font-nav text-[13px] font-semibold tracking-[0.3px] text-forest uppercase transition-opacity hover:opacity-90">
                    {t("bookConsultation")}
                  </Link>
                </div>
              </div>
              {contra.image ? (
                <div className="relative w-full overflow-hidden rounded-[16px] border border-black/8 shadow-md" style={{ aspectRatio: contra.imageAspect ?? "16/9", maxWidth: contra.imageMaxWidth }}>
                  <Image src={contra.image.src} alt={contra.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* Prices */}
      <section id="prices" className="relative w-full overflow-hidden bg-[linear-gradient(135deg,#f1e2c8_0%,#e3cba2_100%)] px-5">
        <div className="pointer-events-none absolute -right-[8%] -top-[20%] h-[460px] w-[460px] rounded-full bg-white/40 blur-[110px]" />
        <div className="relative mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionBars>{cfg.prices.title}</SectionBars>
            <p className="inline-flex w-fit items-center gap-3 rounded-full border border-tan/50 bg-white/70 px-5 py-3 text-[14px] leading-[20px] text-body-text">
              <Icon name="chat" className="h-4 w-4 shrink-0 text-tan" />
              <span>
                Consultation <strong className="font-semibold text-forest">{consultationPrice}</strong>
                {consultationNote ? `. ${consultationNote}.` : "."}
              </span>
            </p>
          </div>
          <p className="mt-5 max-w-[680px] text-[15px] leading-[24px] text-body-text">{cfg.prices.intro}</p>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-6">
            {cfg.prices.cards.map((g, gi) => {
              const a = ACCENTS[g.accent % ACCENTS.length];
              return (
                <div key={g.title} className={`flex flex-col gap-4 rounded-[18px] border bg-white p-6 shadow-md ${cs("xl", gi, cfg.prices.cards.length)}`} style={{ borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ background: accentGradient(a), color: a.ink }}>
                      <Icon name={g.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-subheading text-[14px] font-bold tracking-[1.2px] uppercase" style={{ color: a.text }}>{g.title}</h3>
                  </div>
                  <ul className="flex flex-col">
                    {g.rows.map((r) => (
                      <li key={r.l} className="flex items-baseline justify-between gap-4 border-b border-black/8 py-2.5 last:border-b-0">
                        <span className="text-[15px] leading-[22px] text-body-text">{r.l}</span>
                        <span className="shrink-0 text-right font-subheading text-[16px] font-semibold text-forest">{r.p}</span>
                      </li>
                    ))}
                  </ul>
                  {g.note ? <p className="text-[13px] leading-[20px] text-body-text">{g.note}</p> : null}
                  {g.confirm && SHOW_DRAFT_MARKERS ? (
                    <p className="text-[13px] leading-[20px]">
                      <Confirm note={`Sofia: ${g.confirm}`} />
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
              <p className="max-w-[640px] text-[14px] leading-[22px] text-white/80">{cfg.prices.consultationText}</p>
            </div>
            <a href={EMAIL_HREF} className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-tan px-6 font-nav text-[14px] font-semibold tracking-[-0.3px] text-forest transition-opacity hover:opacity-90">
              <Icon name="mail" className="h-4 w-4" />
              Email to book
            </a>
          </div>
          <p className="mt-6 text-[14px] leading-[22px] text-body-text">
            {cfg.prices.footnote}
            {SHOW_DRAFT_MARKERS && cfg.prices.footnoteConfirm ? (
              <>
                {" "}
                <Confirm note={`Sofia: ${cfg.prices.footnoteConfirm}`} />
              </>
            ) : null}{" "}
            See our full{" "}
            <Link href="/price-list" className="font-medium text-forest underline underline-offset-4 hover:text-tan">
              price list
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Compare with neighbouring treatments (new) */}
      {cfg.compare ? (
        <section className="w-full px-5">
          <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
            <div className="max-w-[760px]">
              <SectionBars>{cfg.compare.title}</SectionBars>
              <p className="mt-4 text-[16px] leading-[26px] text-body-text">
                {cfg.compare.intro}
                {SHOW_DRAFT_MARKERS ? (
                  <>
                    {" "}
                    <Confirm note={cfg.compare.introConfirm ?? "Sofia to check this comparison"} />
                  </>
                ) : null}
              </p>
            </div>
            <div className={`mt-8 grid grid-cols-1 gap-5 ${cfg.compare.cards.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
              {cfg.compare.cards.map((c, i) => {
                const a = ACCENTS[(i + 1) % ACCENTS.length];
                return (
                  <div key={c.name} className={`flex flex-col gap-4 rounded-[18px] border p-6 shadow-sm ${c.lead ? "bg-forest text-white" : "bg-white"}`} style={c.lead ? { borderColor: "rgba(255,190,2,0.4)" } : { borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}>
                    <h3 className={`font-subheading text-[18px] font-semibold ${c.lead ? "text-tan" : "text-forest"}`}>{c.name}</h3>
                    <dl className="flex flex-col gap-3">
                      {c.rows.map((r) => (
                        <div key={r.k} className={`border-t pt-3 ${c.lead ? "border-white/15" : "border-black/10"}`}>
                          <dt className={`text-[12px] font-semibold tracking-[1.5px] uppercase ${c.lead ? "text-tan" : "text-body-text/60"}`}>{r.k}</dt>
                          <dd className={`mt-1 text-[15px] leading-[23px] ${c.lead ? "text-white/85" : "text-body-text"}`}>{r.v}</dd>
                        </div>
                      ))}
                    </dl>
                    {c.href ? (
                      <Link href={c.href} className="mt-auto text-[14px] font-medium text-forest underline underline-offset-4 hover:text-tan">
                        {c.linkLabel ?? `Read about ${c.name.toLowerCase()}`}
                      </Link>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {extra}

      {/* How treatment works (new) */}
      <TreatmentSteps title={cfg.steps.title} steps={cfg.steps.items} note={<>{cfg.steps.note}</>} bookHref={EMAIL_HREF} bookLabel="Email to book" />

      {/* Our approach and your practitioner (new) */}
      <section className={darkBg}>
        <Image src="/images/treatments/anti-wrinkles/linen-texture.jpg" alt="" fill sizes="100vw" className="object-cover opacity-[0.16]" />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 py-[56px] lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-[72px]">
          <div className="flex flex-col gap-5">
            <span className="font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">Our approach</span>
            <blockquote className="font-serif text-[26px] leading-[36px] text-cream italic lg:text-[32px] lg:leading-[44px]">{cfg.approach}</blockquote>
            <p className="text-[14px] text-white/60">YourHealthFirst Clinic, Harley Street</p>
          </div>
          <div className="flex items-center gap-5 rounded-[20px] border border-white/15 bg-white/[0.06] p-5">
            <div className="relative h-[110px] w-[110px] shrink-0 overflow-hidden rounded-full border-2 border-tan/60">
              <Image src="/images/hero-portrait.jpg" alt={cfg.hideName ? "Your practitioner at YourHealthFirst Clinic" : "Sofia Bouzian"} fill sizes="110px" className="object-cover object-top" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-subheading text-[13px] font-semibold tracking-[2px] text-tan uppercase">Your practitioner</h3>
              {cfg.hideName ? null : <p className="font-subheading text-[16px] font-semibold text-cream">Sofia Bouzian</p>}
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
          {faqsEyebrow ? <p className="mb-2 text-center font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">{faqsEyebrow}</p> : null}
          <h2 className="text-center font-subheading text-[26px] leading-[32px] font-medium tracking-[-1px] text-forest uppercase lg:text-[32px] lg:leading-[38px]">{t("faqsTitle")}</h2>
          <p className="mx-auto mt-3 max-w-[520px] text-center text-[15px] leading-[24px] text-body-text">Everything you need to know about {title.toLowerCase()} at YourHealthFirst Clinic.</p>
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
            <p className="max-w-[620px] text-[16px] leading-[26px] text-white/75">London W1G 0EB, in the Harley Street medical district. A few minutes&apos; walk from Oxford Circus and Bond Street stations.</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { href: EMAIL_HREF, icon: "mail" as IconName, label: "Email (preferred)", value: "info@yourhealthfirst.uk", a: ACCENTS[0], ext: false },
                { href: PHONE_TEL, icon: "phone" as IconName, label: "Call", value: "0207 225 3582", a: ACCENTS[1], ext: false },
                { href: WHATSAPP_URL, icon: "chat" as IconName, label: "WhatsApp", value: "07818 474041", a: ACCENTS[5], ext: true },
                { href: DIRECTIONS_URL, icon: "pin" as IconName, label: "Directions", value: "Open in Maps", a: ACCENTS[2], ext: true },
              ].map((c) => (
                <a key={c.label} href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-3 rounded-[16px] border border-white/15 bg-white/[0.06] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.12]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-md transition-transform duration-300 group-hover:scale-110" style={{ background: accentGradient(c.a), color: c.a.ink }}>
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
              <Link href="/price-list" className="text-[14px] text-tan underline-offset-4 hover:underline">{t("checkPriceList")}</Link>
              {priceFrom ? <p className="text-[14px] text-white/80">{priceFrom}</p> : null}
            </div>
            <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
              <h3 className="font-subheading text-[14px] font-semibold tracking-[2px] text-tan uppercase">{t("getAppointment")}</h3>
              <p className="text-[14px] leading-[22px] text-white/80">{contact ? contact.phone : "By phone: 0207 225 3582 / 078 1847 4041"}<br />{contact ? contact.email : "By email: info@yourhealthfirst.uk"}</p>
            </div>
            <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
              <h3 className="font-subheading text-[14px] font-semibold tracking-[2px] text-tan uppercase">{t("openingHours")}</h3>
              <p className="text-[14px] leading-[22px] text-white/80">{contact ? contact.weekdays : t("openingWeekdays")}<br />{contact ? contact.saturday : t("openingSaturday")}<br />{contact ? contact.sunday : t("openingSunday")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related treatments */}
      {related.length > 0 && (
        <section className="w-full bg-cream px-5">
          <div className="mx-auto max-w-[1400px] py-[70px] lg:py-[80px]">
            <h2 className="font-subheading text-[28px] leading-[34px] font-medium tracking-[-1.2px] text-forest uppercase">{t("relatedTreatments")}</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => {
                const a = ACCENTS[(i + 1) % ACCENTS.length];
                return (
                  <Link key={r.slug} href={`/treatments/${r.slug}`} className="group flex flex-col gap-3 rounded-[16px] border bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md" style={{ borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}>
                    <p className="font-subheading text-[14px] font-semibold tracking-[-0.5px] text-forest uppercase">{r.title}</p>
                    <p className="line-clamp-3 text-[14px] leading-[22px] text-body-text">{r.intro}</p>
                    <span className="font-nav text-[13px] font-semibold tracking-[0.5px] text-tan uppercase transition-opacity group-hover:opacity-70">{t("learnMore")}</span>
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
            <div className={draftBoxes}>
              <p className="font-nav text-[12px] font-semibold tracking-[3px] text-[#8a6200] uppercase">For Sofia only. Removed before this page goes live</p>
              <h2 className="mt-2 font-display text-[26px] leading-[32px] font-bold tracking-[-0.5px] text-forest">Why this page should work better in Google</h2>
              <p className="mt-4 text-[15px] leading-[24px] text-body-text">{cfg.sofia.stats} The new page keeps every word of the current page and adds what people look for before they book.</p>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-subheading text-[13px] font-semibold tracking-[2px] text-[#8a6200] uppercase">What it is written to be found for</h3>
                  <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-[14px] leading-[22px] text-body-text">{cfg.sofia.found.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div>
                  <h3 className="font-subheading text-[13px] font-semibold tracking-[2px] text-[#8a6200] uppercase">What is better than the current page</h3>
                  <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-[14px] leading-[22px] text-body-text">
                    {cfg.sofia.better.map((x) => <li key={x}>{x}</li>)}
                    <li>{allFaqs.length} questions answered and set up so Google can show them directly</li>
                    <li>All of your own words are still there</li>
                  </ul>
                </div>
              </div>
              <p className="mt-6 text-[14px] leading-[22px] text-body-text">
                <strong className="font-semibold text-forest">What we cannot promise:</strong> a ranking. Google decides that, and London is a competitive market. We are not changing the page title or description yet. After the page is live we will check Google Search Console after 4 to 6 weeks and show you what changed. Please read the page again and tell us anything that is wrong, especially the wording in yellow.
              </p>
            </div>
            <div className={draftBoxes}>
              <p className="font-nav text-[12px] font-semibold tracking-[3px] text-[#8a6200] uppercase">For Sofia only. Removed before this page goes live</p>
              <h2 className="mt-2 font-display text-[26px] leading-[32px] font-bold tracking-[-0.5px] text-forest">Please confirm these before we publish</h2>
              <ol className="mt-6 flex flex-col gap-3">
                {[
                  ...cfg.sofia.questions,
                  `The consultation is shown as ${consultationPrice}${consultationNote ? `, ${consultationNote.charAt(0).toLowerCase()}${consultationNote.slice(1)}` : ""}, as on your price list. Is this right for this treatment?`,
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
