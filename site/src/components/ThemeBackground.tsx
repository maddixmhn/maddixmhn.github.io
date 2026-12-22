import { useEffect, useRef, useState } from "react";
import Aurora from "./bits/Aurora";
import EvilEye from "./bits/EvilEye";
import Galaxy from "./bits/Galaxy";
import Threads from "./bits/Threads";
import WarpStars from "./WarpStars";

export type Variant = "dark" | "eye" | "galaxy" | "cube" | "aurora" | "godseye" | "light";

declare global {
  interface Window {
    THREE?: unknown;
    MaddixScenes?: {
      init(el: HTMLElement, opts: { theme: string; low: boolean; still: boolean }): void;
      setTheme(theme: string): void;
    };
  }
}

const readVariant = (): Variant => (document.documentElement.dataset.variant as Variant) || "dark";

const loading = new Map<string, Promise<void>>();
function loadScript(src: string) {
  let p = loading.get(src);
  if (!p) {
    p = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(src));
      document.head.appendChild(s);
    });
    loading.set(src, p);
  }
  return p;
}

/** Three.js scenes from the earlier site: the dotted globe (dark) and the block cube (light). */
function ThreeScene({ theme }: { theme: "dark" | "cube" }) {
  const host = useRef<HTMLDivElement>(null);
  const ready = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await loadScript("/three/three.min.js");
        await loadScript("/three/scenes.js");
      } catch {
        return;
      }
      if (cancelled || !host.current || !window.MaddixScenes) return;
      if (!ready.current) {
        window.MaddixScenes.init(host.current, {
          theme,
          low: (navigator.hardwareConcurrency || 8) <= 4,
          still: matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        ready.current = true;
      } else {
        window.MaddixScenes.setTheme(theme);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [theme]);

  return <div ref={host} className={`scene-three scene-${theme}`} />;
}

export default function ThemeBackground() {
  const [variant, setVariant] = useState<Variant>("dark");

  useEffect(() => {
    setVariant(readVariant());
    const onChange = () => setVariant(readVariant());
    addEventListener("themechange", onChange);
    return () => removeEventListener("themechange", onChange);
  }, []);

  return (
    <div className="theme-bg" aria-hidden="true">
      {/* Kept mounted so the shared WebGL renderer is created once. */}
      <div style={{ display: variant === "dark" || variant === "cube" ? "block" : "none" }}>
        <ThreeScene theme={variant === "cube" ? "cube" : "dark"} />
      </div>
      {variant === "eye" && (
        <EvilEye eyeColor="#46d8e6" backgroundColor="#000000" intensity={0.75} glowIntensity={0.25} pupilFollow={0.8} scale={0.65} />
      )}
      {variant === "galaxy" && (
        <Galaxy density={1.2} glowIntensity={0.35} saturation={0.5} hueShift={190} twinkleIntensity={0.4} mouseRepulsion={false} />
      )}
      {variant === "godseye" && <WarpStars />}
      {variant === "aurora" && (
        <Aurora colorStops={["#7c3aed", "#1fe0b5", "#1ba5ff"]} amplitude={1.4} blend={0.6} speed={0.6} height={1} brightness={0.8} opacity={0.6} />
      )}
      {variant === "light" && (
        <Threads color="#4a3426" accentColor="#e06030" amplitude={1} distance={0.2} enableMouseInteraction opacity={0.55} />
      )}
    </div>
  );
}
