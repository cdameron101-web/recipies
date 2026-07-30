"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import InteractiveOrb from "./InteractiveOrb";
import ShaderBackdrop from "./ShaderBackdrop";

export default function HeroCanvas() {
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const onMove = (event) => {
      mouseRef.current.x = event.clientX / window.innerWidth;
      mouseRef.current.y = 1 - event.clientY / window.innerHeight;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 4.5], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#080b12"]} />
        <ambientLight intensity={0.25} />
        <ShaderBackdrop mouseRef={mouseRef} />
        <InteractiveOrb mouseRef={mouseRef} />
      </Suspense>
    </Canvas>
  );
}
