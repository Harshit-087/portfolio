"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { animatePageEnter, animatePageLeave, destroyBarba, initBarba } from "@/lib/barba";
import { pathnameToRoute } from "@/lib/cameraConfig";
import { useSceneRoute } from "@/contexts/SceneContext";

interface BarbaContextValue {
  isTransitioning: boolean;
  runLeave: () => Promise<void>;
}

const BarbaContext = createContext<BarbaContextValue | null>(null);

export function BarbaProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const prevPath = useRef(pathname);
  const isFirst = useRef(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { setRoute } = useSceneRoute();

  useEffect(() => {
    void initBarba();
    return () => {
      void destroyBarba();
    };
  }, []);

  useEffect(() => {
    setRoute(pathnameToRoute(pathname));
  }, [pathname, setRoute]);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      void animatePageEnter(containerRef.current);
      return;
    }

    if (prevPath.current === pathname) return;

    setIsTransitioning(true);
    void animatePageEnter(containerRef.current).finally(() => {
      setIsTransitioning(false);
    });

    prevPath.current = pathname;
  }, [pathname]);

  const runLeave = useCallback(async () => {
    setIsTransitioning(true);
    const container = containerRef.current;
    if (container) {
      await animatePageLeave(container);
    }
  }, []);

  const namespace = pathname.replace(/\//g, "-") || "home";

  return (
    <BarbaContext.Provider value={{ isTransitioning, runLeave }}>
      <div data-barba="wrapper" className="relative z-10 min-h-screen">
        <div
          ref={containerRef}
          data-barba="container"
          data-barba-namespace={namespace}
          className="min-h-screen"
        >
          {children}
        </div>
      </div>
    </BarbaContext.Provider>
  );
}

export function useBarba() {
  const ctx = useContext(BarbaContext);
  if (!ctx) {
    throw new Error("useBarba must be used within BarbaProvider");
  }
  return ctx;
}
