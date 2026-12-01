import Image from "next/image";
import { Link } from "@/i18n/routing";
import { ACCENTS, accentGradient } from "../phlebotomy/accents";

/**
 * Sections that belong to the dedicated sclerotherapy page (its own text, from the translations and the
 * content editor). They are drawn in the new design and receive the page's own words as props, so
 * nothing from the current page is lost.
 */

function OldIcon({ name, className }: { name: string; className?: string }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "walk":
      return (<svg className={className} {...common}><circle cx="13" cy="4" r="1.8" /><path d="M9 21l2-6 2 2 3 4M8 13l2-4 3 1 2-3M6 21l2-4" /></svg>);
    case "sock":
      return (<svg className={className} {...common}><path d="M9 3v9l-4 4v3a2 2 0 0 0 2 2h4a3 3 0 0 0 3-3v-4l4-1V3H9Z" /><path d="M9 8h9" /></svg>);
    case "moon":
      return (<svg className={className} {...common}><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" /></svg>);
    case "alert":
      return (<svg className={className} {...common}><path d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" /></svg>);
    case "calendar":
      return (<svg className={className} {...common}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>);
    case "standing":
      return (<svg className={className} {...common}><circle cx="12" cy="5" r="1.8" /><path d="M12 8v6M9 10l3-2 3 2M9 21l3-7 3 7" /></svg>);
    case "ban":
      return (<svg className={className} {...common}><circle cx="12" cy="12" r="8" /><path d="m6.5 6.5 11 11" /></svg>);
    case "check":
      return (<svg className={className} {...common}><path d="m5 13 4 4L19 7" /></svg>);
    case "arrow":
      return (<svg className={className} {...common}><path d="M4.5 12h15m0 0-6-6m6 6-6 6" /></svg>);
    case "sun":
      return (<svg className={className} {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" /></svg>);
    case "plane":
      return (<svg className={className} {...common}><path d="M10.5 21 12 16l-7-2 1.5-2L14 13l3-7c.4-1 1.8-1 2.2 0 .3.8 0 1.7-.7 2.2l-4.8 3.6 1.5 6.2-2 1.5-2-3.7-1.8 4.2Z" /></svg>);
    case "info":
      return (<svg className={className} {...common}><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5.5M12 8v.01" /></svg>);
    default:
      return null;
  }
}

const bars = <span className="h-[3px] w-12 rounded-full bg-tan" />;

/* ----------------------------------------------- how it works + the treatment process */

export function SclerotherapyHowItWorks(p: {
  heading: string;
  text: string;
  beforeSrc: string;
  afterSrc: string;
  beforeBadge: string;
  afterBadge: string;
  processBadge: string;
  processHeading: string;
  processP1: string;
  processP2: string;
  processImage: string;
}) {
  return (
    <>
      <section className="w-full px-5">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 py-[56px] lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-[72px]">
          <div className="flex flex-col gap-4">
            {bars}
            <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-1px] text-forest uppercase lg:text-[34px] lg:leading-[40px]">{p.heading}</h2>
            <p className="max-w-[560px] text-[16px] leading-[27px] text-body-text">{p.text}</p>
          </div>
          <div className="mx-auto flex w-full max-w-[560px] items-center gap-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-[14px] shadow-md">
              <Image src={p.beforeSrc} alt="Leg with visible spider veins before sclerotherapy treatment" fill sizes="280px" className="object-cover" />
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-[6px] bg-forest/80 px-3 py-1 text-[11px] font-semibold tracking-[1px] text-cream uppercase">{p.beforeBadge}</span>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tan/25 text-tan">
              <OldIcon name="arrow" className="h-5 w-5" />
            </span>
            <div className="relative aspect-square w-full overflow-hidden rounded-[14px] shadow-md">
              <Image src={p.afterSrc} alt="Leg with faded spider veins after sclerotherapy treatment" fill sizes="280px" className="object-cover" />
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-[6px] bg-tan px-3 py-1 text-[11px] font-semibold tracking-[1px] text-forest uppercase">{p.afterBadge}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-[linear-gradient(120deg,#3a2c1a_0%,#241a0f_100%)] px-5">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-tan/10 blur-[100px]" />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-10 py-[56px] lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch lg:gap-14 lg:py-[72px]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] shadow-lg lg:aspect-auto lg:min-h-[280px]">
            <Image src={p.processImage} alt="Sclerotherapy injection being administered to the leg" fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center gap-4">
            <div className="flex items-center gap-3">
              <span className="font-nav text-[12px] font-semibold tracking-[3px] text-tan uppercase">{p.processBadge}</span>
              <span className="h-px w-16 bg-tan/40" />
            </div>
            <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-1px] text-cream lg:text-[34px] lg:leading-[40px]">{p.processHeading}</h2>
            <p className="text-[15px] leading-[25px] text-white/80">{p.processP1}</p>
            <p className="text-[15px] leading-[25px] text-white/80">{p.processP2}</p>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------ recommended if, aftercare, tips, photo pairs and the cost note */

export function SclerotherapyMore(p: {
  recommended: { badge: string; prefix: string; highlight: string; items: string[]; image: string };
  aftercare: { badge: string; prefix: string; highlight: string; items: { icon: string; text: string }[]; image: string };
  tips: { badge: string; heading: string; subtitle: string; items: { icon: string; title: string; description: string }[]; infographic: string };
  gallery: { heading: string; pairs: { before: string; after: string }[]; beforeBadge: string; afterBadge: string; cta: string };
  costNote: string;
}) {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[linear-gradient(135deg,#faf4ea_0%,#f0e0c8_100%)] px-5">
        <div className="pointer-events-none absolute -left-[10%] -top-[20%] h-[500px] w-[500px] rounded-full bg-tan/15 blur-[110px]" />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-6 py-[56px] lg:grid-cols-2 lg:items-start lg:py-[72px]">
          <div className="flex flex-col overflow-hidden rounded-[22px] border border-tan/25 bg-white/80 shadow-lg">
            <div className="relative h-[150px] w-full">
              <Image src={p.recommended.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_70%)]" />
            </div>
            <div className="flex flex-col gap-4 p-7">
              <span className="font-nav text-[11px] font-semibold tracking-[2px] text-tan uppercase">{p.recommended.badge}</span>
              {bars}
              <h3 className="font-display text-[24px] leading-[29px] font-bold tracking-[-0.5px] text-forest uppercase lg:text-[28px] lg:leading-[33px]">
                {p.recommended.prefix} <span className="text-tan">{p.recommended.highlight}</span>
              </h3>
              <ul className="flex flex-col gap-3">
                {p.recommended.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 border-t border-tan/15 pt-3 first:border-t-0 first:pt-0">
                    <span className="mt-[1px] flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tan text-white shadow-sm">
                      <OldIcon name="check" className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[15px] leading-[22px] text-body-text">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[22px] border border-tan/25 bg-white/80 shadow-lg">
            <div className="relative h-[150px] w-full">
              <Image src={p.aftercare.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_70%)]" />
            </div>
            <div className="flex flex-col gap-4 p-7">
              <span className="font-nav text-[11px] font-semibold tracking-[2px] text-tan uppercase">{p.aftercare.badge}</span>
              {bars}
              <h3 className="font-display text-[24px] leading-[29px] font-bold tracking-[-0.5px] text-forest uppercase lg:text-[28px] lg:leading-[33px]">
                {p.aftercare.prefix} <span className="text-tan">{p.aftercare.highlight}</span>
              </h3>
              <ul className="flex flex-col gap-3">
                {p.aftercare.items.map((it) => (
                  <li key={it.text} className="flex items-start gap-4 border-t border-tan/15 pt-3 first:border-t-0 first:pt-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tan/15 text-tan">
                      <OldIcon name={it.icon} className="h-5 w-5" />
                    </span>
                    <span className="mt-1.5 text-[15px] leading-[22px] text-body-text">{it.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-5">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 py-[56px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-[72px]">
          <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[18px] border border-tan/25 bg-white shadow-md">
            <Image src={p.tips.infographic} alt="How sclerotherapy works — assessment, injection, vein closure and gradual absorption" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain" />
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-nav text-[11px] font-semibold tracking-[2px] text-tan uppercase">{p.tips.badge}</span>
              {bars}
              <h2 className="font-display text-[26px] leading-[31px] font-bold tracking-[-0.5px] text-forest lg:text-[32px] lg:leading-[37px]">{p.tips.heading}</h2>
              <p className="text-[15px] leading-[24px] text-body-text">{p.tips.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {p.tips.items.map((tip, i) => {
                const a = ACCENTS[i % ACCENTS.length];
                return (
                  <div key={tip.title} className="flex flex-col gap-3 rounded-[16px] border p-5" style={{ background: a.tint, borderColor: a.line, borderTop: `4px solid ${a.grad[0]}` }}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full shadow-sm" style={{ background: accentGradient(a), color: a.ink }}>
                      <OldIcon name={tip.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-subheading text-[14px] leading-[20px] font-semibold tracking-[0.5px] text-forest uppercase">{tip.title}</h3>
                    <p className="text-[14px] leading-[21px] text-body-text">{tip.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-cream px-5">
        <div className="mx-auto max-w-[1400px] py-[56px] lg:py-[72px]">
          <h2 className="text-center font-subheading text-[26px] leading-[32px] font-medium tracking-[-1px] text-forest uppercase lg:text-[32px] lg:leading-[38px]">{p.gallery.heading}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {p.gallery.pairs.map((pair, i) => (
              <div key={i} className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-[12px] shadow-sm">
                <div className="relative aspect-square">
                  <Image src={pair.before} alt={`Sclerotherapy before — result ${i + 1}`} fill sizes="12vw" className="object-cover" unoptimized={pair.before.startsWith("http")} />
                  <span className="absolute left-1.5 top-1.5 rounded-[4px] bg-forest/80 px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.5px] text-cream uppercase">{p.gallery.beforeBadge}</span>
                </div>
                <div className="relative aspect-square">
                  <Image src={pair.after} alt={`Sclerotherapy after — result ${i + 1}`} fill sizes="12vw" className="object-cover" unoptimized={pair.after.startsWith("http")} />
                  <span className="absolute left-1.5 top-1.5 rounded-[4px] bg-tan px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.5px] text-forest uppercase">{p.gallery.afterBadge}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/gallery?treatment=sclerotherapy" className="inline-flex h-12 items-center justify-center rounded-[8px] bg-[#a8896a] px-7 font-nav text-[14px] font-semibold tracking-[-0.3px] text-cream transition-opacity hover:opacity-90">
              {p.gallery.cta}
            </Link>
          </div>
          <p className="mx-auto mt-8 max-w-[900px] text-center text-[13px] leading-[20px] text-body-text/70 italic">{p.costNote}</p>
        </div>
      </section>
    </>
  );
}
