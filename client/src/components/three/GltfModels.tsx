"use client";

import { Suspense, useEffect, useState, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ReactNode } from "react";

interface GltfModelsProps {
  modelPath: string;
  fallback: ReactNode;
}

function GltfModel({ modelPath }: { modelPath: string }) {
  // load the specified model path (supports .gltf and .glb)
  const { scene } = useGLTF(modelPath) as any;
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.25;
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* // Scale it up significantly (try 4, 5, or even higher depending on the model size) */}
{/* // Move it slightly to the right [X, Y, Z] so it acts as an abstract backdrop link between text and avatar */}
     <primitive 
  object={scene.clone()} 
  scale={4} 
  position={[1.5, -0.5, -2]} 
/>
    </group>
  );
}

function GltfLoader({ modelPath, fallback }: GltfModelsProps) {
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(modelPath, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setAvailable(res.ok);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [modelPath]);

  if (available === null) return <>{fallback}</>;
  if (!available) return <>{fallback}</>;

  return (
    <Suspense fallback={fallback}>
      <GltfModel modelPath={modelPath} />
    </Suspense>
  );
}

export default function GltfModels(props: GltfModelsProps) {
  return <GltfLoader {...props} />;
}

// Preload when models are added to public/models/
// useGLTF.preload('/models/room.glb')
// useGLTF.preload('/models/puppy.glb')
