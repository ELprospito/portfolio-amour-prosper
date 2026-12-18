"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Champ de particules TRÈS léger (~440 points, -80%) — rendu AdditiveBlending subtil.
 * Taille réduite, opacité faible, vitesse lente. Z-index -10 garantit qu'elles restent DERRIÈRE le contenu.
 */
function ParticleSystem() {
  const { geometry, material } = useMemo(() => {
    const count = 440; // Réduit de 2200 à 440 (-80%)
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Distribution sphérique plus large pour aérer
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 15 + Math.random() * 20; // Plus loin de la caméra
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Taille TRÈS réduite
      sizes[i] = 0.08 + Math.random() * 0.12; // Avant: 0.4-1.0

      // Couleur gold/violet très désaturée
      const mixRatio = (i / count) % 1;
      const gx = 201 + (139 - 201) * mixRatio;
      const gy = 165 + (92 - 165) * mixRatio;
      const gz = 95 + (246 - 95) * mixRatio;
      colors[i * 3] = (gx / 255) * 0.4; // Luminosité x0.4
      colors[i * 3 + 1] = (gy / 255) * 0.4;
      colors[i * 3 + 2] = (gz / 255) * 0.4;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.PointsMaterial({
      size: 0.6, // Avant: 1
      sizeAttenuation: true,
      transparent: true,
      depthWrite: false,
      depthTest: true, // Respecte la profondeur
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      opacity: 0.25, // Avant: 1 — très transparent
    });

    return { geometry: geo, material: mat };
  }, []);

  // Animation TRÈS lente
  useFrame((state) => {
    if (geometry) {
      geometry.rotateX(0.00015); // Avant: 0.001
      geometry.rotateY(0.00025); // Avant: 0.002
    }
  });

  return <points geometry={geometry} material={material} />;
}

export function ParticlesBackground() {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 35], fov: 35 }} // Caméra plus loin
        gl={{ alpha: true, antialias: true }}
        style={{ width: "100%", height: "100%" }}
      >
        {/* Pas de fond : le fond CSS (void) gère la couleur */}
        <ParticleSystem />
      </Canvas>
    </div>
  );
}