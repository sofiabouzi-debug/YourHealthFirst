import type { ReactNode } from "react";
import type { TreatmentFaq } from "@/data/treatments";
import type { IconName } from "../phlebotomy/icons";
import type { TreatmentStep } from "../antiwrinkle/TreatmentSteps";

export type { TreatmentStep };

export type AreaCard = {
  icon: IconName;
  title: string;
  text: string;
  /** Price line, for example "From £350". Leave out when the price is confirmed at consultation. */
  price?: string;
  /** Wording shown in front of the price, default "From" */
  priceLabel?: string;
  /** Several prices, one per line, used instead of price when a card has more than one */
  prices?: { label: string; price: string }[];
  /** A question for Sofia, shown in yellow on the draft */
  confirm?: string;
  /** Show no price line on this card (for example an injection site, where there is no price) */
  noPrice?: boolean;
};

export type PriceCard = {
  title: string;
  icon: IconName;
  accent: number;
  rows: { l: string; p: string }[];
  confirm?: string;
  note?: string;
};

export type Moment = { when: string; text: string; icon: IconName; confirm?: string };

export type CompareCard = {
  name: string;
  lead?: boolean;
  href?: string;
  linkLabel?: string;
  rows: { k: string; v: string }[];
};

export type NewPageConfig = {
  /** "draft" shows the draft markers and Sofia boxes and is hidden on the live site. "live" shows the clean page. */
  status: "draft" | "live";
  /** Overrides the "From" price shown in the price call-out, when the content editor holds an older figure */
  priceFrom?: string;
  /** Used in the subject of the booking email */
  emailSubject: string;
  /** Appended to the page title in the H1, default " in London" */
  h1Suffix?: string;
  /** Show the practitioner card without the practitioner's name */
  hideName?: boolean;
  facts: { label: string; value: string; sub?: string; icon: IconName }[];
  /** Optional picture for the "Who is it for" panel */
  whoImage?: { src: string; alt: string };
  /** Show the "Who is it for" panel below the intro rows instead of above them */
  whoAfterRows?: boolean;
  /** Show neighbouring text-only intro rows as cards side by side, so there are no empty areas */
  pairTextRows?: boolean;
  /** Optional portrait video shown beside a short text block, after the "Who is it for" panel */
  video?: { src: string; poster: string; label: string; heading: string; paragraphs: string[]; bullets: string[]; closing?: string };
  /** A button inside each of the existing picture cards, matched by card title, leading to that item's own page */
  featureLinks?: Record<string, string>;
  /** Headings shown on the picture cards in place of their titles */
  featureTitles?: Record<string, string>;
  /** Words added to the end of the existing subheading under the page title */
  taglineExtra?: string;
  /** Small price list in the sidebar */
  sidebar: { title: string; rows: { label: string; value: string }[] };
  /** Extra bullet points added under the existing Suitable For list */
  whoForExtra: string[];
  /** The cards for the areas we treat. Leave out for a page where "areas" does not apply (for example an injection). */
  areas?: { title: string; intro: string; introConfirm?: string; cards: AreaCard[] };
  /** An extra topic section after the areas: a heading, an intro, a card each, and an optional note strip */
  topic?: { title: string; intro: string; introConfirm?: string; cards: { icon: IconName; title: string; text: string }[]; reports?: string; note?: string; nextStep?: { title: string; lead: string; text: string } };
  /** Show the "Who is it for" panel inside the text column, beside the sidebar, so a page with little text has no empty area */
  whoInColumn?: boolean;
  gallery?: { heading: string; note: string; pick?: number[] };
  moments?: { title: string; intro: string; items: Moment[] };
  prices: {
    title: string;
    intro: string;
    cards: PriceCard[];
    footnote: string;
    footnoteConfirm?: string;
    consultationText: string;
  };
  /** A "who is it not suitable for" panel, shown straight after the "Who is it for" panel */
  notSuitable?: {
    title: string;
    intro: string;
    groups: { title: string; items: { k: string; v: string }[] }[];
    confirm?: string;
  };
  /** A comparison block with a picture, placed straight after the intro row whose heading matches afterRow */
  typeCompare?: {
    afterRow: string;
    eyebrow: string;
    title: string;
    intro: string;
    image?: { src: string; alt: string; caption: string };
    cards: CompareCard[];
    warning?: string;
    noteConfirm?: string;
  };
  compare?: { title: string; intro: string; introConfirm?: string; cards: CompareCard[] };
  steps: { title: string; items: TreatmentStep[]; note: string };
  approach: string;
  extraFaqs: TreatmentFaq[];
  /** Questions (exact text) to leave out of the FAQ list, whatever its source, because the clinic says the answer is wrong */
  hideFaqs?: string[];
  /** Replaces the answer of a legacy FAQ (matched by its exact question), whatever its source, where the clinic says the text is wrong */
  faqAnswerOverrides?: Record<string, string>;
  sofia: { stats: string; found: string[]; better: string[]; questions: string[] };
};

export type TreatmentLike = import("@/data/treatments").TreatmentDetail;

export type TemplateProps = {
  locale: string;
  docId: string;
  slug: string;
  treatment: TreatmentLike;
  title: string;
  tagline?: string;
  intro: string;
  body: string[];
  benefits: string[];
  suitableFor: string[];
  faqs: TreatmentFaq[];
  priceFrom?: string;
  category: string;
  related: { slug: string; title: string; intro: string }[];
  sanitySettings: Record<string, unknown> | null;
  cfg: NewPageConfig;
  /** Anything extra a page needs to render after the comparison, kept out of the shared template */
  extra?: ReactNode;
  /** Extra sections placed straight after the existing intro rows */
  extraAfterRows?: ReactNode;
  /** Replaces the intro and body text in the main column, for pages whose text is built elsewhere */
  lead?: ReactNode;
  /** Small label above the FAQ heading */
  faqsEyebrow?: string;
  /** The page's own opening hours and contact lines, when they differ from the site default */
  contact?: { weekdays: string; saturday: string; sunday: string; phone: string; email: string };
};
