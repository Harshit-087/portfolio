"use client";

import gsap from "gsap";

let initialized = false;

async function loadBarba() {
  const mod = await import("@barba/core");
  return mod.default;
}

export async function initBarba() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  const barba = await loadBarba();

  barba.init({
    prevent: ({ el }) => el.hasAttribute("data-barba-prevent"),
    transitions: [
      {
        name: "portfolio-fade",
        async leave(data) {
          await gsap.to(data.current.container, {
            opacity: 0,
            y: -32,
            filter: "blur(6px)",
            duration: 0.42,
            ease: "power3.inOut",
          });
        },
        async enter(data) {
          gsap.set(data.next.container, {
            opacity: 0,
            y: 32,
            filter: "blur(6px)",
          });
          await gsap.to(data.next.container, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.52,
            ease: "power3.out",
          });
        },
      },
    ],
  });
}

export async function destroyBarba() {
  if (!initialized || typeof window === "undefined") return;
  const barba = await loadBarba();
  barba.destroy();
  initialized = false;
}

export async function animatePageLeave(container: Element | null) {
  if (!container) return;
  await gsap.to(container, {
    opacity: 0,
    y: -28,
    filter: "blur(4px)",
    duration: 0.38,
    ease: "power2.inOut",
  });
}

export async function animatePageEnter(container: Element | null) {
  if (!container) return;
  gsap.set(container, { opacity: 0, y: 28, filter: "blur(4px)" });
  await gsap.to(container, {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: 0.48,
    ease: "power2.out",
  });
}
