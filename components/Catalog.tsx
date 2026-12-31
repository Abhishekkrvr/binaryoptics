"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS, SITE, rupee } from "@/lib/data";
import Lightbox from "./Lightbox";

gsap.registerPlugin(ScrollTrigger);
const TABS = ["Sunglasses", "Eyeglasses"] as const;
export default function Catalog() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Sunglasses");
  const [open, setOpen] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null), grid = useRef<HTMLDivElement>(null), first = useRef(true);
  const list = PRODUCTS.filter((p) => p.type === tab);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !grid.current) return;
    const kids = grid.current.children;
    if (first.current) { first.current = false; const tw = gsap.from(kids, { y: 50, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: grid.current, start: "top 85%", once: true } }); return () => { tw.scrollTrigger?.kill(); tw.kill(); }; }
    const tw = gsap.fromTo(kids, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out", stagger: 0.07, clearProps: "all" });
    return () => { tw.kill(); };
  }, [tab]);
  return (
    <section ref={root} id="catalog" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-24 md:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-4">The collection</p>
          <h2 data-split className="h-display text-[clamp(33px,4.6vw,64px)]">Two ways to see better.</h2>
        </div>
        <div className="inline-flex rounded-full bg-black/[0.06] p-1" role="tablist">
          {TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setOpen(null); }} className={`rounded-full px-5 py-3 text-sm font-semibold transition-colors ${tab === t ? "bg-blue text-white" : "text-black/55 hover:text-black"}`}>{t}</button>)}
        </div>
      </div>
      <div ref={grid} className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {list.map((p) => (
          <button key={p.id} onClick={() => setOpen(list.indexOf(p))} data-cursor="View" data-tilt className="group block text-left" aria-label={`View ${p.name}`}>
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_1px_0_rgba(0,0,0,.06)]"><img src={p.img} alt={p.name} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" /></div>
            <h3 className="mt-3 text-[14px] font-semibold leading-snug md:text-[15px]">{p.name}</h3>
            {p.price ? <p className="mt-1 text-sm"><span className="font-semibold">{rupee(p.price)}</span> <s className="ml-1 text-black/40">{rupee(p.mrp!)}</s></p> : <p className="mt-1 text-sm text-black/50 underline underline-offset-4">See price on the store</p>}
          </button>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-black/55">Want to see more frames?</p>
        <a href={SITE} target="_blank" rel="noopener noreferrer" className="btn-ink">Browse all frames on binaryoptics.in ↗</a>
      </div>
      {open !== null && <Lightbox items={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
