import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// 旋转的齿轮 - 代表技术协作与运转
const Gears = () => {
  const gear1Ref = useRef<THREE.Group>(null);
  const gear2Ref = useRef<THREE.Group>(null);
  const gear3Ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (gear1Ref.current) {
      gear1Ref.current.rotation.z = time * 0.3;
    }
    if (gear2Ref.current) {
      gear2Ref.current.rotation.z = -time * 0.4;
    }
    if (gear3Ref.current) {
      gear3Ref.current.rotation.z = time * 0.35;
    }
  });

  return (
    <group>
      <group ref={gear1Ref} position={[-0.6, 0.3, 0]}>
        <GearMesh size={0.5} teeth={8} color="#f59e0b" />
      </group>
      <group ref={gear2Ref} position={[0.5, 0.5, 0.2]}>
        <GearMesh size={0.35} teeth={6} color="#3b82f6" />
      </group>
      <group ref={gear3Ref} position={[0, -0.4, -0.1]}>
        <GearMesh size={0.45} teeth={7} color="#8b5cf6" />
      </group>
    </group>
  );
};

// 齿轮网格
const GearMesh = ({ size, teeth, color }: { size: number; teeth: number; color: string }) => {
  const gearShape = useMemo(() => {
    const shape = new THREE.Shape();
    const innerRadius = size * 0.4;
    const outerRadius = size;
    const toothHeight = size * 0.15;

    for (let i = 0; i < teeth; i++) {
      const angle1 = (i / teeth) * Math.PI * 2;
      const angle2 = ((i + 0.3) / teeth) * Math.PI * 2;
      const angle3 = ((i + 0.5) / teeth) * Math.PI * 2;
      const angle4 = ((i + 0.8) / teeth) * Math.PI * 2;

      const x1 = Math.cos(angle1) * outerRadius;
      const y1 = Math.sin(angle1) * outerRadius;
      const x2 = Math.cos(angle2) * (outerRadius + toothHeight);
      const y2 = Math.sin(angle2) * (outerRadius + toothHeight);
      const x3 = Math.cos(angle3) * (outerRadius + toothHeight);
      const y3 = Math.sin(angle3) * (outerRadius + toothHeight);
      const x4 = Math.cos(angle4) * outerRadius;
      const y4 = Math.sin(angle4) * outerRadius;

      if (i === 0) {
        shape.moveTo(x1, y1);
      } else {
        shape.lineTo(x1, y1);
      }
      shape.lineTo(x2, y2);
      shape.lineTo(x3, y3);
      shape.lineTo(x4, y4);
    }

    // 中心孔
    const holePath = new THREE.Path();
    holePath.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
    shape.holes.push(holePath);

    return shape;
  }, [size, teeth]);

  return (
    <mesh>
      <extrudeGeometry
        args={[
          gearShape,
          { depth: 0.05, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01 },
        ]}
      />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.6}
        emissive={color}
        emissiveIntensity={0.3}
        metalness={0.5}
        roughness={0.3}
      />
    </mesh>
  );
};

// 浮动的技术立方体
const TechCubes = () => {
  const cubes = useMemo(() => {
    const colors = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#8b5cf6", "#06b6d4"];
    return Array.from({ length: 6 }, (_, i) => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 1.5
      ),
      color: colors[i % colors.length],
      scale: 0.08 + Math.random() * 0.06,
      speed: 1 + Math.random(),
    }));
  }, []);

  return (
    <group>
      {cubes.map((cube, i) => (
        <Float key={i} speed={cube.speed} rotationIntensity={0.5} floatIntensity={0.4}>
          <mesh position={cube.position}>
            <boxGeometry args={[cube.scale, cube.scale, cube.scale]} />
            <meshStandardMaterial
              color={cube.color}
              transparent
              opacity={0.7}
              emissive={cube.color}
              emissiveIntensity={0.4}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

// 连接线 - 代表技术之间的联系
const ConnectionLines = () => {
  const linesRef = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    const lineData: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    const count = 15;

    for (let i = 0; i < count; i++) {
      lineData.push({
        start: new THREE.Vector3(
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 1.5
        ),
        end: new THREE.Vector3(
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 1.5
        ),
      });
    }
    return lineData;
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={linesRef}>
      {lines.map((line, i) => {
        const geometry = new THREE.BufferGeometry().setFromPoints([line.start, line.end]);
        const material = new THREE.LineBasicMaterial({ color: "#6366f1", transparent: true, opacity: 0.2 });
        return (
          <primitive key={i} object={new THREE.Line(geometry, material)} />
        );
      })}
    </group>
  );
};

const TechStackScene = () => {
  return (
    <div className="absolute inset-0 opacity-35 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[3, 3, 3]} intensity={0.6} color="#f59e0b" />
        <pointLight position={[-3, -2, 2]} intensity={0.4} color="#3b82f6" />
        <Gears />
        <TechCubes />
        <ConnectionLines />
      </Canvas>
    </div>
  );
};

export default TechStackScene;
