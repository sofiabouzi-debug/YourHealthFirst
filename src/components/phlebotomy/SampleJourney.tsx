"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Phlebotomy, centrifuging and freezing, told with one 3D sample.
 * The frames are rendered in Blender: 0-23 draw, 24-47 centrifuge, 48-71 freeze.
 * Tablet and desktop: the picture stays in view and plays to the step being read.
 * Phones: each step shows its own still.
 */
const FRAMES = 72;
const STOPS = [23, 47, 71];
const src = (i: number) => `/images/treatments/phlebotomy/journey/f${String(i).padStart(3, "0")}.webp`;

const STEPS = [
  {
    title: "Phlebotomy",
    text: "Private blood draws for adults and children at 2 Wimpole Street. Adults from £80, children under 16 from £120.",
    alt: "A blood sample tube with a gold cap, filled with blood",
    glow: "rgba(190,40,40,0.34)",
  },
  {
    title: "Centrifuging",
    text: "We centrifuge your tubes on site when your laboratory's instructions require it. £10 per tube.",
    alt: "The same tube after centrifuging, separated into a golden upper layer, a gel barrier and red cells",
    glow: "rgba(233,178,60,0.34)",
  },
  {
    title: "Freezing",
    text: "If your requisition form asks for it, we freeze the sample and keep it at the clinic until it is collected by courier.",
    alt: "A small transfer vial covered in frost beside the separated tube",
    glow: "rgba(140,195,255,0.34)",
  },
];

export default function SampleJourney() {
  const colRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const target = useRef(STOPS[0]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  /* keep the picture in view and pick the step nearest the middle of the screen
     (the page body clips horizontal overflow, so CSS sticky cannot be used) */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const col = colRef.current;
      const panel = panelRef.current;
      if (!col || !panel || window.innerWidth < 768) return;
      const mid = window.innerHeight * 0.5;
      let best = 0;
      let bestD = Infinity;
      stepRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      target.current = STOPS[best];
      setActive(best);
      const cr = col.getBoundingClientRect();
      const top = Math.max(24, (window.innerHeight - panel.offsetHeight) / 2);
      const off = Math.max(0, Math.min(top - cr.top, cr.height - panel.offsetHeight));
      panel.style.transform = `translate3d(0, ${off}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* load the frames when the section is close, then play towards the current step */
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images: HTMLImageElement[] = [];
    let current = 0;
    let drawn = -1;
    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;

    const tick = () => {
      if (!visible) return;
      const goal = target.current;
      let next = current;
      if (still) next = goal;
      else if (current < goal) next = current + 1;
      else if (current > goal) next = Math.max(goal, current - 2);
      if (!images[next]?.complete || !images[next].naturalWidth) return;
      current = next;
      if (current === drawn) return;
      drawn = current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(images[current], 0, 0, canvas.width, canvas.height);
      setPlaying(true);
    };

    const load = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || images.length || window.innerWidth < 768) return;
        for (let i = 0; i < FRAMES; i++) {
          const img = new window.Image();
          img.src = src(i);
          images.push(img);
        }
        timer = setInterval(tick, 45);
      },
      { rootMargin: "900px 0px" },
    );
    const see = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.35 });
    load.observe(canvas);
    see.observe(canvas);
    return () => {
      load.disconnect();
      see.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <section className="relative w-full bg-[linear-gradient(180deg,#0c2c1d_0%,#071c12_100%)] px-5">
      <div className="mx-auto max-w-[1200px] pt-[70px] pb-[40px] lg:pt-[90px]">
        <h2 className="text-center font-display text-[28px] font-bold leading-[34px] tracking-[-1px] text-cream uppercase lg:text-[40px] lg:leading-[46px]">
          Phlebotomy, Centrifuging and Freezing Service
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[16px] leading-[27px] text-white/70">
          A phlebotomy service in London where your blood is taken and, if your laboratory asks for it, centrifuged and frozen at the same clinic.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 md:gap-10">
          <div ref={colRef} className="relative hidden md:block">
            <div ref={panelRef} className="relative mx-auto aspect-[4/5] h-[min(78vh,640px)] max-w-full will-change-transform">
              {STEPS.map((s, i) => (
                <div
                  key={s.title}
                  aria-hidden
                  className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                  style={{ opacity: active === i ? 1 : 0, background: `radial-gradient(closest-side, ${s.glow}, transparent)` }}
                />
              ))}
              {/* a still picture until the animation has drawn, so the space is never empty */}
              {!playing && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src(STOPS[active])} alt="" aria-hidden className="absolute inset-0 h-full w-full object-contain" />
              )}
              <canvas ref={canvasRef} width={720} height={900} role="img" aria-label={STEPS[active].alt} className="relative h-full w-full object-contain" />
            </div>
          </div>

          <ol className="flex flex-col">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className={`flex flex-col justify-center py-10 transition-opacity duration-500 md:min-h-[64vh] ${active === i ? "md:opacity-100" : "md:opacity-25"}`}
              >
                <span className="font-display text-[88px] leading-none text-tan/50 lg:text-[120px]">{i + 1}</span>
                <h3 className="mt-2 font-display text-[34px] font-bold leading-[40px] text-cream uppercase lg:text-[46px] lg:leading-[52px]">{s.title}</h3>
                <p className="mt-4 max-w-[420px] text-[18px] leading-[30px] text-white/80">{s.text}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src(STOPS[i])} alt={s.alt} width={720} height={900} loading="lazy" className="mx-auto mt-6 h-auto w-full max-w-[320px] md:hidden" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
