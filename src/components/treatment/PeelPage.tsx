import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon, type IconName } from "../phlebotomy/icons";
import { ACCENTS, accentGradient } from "../phlebotomy/accents";
import { consultationLine } from "./configs/util";
import { coursePrice, peelHref, peels, type Peel } from "./configs/peels";

// Built from the same blocks as the other treatment pages: brown-gold hero, white key facts card,
// cream sections and tan buttons.

const WHATSAPP_URL = "https://wa.me/447818474041";
const PHONE_TEL = "tel:+442072253582";

const primaryBtn =
  "inline-flex h-14 items-center gap-3 rounded-[10px] bg-tan px-7 font-nav text-[14px] font-semibold tracking-[0.5px] text-forest uppercase transition-opacity hover:opacity-90";
const ghostBtn =
  "inline-flex h-14 items-center gap-3 rounded-[10px] border border-white/35 px-7 font-nav text-[14px] font-semibold tracking-[0.5px] text-white uppercase transition-colors hover:border-tan hover:text-tan";
const goldBand = "bg-[linear-gradient(90deg,#7a6248_0%,#b49b7d_50%,#7a6248_100%)]";
const creamBg = "relative w-full overflow-hidden bg-[linear-gradient(135deg,#faf4ea_0%,#f0e0c8_100%)] px-5";

/** Gold from the site palette */
const GOLD = ACCENTS[1];

function SectionBars({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="h-[3px] w-12 rounded-full bg-tan" />
      <h2 className={`font-display text-[30px] font-bold leading-[36px] tracking-[-1px] uppercase lg:text-[36px] lg:leading-[42px] ${light ? "text-cream" : "text-forest"}`}>
        {children}
      </h2>
    </div>
  );
}

/** A heading followed by ordinary paragraphs */
function TextBlock({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <div>
      <SectionBars>{title}</SectionBars>
      {paragraphs.map((para) => (
        <p key={para} className="mt-4 text-[17px] leading-[29px] text-body-text">
          {para}
        </p>
      ))}
    </div>
  );
}

type Props = {
  peel: Peel;
  /** The description already used on the Chemical Peels page */
  description: string;
  notSuitable: string[];
  draft: boolean;
  sanitySettings: React.ComponentProps<typeof Header>["sanitySettings"];
};

export default function PeelPage({ peel, description, notSuitable, draft, sanitySettings }: Props) {
  const { light } = peel;
  const emailHref = `mailto:info@yourhealthfirst.uk?subject=${encodeURIComponent(`${peel.heading} enquiry`)}`;

  const facts: { label: string; value: string; icon: IconName }[] = [
    { label: "One treatment", value: peel.price, icon: "target" },
    { label: "4 treatments, any peel", value: coursePrice, icon: "layers" },
    { label: "Appointment", value: "4 simple phases, about 45 minutes", icon: "clock" },
    { label: "Light colour", value: `${light.name}, ${light.nm}nm`, icon: "sparkle" },
  ];

  const steps = [
    { time: "3 minutes", title: "The peel", text: peel.peelText },
    { time: "10 minutes", title: "The serum", text: peel.serumText },
    {
      time: "15 minutes",
      title: "The light",
      text: `The Fotoage LED mask is then placed over your face and shines ${light.name.toLowerCase()} light (${light.nm}nm) on the serum for 15 minutes. The light is what activates the serum.`,
    },
    ...(peel.mask ? [{ time: "30 minutes or more", title: "The mask", text: peel.mask.text }] : []),
  ];

  const notFor = notSuitable.map((item) => item.charAt(0).toLowerCase() + item.slice(1)).join(", ");

  return (
    <div className="flex flex-col">
      <Header sanitySettings={sanitySettings} />

      <section className={`relative w-full pt-[111px] ${goldBand}`}>
        <div className="mx-auto max-w-[1400px] px-5 pb-[110px] pt-[70px] lg:pb-[130px] lg:pt-[90px]">
          <div className="flex flex-col gap-4">
            {draft ? (
              <div className="w-fit rounded-full border border-[#ffbe02]/60 bg-[#ffbe02]/15 px-4 py-2 text-[13px] font-semibold text-[#ffe08a]">
                Draft for approval. This version is not on the live website.
              </div>
            ) : null}
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/treatments" className="font-nav text-[13px] tracking-[1px] text-white/60 uppercase transition-colors hover:text-cream">
                Treatments
              </Link>
              <span className="text-white/40">/</span>
              <Link href="/treatments/photo-aging" className="font-nav text-[13px] tracking-[1px] text-cream uppercase underline-offset-4 hover:underline">
                Chemical peels
              </Link>
            </div>
            <h1 className="font-display text-[38px] leading-[42px] font-bold tracking-[-1px] text-cream uppercase lg:text-[58px] lg:leading-[64px]">
              {peel.heading} in London
            </h1>
            <p className="max-w-[760px] font-serif text-[20px] leading-[30px] text-white/85 italic lg:text-[22px] lg:leading-[32px]">{peel.suitedTo}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={emailHref} className={primaryBtn}>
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
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 w-full px-5">
        <div className="mx-auto -mt-[60px] max-w-[1400px]">
          <dl className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-tan/30 bg-white shadow-xl sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="flex items-start gap-4 border-b border-tan/20 p-6 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm" style={{ background: accentGradient(GOLD), color: GOLD.ink }}>
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <div>
                  <dt className="font-nav text-[12px] font-semibold tracking-[2px] text-tan uppercase">{f.label}</dt>
                  <dd className="mt-1 font-subheading text-[18px] leading-[25px] font-semibold text-forest">{f.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="w-full px-5">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 py-[56px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:py-[72px]">
          <div className="flex flex-col gap-12">
            <TextBlock title={`About the ${peel.heading}`} paragraphs={[description, peel.about]} />
            <TextBlock
              title="How it works"
              paragraphs={[...peel.howItWorks, "Once the treatment is finished, results can last from 1 to 3 years depending on the indication and your habits."]}
            />
          </div>
          <div className="self-start overflow-hidden rounded-[18px] border border-tan/40 bg-white p-4 shadow-md lg:sticky lg:top-[130px]">
            <div className="relative w-full" style={{ aspectRatio: "4/3" }}>
              <Image src={peel.image} alt={`Skinox kit used for the ${peel.heading}`} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section className={creamBg}>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 py-[56px] lg:grid-cols-2 lg:gap-16 lg:py-[72px]">
          <TextBlock title="Key benefits" paragraphs={peel.benefits} />
          <TextBlock title="Who is it for" paragraphs={peel.whoFor} />
        </div>
      </section>

      <section className="w-full px-5">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 py-[56px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:py-[72px]">
          <div className="order-last self-start overflow-hidden rounded-[18px] border border-tan/40 bg-white p-4 shadow-md lg:sticky lg:top-[130px] lg:order-first">
            <div className="relative w-full" style={{ aspectRatio: "1/1" }}>
              <Image src="/images/treatments/photo-aging/fotoage/mask.jpg" alt="Fotoage LED mask" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain" />
            </div>
          </div>
          <div>
            <SectionBars>How your session goes</SectionBars>
            {steps.map((s) => (
              <div key={s.title} className="mt-8">
                <h3 className="font-subheading text-[19px] leading-[26px] font-semibold text-forest">
                  {s.title}, {s.time}
                </h3>
                <p className="mt-2 text-[17px] leading-[29px] text-body-text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={creamBg}>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 py-[56px] lg:grid-cols-2 lg:gap-16 lg:py-[72px]">
          <TextBlock
            title="After your peel"
            paragraphs={[
              "It is advisable not to expose yourself to the sun for 48 hours after treatment. Your practitioner advises how many treatments suit your skin.",
              `Home care in the Skinox range for this peel: ${peel.homeCare} Ask your practitioner what suits you.`,
            ]}
          />
          <TextBlock
            title="Who should not have it"
            paragraphs={[`This peel is not suitable for ${notFor}.`, "Your practitioner assesses your skin first and tells you whether the peel is suitable."]}
          />
        </div>
      </section>

      <section className="w-full px-5">
        <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <SectionBars>Our other peels</SectionBars>
          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {peels
              .filter((p) => p.slug !== peel.slug)
              .map((p) => (
                <li key={p.slug} className="flex flex-col overflow-hidden rounded-[18px] border border-tan/40 bg-white shadow-md">
                  <div className="relative w-full" style={{ aspectRatio: "16/10" }}>
                    <Image src={p.image} alt={`Skinox kit used for the ${p.heading}`} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-contain" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-subheading text-[17px] leading-[23px] font-semibold text-forest">{p.heading}</h3>
                    <p className="mt-2 text-[14px] leading-[22px] text-body-text">{p.suitedTo}</p>
                    <div className="mt-auto pt-5">
                      <Link href={peelHref(p)} className="inline-flex min-h-11 w-full items-center justify-center py-2 text-center rounded-[8px] bg-tan px-4 font-nav text-[13px] font-semibold tracking-[0.3px] text-forest uppercase transition-opacity hover:opacity-90">
                        View {p.heading}
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className={`w-full px-5 ${goldBand}`}>
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 py-[56px] lg:flex-row lg:items-center lg:justify-between">
          <div>
            <SectionBars light>Book a consultation</SectionBars>
            <p className="mt-3 max-w-[640px] text-[16px] leading-[26px] text-white/85">
              The consultation is {consultationLine()}. We are at 2 Wimpole Street, London W1G 0EB.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={emailHref} className={primaryBtn}>
              <Icon name="mail" className="h-4 w-4" />
              Email to book
            </a>
            <Link href="/treatments/photo-aging" className={ghostBtn}>
              Compare all peels
            </Link>
          </div>
        </div>
      </section>

      <Footer sanitySettings={sanitySettings} />
    </div>
  );
}
