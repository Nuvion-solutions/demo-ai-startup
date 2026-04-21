"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 160;
const CONNECTION_DISTANCE = 2.8;
const SPREAD = 10;

function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  const nodes = useMemo(() => {
    return Array.from({ length: NODE_COUNT }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * SPREAD,
        (Math.random() - 0.5) * SPREAD * 0.7,
        (Math.random() - 0.5) * SPREAD
      ),
      baseScale: 0.05 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.7,
      active: false,
      activePulse: 0,
    }));
  }, []);

  const connections = useMemo(() => {
    const lines: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].position.distanceTo(nodes[j].position) < CONNECTION_DISTANCE) {
          lines.push([i, j]);
        }
      }
    }
    return lines;
  }, [nodes]);

  const lineGeometry = useMemo(() => {
    const positions: number[] = [];
    connections.forEach(([a, b]) => {
      const pa = nodes[a].position;
      const pb = nodes[b].position;
      positions.push(pa.x, pa.y, pa.z, pb.x, pb.y, pb.z);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [connections, nodes]);

  const sphereRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lineRef = useRef<THREE.LineSegments>(null);
  const activationTimerRef = useRef(0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.04;
      groupRef.current.rotation.x = mouse.y * 0.08;
      groupRef.current.rotation.z = mouse.x * -0.04;
    }

    nodes.forEach((node, i) => {
      const mesh = sphereRefs.current[i];
      if (!mesh) return;

      const pulse = Math.sin(t * node.speed + node.phase) * 0.5 + 0.5;
      let scale = node.baseScale * (1 + pulse * 0.3);

      if (node.activePulse > 0) {
        node.activePulse = Math.max(0, node.activePulse - 0.03);
        scale *= 1 + node.activePulse * 2;
        (mesh.material as THREE.MeshBasicMaterial).color.setRGB(
          0.8 + node.activePulse * 0.2,
          1,
          0.25 + node.activePulse * 0.1
        );
      } else {
        (mesh.material as THREE.MeshBasicMaterial).color.setRGB(0, 1, 0.25);
      }

      mesh.scale.setScalar(scale);
    });

    activationTimerRef.current += state.clock.getDelta();
    if (activationTimerRef.current > 0.8 + Math.random()) {
      activationTimerRef.current = 0;
      const randomNodes = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * NODE_COUNT)
      );
      randomNodes.forEach((i) => { nodes[i].activePulse = 1; });
    }

    if (lineRef.current) {
      const positions = lineRef.current.geometry.attributes.position as THREE.BufferAttribute;
      connections.forEach(([a, b], li) => {
        const pa = nodes[a].position;
        const pb = nodes[b].position;
        const idx = li * 6;
        positions.array[idx] = pa.x;
        positions.array[idx + 1] = pa.y;
        positions.array[idx + 2] = pa.z;
        positions.array[idx + 3] = pb.x;
        positions.array[idx + 4] = pb.y;
        positions.array[idx + 5] = pb.z;
      });
      positions.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <mesh
          key={i}
          ref={(el) => { sphereRefs.current[i] = el; }}
          position={node.position}
        >
          <sphereGeometry args={[1, 6, 6]} />
          <meshBasicMaterial color="#00FF41" transparent opacity={0.9} />
        </mesh>
      ))}
      <lineSegments ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial
          color="#00CC33"
          transparent
          opacity={0.18}
          vertexColors={false}
        />
      </lineSegments>
    </group>
  );
}

export default function Hero3D() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: !isMobile, alpha: true }}
        style={{ background: "transparent" }}
        dpr={isMobile ? 1 : Math.min(2, window.devicePixelRatio)}
      >
        <NeuralNetwork />
      </Canvas>
    </div>
  );
}
