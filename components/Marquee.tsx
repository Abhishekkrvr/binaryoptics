"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import Glasses, { type Shape } from "./Glasses";

const ITEMS: [string, Shape][] = [["Sunglasses", "cat"], ["Eyeglasses", "round"], ["Clear lens free", "square"], ["3 Free Gifts", "round"], ["Free Shipping", "cat"], ["Prescription ready", "square"], ["Square · Round · Cat-eye", "cat"]];
export default function Marquee() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tw = gsap.to(track.current, { xPercent: -50, duration: 34, ease: "none", repeat: -1 });
    const st = ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        const boost = Math.min(Math.abs(self.getVelocity()) / 350, 6);
        gsap.to(tw, { timeScale: self.direction * (1 + boost), duration: 0.25, overwrite: true });
        gsap.to(tw, { timeScale: self.direction, duration: 1.2, delay: 0.25, overwrite: "auto" });
      },
    });
    return () => { st.kill(); tw.kill(); };
  }, []);
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden bg-blue py-5 text-lime">
      <div ref={track} className="flex w-max items-center gap-10 whitespace-nowrap text-[clamp(26px,4vw,52px)] font-semibold tracking-tight">
        {[0, 1].map((k) => <div key={k} className="flex items-center gap-10" aria-hidden={k === 1}>{row.map(([t, s], i) => <span key={i} className="flex items-center gap-10">{t}<Glasses shape={s} className="h-[0.9em] w-auto" /></span>)}</div>)}
      </div>
    </div>
  );
}
