"use client";
import { useEffect, useRef } from "react";

/** Kundalini energy: two serpent strands (ida & pingala) spiralling up a central axis, rendered as 3D-projected particles. */
export default function Energy() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, t = 0, visible = true;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const N = 520;
    const pts = Array.from({ length: N }, (_, i) => ({
      strand: i % 2,
      u: Math.random(),
      sp: 0.0006 + Math.random() * 0.0012,
      jit: (Math.random() - 0.5) * 0.35,
      s: 0.6 + Math.random() * 1.8,
    }));
    const dust = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), v: 0.0004 + Math.random() * 0.001 }));

    const size = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(cv);
    const mv = (e: PointerEvent) => { mouse.tx = (e.clientX / innerWidth - 0.5); mouse.ty = (e.clientY / innerHeight - 0.5); };
    addEventListener("pointermove", mv);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      t += reduce ? 0 : 1;
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      ctx.clearRect(0, 0, w, h);
      const cx = w * (w > 1023 ? 0.74 : 0.5), base = h * 1.02, top = h * 0.04;
      const R = Math.min(w, h) * (w > 1023 ? 0.15 : 0.22);
      const rotY = t * 0.006 + mouse.x * 1.4, tiltX = 0.35 + mouse.y * 0.5;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY), cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
      ctx.globalCompositeOperation = "lighter";
      for (const p of pts) {
        p.u += p.sp; if (p.u > 1) p.u -= 1;
        const y = base - (base - top) * p.u;
        const a = p.u * Math.PI * 7 + (p.strand ? Math.PI : 0);
        const rr = R * (0.35 + 0.65 * Math.sin(p.u * Math.PI)) * (1 + p.jit * 0.25);
        let x3 = Math.cos(a) * rr, z3 = Math.sin(a) * rr;
        const xr = x3 * cosY - z3 * sinY; const zr = x3 * sinY + z3 * cosY;
        const yr = (y - h / 2) * cosX - zr * sinX * 0.25;
        const persp = 700 / (700 + zr);
        const sx = cx + xr * persp, sy = h / 2 + yr * persp;
        const fade = Math.sin(p.u * Math.PI);
        const al = Math.max(0, Math.min(1, (0.25 + 0.75 * (zr / R + 1) / 2) * fade));
        const col = p.strand ? "232, 70, 80" : "255, 214, 170";
        ctx.fillStyle = `rgba(${col}, ${al * 0.9})`;
        ctx.beginPath(); ctx.arc(sx, sy, p.s * persp * 1.3, 0, Math.PI * 2); ctx.fill();
      }
      // central sushumna glow
      const g = ctx.createLinearGradient(0, top, 0, base);
      g.addColorStop(0, "rgba(255,210,170,0)"); g.addColorStop(0.5, "rgba(255,120,110,0.16)"); g.addColorStop(1, "rgba(190,42,54,0)");
      ctx.fillStyle = g; ctx.fillRect(cx - 1.2 + mouse.x * 30, top, 2.4, base - top);
      for (const d of dust) {
        d.y -= d.v; if (d.y < 0) { d.y = 1; d.x = Math.random(); }
        ctx.fillStyle = `rgba(255,225,200,${0.15 + d.z * 0.35})`;
        ctx.beginPath(); ctx.arc(d.x * w + mouse.x * 40 * d.z, d.y * h + mouse.y * 30 * d.z, 0.6 + d.z * 1.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", mv); };
  }, []);

  return <canvas ref={ref} className="energy" aria-hidden="true" />;
}
