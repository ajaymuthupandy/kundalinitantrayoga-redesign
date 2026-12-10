"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";
import { Arrow } from "@/lib/nav";

gsap.registerPlugin(ScrollTrigger);

const WA = "https://wa.me/6281805900352";
const SLIDES = [
  { t: "Blessing Kundalini Tantra Yoga with Master Ketut Arsana", m: "Every Saturday at 4 pm", v: "Om Ham Retreat & Resort", img: "circle", cta: "Sign Up", href: WA },
  { t: "Sound Bath Meditation with Sawitri", m: "Every Wednesday at 6 pm", v: "Om Ham Retreat & Resort", img: "harmonium", cta: "Sign Up", href: WA },
  { t: "Sacred Chant Meditation with Mina or Arta", m: "Everyday at 7 pm", v: "Om Ham Retreat & Resort", img: "hall", cta: "Sign Up", href: WA },
  { t: "Yoga Teacher Training 2027", m: "Become a Kundalini Tantra Yoga teacher", v: "Ubud, Bali", img: "class", cta: "Enquire", href: "#contact" },
];
const N = SLIDES.length;
/** share of one slide step the page has to move before the slide changes (≈ 43px at 1440×900) */
const STEP_NUDGE = 0.12;
const PIN_MQ = "(min-width: 1024px) and (min-height: 600px)";

export default function Classes() {
  const deck = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const prevActive = useRef(0);
  const paused = useRef(false);
  const pin = useRef<ScrollTrigger | null>(null);
  /** the slide in focus, readable synchronously inside scroll callbacks */
  const cur = useRef(0);
  /** lowest and highest scroll point (in slides) since the last change: a change needs a real move of STEP_NUDGE away from it */
  const track = useRef({ lo: 0, hi: 0 });
  useEffect(() => { cur.current = active; }, [active]);

  /** linear placement: o < 0 has left, 0 is in focus, 1 peeks, 2+ waits off to the right */
  const place = useCallback((o: number) => {
    const W = deck.current!.clientWidth;
    const mobile = W < 700;
    const sw = W * (mobile ? 0.84 : 0.62);
    const gap = mobile ? 12 : 28;
    if (o === 0) return { x: 0, scale: 1, rotateY: 0, opacity: 1, zIndex: 4, filter: "brightness(1)" };
    if (o === 1) return { x: sw + gap, scale: 0.86, rotateY: -12, opacity: 1, zIndex: 3, filter: "brightness(0.62)" };
    if (o < 0) return { x: -sw * 0.7, scale: 0.9, rotateY: 26, opacity: 0, zIndex: 1, filter: "brightness(0.5)" };
    return { x: sw + gap + sw * 0.86 + gap, scale: 0.8, rotateY: -16, opacity: 1, zIndex: 2, filter: "brightness(0.5)" };
  }, []);

  // initial + resize layout
  useEffect(() => {
    const el = deck.current!;
    const slides = Array.from(el.children) as HTMLElement[];
    const lay = () => slides.forEach((s, i) => gsap.set(s, place(i - prevActive.current)));
    lay();
    const ro = new ResizeObserver(lay); ro.observe(el);
    return () => ro.disconnect();
  }, [place]);

  // the slide in focus pushes forward, then leaves; the next one glides forward into focus (and back again when scrolling up)
  useEffect(() => {
    const from = prevActive.current;
    if (from === active) return;
    const slides = Array.from(deck.current!.children) as HTMLElement[];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = reduce ? 0 : 0.55;
    slides.forEach((s, i) => {
      const oldO = i - from, newO = i - active;
      const target = place(newO);
      gsap.killTweensOf(s);
      if ((oldO < 0 && newO < 0) || (oldO >= 2 && newO >= 2)) { gsap.set(s, target); return; }
      if (oldO === 0 && newO < 0) {
        gsap.timeline()
          .to(s, { scale: 1.02, duration: d * 0.2, ease: "power2.out" })
          .to(s, { ...target, duration: d * 0.8, ease: "power3.out" });
      } else {
        gsap.to(s, { ...target, duration: d, ease: "power3.out" });
      }
      if (newO === 0 && !reduce) {
        gsap.fromTo(s.querySelectorAll(".sl-tx > *"), { y: 24, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.5, ease: "expo.out", stagger: 0.05, delay: d * 0.15 });
        gsap.fromTo(s.querySelector("img"), { scale: 1.12 }, { scale: 1.04, duration: 1.2, ease: "expo.out" });
      }
    });
    prevActive.current = active;
  }, [active, place]);

  // desktop: the section holds while scrolling moves every slide through to the last, then the page continues
  useEffect(() => {
    const sec = deck.current!.closest("section") as HTMLElement;
    const mm = gsap.matchMedia();
    mm.add(PIN_MQ, () => {
      const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;
      const lenisOf = () => (window as unknown as { __lenis?: Lenis }).__lenis;
      // only the visitor's own scrolling lines the page up on a slide; menu clicks and arrow buttons pass straight through
      let lastInput = 0;
      const mark = () => { lastInput = performance.now(); };
      addEventListener("wheel", mark, { passive: true });
      addEventListener("touchmove", mark, { passive: true });
      addEventListener("keydown", mark);
      pin.current = ScrollTrigger.create({
        trigger: sec,
        start: () => `top ${headerH()}px`,
        end: () => `+=${Math.round(innerHeight * 0.4 * (N - 1))}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // a small nudge past the current slide moves on at once; going back needs a real backward scroll,
          // so the settling of smooth scroll can never flip a slide back
          const f = self.progress * (N - 1);
          const t = track.current;
          t.lo = Math.min(t.lo, f); t.hi = Math.max(t.hi, f);
          let a = cur.current;
          if (f - t.lo >= STEP_NUDGE) a = Math.max(a, Math.min(N - 1, Math.floor(f + 1 - STEP_NUDGE)));
          if (t.hi - f >= STEP_NUDGE) a = Math.min(a, Math.max(0, Math.ceil(f - 1 + STEP_NUDGE)));
          if (a !== cur.current) {
            cur.current = a; track.current = { lo: f, hi: f }; setActive(a);
            // move the scroll target onto the new slide at once, so the next scroll step moves exactly one slide on
            const lenis = lenisOf();
            if (lenis && performance.now() - lastInput < 400) lenis.scrollTo(self.start + ((self.end - self.start) * a) / (N - 1));
          }
        },
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      // once scrolling stops inside the hold, line the page up on the slide in focus (the section is pinned, so this is invisible)
      // and the next scroll step moves exactly one slide on; never runs past either end of the hold
      let idle: ReturnType<typeof setTimeout> | undefined;
      const settle = () => {
        const st = pin.current;
        if (!st) return;
        const y = scrollY;
        if (y <= st.start + 1 || y >= st.end - 1) return;
        const target = st.start + ((st.end - st.start) * cur.current) / (N - 1);
        if (Math.abs(y - target) < 2) return;
        const lenis = lenisOf();
        if (lenis) lenis.scrollTo(target, { duration: 0.3 }); else scrollTo({ top: target });
      };
      const onScroll = () => { clearTimeout(idle); idle = setTimeout(settle, 140); };
      addEventListener("scroll", onScroll, { passive: true });
      return () => {
        removeEventListener("scroll", onScroll); removeEventListener("wheel", mark); removeEventListener("touchmove", mark); removeEventListener("keydown", mark);
        clearTimeout(idle); pin.current?.kill(); pin.current = null;
      };
    });
    return () => mm.revert();
  }, []);

  const go = useCallback((dir: number) => {
    const st = pin.current;
    if (st) {
      // pinned: move the page to the scroll point of that slide
      const idx = Math.min(N - 1, Math.max(0, cur.current + dir));
      const y = st.start + ((st.end - st.start) * idx) / (N - 1);
      const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
      if (lenis) lenis.scrollTo(y, { duration: 0.45, force: true }); else scrollTo({ top: y, behavior: "smooth" });
      return;
    }
    setActive((a) => (a + dir + N) % N);
  }, []);

  // phones / short screens: no pin, slides advance on their own
  useEffect(() => {
    const id = setInterval(() => {
      if (pin.current || paused.current || document.visibilityState !== "visible") return;
      go(1);
    }, 4800);
    return () => clearInterval(id);
  }, [go]);

  // swipe / drag
  useEffect(() => {
    const el = deck.current!;
    let sx = 0, down = false;
    const dn = (e: PointerEvent) => { down = true; sx = e.clientX; };
    const up = (e: PointerEvent) => {
      if (!down) return; down = false;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    };
    el.addEventListener("pointerdown", dn); addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", dn); removeEventListener("pointerup", up); };
  }, [go]);

  return (
    <div className="wrap">
      <div className="ctop">
        <h2 className="h2" data-lines>
          <span className="ln"><span>Upcoming Class <em>&amp;</em> Events</span></span>
        </h2>
        <div className="cnav">
          <button type="button" aria-label="Previous" onClick={() => go(-1)}><span style={{ display: "inline-flex", transform: "scaleX(-1)" }}><Arrow /></span></button>
          <button type="button" aria-label="Next" onClick={() => go(1)}><Arrow /></button>
        </div>
      </div>
      <div
        className="deck"
        ref={deck}
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        {SLIDES.map((s, i) => {
          const o = i - active;
          return (
            <article key={s.t} className={`slide ${o === 0 ? "on" : ""}`} aria-hidden={o !== 0} onClick={() => { if (o === 1) go(1); }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/${s.img}.webp`} alt={s.t} draggable={false} />
              <div className="sl-tx">
                <h3>{s.t}</h3>
                <p>{s.m}<br />{s.v}</p>
                <a className="btn light" href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener" tabIndex={o === 0 ? 0 : -1}>
                  {s.cta} <Arrow />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
