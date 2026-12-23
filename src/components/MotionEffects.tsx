"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const MAX_TILT_WIDTH = 480;

/** Site-wide scroll reveals and 3D card tilt. Content stays visible without JS. */
export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            observer.unobserve(el);
            el.animate(
              [
                { opacity: 0, transform: "perspective(900px) translateY(48px) rotateX(-14deg)" },
                { opacity: 1, transform: "perspective(900px) translateY(0) rotateX(0deg)" },
              ],
              { duration: 750, delay: i * 80, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" },
            );
            delete el.dataset.reveal;
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const targets = [...document.querySelectorAll<HTMLElement>("section h2, section .glass-card")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight && !el.parentElement?.closest(".glass-card"),
    );
    targets.forEach((el) => {
      el.dataset.reveal = "pending";
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      targets.forEach((el) => delete el.dataset.reveal);
    };
  }, [pathname]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let current: HTMLElement | null = null;

    const release = () => {
      current?.classList.remove("is-tilting");
      current = null;
    };
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>("section .glass-card") ?? null;
      if (card !== current) release();
      if (!card || card.matches("a, button") || card.offsetWidth > MAX_TILT_WIDTH) return;
      current = card;
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      const y = (e.clientY - box.top) / box.height;
      card.style.setProperty("--tilt-x", `${(0.5 - y) * 14}deg`);
      card.style.setProperty("--tilt-y", `${(x - 0.5) * 14}deg`);
      card.style.setProperty("--glare-x", `${x * 100}%`);
      card.style.setProperty("--glare-y", `${y * 100}%`);
      card.classList.add("is-tilting");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      release();
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, []);

  return null;
}
