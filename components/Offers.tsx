"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
const PANELS = [
  { n: "01", lines: ["Upto", "50% off"], c: "bg-blue text-lime" },
  { n: "02", lines: ["3 Free", "Gifts"], c: "bg-lime text-ink" },
  { n: "03", lines: ["Free", "Shipping"], c: "bg-ink text-white" },
  { n: "04", lines: ["Free", "Clear Lens"], c: "bg-white text-blue" },
];
export default function Offers() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const ctx = gsap.context(() => {
      const dist = () => (track.current as HTMLElement).scrollWidth - window.innerWidth;
      const tween = gsap.to(track.current, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist() * 1.2, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      gsap.to(".of-bar", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist() * 1.2, scrub: true } });
      gsap.utils.toArray<HTMLElement>(".of-panel").forEach((p, i) => {
        gsap.fromTo(p, { scale: 0.9, borderRadius: 64 }, { scale: 1, borderRadius: 36, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tween, start: "left right", end: "left 55%", scrub: true } });
        gsap.fromTo(p.querySelector(".of-no"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tween, start: "left 90%", end: "left 55%", scrub: true } });
        gsap.to(p.querySelector(".of-ring"), { rotation: 360, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        if (i === 0) {
          const o = { v: 0 }, el = p.querySelector(".of-count") as HTMLElement;
          ScrollTrigger.create({ trigger: p, containerAnimation: tween, start: "left 75%", once: true, onEnter: () => gsap.to(o, { v: 50, duration: 1.4, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.round(o.v)); } }) });
        }
      });
      document.fonts.ready.then(() => {
        if (cancelled) return;
        ctx.add(() => {
          gsap.utils.toArray<HTMLElement>(".of-line").forEach((el) => {
            const panel = el.closest(".of-panel") as HTMLElement;
            SplitText.create(el, { type: "chars", onSplit: (s) => gsap.from(s.chars, { yPercent: 110, rotateX: -60, transformOrigin: "50% 100%", ease: "power4.out", duration: 0.9, stagger: 0.035, scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 70%", toggleActions: "play none none reverse" } }) });
          });
        });
      });
    }, root);
    return () => { cancelled = true; ctx.revert(); };
  }, []);
  return (
    <section ref={root} className="relative h-[100dvh] overflow-hidden">
      <div className="absolute left-5 top-20 z-10 flex items-center gap-4 md:left-10"><p className="eyebrow">Offers</p><span className="relative block h-[2px] w-24 bg-black/10"><span className="of-bar absolute inset-0 origin-left scale-x-0 bg-blue" /></span></div>
      <div ref={track} className="flex h-full w-max items-center gap-4 px-5 pt-16 md:gap-6 md:px-10">
        {PANELS.map((p, i) => (
          <article key={p.n} className={`of-panel relative flex h-[66dvh] w-[88vw] shrink-0 flex-col justify-between overflow-hidden rounded-[36px] p-6 md:w-[64vw] md:p-12 ${p.c}`}>
            <span className="of-no text-sm font-semibold opacity-70">{p.n} / 04</span>
            <svg className="of-ring pointer-events-none absolute -right-10 -top-10 h-44 w-44 opacity-25 md:h-72 md:w-72" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 4"><circle cx="50" cy="50" r="46" /><circle cx="50" cy="50" r="30" /></svg>
            <h3 className="h-display text-[clamp(48px,min(15vw,21dvh),190px)] leading-[1]" aria-label={p.lines.join(" ")}>
              {p.lines.map((l, k) => (
                <span key={l} className="block overflow-hidden pb-[0.2em] -mb-[0.1em]"><span className="of-line inline-block">{i === 0 && k === 1 ? <><span className="of-count">50</span>% off</> : l}</span></span>
              ))}
            </h3>
          </article>
        ))}
        <div className="w-[6vw] shrink-0" />
      </div>
    </section>
  );
}
