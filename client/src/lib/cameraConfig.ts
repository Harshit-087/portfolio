import type { Vector3Tuple } from "three";

export type SceneRoute = "home" | "about" | "projects" | "contact" | "post";

export interface CameraView {
  position: Vector3Tuple;
  target: Vector3Tuple;
  fov?: number;
}

export const CAMERA_VIEWS: Record<SceneRoute, CameraView> = {
  home: { position: [7.5, 8.5, 7.5], target: [0, 0.6, 0], fov: 42 },
  about: { position: [9, 7, 2.5], target: [0, 1, -0.5], fov: 40 },
  projects: { position: [5.5, 10, 8], target: [0, 0.8, 0], fov: 38 },
  contact: { position: [3, 8.5, 10], target: [0, 0.5, 0], fov: 42 },
  post: { position: [8, 8, 6], target: [0, 0.5, 0], fov: 42 },
};

export function pathnameToRoute(pathname: string): SceneRoute {
  if (pathname === "/") return "home";
  const segment = pathname.split("/").filter(Boolean)[0];
  if (segment === "about") return "about";
  if (segment === "projects") return "projects";
  if (segment === "contact") return "contact";
  return "post";
}
