"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const GOLD = "#d4af37";
const GOLD_SOFT = "#e7c65a";
const PEARL = "#f5f5f5";

type Pointer = { x: number; y: number };

/** Petit disque lumineux, pour des points ronds (et non carrés). */
function makeDotTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.9)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

/** Noyau neuronal : réseau géodésique doré, anneaux orbitaux, étoiles. */
function Core({ pointer }: { pointer: React.MutableRefObject<Pointer> }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  const dot = useMemo(() => makeDotTexture(), []);
  const coreGeo = useMemo(() => new THREE.IcosahedronGeometry(1.25, 2), []);
  const starsGeo = useMemo(() => {
    const count = 260;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.9 + Math.random() * 1.3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useEffect(
    () => () => {
      dot.dispose();
      coreGeo.dispose();
      starsGeo.dispose();
    },
    [dot, coreGeo, starsGeo]
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.12;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.4, 3, delta);
    g.position.x = THREE.MathUtils.damp(g.position.x, pointer.current.x * 0.25, 3, delta);
    g.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.015);

    if (inner.current) {
      inner.current.rotation.y -= delta * 0.25;
      inner.current.rotation.x += delta * 0.1;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.18;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.12;
  });

  return (
    <group ref={group}>
      <mesh geometry={coreGeo}>
        <meshBasicMaterial color={GOLD} wireframe transparent opacity={0.55} />
      </mesh>

      <mesh ref={inner} scale={0.62}>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial color={GOLD_SOFT} wireframe transparent opacity={0.28} />
      </mesh>

      <points geometry={coreGeo}>
        <pointsMaterial
          map={dot}
          color={GOLD_SOFT}
          size={0.07}
          sizeAttenuation
          transparent
          depthWrite={false}
          alphaTest={0.01}
        />
      </points>

      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.85, 0.006, 8, 160]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.6} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 2.9, 0.6, 0]}>
        <torusGeometry args={[2.25, 0.005, 8, 160]} />
        <meshBasicMaterial color={PEARL} transparent opacity={0.25} />
      </mesh>

      <points geometry={starsGeo}>
        <pointsMaterial
          map={dot}
          color={PEARL}
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.6}
          depthWrite={false}
          alphaTest={0.01}
        />
      </points>
    </group>
  );
}

export function HeroOrb() {
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);

  // Souris normalisée (-1..1) sur toute la fenêtre
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Pause du rendu quand le noyau n'est plus à l'écran
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 5.2], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%" }}
      >
        <Core pointer={pointer} />
      </Canvas>
    </div>
  );
}