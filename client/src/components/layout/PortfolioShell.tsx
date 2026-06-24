"use client";

import { SceneProvider } from "@/contexts/SceneContext";
import SceneCanvas from "@/components/three/SceneCanvas";
import { BarbaProvider } from "@/components/layout/BarbaProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollRouteNavigator from "@/components/layout/ScrollRouteNavigator";
import type { ReactNode } from "react";

export default function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <SceneProvider>
      <SceneCanvas />
      <BarbaProvider>
        <ScrollRouteNavigator />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </BarbaProvider>
    </SceneProvider>
  );
}
