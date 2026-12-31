"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = gsap.utils.toArray<HTMLElement>("[data-split]");
    if (reduce) { gsap.set(targets, { visibility: "visible" }); return; }
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let cancelled = false;
    const ctx = gsap.context(() => {
      // scroll progress bar
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // magnetic buttons (desktop only)
      if (fine) {
        gsap.utils.toArray<HTMLElement>(".btn-ink, .btn-line, [data-magnetic]").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" }), y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
          el.addEventListener("mousemove", (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.25); y((e.clientY - r.top - r.height / 2) * 0.35); });
          el.addEventListener("mouseleave", () => { x(0); y(0); });
        });
      }


      // scroll-velocity skew on cards
      const skewEls = gsap.utils.toArray<HTMLElement>("[data-tilt], .sc-card");
      const setSkew = skewEls.map((el) => gsap.quickTo(el, "skewY", { duration: 0.5, ease: "power3" }));
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => { const v = gsap.utils.clamp(-4, 4, self.getVelocity() / -400); setSkew.forEach((f) => f(v)); } });
      // 3D hover tilt (desktop)
      if (fine) {
        gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
          gsap.set(el, { transformPerspective: 900 });
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" }), ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
          el.addEventListener("mousemove", (e) => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 12); rx(((e.clientY - r.top) / r.height - 0.5) * -12); });
          el.addEventListener("mouseleave", () => { rx(0); ry(0); });
        });
      }
      // section headings underline-grow and parallax on images
      gsap.utils.toArray<HTMLElement>(".eyebrow:not(.eyebrow-in)").forEach((el) => gsap.from(el, { x: -24, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));

      // split-text headings: lines slide up from a mask
      document.fonts.ready.then(() => {
        if (cancelled) return;
        ctx.add(() => {
          targets.forEach((el) => {
            SplitText.create(el, {
              type: "lines", mask: "lines", autoSplit: true,
              onSplit(self) {
                gsap.set(el, { visibility: "visible" });
                return gsap.from(self.lines, { yPercent: 115, rotate: 3, duration: 1, ease: "power4.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
              },
            });
          });
          ScrollTrigger.refresh();
        });
      });
    });
    return () => { cancelled = true; ctx.revert(); };
  }, []);
  return <div className="progress pointer-events-none fixed left-0 top-0 z-[60] h-[3px] w-full origin-left scale-x-0 bg-blue" aria-hidden />;
}
