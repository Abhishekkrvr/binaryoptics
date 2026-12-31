"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE, byId, rupee } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
const PICKS = ["navy-round", "cat-eye", "black-square"];
const TONE = ["bg-white text-ink", "bg-lime text-ink", "bg-blue text-white"];
export default function Prices() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".pc").forEach((card, i, all) => {
        const el = card.querySelector(".pnum") as HTMLElement, end = Number(el.dataset.v), o = { v: 0 };
        // each card rolls its own price when IT enters
        ScrollTrigger.create({ trigger: card, start: "top 72%", once: true, onEnter: () => {
          gsap.to(o, { v: end, duration: 1.3, ease: "power3.out", onUpdate: () => { el.textContent = "₹" + Math.round(o.v).toLocaleString("en-IN"); }, onComplete: () => { el.textContent = "₹" + end.toLocaleString("en-IN"); } });
          gsap.from(card.querySelectorAll(".pc-in"), { y: 30, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 });
        } });
        gsap.from(card, { y: 80, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 92%", once: true } });
        mm.add("(max-width: 767px)", () => {
          // deck effect: previous card shrinks back as the next one slides over it
          if (i < all.length - 1) gsap.to(card.querySelector(".pc-dim"), { opacity: 0.55, ease: "none", scrollTrigger: { trigger: all[i + 1], start: "top 85%", end: "top 25%", scrub: true } });
        });
      });
    }, root);
    const fab = ScrollTrigger.create({ trigger: root.current, start: "top 85%", end: "bottom 15%", onToggle: (self) => { if (window.innerWidth < 768) gsap.to(".wa-fab", { autoAlpha: self.isActive ? 0 : 1, duration: 0.25 }); } });
    return () => { fab.kill(); mm.revert(); ctx.revert(); };
  }, []);
  return (
    <section ref={root} id="prices" className="scroll-mt-16 rounded-[32px] bg-ink px-5 py-20 text-white md:mx-4 md:rounded-[48px] md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-3xl md:mb-14"><p className="eyebrow mb-4 !text-white/60">Offer prices</p><h2 data-split className="h-display text-[clamp(36px,5vw,68px)]">Good frames, <span className="text-lime">honest prices.</span></h2></div>
        <div className="pgrid flex flex-col gap-[10vh] pb-4 md:grid md:grid-cols-3 md:gap-5 md:pb-0">
          {PICKS.map((id, i) => {
            const p = byId(id);
            return (
              <div key={id} style={{ top: 84 + i * 12 }} className={`pc sticky flex flex-col rounded-3xl p-5 md:static md:p-5 ${TONE[i]} ${i === 1 ? "md:-translate-y-4" : ""}`}>
                <div className="pc-dim pointer-events-none absolute inset-0 z-10 rounded-3xl bg-ink opacity-0" />
                <div className="pc-in overflow-hidden rounded-2xl"><img src={p.img} alt={p.name} loading="lazy" className="aspect-[16/10] w-full object-cover" /></div>
                <p className="pc-in mt-5 text-[11px] font-semibold uppercase tracking-[.14em] opacity-60">{p.type}</p>
                <h3 className="pc-in mt-1 text-[18px] font-semibold leading-snug">{p.name}</h3>
                <div className="pc-in mt-4 flex items-baseline gap-2"><span data-v={p.price} className="pnum text-[48px] font-semibold leading-none tracking-tight">{rupee(p.price!)}</span><s className="opacity-50">{rupee(p.mrp!)}</s></div>
                <a href={SITE} target="_blank" rel="noreferrer" className={`pc-in mt-5 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold ${i === 2 ? "bg-lime text-ink" : "bg-ink text-white"}`}>Shop this frame</a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
