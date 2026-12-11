"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  size: number;
  phase: number;
  alpha: number;
};

type Pulse = { x: number; y: number; started: number };

export default function TransmissionField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;
    const surface = canvas.parentElement;
    if (!surface) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let particles: Particle[] = [];
    let pulse: Pulse | null = null;
    let pointer = { x: -1000, y: -1000, active: false };
    let lastTime = 0;

    const seed = (n: number) => {
      const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return value - Math.floor(value);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(95, Math.min(230, Math.round((width * height) / 5200)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: seed(i + 1) * width,
        y: seed(i + 701) * height,
        size: 1 + seed(i + 1401) * 1.7,
        phase: seed(i + 2101) * Math.PI * 2,
        alpha: 0.2 + seed(i + 2801) * 0.38,
      }));
      render(0, true);
    };

    const render = (time: number, isStatic = false) => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = time * 0.00022;
      const positions = particles.map((p) => {
        let x = p.x + (isStatic ? 0 : Math.sin(elapsed + p.phase) * 7);
        let y = p.y + (isStatic ? 0 : Math.cos(elapsed * 0.8 + p.phase) * 7);

        if (!isStatic && pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          const radius = 175;
          if (distance < radius) {
            const force = Math.pow(1 - distance / radius, 2) * 34;
            x += (dx / distance) * force;
            y += (dy / distance) * force;
          }
        }

        if (!isStatic && pulse) {
          const age = (time - pulse.started) / 1000;
          const radius = age * 520;
          const distance = Math.hypot(x - pulse!.x, y - pulse!.y);
          const wave = Math.exp(-Math.pow((distance - radius) / 34, 2)) * Math.max(0, 1 - age / 1.8);
          if (wave > 0.01) {
            const dx = x - pulse!.x;
            const dy = y - pulse!.y;
            const length = Math.hypot(dx, dy) || 1;
            x += (dx / length) * wave * 24;
            y += (dy / length) * wave * 24;
          }
        }

        return { x, y };
      });

      // Fine connections give the field a technical, signal-network quality.
      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          const dx = positions[i].x - positions[j].x;
          const dy = positions[i].y - positions[j].y;
          const distance = Math.hypot(dx, dy);
          if (distance < 76) {
            const opacity = (1 - distance / 76) * 0.105;
            ctx.strokeStyle = `rgba(232,229,220,${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(positions[i].x, positions[i].y);
            ctx.lineTo(positions[j].x, positions[j].y);
            ctx.stroke();
          }
        }
      }

      positions.forEach((point, i) => {
        const p = particles[i];
        ctx.fillStyle = `rgba(232,229,220,${p.alpha})`;
        ctx.fillRect(point.x, point.y, p.size, p.size);
      });

      if (pulse && !isStatic && time - pulse.started > 1900) pulse = null;
    };

    const animate = (time: number) => {
      if (time - lastTime > 1000 / 40) {
        render(time);
        lastTime = time;
      }
      frame = window.requestAnimationFrame(animate);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true };
    };
    const onLeave = () => { pointer.active = false; };
    const onDown = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pulse = { x: event.clientX - rect.left, y: event.clientY - rect.top, started: performance.now() };
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    surface.addEventListener("pointermove", onMove, { passive: true });
    surface.addEventListener("pointerleave", onLeave);
    surface.addEventListener("pointerdown", onDown, { passive: true });
    resize();

    if (!reducedMotion) frame = window.requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      surface.removeEventListener("pointermove", onMove);
      surface.removeEventListener("pointerleave", onLeave);
      surface.removeEventListener("pointerdown", onDown);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="closing-signal-canvas" aria-hidden="true" />;
}
