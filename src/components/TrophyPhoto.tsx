import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  OrbitControls,
  PresentationControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

function TrophyModel() {
  const { scene } = useGLTF("/photos/trophy.glb");

  useFrame((_, delta) => {
    scene.rotation.y += delta * 0.35;
  });

  return (
    <primitive
  object={scene}
  scale={1.45}
  position={[0, -1.4, 0]}
/>
  );
}

export default function TrophyPhoto() {
  return (
    <Canvas
      camera={{ position: [0, 0.8, 4.8], fov: 35 }}
      shadows
    >
      <color attach="background" args={["#f7f7f7"]} />

      <ambientLight intensity={2.5} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={5}
        castShadow
      />

      <directionalLight
        position={[-5, 4, -5]}
        intensity={2}
      />

      <Environment preset="studio" />

      <PresentationControls
        global
        speed={1.5}
        zoom={0.9}
        polar={[-0.2, 0.3]}
      >
        <Float
          speed={2}
          rotationIntensity={0.15}
          floatIntensity={0.25}
        >
          <Suspense fallback={null}>
            <TrophyModel />
          </Suspense>
        </Float>
      </PresentationControls>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
      />
    </Canvas>
  );
}