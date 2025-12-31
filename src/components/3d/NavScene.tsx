import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const CompassRing = ({ radius, speed, color }: { radius: number; speed: number; color: string }) => {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.elapsedTime * speed;
      ringRef.current.rotation.y = state.clock.elapsedTime * speed * 0.5;
    }
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, 0.02, 16, 64]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.5}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
};

const Pointer = () => {
  const pointerRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (pointerRef.current) {
      pointerRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={pointerRef}>
        <mesh position={[0, 0.3, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[0.15, 0.5, 4]} />
          <meshStandardMaterial
            color="#0ea5e9"
            transparent
            opacity={0.7}
            emissive="#0ea5e9"
            emissiveIntensity={0.4}
          />
        </mesh>
        <mesh position={[0, -0.3, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.1, 0.4, 4]} />
          <meshStandardMaterial
            color="#38bdf8"
            transparent
            opacity={0.5}
            emissive="#38bdf8"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
};

const NavScene = () => {
  return (
    <div className="absolute inset-0 opacity-60 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={0.7} color="#0ea5e9" />
        <CompassRing radius={1.2} speed={0.3} color="#0ea5e9" />
        <CompassRing radius={0.9} speed={-0.4} color="#38bdf8" />
        <CompassRing radius={0.6} speed={0.5} color="#7dd3fc" />
        <Pointer />
      </Canvas>
    </div>
  );
};

export default NavScene;
