"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <>
      <ReactLenis
        root
        options={{
          autoRaf: true,
          anchors: true,
          lerp: 0.09,
          wheelMultiplier: 0.9,
          touchMultiplier: 1,
        }}
      />
      {children}
    </>
  );
}
