"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ lerp: 0.18, smoothWheel: true });
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    }

    // anchors → land exactly under the sticky header
    const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id === "#" || id === "#top" ? document.body : document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      document.dispatchEvent(new CustomEvent("closemenu"));
      // a pinned section lives inside a GSAP pin-spacer: land on the spacer's top (= start of the pin)
      const box = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
      const y = el === document.body ? 0 : box.getBoundingClientRect().top + scrollY - headerH();
      if (lenis) {
        // resync with the real scroll position first (native hash jumps leave Lenis' animation state stale)
        lenis.scrollTo(scrollY, { immediate: true, force: true });
        if (Math.abs(y - scrollY) > 1) lenis.scrollTo(y, { duration: 1.2, force: true });
      } else scrollTo({ top: y });
      history.replaceState(null, "", id === "#top" ? location.pathname : id);
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      if (reduce) return;
      // hero title letters
      gsap.from(".hero h1 .ch", { yPercent: 115, rotate: 6, duration: 1.2, ease: "expo.out", stagger: 0.045, delay: 0.15 });
      gsap.from(".hero .side > *", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.6 });
      // hero video drifts back as you leave (inside its own section)
      gsap.to(".hero .media", { scale: 1.12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero h1", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      // generic reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 0.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      // split headings
      gsap.utils.toArray<HTMLElement>("[data-lines] .ln > span").forEach((el) => {
        gsap.from(el, { yPercent: 110, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el.closest("[data-lines]")!, start: "top 85%", once: true } });
      });
      // image clip reveal + inner parallax (stays inside its frame)
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(12% 12% 12% 12% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        const img = el.querySelector("img");
        if (img) gsap.fromTo(img, { scale: 1.18, yPercent: -4 }, { scale: 1.06, yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // 3D card deal-in
      gsap.from(".cards .card", { rotateX: -55, y: 120, transformOrigin: "50% 100%", duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".cards", start: "top 92%", once: true } });
      gsap.from(".cards .card", { opacity: 0, duration: 0.35, stagger: 0.08, ease: "none", scrollTrigger: { trigger: ".cards", start: "top 92%", once: true } });
      gsap.from(".posts .post", { rotateY: -70, x: -40, transformOrigin: "0% 50%", duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".posts", start: "top 92%", once: true } });
      gsap.from(".posts .post", { opacity: 0, duration: 0.35, stagger: 0.08, ease: "none", scrollTrigger: { trigger: ".posts", start: "top 92%", once: true } });
      gsap.from(".pillar b", { textContent: 0, duration: 1.6, ease: "power2.out", snap: { textContent: 1 }, scrollTrigger: { trigger: ".pillars", start: "top 90%", once: true } });
      // kinetic gathering title scrubs sideways in opposite directions
      gsap.fromTo(".gathering .big .ln:nth-child(odd) > span", { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: ".gathering", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".gathering .big .ln:nth-child(even) > span", { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: ".gathering", start: "top bottom", end: "bottom top", scrub: true } });
    });

    // 3D tilt with glare
    const tilts = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const offs = tilts.map((el) => {
      const max = parseFloat(el.dataset.tilt || "8");
      const mv = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = `rotateY(${(px - 0.5) * max * 2}deg) rotateX(${(0.5 - py) * max * 2}deg)`;
        el.style.setProperty("--gx", `${px * 100}%`); el.style.setProperty("--gy", `${py * 100}%`);
      };
      const lv = () => { el.style.transform = ""; };
      if (!reduce) { el.addEventListener("pointermove", mv); el.addEventListener("pointerleave", lv); }
      return () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerleave", lv); };
    });

    // active menu item
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav a"));
    const secs = links.map((l) => document.querySelector<HTMLElement>(l.getAttribute("href")!)).filter(Boolean) as HTMLElement[];
    const spy = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (en.isIntersecting) links.forEach((l) => l.classList.toggle("on", l.getAttribute("href") === `#${en.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => spy.observe(s));

    // reload with #hash (or browser scroll restore) must land on the same section once pins exist
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const landOnHash = () => {
      const id = location.hash;
      const el = id && id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (!el) return;
      const box = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
      const y = box.getBoundingClientRect().top + scrollY - headerH();
      scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
      lenis?.scrollTo(y, { immediate: true, force: true });
    };
    const refresh = () => { ScrollTrigger.refresh(); landOnHash(); };
    addEventListener("load", refresh);
    addEventListener("hashchange", landOnHash);
    document.fonts?.ready.then(refresh);
    requestAnimationFrame(() => requestAnimationFrame(landOnHash));

    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("load", refresh);
      removeEventListener("hashchange", landOnHash);
      offs.forEach((f) => f()); spy.disconnect(); ctx.revert(); lenis?.destroy();
    };
  }, []);
  return null;
}
