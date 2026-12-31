"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG, SITE, waLink } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
const THUMBS = [IMG.yellowSquare, IMG.royalBlue, IMG.wayfarer, IMG.greyRound, IMG.blackFullrim];
export default function MoreCta() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".mc-t", { scale: 0.3, opacity: 0, rotation: (i) => (i % 2 ? 20 : -20), duration: 0.8, ease: "back.out(1.7)", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
      gsap.from(".mc-in", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="more" className="mx-auto max-w-5xl px-5 py-24 text-center md:py-36">
      <div className="mb-8 flex justify-center -space-x-5">
        {THUMBS.map((s, i) => <img key={i} src={s} alt="" loading="lazy" width={120} height={120} className="mc-t h-16 w-16 rounded-full border-4 border-paper bg-white object-cover shadow-card md:h-24 md:w-24" />)}
      </div>
      <h2 className="mc-in h-display text-[clamp(36px,6.0vw,88px)]">Want to see more frames?</h2>
      <p className="mc-in mx-auto mt-5 max-w-md text-[15px] text-black/60">The full collection of sunglasses and eyeglasses is on our store.</p>
      <a href={SITE} target="_blank" rel="noopener noreferrer" className="mc-in btn-ink mt-8 !px-8 !py-4 !text-base" data-cursor="Open">Visit binaryoptics.in ↗</a>
      <p className="mc-in mt-4 text-sm text-black/55">or <a href={waLink("Hi Binary Optics, I want to know more about your frames.")} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">chat with us on WhatsApp</a></p>
    </section>
  );
}
