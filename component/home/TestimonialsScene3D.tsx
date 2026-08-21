"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";

function ArchitecturalFrames() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetY = state.pointer.x * 0.06;
    const targetX = -state.pointer.y * 0.05;
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.06;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06;
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-1.7, 0.35, -1.3]} rotation={[0, 0.15, 0]}>
        <planeGeometry args={[2.2, 3]} />
        <meshBasicMaterial color="#0f172a" wireframe transparent opacity={0.07} />
      </mesh>
      <mesh position={[1.9, -0.25, -0.7]} rotation={[0, -0.12, 0]}>
        <planeGeometry args={[2.6, 1.8]} />
        <meshBasicMaterial color="#0f172a" wireframe transparent opacity={0.06} />
      </mesh>
      <mesh position={[0.15, 0.6, -1.9]} rotation={[0.05, 0, 0]}>
        <planeGeometry args={[3.6, 2]} />
        <meshBasicMaterial color="#e63946" wireframe transparent opacity={0.05} />
      </mesh>
    </group>
  );
}

export default function TestimonialsScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={0.5} color="#fff5e8" />
      <ArchitecturalFrames />
    </Canvas>
  );
}
