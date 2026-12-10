"use client";
import { useEffect, useRef } from "react";

// Decorative particle story: flame -> question -> magnifier -> growth -> a name.
// All meaning lives in the HTML around it; this canvas is aria-hidden.
const STAGES = ["flame", "bubble", "search", "growth", "name"] as const;
const LABELS = ["Gathering light", "Asking AI…", "Reading answers", "Fixing, then growing", "Named"];

type Pt = [number, number];
type P = { x: number; y: number; fx: number; fy: number; tx: number; ty: number; s: number; r: number; ph: number };

export default function Particles({ labelId }: { labelId?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const lowEnd = (nav.deviceMemory && nav.deviceMemory < 4) || (nav.hardwareConcurrency && nav.hardwareConcurrency < 4) || nav.connection?.saveData;
    const label = labelId ? document.getElementById(labelId) : null;

    let W = 0, H = 0, N = 0, stage = 0, t0 = 0, raf = 0, timer = 0;
    let parts: P[] = [];
    let targets: Pt[][] = [];
    let name = "Roshan";

    const sample = (draw: (o: CanvasRenderingContext2D, w: number, h: number) => void): Pt[] => {
      const off = document.createElement("canvas");
      const w = 400, h = 260;
      off.width = w; off.height = h;
      const o = off.getContext("2d")!;
      o.fillStyle = "#fff"; o.strokeStyle = "#fff"; o.lineCap = "round"; o.lineJoin = "round";
      draw(o, w, h);
      const d = o.getImageData(0, 0, w, h).data;
      const pts: Pt[] = [];
      for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 128) pts.push([x / w, y / h]);
      const out: Pt[] = [];
      for (let i = 0; i < N; i++) {
        const p = pts[(Math.random() * pts.length) | 0] || [0.5, 0.5];
        out.push([p[0] + (Math.random() - 0.5) * 0.004, p[1] + (Math.random() - 0.5) * 0.006]);
      }
      return out;
    };

    const shapes: Record<(typeof STAGES)[number], (o: CanvasRenderingContext2D, w: number, h: number) => void> = {
      flame: (o) => {
        o.save(); o.translate(200, 128); o.scale(2.1, 2.1);
        o.beginPath(); o.moveTo(3, -38); o.bezierCurveTo(-4, -26, -17, -16, -17, -2); o.bezierCurveTo(-17, 10, -9, 16, 0, 16);
        o.bezierCurveTo(10, 16, 17, 9, 16, -3); o.bezierCurveTo(15, -14, 5, -20, 6, -30); o.bezierCurveTo(6, -34, 5, -36, 3, -38); o.fill();
        o.beginPath(); o.moveTo(-30, 20); o.bezierCurveTo(-26, 36, -12, 42, 0, 42); o.bezierCurveTo(12, 42, 26, 36, 30, 20); o.bezierCurveTo(18, 25, -18, 25, -30, 20); o.fill();
        o.restore();
      },
      bubble: (o) => {
        o.lineWidth = 14; o.beginPath(); o.roundRect(110, 60, 180, 110, 36); o.stroke();
        o.beginPath(); o.moveTo(150, 168); o.lineTo(130, 210); o.lineTo(190, 170); o.stroke();
        o.font = "600 60px sans-serif"; o.textAlign = "center"; o.fillText("?", 200, 136);
      },
      search: (o) => {
        o.lineWidth = 16; o.beginPath(); o.arc(180, 110, 58, 0, Math.PI * 2); o.stroke();
        o.lineWidth = 22; o.beginPath(); o.moveTo(222, 152); o.lineTo(270, 200); o.stroke();
      },
      growth: (o) => {
        o.lineWidth = 14; o.beginPath(); o.moveTo(80, 200); o.lineTo(150, 160); o.lineTo(200, 175); o.lineTo(320, 70); o.stroke();
        o.beginPath(); o.moveTo(285, 66); o.lineTo(326, 64); o.lineTo(322, 104); o.stroke();
        o.lineWidth = 4; o.beginPath(); o.moveTo(70, 220); o.lineTo(330, 220); o.stroke();
      },
      name: (o, w) => {
        const serif = getComputedStyle(document.body).getPropertyValue("--font-serif") || "Georgia";
        let fs = 84;
        const font = () => `italic 500 ${fs}px ${serif}, Georgia, serif`;
        o.font = font();
        while (o.measureText(name).width > w * 0.92 && fs > 18) { fs -= 4; o.font = font(); }
        o.textAlign = "center"; o.textBaseline = "middle"; o.fillText(name, w / 2, 130);
      },
    };

    const layout = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const box = () => {
      const wide = W > 820;
      const bw = wide ? Math.min(W * 0.46, 680) : Math.min(W * 0.95, 520);
      const bh = bw * 0.65;
      return { x: wide ? W - bw - W * 0.04 : (W - bw) / 2, y: wide ? (H - bh) / 2 : H * 0.05, w: bw, h: bh };
    };
    const setStage = (i: number) => {
      stage = i; t0 = performance.now();
      const b = box();
      parts.forEach((p, k) => {
        p.fx = p.x; p.fy = p.y;
        p.tx = b.x + targets[i][k][0] * b.w; p.ty = b.y + targets[i][k][1] * b.h;
        if (reduce) { p.x = p.tx; p.y = p.ty; p.fx = p.tx; p.fy = p.ty; }
      });
      if (label) label.textContent = LABELS[i];
    };
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const frame = (now: number) => {
      const e = ease(Math.min(1, (now - t0) / 1400));
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        const wob = reduce ? 0 : Math.sin(now / 900 + p.ph) * 1.2;
        p.x = p.fx + (p.tx - p.fx) * e + wob * 0.6;
        p.y = p.fy + (p.ty - p.fy) * e + wob;
        const a = 0.35 + p.s * 0.65;
        ctx.fillStyle = p.s > 0.82 ? `rgba(200,116,58,${a})` : `rgba(240,178,74,${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const init = () => {
      layout();
      N = reduce ? 800 : lowEnd ? 600 : W < 700 ? 900 : 1500;
      targets = STAGES.map((s) => sample(shapes[s]));
      const b0 = box();
      parts = Array.from({ length: N }, () => ({ x: b0.x + Math.random() * b0.w, y: b0.y + Math.random() * b0.h, fx: 0, fy: 0, tx: 0, ty: 0, s: Math.random(), r: 0.6 + Math.random() * 1.6, ph: Math.random() * 6.28 }));
      setStage(0);
      raf = requestAnimationFrame(frame);
      if (!reduce) timer = window.setInterval(() => { if (!document.hidden) setStage((stage + 1) % STAGES.length); }, 3600);
    };

    const onName = (e: Event) => {
      const v = String((e as CustomEvent).detail || "").trim().slice(0, 28);
      name = v || "Roshan";
      targets[4] = sample(shapes.name);
      if (!reduce) { clearInterval(timer); setStage(4); timer = window.setInterval(() => { if (!document.hidden) setStage((stage + 1) % STAGES.length); }, 5200); }
    };

    let rt = 0;
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => { layout(); setStage(stage); if (reduce) requestAnimationFrame(frame); }, 200); };

    (document.fonts ? document.fonts.ready : Promise.resolve()).then(init);
    window.addEventListener("resize", onResize);
    window.addEventListener("nr:name", onName);
    return () => {
      cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(rt);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("nr:name", onName);
    };
  }, [labelId]);

  return <canvas ref={ref} aria-hidden="true" />;
}
