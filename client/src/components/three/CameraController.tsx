"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { CAMERA_VIEWS } from "@/lib/cameraConfig";
import { useSceneRoute } from "@/contexts/SceneContext";

export default function CameraController() {
  const { camera } = useThree();
  const { route } = useSceneRoute();
  const targetRef = useRef(new THREE.Vector3());
  const tweenRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const view = CAMERA_VIEWS[route];
    targetRef.current.set(...view.target);

    tweenRef.current?.kill();
    tweenRef.current = gsap.timeline();

    tweenRef.current.to(
      camera.position,
      {
        x: view.position[0],
        y: view.position[1],
        z: view.position[2],
        duration: 1.6,
        ease: "power2.inOut",
      },
      0,
    );

    if ("fov" in camera && view.fov) {
      tweenRef.current.to(
        camera,
        {
          fov: view.fov,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => {
            if ("updateProjectionMatrix" in camera) {
              (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
            }
          },
        },
        0,
      );
    }

    return () => {
      tweenRef.current?.kill();
    };
  }, [route, camera]);

  useEffect(() => {
    const lookAtTarget = () => {
      camera.lookAt(targetRef.current);
    };

    const onTick = () => lookAtTarget();
    gsap.ticker.add(onTick);

    return () => {
      gsap.ticker.remove(onTick);
    };
  }, [camera]);

  return null;
}
