"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { IMG, SITE, waLink } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, SplitText);
// last item is the top card of the stack
const CARDS = [IMG.mWhite, IMG.mTurq, IMG.mRed, IMG.mSizzle, IMG.mBrown];
const POS = ["50% 22%", "50% 35%", "50% 30%", "50% 18%", "50% 35%"];
const ROT = [-8, 5, -2, 7, -5];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let off: (() => void) | undefined;
    // wait for the loader to lift on a first visit
    const D = document.documentElement.classList.contains("seen") || reduce ? 0 : 1.5;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".hcard");
      gsap.set(cards, { xPercent: -50, yPercent: -50, rotation: (i) => ROT[i], x: (i) => (i - 2) * 6, zIndex: (i) => i });
      if (reduce) { gsap.set(".hero-cta", { opacity: 1 }); return; }
      document.fonts.ready.then(() => ctx.add(() => {
        SplitText.create(".hw", { type: "chars", onSplit: (self) => {
          const chars = self.chars as HTMLElement[];
          const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
          if (fine) {
            const h = (e: MouseEvent) => chars.forEach((c) => { const r = c.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), t = Math.max(0, 1 - Math.hypot(dx, dy) / 170); gsap.to(c, { y: -14 * t, scale: 1 + 0.07 * t, color: gsap.utils.interpolate("#0a0a0a", "#1e45fb", t), duration: 0.35, overwrite: "auto" }); });
            setTimeout(() => window.addEventListener("mousemove", h), (D + 1.4) * 1000);
            const prev = off; off = () => { prev?.(); window.removeEventListener("mousemove", h); };
          }
          return gsap.from(chars, { yPercent: 120, rotateX: -70, transformOrigin: "50% 100%", duration: 1, ease: "power4.out", stagger: { each: 0.03, from: "start" }, delay: 0.1 + D });
        } });
      }));
      gsap.from(".hero-chip", { scale: 0.6, opacity: 0, duration: 0.7, ease: "back.out(1.8)", stagger: 0.15, delay: 0.9 + D });
      gsap.to(".hero-chip", { y: "+=8", duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.4, delay: 1.8 + D });
      gsap.to(".hero-off", { rotation: "+=8", scale: 1.06, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2 + D });
      gsap.from(".hero-off", { scale: 0.7, opacity: 0, duration: 0.7, ease: "back.out(2)", delay: 0.7 + D });
      gsap.from(".eyebrow-in", { opacity: 0, y: 12, duration: 0.8, delay: 0.1 + D });
      gsap.from(".hero-cards", { y: 260, opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.35 + D });
      gsap.set(".hero-cards", { transformPerspective: 900 });
      const rx = gsap.quickTo(".hero-cards", "rotationX", { duration: 0.7, ease: "power3" }), ry = gsap.quickTo(".hero-cards", "rotationY", { duration: 0.7, ease: "power3" });
      const fl = gsap.utils.toArray<HTMLElement>(".hero-float").map((el) => ({ x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }), d: Number(el.dataset.d) }));
      const tilt = (nx: number, ny: number) => { ry(nx * 18); rx(ny * -14); fl.forEach((f) => f.x(nx * f.d)); };
      gsap.from(".hero-float", { scale: 0.5, opacity: 0, rotation: "+=25", duration: 0.9, ease: "back.out(1.6)", stagger: 0.15, delay: 1.1 + D });
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const hx = gsap.quickTo(".hero-head", "x", { duration: 0.8, ease: "power3" }), cx = gsap.quickTo(".hero-cards", "x", { duration: 0.8, ease: "power3" });
        const mm = (e: MouseEvent) => { const n = e.clientX / window.innerWidth - 0.5; hx(n * -24); cx(n * 36); tilt(n, e.clientY / window.innerHeight - 0.5); };
        window.addEventListener("mousemove", mm);
        off = () => window.removeEventListener("mousemove", mm);
      } else {
        // touch: tilt follows the finger without blocking scroll
        const tm = (e: TouchEvent) => { const t = e.touches[0]; tilt(t.clientX / window.innerWidth - 0.5, t.clientY / window.innerHeight - 0.5); };
        const te = () => tilt(0, 0);
        window.addEventListener("touchmove", tm, { passive: true }); window.addEventListener("touchend", te);
        off = () => { window.removeEventListener("touchmove", tm); window.removeEventListener("touchend", te); };
      }
      const spread = () => Math.min(window.innerWidth * (window.innerWidth < 768 ? 0.19 : 0.17), 250);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } });
      const mob = () => window.innerWidth < 1024;
      // mobile 2-1-2 grid: [col, row]
      const G: [number, number][] = [[-1, 0], [1, 0], [0, 1], [-1, 2], [1, 2]];
      const size = () => Math.min(window.innerWidth >= 768 ? 210 : 146, window.innerHeight * 0.17);
      const top = () => Math.max(70, (window.innerHeight * 0.66 - (size() * 2.9)) / 2 + 20);
      tl.to(cards, {
        x: (i) => (mob() ? G[i][0] * size() * 0.56 : (i - 2) * spread()),
        y: (i) => (mob() ? top() + size() / 2 + G[i][1] * size() * 0.95 - window.innerHeight * 0.66 : (i - 2) ** 2 * 16 - window.innerHeight * 0.36),
        rotation: (i) => (mob() ? [-5, 4, -2, 3, -4][i] : (i - 2) * 5),
        scale: (i, el) => (mob() ? size() / (el as HTMLElement).offsetWidth : 0.9),
        ease: "none", duration: 1,
      }, 0)
        .to(".hero-chip, .hero-float", { y: -40, opacity: 0, ease: "none", duration: 0.4 }, 0.05)
        .to(".hero-head", { y: -50, opacity: 0, ease: "none", duration: 0.6 }, 0.05)
        .fromTo(".hero-cta", { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: "none", duration: 0.4 }, 0.6);
    }, root);
    return () => { off?.(); ctx.revert(); };
  }, []);
  return (
    <section ref={root} id="top" className="relative h-[230vh]">
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        <div className="hero-head absolute inset-x-0 top-[16vh] px-6 [@media(max-height:700px)]:top-[13vh] text-center">
          <p className="eyebrow eyebrow-in mb-5 max-md:!text-[9.5px] max-md:!tracking-[.07em]">Eyeglasses · Sunglasses · Prescription glasses</p>
          <h1 className="h-display text-[clamp(50px,14vw,84px)] md:text-[clamp(44px,min(8.2vw,15dvh),124px)]">
            {["Frames made", "for your face."].map((l) => <span key={l} className="block overflow-hidden pb-[0.08em]"><span className="hw block">{l}</span></span>)}
          </h1>
          <div className="hero-cta0 mt-5 hidden items-center justify-center gap-3 lg:flex [@media(max-height:760px)]:!hidden">
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="btn-ink">Shop now</a>
            <a href={waLink("Hi Binary Optics, I want to know more about your frames.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-black/15 bg-white transition-colors hover:bg-lime"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="#1fa855" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.3.6a2.8 2.8 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg></a>
          </div>
        </div>
        <img src={IMG.blackSun} alt="" aria-hidden data-d="-46" className="hero-float pointer-events-none absolute left-[calc(50%-570px)] top-[38%] z-[15] hidden h-[130px] w-[130px] -rotate-6 rounded-2xl bg-white object-cover shadow-card lg:block" />
        <img src={IMG.royalBlue} alt="" aria-hidden data-d="60" className="hero-float pointer-events-none absolute right-[calc(50%-480px)] top-[46%] z-[15] hidden h-[110px] w-[110px] rotate-6 rounded-2xl bg-white object-cover shadow-card lg:block" />
        <img src={IMG.catEye} alt="" aria-hidden data-d="-30" className="hero-float pointer-events-none absolute right-[calc(50%-570px)] top-[22%] z-[15] hidden h-[96px] w-[96px] rotate-3 rounded-2xl bg-white object-cover shadow-card [@media(min-width:1280px)]:block" />
        <img src={IMG.wayfarer} alt="" aria-hidden data-d="40" className="hero-float pointer-events-none absolute left-[calc(50%-470px)] top-[68%] z-[15] hidden h-[96px] w-[96px] -rotate-3 rounded-2xl bg-white object-cover shadow-card [@media(min-width:1280px)]:block" />
        <div className="hero-chip hero-off pointer-events-none absolute right-[calc(18vw-34px)] top-[calc(66%-180px)] z-20 grid h-[92px] w-[92px] -rotate-[10deg] place-items-center rounded-full bg-blue text-center text-lime shadow-card lg:right-[calc(50%-min(145px,16dvh)-95px)] lg:top-[calc(72%-min(145px,16dvh)-60px)] lg:h-[120px] lg:w-[120px] " aria-label="Upto 50% off"><span className="leading-none"><span className="block text-[10px] font-semibold uppercase tracking-[0.2em]">Upto</span><span className="block text-[30px] font-semibold tracking-tight text-white">50%</span><span className="block text-[11px] font-semibold uppercase tracking-[0.2em]">Off</span></span></div>
        <div className="hero-chip pointer-events-none absolute left-[5%] top-[54%] z-20 rounded-full bg-lime px-4 py-2 text-[12px] font-semibold shadow-card lg:text-[14px] lg:left-[calc(50%-320px)] lg:top-[64%]">3 Free Gifts</div>
        <div className="hero-chip pointer-events-none absolute right-[5%] top-[72%] z-20 rounded-full bg-blue px-4 py-2 text-[12px] font-semibold text-white shadow-card lg:left-auto lg:right-[calc(50%-320px)] lg:top-[78%]">Free Shipping</div>
        <div className="hero-cards absolute left-1/2 top-[66%] h-0 lg:top-[72%] w-0">
          {CARDS.map((src, i) => (
            <div key={i} className="hcard shadow-card absolute left-0 top-0 aspect-square w-[min(64vw,290px)] lg:w-[min(290px,32dvh)] overflow-hidden rounded-[22px] bg-white">
              <img src={src} alt="" width={290} height={290} fetchPriority={i === 2 ? "high" : undefined} className="h-full w-full object-cover" style={{ objectPosition: POS[i] }} draggable={false} />
            </div>
          ))}
        </div>
        <div className="hero-cta absolute inset-x-0 bottom-[12vh] px-6 lg:bottom-[6vh] text-center opacity-0">
          <p className="mx-auto mb-4 max-w-md text-[15px] text-black/60">Square, round and cat-eye frames for every face. Clear lens free with any frame, 3 free gifts and free shipping.</p>
          <div className="flex justify-center gap-3"><a href={SITE} target="_blank" rel="noreferrer" className="btn-ink">Shop now</a><a href="#catalog" className="btn-line">See the collection</a></div>
        </div>
      </div>
    </section>
  );
}
