import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const FloatingPages = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {[...Array(5)].map((_, i) => (
        <Float
          key={i}
          speed={1.5 + i * 0.3}
          rotationIntensity={0.3}
          floatIntensity={0.5}
        >
          <mesh
            position={[
              Math.sin((i / 5) * Math.PI * 2) * 1.2,
              Math.cos((i / 5) * Math.PI * 2) * 0.5 - 0.2,
              Math.cos((i / 5) * Math.PI * 2) * 0.8,
            ]}
            rotation={[0.1, (i / 5) * Math.PI * 2, 0.1]}
          >
            <boxGeometry args={[0.6, 0.8, 0.02]} />
            <meshStandardMaterial
              color="#3b82f6"
              transparent
              opacity={0.4}
              emissive="#3b82f6"
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

const BlogScene = () => {
  return (
    <div className="absolute inset-0 opacity-60 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#3b82f6" />
        <FloatingPages />
      </Canvas>
    </div>
  );
};

export default BlogScene;
