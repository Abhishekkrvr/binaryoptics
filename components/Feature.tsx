"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG, SITE } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
export default function Feature() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".ft-card", { scale: 0.88, borderRadius: 90 }, { scale: 1, borderRadius: 32, ease: "none", scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 25%", scrub: true } });
      gsap.fromTo(".ft-img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 90%", end: "bottom 40%", scrub: true } });
      gsap.from(".ft-t", { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 55%", once: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="px-3 md:px-6">
      <div className="ft-card relative mx-auto grid min-h-[78vh] max-w-7xl overflow-hidden rounded-[32px] bg-blue text-white md:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-between p-7 md:p-12">
          <p className="ft-t text-[11px] font-semibold uppercase tracking-[.14em] text-white/80">Binary Optics</p>
          <div>
            <h2 className="ft-t h-bold text-[clamp(28px,3.8vw,56px)]">Your next favourite pair is waiting.</h2>
            <p className="ft-t mt-5 max-w-sm text-[15px] text-white/85">From glossy black sunglasses to light, clear eyeglasses. Find the shape that suits you.</p>
            <a href={SITE} target="_blank" rel="noreferrer" className="ft-t mt-7 inline-flex rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink">Shop the store</a>
          </div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden md:min-h-0">
          <img src={IMG.mCat} alt="Model wearing black cat-eye sunglasses" className="ft-img absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        </div>
      </div>
    </section>
  );
}
