import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Git 分支效果 - 代表开源协作
const GitBranches = () => {
  const groupRef = useRef<THREE.Group>(null);

  const branches = useMemo(() => {
    const data: { points: THREE.Vector3[]; color: string }[] = [];
    
    // 主干
    data.push({
      points: [
        new THREE.Vector3(0, -1.5, 0),
        new THREE.Vector3(0, 1.5, 0),
      ],
      color: "#22c55e",
    });

    // 分支1
    data.push({
      points: [
        new THREE.Vector3(0, -0.5, 0),
        new THREE.Vector3(0.8, 0.3, 0.3),
        new THREE.Vector3(1.2, 0.8, 0.5),
      ],
      color: "#4ade80",
    });

    // 分支2
    data.push({
      points: [
        new THREE.Vector3(0, 0.2, 0),
        new THREE.Vector3(-0.6, 0.7, -0.2),
        new THREE.Vector3(-1.0, 1.2, -0.4),
      ],
      color: "#86efac",
    });

    // 分支3
    data.push({
      points: [
        new THREE.Vector3(0, -0.8, 0),
        new THREE.Vector3(-0.5, -0.3, 0.4),
      ],
      color: "#4ade80",
    });

    return data;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {branches.map((branch, i) => (
        <BranchLine key={i} points={branch.points} color={branch.color} />
      ))}
    </group>
  );
};

const BranchLine = ({ points, color }: { points: THREE.Vector3[]; color: string }) => {
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3(points);
  }, [points]);

  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 20, 0.02, 8, false);
  }, [curve]);

  return (
    <mesh geometry={tubeGeometry}>
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.7}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
};

// 提交节点
const CommitNodes = () => {
  const groupRef = useRef<THREE.Group>(null);

  const commits = useMemo(() => {
    return [
      { pos: new THREE.Vector3(0, -1.2, 0), size: 0.08 },
      { pos: new THREE.Vector3(0, -0.5, 0), size: 0.1 },
      { pos: new THREE.Vector3(0, 0.2, 0), size: 0.08 },
      { pos: new THREE.Vector3(0, 0.9, 0), size: 0.1 },
      { pos: new THREE.Vector3(0, 1.4, 0), size: 0.08 },
      { pos: new THREE.Vector3(0.8, 0.3, 0.3), size: 0.07 },
      { pos: new THREE.Vector3(1.2, 0.8, 0.5), size: 0.09 },
      { pos: new THREE.Vector3(-0.6, 0.7, -0.2), size: 0.07 },
      { pos: new THREE.Vector3(-1.0, 1.2, -0.4), size: 0.08 },
      { pos: new THREE.Vector3(-0.5, -0.3, 0.4), size: 0.07 },
    ];
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const scale = commits[i].size * (1 + Math.sin(state.clock.elapsedTime * 2 + i * 0.5) * 0.2);
        mesh.scale.setScalar(scale * 10);
      });
    }
  });

  return (
    <group ref={groupRef}>
      {commits.map((commit, i) => (
        <mesh key={i} position={commit.pos}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.6}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
};

// 飘浮的代码碎片
const CodeFragments = () => {
  const particlesRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 50;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2;

      // 绿色调
      cols[i * 3] = 0.1 + Math.random() * 0.2;
      cols[i * 3 + 1] = 0.7 + Math.random() * 0.3;
      cols[i * 3 + 2] = 0.3 + Math.random() * 0.2;
    }

    return { positions: pos, colors: cols };
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

const OpenSourceScene = () => {
  return (
    <div className="absolute inset-0 opacity-40 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={0.6} color="#22c55e" />
        <pointLight position={[-2, -2, 2]} intensity={0.4} color="#4ade80" />
        <GitBranches />
        <CommitNodes />
        <CodeFragments />
      </Canvas>
    </div>
  );
};

export default OpenSourceScene;
