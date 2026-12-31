"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const W = ["Eyeglasses", "Sunglasses", "Prescription glasses"];
export default function Ticker() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tw = gsap.fromTo(track.current, { xPercent: -50 }, { xPercent: 0, duration: 40, ease: "none", repeat: -1 });
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => { const b = Math.min(Math.abs(s.getVelocity()) / 350, 6); gsap.to(tw, { timeScale: -s.direction * (1 + b) * -1, duration: 0.25, overwrite: true }); gsap.to(tw, { timeScale: s.direction, duration: 1.2, delay: 0.25, overwrite: "auto" }); } });
    return () => { st.kill(); tw.kill(); };
  }, []);
  const row = [...W, ...W];
  return (
    <div className="overflow-hidden py-6 md:py-10" aria-hidden>
      <div ref={track} className="flex w-max whitespace-nowrap text-[clamp(56px,11vw,150px)] font-semibold leading-none tracking-tighter">
        {[0, 1].map((k) => <div key={k} className="flex items-center gap-8 pr-8">{row.map((t, i) => <span key={i} className="flex items-center gap-8"><span className={i % 2 ? "text-ink" : "text-transparent"} style={i % 2 ? undefined : { WebkitTextStroke: "1.5px #0a0a0a" }}>{t}</span><span className="text-blue">✦</span></span>)}</div>)}
      </div>
    </div>
  );
}
