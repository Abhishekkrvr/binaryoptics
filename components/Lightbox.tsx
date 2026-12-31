"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Product, SITE, rupee, waLink } from "@/lib/data";

export default function Lightbox({ items, index, onClose, onIndex }: { items: Product[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null), closeBtn = useRef<HTMLButtonElement>(null);
  const p = items[index];
  const sx = useRef(0);
  const prev = () => onIndex((index - 1 + items.length) % items.length);
  const next = () => onIndex((index + 1) % items.length);
  useEffect(() => {
    const html = document.documentElement, old = html.style.overflow;
    html.style.overflow = "hidden";
    const last = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowLeft") prev(); if (e.key === "ArrowRight") next(); };
    window.addEventListener("keydown", key);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(".lb-bg", { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(".lb-panel", { y: 40, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" });
    }
    return () => { window.removeEventListener("keydown", key); html.style.overflow = old; last?.focus?.(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);
  return (
    <div ref={box} role="dialog" aria-modal="true" aria-label={p.name} data-lenis-prevent className="fixed inset-0 z-[90] flex items-center justify-center p-3 md:p-8">
      <div className="lb-bg absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} />
      <div className="lb-panel relative grid max-h-[92vh] w-full max-w-5xl overflow-auto rounded-[28px] bg-paper md:grid-cols-[1.15fr_1fr]">
        <div className="relative bg-white" onTouchStart={(e) => { sx.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - sx.current; if (Math.abs(dx) > 50) (dx < 0 ? next : prev)(); }}><img key={p.id} src={p.img} alt={p.name} className="aspect-square w-full object-cover" /></div>
        <div className="flex flex-col justify-between gap-8 p-6 md:p-10">
          <div>
            <p className="eyebrow mb-3">{p.type} · {p.shape}</p>
            <h3 className="h-display text-[clamp(26px,3.1vw,40px)]">{p.name}</h3>
            {p.price ? <p className="mt-5 flex items-baseline gap-3"><span className="text-4xl font-semibold tracking-tight">{rupee(p.price)}</span><s className="text-black/40">{rupee(p.mrp!)}</s></p> : <p className="mt-5 text-black/55">See the price on binaryoptics.in</p>}
            <p className="mt-4 text-sm text-black/55">Clear lens free with any frame · 3 Free Gifts · Free Shipping</p>
          </div>
          <div>
            <a href={waLink(`Hi Binary Optics, I want to order: ${p.name}${p.price ? ` (${rupee(p.price)})` : ""}`)} target="_blank" rel="noopener noreferrer" className="btn-ink w-full justify-center !bg-[#1fa855]">Order on WhatsApp</a>
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="btn-line mt-2 w-full justify-center">View on binaryoptics.in ↗</a>
            <div className="mt-4 flex items-center justify-between text-sm font-semibold">
              <button onClick={prev} className="rounded-full px-4 py-3 hover:bg-black/5" aria-label="Previous frame">← Prev</button>
              <span className="text-black/40">{index + 1} / {items.length}</span>
              <button onClick={next} className="rounded-full px-4 py-3 hover:bg-black/5" aria-label="Next frame">Next →</button>
            </div>
          </div>
        </div>
        <button ref={closeBtn} onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-ink text-lg text-white">×</button>
      </div>
    </div>
  );
}
