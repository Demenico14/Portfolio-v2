"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

/**
 * A light glide on wheel scrolling: slightly shorter steps that settle quickly.
 * globals.css turns off native smooth scrolling while Lenis runs. With both on they
 * fight each other and the page feels draggy.
 */
export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 0.85, smoothWheel: true });
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    // Same-page section links glide instead of jumping.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || !a.hash || a.target === "_blank") return;
      if (a.origin !== location.origin || a.pathname !== location.pathname) return;
      const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      history.pushState(history.state, "", a.hash);
      lenis.scrollTo(target, { offset: -parseFloat(getComputedStyle(target).scrollMarginTop) || 0, duration: 1 });
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
