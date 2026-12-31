"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
// [src, left%, top%, width(px), rotate, speed]
const TILES: [string, number, number, number, number, number][] = [
  [IMG.mYellow, 2, 4, 150, -4, 0.5], [IMG.catEye, 17, 0, 120, 3, 1], [IMG.mRedSun, 33, 6, 140, -2, 0.7], [IMG.greySquare, 52, 0, 118, 4, 1.2],
  [IMG.mRacer, 68, 5, 140, -3, 0.6], [IMG.navyRound, 85, 2, 120, 5, 0.9],
  [IMG.blackSun, 0, 36, 130, 3, 1.1], [IMG.brownSun, 88, 34, 130, -4, 0.8],
  [IMG.wayfarer, 6, 62, 125, -3, 0.7], [IMG.mRimless, 80, 60, 130, 3, 1],
  [IMG.royalBlue, 22, 72, 115, 4, 1.2], [IMG.mAmber, 70, 76, 115, -5, 0.6],
];
const M = [IMG.mYellow, IMG.catEye, IMG.mRedSun, IMG.navyRound, IMG.mRacer, IMG.wayfarer];
export default function Mosaic() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".mt").forEach((t) => {
        const s = Number(t.dataset.speed);
        gsap.from(t, { scale: 0.4, opacity: 0, duration: 0.9, ease: "back.out(1.6)", scrollTrigger: { trigger: root.current, start: "top 70%", once: true }, delay: Math.random() * 0.4 });
        gsap.to(t, { y: -140 * s, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      if (window.innerWidth >= 768) gsap.fromTo(".mfeat", { y: 140, scale: 0.92 }, { y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 50%", end: "bottom 85%", scrub: true } });
      gsap.from(".mm-tile", { y: 50, scale: 0.8, opacity: 0, duration: 0.7, ease: "back.out(1.5)", stagger: 0.08, scrollTrigger: { trigger: ".mm-tile", start: "top 90%", once: true } });
      gsap.from(".mhead", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative mx-auto max-w-[1500px] overflow-hidden md:h-[130vh] md:min-h-[860px]">
      {TILES.map(([src, l, t, w, r, s], i) => (
        <div key={i} data-speed={s} className="mt absolute hidden md:block" style={{ left: `${l}%`, top: `${t}%` }}>
          <div className="shadow-card overflow-hidden rounded-2xl bg-white" style={{ width: `clamp(${w * 0.55}px, ${w / 14}vw, ${w * 1.15}px)`, aspectRatio: "1", transform: `rotate(${r}deg)` }}><img src={src} alt="" loading="lazy" className="h-full w-full object-cover" /></div>
        </div>
      ))}
      <div className="mhead relative z-10 px-6 pb-8 pt-20 text-center md:absolute md:inset-x-0 md:top-[34%] md:p-0">
        <p className="eyebrow mb-4">For every face</p>
        <h2 className="h-display mx-auto max-w-3xl text-[clamp(33px,5.1vw,76px)]">You will find your fit among our frames.</h2>
      </div>
      <div className="grid grid-cols-3 gap-3 px-5 pb-6 md:hidden">
        {M.map((src, i) => (
          <div key={i} className="mm-tile shadow-card aspect-square overflow-hidden rounded-2xl bg-white" style={{ transform: `rotate(${[-3, 2, -2, 3, -2, 3][i]}deg)` }}><img src={src} alt="" loading="lazy" className="h-full w-full object-cover" /></div>
        ))}
      </div>
      <div className="mfeat relative z-20 mx-auto mb-16 w-[min(64vw,260px)] md:absolute md:left-1/2 md:top-[62%] md:mb-0 md:w-[min(56vw,230px)] md:-translate-x-1/2">
        <div className="shadow-card relative overflow-hidden rounded-[22px] bg-lime"><img src={IMG.mSelfie} alt="Model wearing gold-rim eyeglasses" className="aspect-[3/4] w-full object-cover" /><span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-semibold">Find your fit</span></div>
      </div>
    </section>
  );
}
