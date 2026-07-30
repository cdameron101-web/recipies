"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { orbFragmentShader, orbVertexShader } from "./shaders";

export default function InteractiveOrb({ mouseRef }) {
  const groupRef = useRef(null);
  const materialRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    []
  );

  useFrame((state) => {
    const targetX = mouseRef.current.x * Math.PI * 0.35;
    const targetY = mouseRef.current.y * Math.PI * 0.25;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY,
        0.06
      );
    }

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uMouse.value.set(
        mouseRef.current.x,
        mouseRef.current.y
      );
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={groupRef} position={[2.2, 0.2, 0]} renderOrder={1}>
        <mesh>
          <icosahedronGeometry args={[1.15, 2]} />
          <shaderMaterial
            ref={materialRef}
            vertexShader={orbVertexShader}
            fragmentShader={orbFragmentShader}
            uniforms={uniforms}
            transparent
            depthWrite={false}
          />
        </mesh>

        <mesh scale={1.02}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.18}
            depthWrite={false}
          />
        </mesh>

        <pointLight color="#a78bfa" intensity={2.5} distance={8} />
        <pointLight color="#22d3ee" intensity={1.5} distance={6} position={[-2, 1, 2]} />
      </group>
    </Float>
  );
}
