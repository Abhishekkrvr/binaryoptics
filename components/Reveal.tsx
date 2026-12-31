"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
const WORDS = "Whether you need protection from the sun or sharper sight every day, {img} there is a frame at Binary Optics made for the way you live.".split(" ");
export default function Reveal() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { gsap.set(".rw", { color: "#0a0a0a" }); return; }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 55%", scrub: true } });
      tl.fromTo(".rw", { color: "rgba(10,10,10,0.16)" }, { color: "#0a0a0a", stagger: 1, duration: 1, ease: "none" })
        .fromTo(".rimg", { scale: 0.5, opacity: 0.3, rotation: -12 }, { scale: 1, opacity: 1, rotation: 0, duration: 4, ease: "none" }, 6);
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="mx-auto max-w-5xl px-5 py-32 md:py-48">
      <p className="h-display text-center text-[clamp(31px,4.6vw,64px)] leading-[1.3]">
        {WORDS.map((w, i) => w === "{img}"
          ? <span key={i} className="rimg mx-2 inline-block h-[0.95em] w-[1.6em] translate-y-[0.18em] overflow-hidden rounded-full bg-white align-baseline shadow-card"><img src={IMG.royalBlue} alt="" className="h-full w-full object-cover" /></span>
          : <span key={i} className="rw inline-block pr-[0.25em]">{w}</span>)}
      </p>
    </section>
  );
}
