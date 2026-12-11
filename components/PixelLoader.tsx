"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const PIXELS = Array.from({ length: 96 }, (_, index) => {
  const columns = 12;
  const row = Math.floor(index / columns);
  const column = index % columns;
  const distance = Math.hypot(column - 5.5, row - 3.5);
  return { index, delay: Math.round(distance * 34 + ((row * 7 + column * 11) % 5) * 22) };
}).sort((a, b) => a.delay - b.delay);

const SESSION_KEY = "bripp-intro-loader-seen-v2";

export default function PixelLoader() {
  const [visible, setVisible] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    // Prevent React Strict Mode's effect replay from cancelling/restarting the intro.
    if (started.current) return;
    started.current = true;

    const isLocalDevelopment = process.env.NODE_ENV === "development";
    const navigationEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isHardReload = navigationEntry?.type === "reload";

    try {
      const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
      // In dev, a genuine browser reload is an intentional way to preview the loader.
      // Client-side navigation back to home is not a reload and must never replay it.
      if (alreadySeen && !(isLocalDevelopment && isHardReload)) return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // If storage is unavailable, show the intro for this mount.
    }

    setVisible(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Do not clear this timer in the Strict Mode simulated cleanup. The ref above
    // guarantees a single timer, and the intro counts as seen once it has started.
    window.setTimeout(() => setVisible(false), reduced ? 450 : 7300);
  }, []);

  if (!visible) return null;

  return (
    <div className="pixel-loader" role="status" aria-label="Loading BRIPP">
      <div className="pixel-loader-grid" aria-hidden="true">
        {PIXELS.map(({ index, delay }) => (
          <span className="pixel-loader-cell" key={index} style={{ "--pixel-delay": `${delay}ms` } as CSSProperties} />
        ))}
      </div>
      <div className="pixel-loader-content">
        <img src="/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg" alt="BRIPP" />
        <div className="pixel-loader-track"><span /></div>
        <p>BUILT DIFFERENT <i>—</i> LOADING EXPERIENCE</p>
      </div>
      <span className="pixel-loader-coordinate">24° 51' N / 67° 00' E</span>
      <span className="pixel-loader-index">BRIPP® / 001</span>
    </div>
  );
}
