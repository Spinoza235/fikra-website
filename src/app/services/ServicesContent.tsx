"use client";

import { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { getPillars, type Pillar } from "@/src/lib/services";
import { PageHero, CtaBand } from "@/src/components/Blocks";
import Reveal from "@/src/components/Reveal";
import { useLang } from "@/src/lib/i18n";

// Robot ZakiCortex : illustration animée à droite du titre de la page.
// Il flotte doucement, cligne des yeux, son antenne clignote et il fait « salam » de la main.
// Décoratif seulement : caché aux lecteurs d'écran, ne bloque aucun clic,
// affiché sur grand écran uniquement, et immobile si le visiteur a demandé moins d'animations.
function ServicesRobot() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[58%] right-6 hidden w-60 -translate-y-1/2 lg:block xl:right-[max(1.5rem,calc((100vw-72rem)/2))] xl:w-72"
    >
      <style>{`
        .zc-robot-float { animation: zc-float 4s ease-in-out infinite; }
        .zc-robot-shadow { animation: zc-shadow 4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .zc-robot-arm { animation: zc-wave 3s ease-in-out infinite; transform-box: view-box; transform-origin: 190px 136px; }
        .zc-robot-eye { animation: zc-blink 5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .zc-robot-light { animation: zc-pulse 1.6s ease-in-out infinite; }
        .zc-robot-bubble { animation: zc-bubble 3s ease-in-out infinite; transform-box: fill-box; transform-origin: right center; }

        @keyframes zc-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes zc-shadow { 0%, 100% { transform: scaleX(1); opacity: .35; } 50% { transform: scaleX(.85); opacity: .2; } }
        @keyframes zc-wave {
          0%, 55%, 100% { transform: rotate(0deg); }
          10% { transform: rotate(-20deg); }
          20% { transform: rotate(12deg); }
          30% { transform: rotate(-20deg); }
          40% { transform: rotate(12deg); }
        }
        @keyframes zc-blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(.1); } }
        @keyframes zc-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
        @keyframes zc-bubble { 0%, 55%, 100% { transform: scale(1); } 10%, 40% { transform: scale(1.06); } }

        @media (prefers-reduced-motion: reduce) {
          .zc-robot-float, .zc-robot-shadow, .zc-robot-arm,
          .zc-robot-eye, .zc-robot-light, .zc-robot-bubble { animation: none; }
        }
      `}</style>

      <svg viewBox="0 0 260 260" className="h-auto w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
        {/* Ombre au sol */}
        <ellipse className="zc-robot-shadow fill-black" cx="150" cy="240" rx="46" ry="7" />

        <g className="zc-robot-float">
          {/* Bulle « Salam ! » */}
          <g className="zc-robot-bubble">
            <rect x="8" y="40" width="76" height="30" rx="15" className="fill-white/10 stroke-white/20" strokeWidth="1" />
            <path d="M80 60 L98 68 L76 66 Z" className="fill-white/10" />
            <text x="46" y="60" textAnchor="middle" fontSize="14" fontWeight="600" className="fill-white">
              Salam !
            </text>
          </g>

          {/* Antenne */}
          <line x1="150" y1="40" x2="150" y2="24" strokeWidth="4" strokeLinecap="round" className="stroke-primary-light" />
          <circle className="zc-robot-light fill-primary-light" cx="150" cy="18" r="6" />

          {/* Bras gauche, au repos */}
          <path d="M110 136 L92 182" strokeWidth="14" strokeLinecap="round" className="stroke-primary" />
          <circle cx="90" cy="188" r="9" className="fill-primary-light" />

          {/* Corps */}
          <rect x="140" y="110" width="20" height="14" rx="4" className="fill-[#161626]" />
          <rect x="108" y="122" width="84" height="78" rx="22" className="fill-primary" />
          <rect x="114" y="126" width="40" height="10" rx="5" className="fill-white/15" />
          <rect x="128" y="146" width="44" height="26" rx="9" className="fill-[#161626]" />
          <circle className="zc-robot-light fill-primary-light" cx="140" cy="159" r="3.5" />
          <circle cx="150" cy="159" r="3.5" className="fill-primary-light/60" />
          <circle cx="160" cy="159" r="3.5" className="fill-primary-light/30" />

          {/* Tête */}
          <rect x="93" y="62" width="10" height="26" rx="5" className="fill-primary-light" />
          <rect x="197" y="62" width="10" height="26" rx="5" className="fill-primary-light" />
          <rect x="100" y="40" width="100" height="72" rx="24" className="fill-primary" />
          <rect x="108" y="44" width="50" height="10" rx="5" className="fill-white/15" />
          <rect x="112" y="54" width="76" height="46" rx="15" className="fill-[#161626]" />

          {/* Visage */}
          <rect className="zc-robot-eye fill-primary-light" x="128" y="68" width="12" height="14" rx="6" />
          <rect className="zc-robot-eye fill-primary-light" x="160" y="68" width="12" height="14" rx="6" />
          <path d="M138 88 Q150 96 162 88" fill="none" strokeWidth="3.5" strokeLinecap="round" className="stroke-primary-light" />

          {/* Bras droit qui salue */}
          <g className="zc-robot-arm">
            <path d="M190 136 L218 92" strokeWidth="14" strokeLinecap="round" className="stroke-primary" />
            <circle cx="222" cy="84" r="10" className="fill-primary-light" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Menu des 4 domaines.
// Sur ordinateur, tout tient sur une ligne : rien ne bouge.
// Sur mobile, le menu dépasse l'écran : il passe tout seul au domaine suivant toutes les 2,5 secondes,
// et se met en pause 6 secondes quand le visiteur le touche.
function ServicesNav({ pillars, label }: { pillars: Pillar[]; label: string }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let paused = false;
    let visible = false;
    let resume: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(list);

    const tick = () => {
      // Rien à faire si tout est visible (grand écran) ou si le menu n'est pas à l'écran
      if (paused || !visible || list.scrollWidth <= list.clientWidth + 4) return;
      index = (index + 1) % list.children.length;
      const item = list.children[index] as HTMLElement;
      const listBox = list.getBoundingClientRect();
      const itemBox = item.getBoundingClientRect();
      const offset = itemBox.left - listBox.left - (listBox.width - itemBox.width) / 2;
      list.scrollBy({ left: offset, behavior: "smooth" });
    };
    const timer = setInterval(tick, 2500);

    const pause = () => {
      paused = true;
      clearTimeout(resume);
      resume = setTimeout(() => (paused = false), 6000);
    };
    list.addEventListener("pointerdown", pause);
    list.addEventListener("touchstart", pause, { passive: true });
    list.addEventListener("wheel", pause, { passive: true });

    return () => {
      clearInterval(timer);
      clearTimeout(resume);
      observer.disconnect();
      list.removeEventListener("pointerdown", pause);
      list.removeEventListener("touchstart", pause);
      list.removeEventListener("wheel", pause);
    };
  }, []);

  return (
    <nav aria-label={label} className="relative z-10 -mt-6 px-4 sm:px-6">
      <div className="mx-auto w-fit max-w-full overflow-hidden rounded-full border border-white/10 bg-[#161626] shadow-2xl shadow-black/40">
        <ul
          ref={listRef}
          className="scrollbar-hide flex gap-1 overflow-x-auto p-1.5 [mask-image:linear-gradient(to_right,transparent,black_20px,black_calc(100%-20px),transparent)] md:[mask-image:none]"
          style={{ scrollbarWidth: "none" }}
        >
          {pillars.map((p) => (
            <li key={p.id} className="flex-shrink-0">
              <a
                href={`#${p.id}`}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-white/10 hover:text-white"
              >
                <p.icon className="h-4 w-4 text-primary-light" aria-hidden="true" />
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default function ServicesContent() {
  const { t } = useLang();
  const sp = t.servicesPage;
  const pillars = getPillars(t);

  return (
    <>
      {/* En-tête de page + robot animé à droite du texte (grand écran) */}
      <div className="relative">
        <PageHero
          title={sp.title}
          intro={sp.intro}
        />
        <ServicesRobot />
      </div>

      {/* Menu des domaines : reste à sa place ; sur mobile il défile tout seul */}
      <ServicesNav pillars={pillars} label={sp.navLabel} />

      {pillars.map((p, i) => (
        <section key={p.id} id={p.id} className="relative px-4 py-16 sm:px-6 md:py-24">
          {i % 2 === 0 && (
            <div aria-hidden="true" className="pointer-events-none absolute top-1/4 left-0 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
          )}
          <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <Reveal>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light shadow-lg shadow-primary/30">
                <p.icon className="h-7 w-7 text-white" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-3xl font-bold md:text-4xl">{p.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{p.summary}</p>
              <p className="mt-6 inline-block rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-muted">
                <span className="font-semibold text-white">{t.common.forWho}</span>
                {p.forWho}
              </p>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              {p.items.map((item, j) => (
                <Reveal key={item.title} delay={j * 0.08}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.06]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary-light transition-colors group-hover:bg-primary group-hover:text-white">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-white/10 px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold md:text-4xl">{sp.faqTitle}</h2>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {sp.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-white">
                  {f.q}
                  <span className="text-2xl leading-none text-primary-light transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={sp.ctaTitle} />
    </>
  );
}