import { useEffect, useRef } from "react";

/** Grey star streaks flying toward the viewer, like the godseye.world starfield. */
export default function WarpStars({ count = 1400, speed = 0.6 }: { count?: number; speed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const stars = Array.from({ length: count }, () => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random() }));
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    addEventListener("resize", resize);
    const frame = () => {
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, f = Math.max(w, h) * 0.5;
      for (const s of stars) {
        const pz = s.z;
        s.z -= 0.0025 * speed * (still ? 0 : 1);
        if (s.z <= 0.02) { s.x = (Math.random() - 0.5) * 2; s.y = (Math.random() - 0.5) * 2; s.z = 1; continue; }
        const x = cx + (s.x / s.z) * f, y = cy + (s.y / s.z) * f;
        const px = cx + (s.x / (pz + 0.012 * speed)) * f, py = cy + (s.y / (pz + 0.012 * speed)) * f;
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) continue;
        const a = Math.min(1, (1 - s.z) * 1.1);
        ctx.strokeStyle = `rgba(210,215,225,${a * 0.75})`;
        ctx.lineWidth = (1 - s.z) * 1.6 + 0.2;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    };
    frame();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, [count, speed]);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}
