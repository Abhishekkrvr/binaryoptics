"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Glasses from "./Glasses";

export default function Loader() {
  const root = useRef<HTMLDivElement>(null), num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("bo-intro"); sessionStorage.setItem("bo-intro", "1"); } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setGone(true); return; }
    const html = document.documentElement; html.style.overflow = "hidden";
    const c = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => { html.style.overflow = ""; setGone(true); } });
    tl.fromTo(".ld-icon path, .ld-icon circle, .ld-icon rect", { strokeDasharray: 200, strokeDashoffset: 200 }, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut", stagger: 0.08 }, 0)
      .to(c, { v: 100, duration: 1.1, ease: "power1.inOut", onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(c.v)); } }, 0)
      .from(".ld-word", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" }, 0.2)
      .to(".ld-inner", { y: -30, opacity: 0, duration: 0.35, ease: "power2.in" }, 1.25)
      .to(root.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, 1.4);
    return () => { tl.kill(); html.style.overflow = ""; };
  }, []);
  if (gone) return null;
  return (
    <div ref={root} className="bo-loader fixed inset-0 z-[100] grid place-items-center bg-blue text-lime" aria-hidden>
      <div className="ld-inner flex flex-col items-center gap-5">
        <div className="ld-icon"><Glasses shape="round" className="h-14 w-auto" /></div>
        <p className="ld-word text-2xl font-semibold tracking-tight">Binary Optics</p>
        <span ref={num} className="text-xs tabular-nums text-lime/60">0</span>
      </div>
    </div>
  );
}
