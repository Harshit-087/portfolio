"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useBarba } from "./BarbaProvider";

const routeOrder = ["/", "/about", "/projects", "/contact"];
const SCROLL_THRESHOLD = 120;

export default function ScrollRouteNavigator() {
  const pathname = usePathname();
  const router = useRouter();
  const { runLeave, isTransitioning } = useBarba();
  const navigationRef = useRef(false);

  useEffect(() => {
    const getScrollState = () => {
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      return {
        atTop: scrollTop <= SCROLL_THRESHOLD,
        atBottom: scrollTop + viewportHeight >= documentHeight - SCROLL_THRESHOLD,
      };
    };

    const canNavigate = () => !isTransitioning && !navigationRef.current;

    const navigateTo = async (href: string) => {
      if (!canNavigate()) return;
      navigationRef.current = true;

      try {
        await runLeave();
        router.push(href);
      } finally {
        navigationRef.current = false;
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY === 0) return;
      const index = routeOrder.indexOf(pathname);
      if (index === -1) return;

      const { atTop, atBottom } = getScrollState();
      const isScrollingDown = event.deltaY > 0;

      if (isScrollingDown && atBottom && index < routeOrder.length - 1) {
        event.preventDefault();
        void navigateTo(routeOrder[index + 1]);
      }

      if (!isScrollingDown && atTop && index > 0) {
        event.preventDefault();
        void navigateTo(routeOrder[index - 1]);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      navigationRef.current = false;
    };
  }, [pathname, router, runLeave, isTransitioning]);

  return null;
}
