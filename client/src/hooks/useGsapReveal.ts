"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface RevealOptions {
  delay?: number;
  stagger?: number;
  y?: number;
}

export function useGsapReveal<T extends HTMLElement>(
  deps: unknown[] = [],
  options: RevealOptions = {},
) {
  const ref = useRef<T>(null);
  const { delay = 0.1, stagger = 0.08, y = 36 } = options;

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets = root.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger,
        delay,
        ease: "power3.out",
      });
    }, root);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

export function useGsapPageEnter(deps: unknown[] = []) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
      );
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
