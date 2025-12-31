import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// 流动的代码/数据线 - 代表全栈开发者的代码流动
const DataStream = () => {
  const linesRef = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    const lineData: { start: THREE.Vector3; end: THREE.Vector3; speed: number }[] = [];
    const count = 12;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.5 + Math.random() * 0.5;
      const yOffset = (Math.random() - 0.5) * 1.5;

      lineData.push({
        start: new THREE.Vector3(
          Math.cos(angle) * radius * 0.3,
          yOffset,
          Math.sin(angle) * radius * 0.3
        ),
        end: new THREE.Vector3(
          Math.cos(angle) * radius,
          yOffset + (Math.random() - 0.5) * 0.5,
          Math.sin(angle) * radius
        ),
        speed: 0.5 + Math.random() * 0.5,
      });
    }
    return lineData;
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={linesRef}>
      {lines.map((line, i) => (
        <DataLine key={i} start={line.start} end={line.end} speed={line.speed} index={i} />
      ))}
    </group>
  );
};

// 单条数据线 - 带有流动效果
const DataLine = ({
  start,
  end,
  speed,
  index,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
  index: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const particleRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (particleRef.current) {
      // 沿着线移动的粒子
      const t = ((state.clock.elapsedTime * speed + index * 0.3) % 1);
      particleRef.current.position.lerpVectors(start, end, t);
      // 脉冲效果
      const scale = 0.03 + Math.sin(state.clock.elapsedTime * 4 + index) * 0.015;
      particleRef.current.scale.setScalar(scale * 30);
    }
  });

  const lineGeometry = useMemo(() => {
    const points = [start, end];
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [start, end]);

  return (
    <group>
      <primitive object={new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color: "#60a5fa", transparent: true, opacity: 0.3 }))} />
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
};

// 中心核心 - 代表开发者/创造者
const CoreIdentity = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      const scale = 0.25 + Math.sin(state.clock.elapsedTime * 2) * 0.03;
      meshRef.current.scale.setScalar(scale);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.3;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group>
      {/* 核心球体 */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#8b5cf6"
          transparent
          opacity={0.4}
          emissive="#8b5cf6"
          emissiveIntensity={0.5}
          wireframe
        />
      </mesh>
      {/* 环绕的环 */}
      <mesh ref={ringRef}>
        <torusGeometry args={[0.5, 0.02, 16, 64]} />
        <meshStandardMaterial
          color="#a78bfa"
          transparent
          opacity={0.6}
          emissive="#a78bfa"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
};

// 浮动的代码符号
const FloatingSymbols = () => {
  const groupRef = useRef<THREE.Group>(null);

  const symbols = useMemo(() => {
    const data: { position: THREE.Vector3; rotation: number; scale: number }[] = [];
    const count = 8;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.8 + Math.random() * 0.4;
      data.push({
        position: new THREE.Vector3(
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 1.2,
          Math.sin(angle) * radius
        ),
        rotation: Math.random() * Math.PI,
        scale: 0.08 + Math.random() * 0.04,
      });
    }
    return data;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = -state.clock.elapsedTime * 0.08;
      groupRef.current.children.forEach((child, i) => {
        child.position.y += Math.sin(state.clock.elapsedTime * 1.5 + i) * 0.001;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {symbols.map((sym, i) => (
        <mesh key={i} position={sym.position} rotation={[0, sym.rotation, 0]}>
          <boxGeometry args={[sym.scale, sym.scale * 1.5, sym.scale * 0.3]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#06b6d4" : "#8b5cf6"}
            transparent
            opacity={0.5}
            emissive={i % 2 === 0 ? "#06b6d4" : "#8b5cf6"}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
};

const ProfileScene = () => {
  return (
    <div className="absolute inset-0 opacity-50 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={0.6} color="#8b5cf6" />
        <pointLight position={[-3, -3, 3]} intensity={0.4} color="#06b6d4" />
        <CoreIdentity />
        <DataStream />
        <FloatingSymbols />
      </Canvas>
    </div>
  );
};

export default ProfileScene;
