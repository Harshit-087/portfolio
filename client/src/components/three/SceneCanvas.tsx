"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false },
);

const Experience = dynamic(() => import("./Experience"), { ssr: false });

export default function SceneCanvas() {
  return (
    <div
      id="scene-canvas"
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden
    >
      <Suspense
        fallback={
          <div className="absolute inset-0  flex items-center justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-brand-primary/30 border-t-brand-primary animate-spin" />
          </div>
        }
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [7.5, 8.5, 7.5], fov: 42, near: 0.1, far: 50 }}
          gl={{ antialias: true, alpha: false }}
        >
          <Experience />
        </Canvas>
      </Suspense>
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/40 via-transparent to-[#030712]/80 pointer-events-none" />
    </div>
  );
}
