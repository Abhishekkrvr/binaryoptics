"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG, SITE } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
export default function Showcase() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".sc-text > *", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
      gsap.from(".sc-card", { y: 120, opacity: 0, rotation: 0, duration: 1, ease: "power3.out", stagger: 0.15, scrollTrigger: { trigger: ".sc-stack", start: "top 80%", once: true } });
      gsap.from(".sc-bubble", { scale: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.15, delay: 0.5, scrollTrigger: { trigger: ".sc-stack", start: "top 75%", once: true } });
      gsap.to(".sc-bubble", { y: -9, repeat: -1, yoyo: true, duration: 2.2, ease: "sine.inOut", stagger: 0.4 });
      gsap.utils.toArray<HTMLElement>(".sc-card").forEach((c, i) => gsap.to(c, { y: (i % 2 ? 40 : -40), ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }));
    }, root);
    return () => ctx.revert();
  }, []);
  const bubble = "sc-bubble absolute z-10 rounded-full px-3 py-1.5 text-[12px] font-semibold text-white shadow-lg";
  return (
    <section ref={root} id="about" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-28 md:grid-cols-2 md:py-40">
      <div className="sc-text">
        <p className="eyebrow mb-5">Online eyewear store</p>
        <h2 data-split className="h-display text-[clamp(36px,5.1vw,72px)]">Shop sunglasses <span className="text-black/35">&amp; eyeglasses, and pick the fit that feels like you.</span></h2>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-black/60">Binary Optics is an online store for prescription glasses and sunglasses. Choose a frame you like, then add your lenses.</p>
        <div className="mt-8 flex gap-3"><a href={SITE} target="_blank" rel="noreferrer" className="btn-ink">Visit the store</a><a href="#catalog" className="btn-line">Browse frames</a></div>
      </div>
      <div className="sc-stack relative mx-auto h-[420px] w-full max-w-[480px] md:h-[520px]">
        <div className="sc-card shadow-card absolute left-0 top-[8%] w-[56%] rotate-[-6deg] overflow-hidden rounded-2xl bg-white"><img src={IMG.catEye} alt="Ocean blue cat-eye sunglasses" className="aspect-square w-full object-cover" /></div>
        <div className="sc-card shadow-card absolute right-0 top-0 w-[52%] rotate-[5deg] overflow-hidden rounded-2xl bg-white"><img src={IMG.blackSun} alt="Glossy black square sunglasses" className="aspect-square w-full object-cover" /></div>
        <div className="sc-card shadow-card absolute bottom-0 left-[22%] w-[58%] rotate-[-2deg] overflow-hidden rounded-2xl bg-white"><img src={IMG.navyRound} alt="Navy blue round eyeglasses" className="aspect-square w-full object-cover" /></div>
        <span className={`${bubble} left-[2%] top-[2%] bg-ink`}>Cat-eye</span>
        <span className={`${bubble} right-[4%] top-[42%] bg-lime !text-ink`}>Square</span>
        <span className={`${bubble} bottom-[6%] left-[4%] bg-ink`}>Round</span>
      </div>
    </section>
  );
}
