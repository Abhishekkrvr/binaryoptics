"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS, SITE, rupee } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
const FACES = [
  { id: "round", label: "Round", path: "M40 6a32 36 0 1 0 .01 0z", note: "Soft curves, similar width and length. Angular frames add definition.", shapes: ["Square"] },
  { id: "square", label: "Square", path: "M14 10h52a6 6 0 0 1 6 6v46c0 18-16 30-32 30S8 80 8 62V16a6 6 0 0 1 6-6z", note: "Strong jaw and forehead. Round or cat-eye frames soften the lines.", shapes: ["Round", "Cat-eye"] },
  { id: "oval", label: "Oval", path: "M40 4c18 0 28 20 28 44S58 94 40 94 12 72 12 48 22 4 40 4z", note: "Balanced proportions. Most shapes work, so go with what you like.", shapes: ["Round", "Square", "Cat-eye"] },
  { id: "heart", label: "Heart", path: "M10 30Q10 6 40 6Q70 6 70 30Q70 56 40 94Q10 56 10 30z", note: "Wider forehead, narrow chin. Round and cat-eye frames balance the top.", shapes: ["Round", "Cat-eye"] },
];
export default function FaceGuide() {
  const [sel, setSel] = useState("oval");
  const root = useRef<HTMLElement>(null), first = useRef(true);
  const face = FACES.find((f) => f.id === sel)!;
  const picks = PRODUCTS.filter((p) => face.shapes.includes(p.shape)).slice(0, 4);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".fg-in", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tw = gsap.fromTo(".fg-pick", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.07, ease: "power2.out", clearProps: "all" });
    return () => { tw.kill(); };
  }, [sel]);
  return (
    <section ref={root} id="fit" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-24 md:py-32">
      <div className="fg-in mb-10 max-w-xl"><p className="eyebrow mb-4">Find your fit</p><h2 data-split className="h-display text-[clamp(33px,4.6vw,64px)]">Not sure which shape suits you?</h2><p className="mt-4 text-[15px] text-black/60">Pick your face shape and see frames that tend to balance it. It is a general guide, not a rule.</p></div>
      <div className="fg-in grid grid-cols-2 gap-3 md:grid-cols-4" role="radiogroup" aria-label="Face shape">
        {FACES.map((f) => (
          <button key={f.id} role="radio" aria-checked={sel === f.id} onClick={() => setSel(f.id)} className={`rounded-3xl p-5 text-center transition-colors ${sel === f.id ? "bg-blue text-white" : "bg-white hover:bg-black/[0.04]"}`}>
            <svg viewBox="0 0 80 100" className="mx-auto h-24 w-auto" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden><path d={f.path} /></svg>
            <span className="mt-3 block text-sm font-semibold">{f.label}</span>
          </button>
        ))}
      </div>
      <div className="fg-in mt-8">
        <p className="text-[15px]"><span className="font-semibold">{face.label} face.</span> <span className="text-black/60">{face.note}</span></p>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {picks.map((p) => (
            <a key={p.id} href={SITE} target="_blank" rel="noopener noreferrer" className="fg-pick group block">
              <div className="overflow-hidden rounded-2xl bg-white"><img src={p.img} alt={p.name} loading="lazy" width={400} height={400} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <p className="mt-2 text-[13px] font-semibold leading-snug">{p.name}</p>
              <p className="text-[13px] text-black/55">{p.price ? rupee(p.price) : "See price on the store"}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
