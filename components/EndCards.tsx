"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG, SITE } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
const CARDS = [
  { img: IMG.mGreenJacket, title: "Bold frames,\nbold look.", cta: "Shop sunglasses", pos: "object-[50%_10%]" },
  { img: IMG.mBeanie, title: "Everyday frames\nfor everyone.", cta: "Browse all frames", pos: "object-[50%_10%]" },
];
export default function EndCards() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".ec").forEach((c) => {
        gsap.from(c, { y: 100, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%", once: true } });
        gsap.fromTo(c.querySelector("img"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom 40%", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="shop" className="mx-auto max-w-7xl scroll-mt-16 px-3 py-10 md:px-6 md:py-16">
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {CARDS.map((c) => (
          <div key={c.title} className="ec relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink md:aspect-[5/6]">
            <img src={c.img} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${c.pos}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9">
              <h3 data-split className="h-bold whitespace-pre-line text-[clamp(24px,2.6vw,40px)]">{c.title}</h3>
              <a href={SITE} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink">{c.cta}</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
