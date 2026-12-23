"use client";

import { useEffect, useRef, useState } from "react";
import type { Sculpture, ShapeName } from "@/lib/beads";

interface Props {
  shape: ShapeName;
  className?: string;
}

/**
 * Decorative 3D sculpture. The flat logo mark is shown until the renderer is
 * ready, and stays if WebGL is unavailable or the visitor is saving data.
 */
export default function BeadSculpture({ shape, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sculpture = useRef<Sculpture | null>(null);
  const wanted = useRef(shape);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    wanted.current = shape;
    sculpture.current?.show(shape);
  }, [shape]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!canvas || saveData) return;

    let cancelled = false;
    const boot = async () => {
      const { createSculpture } = await import("@/lib/beads");
      if (cancelled) return;
      const initial = wanted.current;
      const made = await createSculpture(canvas, {
        shape: initial,
        still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        onReady: () => !cancelled && setReady(true),
        onLost: () => !cancelled && setReady(false),
      });
      if (cancelled) return made?.destroy();
      sculpture.current = made;
      if (wanted.current !== initial) made?.show(wanted.current);
    };
    // Text and buttons first; the 3D waits until the browser is idle.
    const start = () => void boot().catch(() => setReady(false));
    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 300);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      sculpture.current?.destroy();
      sculpture.current = null;
    };
  }, []);

  return (
    <div className={`sculpture ${ready ? "is-ready" : ""} ${className}`} aria-hidden="true">
      <div className="sculpture-poster" />
      <canvas ref={canvasRef} />
    </div>
  );
}
