"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { pathnameToRoute } from "@/lib/cameraConfig";
import { useSceneRoute } from "@/contexts/SceneContext";

export default function RouteSync() {
  const pathname = usePathname();
  const { setRoute } = useSceneRoute();

  useEffect(() => {
    setRoute(pathnameToRoute(pathname));
  }, [pathname, setRoute]);

  return null;
}
