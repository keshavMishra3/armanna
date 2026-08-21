"use client";

import { Canvas, useFrame } from "@react-three/fiber";

function CameraRig() {
  useFrame((state) => {
    const targetX = state.pointer.x * 0.15;
    const targetY = state.pointer.y * 0.08;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.05;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.05;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function CabinetryFrames() {
  return (
    <group>
      <mesh position={[-1.4, 0.3, -1]} rotation={[0, 0.1, 0]}>
        <planeGeometry args={[1.8, 2.4]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.08} />
      </mesh>
      <mesh position={[1.5, -0.2, -1.6]} rotation={[0, -0.08, 0]}>
        <planeGeometry args={[2.2, 1.4]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.06} />
      </mesh>
      <mesh position={[0, 0.5, -2.2]}>
        <planeGeometry args={[3, 1.8]} />
        <meshBasicMaterial color="#e63946" wireframe transparent opacity={0.05} />
      </mesh>
    </group>
  );
}

export default function DreamKitchenScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={0.5} color="#fff5e8" />
      <CameraRig />
      <CabinetryFrames />
    </Canvas>
  );
}
