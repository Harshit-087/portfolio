"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SceneRoute } from "@/lib/cameraConfig";

interface SceneContextValue {
  route: SceneRoute;
  setRoute: (route: SceneRoute) => void;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export function SceneProvider({ children }: { children: ReactNode }) {
  const [route, setRouteState] = useState<SceneRoute>("home");

  const setRoute = useCallback((next: SceneRoute) => {
    setRouteState(next);
  }, []);

  const value = useMemo(() => ({ route, setRoute }), [route, setRoute]);

  return (
    <SceneContext.Provider value={value}>{children}</SceneContext.Provider>
  );
}

export function useSceneRoute() {
  const ctx = useContext(SceneContext);
  if (!ctx) {
    throw new Error("useSceneRoute must be used within SceneProvider");
  }
  return ctx;
}
