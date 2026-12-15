"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "../phlebotomy/icons";
import { ACCENTS, accentGradient } from "../phlebotomy/accents";

type TopicCard = { icon: IconName; title: string; text: string };

const R = 88;
const C = 2 * Math.PI * R;


/** A line-drawn woman whose surroundings act out the point that is on screen. Pure SVG and CSS, no images. */
function Figure({ active, tint }: { active: number; tint: string }) {
  const F = "#0c2c1d";
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id="mf-clip"><circle cx="100" cy="100" r="76" /></clipPath>
        <filter id="mf-blur" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3.2" /></filter>
      </defs>
      <circle cx="100" cy="100" r="76" style={{ fill: tint, transition: "fill 0.7s ease" }} />
      <g clipPath="url(#mf-clip)">
        {/* shoulders, neck, head, hair */}
        <path d="M28 205 C28 156 58 142 100 142 C142 142 172 156 172 205 Z" fill="#f4e8d4" stroke={F} strokeWidth="2" strokeLinejoin="round" />
        <rect x="91" y="116" width="18" height="30" rx="8" fill="#f4e8d4" stroke={F} strokeWidth="2" />
        <ellipse cx="100" cy="92" rx="27" ry="32" fill="#f8efe0" stroke={F} strokeWidth="2" />
        <path d="M72 92 C66 56 92 46 104 48 C126 50 136 70 128 92 C124 76 114 68 100 68 C86 68 76 76 72 92 Z" fill="#cdbf9f" stroke={F} strokeWidth="2" strokeLinejoin="round" />
        <path d="M72 92 C66 108 68 124 78 132" fill="none" stroke={F} strokeWidth="2" strokeLinecap="round" />
        <path d="M128 92 C134 108 132 124 122 132" fill="none" stroke={F} strokeWidth="2" strokeLinecap="round" />
        {/* eyes */}
        <g key={`e${active}`}>
          <g className={active === 0 ? "mf-tired" : ""} opacity="0"><path d="M84 93 L96 93 M104 93 L116 93" stroke={F} strokeWidth="2.4" strokeLinecap="round" /></g>
          <g className={active === 0 ? "mf-awake" : ""}><circle cx="90" cy="92" r="2.6" fill={F} /><circle cx="110" cy="92" r="2.6" fill={F} /></g>
        </g>
        {/* mouth */}
        <g key={`m${active}`} fill="none" stroke={F} strokeWidth="2.2" strokeLinecap="round">
          <path className={active === 2 ? "mf-m1" : ""} d="M91 113 Q100 106 109 113" opacity="0" />
          <path className={active === 2 ? "mf-m2" : ""} d="M92 110 L108 110" opacity="0" />
          <path className={active === 2 ? "mf-m3" : ""} d="M90 106 Q100 117 110 106" opacity="1" />
        </g>

        {/* 0: energy, a battery on her chest that drains and fills */}
        {active === 0 ? (
          <g key="s0">
            <rect x="76" y="160" width="46" height="22" rx="5" fill="#fff" stroke={F} strokeWidth="2" />
            <rect x="122" y="166" width="5" height="10" rx="2" fill={F} />
            <rect className="mf-battery" x="79.5" y="163.5" width="39" height="15" rx="3" fill="#3f7a63" />
            <path className="mf-spark" d="M146 72 l-6 12 h8 l-6 12" fill="none" stroke="#e6a800" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
          </g>
        ) : null}

        {/* 1: brain fog, a cloud round her head that clears */}
        {active === 1 ? (
          <g key="s1">
            <g filter="url(#mf-blur)">
              <ellipse className="mf-fog" cx="76" cy="66" rx="30" ry="13" fill="#9aa5ad" opacity="0.35" style={{ animationDelay: "0s" }} />
              <ellipse className="mf-fog" cx="124" cy="62" rx="32" ry="14" fill="#9aa5ad" opacity="0.35" style={{ animationDelay: "0.25s" }} />
              <ellipse className="mf-fog" cx="100" cy="48" rx="34" ry="14" fill="#b4bdc4" opacity="0.35" style={{ animationDelay: "0.5s" }} />
              <ellipse className="mf-fog" cx="100" cy="90" rx="46" ry="26" fill="#aab4bb" opacity="0.25" style={{ animationDelay: "0.15s" }} />
            </g>
            <g className="mf-clear" opacity="0" fill="#e6a800">
              <path d="M62 52 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 z" />
              <path d="M142 44 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" />
              <path d="M126 28 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 z" />
            </g>
          </g>
        ) : null}

        {/* 2: mood, a swinging mood line beside her */}
        {active === 2 ? (
          <g key="s2" fill="none" strokeLinecap="round">
            <path className="mf-wave" d="M14 164 q10 -20 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#c1622a" strokeWidth="2.6" strokeDasharray="6 6" opacity="0.85" />
          </g>
        ) : null}

        {/* 3: nerve health, tingling that settles */}
        {active === 3 ? (
          <g key="s3" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g className="mf-zig"><g className="mf-shake"><path d="M40 150 l8 -9 8 9 8 -9 8 9 8 -9" stroke="#cf3b30" strokeWidth="2.6" /></g></g>
            <path className="mf-calm" d="M40 148 q12 -8 24 0 t24 0" stroke="#3f7a63" strokeWidth="2.6" opacity="1" />
            <g className="mf-dots" fill="#e6a800" stroke="none">
              <circle cx="44" cy="136" r="2" /><circle cx="60" cy="130" r="1.8" /><circle cx="76" cy="138" r="2" />
            </g>
          </g>
        ) : null}

        {/* 4: hormone pathways, two waves that drift into step */}
        {active === 4 ? (
          <g key="s4" fill="none" strokeLinecap="round">
            <path d="M-20 158 q12 -16 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#7d5a1f" strokeWidth="2.6" />
            <path className="mf-sync" d="M-20 172 q12 -16 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#3f7a63" strokeWidth="2.6" />
          </g>
        ) : null}
      </g>
    </svg>
  );
}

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
    let raf = 0;
    const update = () => {
      raf = 0;
      const list = listRef.current;
      const ring = ringRef.current;
      if (!list || !ring) return;
      const r = list.getBoundingClientRect();
      const vh = window.innerHeight;
      /* the point whose middle is nearest the middle of the screen is the active one */
      let best = 0;
      let bestD = Infinity;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const ir = el.getBoundingClientRect();
        const d = Math.abs(ir.top + ir.height / 2 - vh * 0.5);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      setActive((cur) => (cur === best ? cur : best));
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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const a = ACCENTS[active % ACCENTS.length];
  const a2 = a;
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
            <Figure active={active} tint={`${a2.grad[0]}1f`} />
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
