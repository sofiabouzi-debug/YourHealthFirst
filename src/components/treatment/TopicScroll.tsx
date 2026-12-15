"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "../phlebotomy/icons";
import { ACCENTS, accentGradient } from "../phlebotomy/accents";

type TopicCard = { icon: IconName; title: string; text: string };

const R = 88;
const C = 2 * Math.PI * R;

/**
 * A scroll-driven story. On large screens a panel stays in view on the left: a ring fills as you
 * scroll down the list, and the icon and title in the middle change with the point that is
 * currently in the middle of the screen. On small screens the points simply stack and fade in.
 */
export default function TopicScroll({ cards }: { cards: TopicCard[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const colRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = itemRefs.current.filter((el): el is HTMLLIElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );
    items.forEach((el) => io.observe(el));

    let raf = 0;
    const update = () => {
      raf = 0;
      const list = listRef.current;
      const ring = ringRef.current;
      if (!list || !ring) return;
      const r = list.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.55 - r.top) / (r.height + vh * 0.1)));
      ring.style.strokeDashoffset = String(C * (1 - p));
      /* keep the panel in view while the list scrolls (the page body clips horizontal overflow, so CSS sticky cannot be used) */
      const col = colRef.current;
      const panel = panelRef.current;
      if (col && panel && window.innerWidth >= 1024) {
        const cr = col.getBoundingClientRect();
        const off = Math.max(0, Math.min(110 - cr.top, cr.height - panel.offsetHeight));
        panel.style.transform = `translate3d(0, ${off}px, 0)`;
      } else if (panel) {
        panel.style.transform = "";
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const a = ACCENTS[active % ACCENTS.length];
  const cur = cards[active];

  return (
    <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Panel that follows the scroll while the points pass (large screens only) */}
      <div ref={colRef} className="hidden lg:col-span-5 lg:block">
        <div ref={panelRef} className="flex flex-col items-center py-4 will-change-transform">
          <div className="relative h-[330px] w-[330px]">
            <div
              className="absolute inset-0 rounded-full blur-2xl transition-colors duration-700"
              style={{ background: `radial-gradient(circle, ${a.grad[0]}40 0%, transparent 68%)` }}
              aria-hidden="true"
            />
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(12,44,29,0.10)" strokeWidth="3" />
              <circle
                ref={ringRef}
                cx="100"
                cy="100"
                r={R}
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C}
                style={{ stroke: a.grad[0], transition: "stroke 0.6s ease" }}
              />
              {cards.map((_, i) => {
                const ang = (i / cards.length) * 2 * Math.PI;
                const x = 100 + R * Math.cos(ang);
                const y = 100 + R * Math.sin(ang);
                const on = i <= active;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={on ? 5.5 : 3.5}
                    style={{ fill: on ? ACCENTS[i % ACCENTS.length].grad[0] : "#fff", stroke: ACCENTS[i % ACCENTS.length].grad[0], transition: "all 0.5s ease" }}
                    strokeWidth="1.5"
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                key={active}
                className="topic-pop flex h-[112px] w-[112px] items-center justify-center rounded-full shadow-lg"
                style={{ background: accentGradient(a), color: a.ink }}
              >
                <Icon name={cur.icon} className="h-12 w-12" />
              </span>
            </div>
          </div>
          <p
            key={`t${active}`}
            className="topic-pop mt-6 text-center font-subheading text-[15px] font-bold tracking-[1.6px] uppercase"
            style={{ color: a.text }}
          >
            {cur.title}
          </p>
        </div>
      </div>

      {/* The points */}
      <ol ref={listRef} className="flex flex-col gap-4 lg:col-span-7 lg:gap-0">
        {cards.map((c, i) => {
          const ac = ACCENTS[i % ACCENTS.length];
          const on = i === active;
          return (
            <li
              key={c.title}
              data-i={i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className={`topic-row relative flex items-start gap-4 rounded-[18px] border bg-white p-5 transition-all duration-500 lg:min-h-[30vh] lg:items-center lg:rounded-none lg:border-0 lg:border-b lg:bg-transparent lg:px-0 lg:py-8 ${
                on ? "lg:translate-x-0 lg:opacity-100" : "lg:translate-x-3 lg:opacity-40"
              }`}
              style={{ borderColor: ac.line }}
            >
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-sm lg:hidden"
                style={{ background: accentGradient(ac), color: ac.ink }}
              >
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-subheading text-[20px] leading-[26px] font-semibold tracking-[-0.3px] text-forest lg:text-[30px] lg:leading-[36px]">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-[25px] text-body-text lg:max-w-[520px] lg:text-[17px] lg:leading-[28px]">{c.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
