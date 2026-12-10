"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const IMGS = ["studio", "garden", "circle", "class", "harmonium", "rest", "hall", "lecture", "hall2"];

/** Photo trail: photos spawn and fall away behind the pointer. Idle / touch → it draws its own infinity loop. Clipped by its section. */
export default function PhotoTrail() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current!;
    const sec = box.parentElement!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const imgs: HTMLImageElement[] = [...IMGS, ...IMGS].map((k) => {
      const im = document.createElement("img");
      im.src = `/img/${k}.webp`; im.alt = ""; im.draggable = false; im.decoding = "async";
      return im;
    });
    let idx = 0, z = 1, last = { x: -999, y: -999 }, lastMove = 0, raf = 0, t = 0, inView = false;

    const spawn = (x: number, y: number) => {
      const el = imgs[idx % imgs.length]; idx++;
      if (!el.isConnected) box.appendChild(el);
      const r = el.getBoundingClientRect();
      const w = r.width || 200, hh = r.height || 250;
      gsap.killTweensOf(el);
      el.style.zIndex = String(++z);
      const rot = gsap.utils.random(-6, 6);
      gsap.timeline()
        .set(el, { x: x - w / 2, y: y - hh / 2, opacity: 0, scale: 0.7, rotation: rot - 8, transformPerspective: 900 })
        .to(el, { opacity: 1, scale: 1, rotation: rot, duration: 0.6, ease: "expo.out" })
        .to(el, { opacity: 0, scale: 0.9, y: "+=70", duration: 0.8, ease: "power2.in", onComplete: () => el.remove() }, 0.95);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = sec.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      lastMove = performance.now();
      if (Math.hypot(x - last.x, y - last.y) > 120) { spawn(x, y); last = { x, y }; }
    };
    sec.addEventListener("pointermove", move);

    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.2 });
    io.observe(sec);

    // autopilot lemniscate when idle
    let acc = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!inView || performance.now() - lastMove < 2200) return;
      t += 0.012; acc++;
      if (acc % 11) return;
      const r = sec.getBoundingClientRect();
      const s = Math.sin(t), c = Math.cos(t);
      const x = r.width / 2 + (r.width * 0.36 * c) / (1 + s * s);
      const y = r.height * 0.45 + (r.height * 0.32 * s * c) / (1 + s * s);
      spawn(x, y);
    };
    loop();
    return () => { sec.removeEventListener("pointermove", move); io.disconnect(); cancelAnimationFrame(raf); imgs.forEach((i) => i.remove()); };
  }, []);

  return <div className="trail" ref={ref} aria-hidden="true" />;
}
