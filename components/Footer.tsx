"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { SITE, WHATSAPP_DISPLAY, waLink } from "@/lib/data";
import Glasses from "./Glasses";

gsap.registerPlugin(ScrollTrigger, SplitText);
export default function Footer() {
  const root = useRef<HTMLElement>(null), word = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = word.current!;
    const fit = () => {
      el.style.fontSize = "100px";
      const avail = el.parentElement!.clientWidth;
      el.style.fontSize = `${(100 * avail) / el.scrollWidth}px`;
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el.parentElement!);
    document.fonts.ready.then(fit);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => ro.disconnect();
    let split: SplitText | undefined;
    const fab = ScrollTrigger.create({ trigger: root.current, start: "top 92%", onToggle: (self) => gsap.to(".wa-fab", { autoAlpha: self.isActive ? 0 : 1, y: self.isActive ? 20 : 0, duration: 0.3 }) });
    const ctx = gsap.context(() => {
      document.fonts.ready.then(() => {
        split = new SplitText(el, { type: "chars" });
        gsap.from(split.chars, { yPercent: 120, rotate: 8, duration: 1, ease: "power4.out", stagger: 0.04, scrollTrigger: { trigger: el, start: "top 95%", once: true } });
      });
      gsap.from(".ft-col > *", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
      gsap.to(".ft-spin", { rotation: 360, duration: 12, ease: "none", repeat: -1 });
    }, root);
    return () => { ro.disconnect(); fab.kill(); split?.revert(); ctx.revert(); };
  }, []);
  return (
    <footer ref={root} className="relative mx-3 mt-10 overflow-hidden rounded-t-[32px] bg-ink px-6 pb-20 pt-14 md:pb-6 text-white md:mx-6 md:px-12 md:pt-20">
      <div className="ft-col relative grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="h-display max-w-md text-[clamp(28px,3.2vw,44px)] leading-[1.05]">Good frames,<br /><span className="text-lime">honest prices.</span></p>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/60">Binary Optics is an online store for prescription glasses and sunglasses.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="btn-ink !bg-white !text-ink">Visit binaryoptics.in ↗</a>
            <a href={waLink("Hi Binary Optics, I want to know more about your frames.")} target="_blank" rel="noopener noreferrer" className="btn-ink !bg-[#1fa855]">WhatsApp us</a>
          </div>
        </div>
        <div><p className="eyebrow mb-4 !text-white/60">Explore</p><ul className="space-y-2.5 text-[15px]">{[["Collection", "#catalog"], ["Find your fit", "#fit"], ["Offer prices", "#prices"], ["Back to top", "#top"]].map(([t, h]) => <li key={t}><a href={h} className="inline-block transition-transform hover:translate-x-1 hover:text-lime">{t}</a></li>)}</ul></div>
        <div><p className="eyebrow mb-4 !text-white/60">Contact</p><ul className="space-y-2.5 text-[15px]"><li><a href={SITE} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lime">binaryoptics.in</a></li><li><a href={waLink("Hi Binary Optics")} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lime">WhatsApp {WHATSAPP_DISPLAY}</a></li></ul></div>
      </div>
      <div className="relative mt-14 overflow-hidden pb-[0.12em] md:mt-20"><p ref={word} className="h-display inline-block whitespace-nowrap pb-[0.14em] leading-[1.05] text-white" style={{ fontSize: "12vw" }}>Binary Optics</p></div>
      <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-white/60">
        <p>© 2026 Binary Optics. All rights reserved.</p>
        <span className="flex items-center gap-4"><button type="button" onClick={() => { const l = (window as unknown as { __lenis?: { scrollTo: (n: number, o?: object) => void } }).__lenis; l ? l.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-lime px-5 text-[13px] font-semibold text-ink transition-transform hover:-translate-y-0.5">Back to top <span aria-hidden>↑</span></button><span className="hidden items-center gap-2 sm:flex"><Glasses shape="round" className="ft-spin h-4 w-auto" /> Made with care</span></span>
      </div>
    </footer>
  );
}
