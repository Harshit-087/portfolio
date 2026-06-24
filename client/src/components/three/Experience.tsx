"use client";

import { Suspense } from "react";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import CameraController from "./CameraController";
import GltfModels from "./GltfModels";

export default function Experience() {
  return (
    <>
      <color attach="background" args={["#0a0f1a"]} />
      <fog attach="fog" args={["#0a0f1a", 12, 28]} />
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[6, 10, 4]}
        intensity={1.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-2, 4, 2]} intensity={0.35} color="#93c5fd" />
      <pointLight position={[2, 3, -1]} intensity={0.25} color="#fbbf24" />

      <Suspense fallback={null}>
        {/* /added the gltf  */}
        <GltfModels fallback={null} modelPath="/models/scene.gltf" />
      </Suspense>

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.35}
        scale={10}
        blur={2.5}
        far={4}
      />
      <Environment preset="city" />
      <CameraController />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={false}
        maxPolarAngle={Math.PI / 2.2}
      />
    </>
  );
}
