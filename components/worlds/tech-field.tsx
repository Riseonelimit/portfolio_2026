"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Points } from "three";

function SignalCloud() {
  const pointsRef = useRef<Points>(null);
  const shellRef = useRef<Group>(null);

  const positions = useMemo(() => {
    const values = new Float32Array(420 * 3);
    let seed = 2048;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    for (let index = 0; index < values.length; index += 3) {
      const radius = 1.2 + random() * 3.2;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      values[index] = radius * Math.sin(phi) * Math.cos(theta);
      values[index + 1] = radius * Math.sin(phi) * Math.sin(theta);
      values[index + 2] = radius * Math.cos(phi);
    }

    return values;
  }, []);

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.028 + pointer.x * 0.08;
      pointsRef.current.rotation.x = pointer.y * 0.05;
    }
    if (shellRef.current) {
      shellRef.current.rotation.x = time * 0.045;
      shellRef.current.rotation.y = time * 0.035;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#8af7cd"
          size={0.025}
          sizeAttenuation
          transparent
          opacity={0.72}
          depthWrite={false}
        />
      </points>
      <group ref={shellRef}>
        <mesh>
          <icosahedronGeometry args={[2.15, 2]} />
          <meshBasicMaterial
            color="#7f9cff"
            wireframe
            transparent
            opacity={0.085}
          />
        </mesh>
        <mesh rotation={[0.8, 0.2, 0.5]}>
          <torusGeometry args={[2.8, 0.008, 8, 120]} />
          <meshBasicMaterial color="#78f4c2" transparent opacity={0.22} />
        </mesh>
      </group>
    </group>
  );
}

export default function TechField() {
  return (
    <div className="tech-field" aria-hidden="true">
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 6.5], fov: 52 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <SignalCloud />
      </Canvas>
    </div>
  );
}
