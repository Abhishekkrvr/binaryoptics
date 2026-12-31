"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE, WHATSAPP_DISPLAY, waLink } from "@/lib/data";
import Glasses from "./Glasses";

const LINKS: [string, string][] = [["About", "#about"], ["Collection", "#catalog"], ["Find your fit", "#fit"], ["Prices", "#prices"], ["Shop", "#shop"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const busy = useRef(false);
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const openMenu = () => { setShown(true); setOpen(true); };
  const closeMenu = () => {
    if (busy.current || !open) return;
    setOpen(false);
    if (reduce() || !menu.current) { setShown(false); return; }
    busy.current = true;
    const tl = gsap.timeline({ onComplete: () => { busy.current = false; setShown(false); } });
    tl.to(".mm-item", { y: -24, opacity: 0, duration: 0.3, ease: "power2.in", stagger: { each: 0.04, from: "end" } }, 0)
      .to(menu.current, { clipPath: "circle(0% at 92% 28px)", duration: 0.6, ease: "power3.inOut" }, 0.15);
  };
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement, old = html.style.overflow;
    html.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", key);
    if (!reduce()) {
      gsap.fromTo(menu.current, { clipPath: "circle(0% at 92% 28px)" }, { clipPath: "circle(150% at 92% 28px)", duration: 0.7, ease: "power3.inOut" });
      gsap.from(".mm-item", { y: 40, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.07, delay: 0.25 });
    }
    return () => { window.removeEventListener("keydown", key); html.style.overflow = old; };
  }, [open]);
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[66] flex h-14 items-center justify-between px-4 backdrop-blur-md transition-colors sm:px-5 md:px-8 ${open ? "bg-transparent text-lime" : "bg-paper/70"}`}>
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight"><Glasses shape="round" className="h-5 w-auto" />Binary Optics</a>
        <nav className="hidden gap-7 text-[12px] font-semibold md:flex">
          {LINKS.map(([t, h]) => <a key={t} href={h} className="hover:opacity-60">{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={SITE} target="_blank" rel="noopener noreferrer" className={`btn-ink !px-4 !py-2 !text-[12px] !min-h-[40px] ${open ? "!bg-lime !text-ink" : ""}`}>Shop now</a>
          <button onClick={() => (open ? closeMenu() : openMenu())} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-full bg-lime text-ink md:hidden">
            <span className="relative block h-5 w-6"><span className={`absolute left-0 top-1/2 h-[2px] w-6 -translate-y-1/2 rounded-full bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[7px]"}`} /><span className={`absolute left-0 top-1/2 h-[2px] w-6 -translate-y-1/2 rounded-full bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`} /></span>
          </button>
        </div>
      </header>
      {shown && (
        <div ref={menu} data-lenis-prevent className="fixed inset-0 z-[65] flex flex-col justify-between overflow-auto bg-blue px-6 pb-8 pt-24 text-lime md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <ul className="space-y-2">
            {LINKS.map(([t, h]) => (
              <li key={t} className="mm-item"><a href={h} onClick={closeMenu} className="block py-2 text-[clamp(36px,11vw,56px)] font-semibold leading-none tracking-tight">{t}</a></li>
            ))}
          </ul>
          <div className="mm-item space-y-3">
            <a href={waLink("Hi Binary Optics, I want to know more about your frames.")} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center rounded-full bg-lime text-sm font-semibold text-ink">WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center rounded-full border border-lime/50 text-sm font-semibold">Visit binaryoptics.in ↗</a>
          </div>
        </div>
      )}
    </>
  );
}
