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
    // React Strict Mode can replay effects in development. Guard the effect itself,
    // but deliberately replay the intro on every localhost page load for testing.
    if (started.current) return;
    started.current = true;

    const isLocalDevelopment = process.env.NODE_ENV === "development";
    if (!isLocalDevelopment) {
      try {
        if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
      } catch {
        // If session storage is unavailable, the intro still runs for this visit.
      }
    }

    setVisible(true);

    if (!isLocalDevelopment) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // The intro remains visible even when session storage is unavailable.
      }
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(() => setVisible(false), reduced ? 450 : 7300);
    return () => window.clearTimeout(timeout);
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
