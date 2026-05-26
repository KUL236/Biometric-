'use client';

import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, PerspectiveCamera, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function RotatingBiometricSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.001;
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhongMaterial
          color="#FFFFFF"
          emissive="#5A5A5A"
          wireframe={true}
          wireframeLinewidth={0.5}
        />
      </mesh>
      
      <mesh position={[2.5, 0, 0]}>
        <torusGeometry args={[2.2, 0.1, 16, 100]} />
        <meshPhongMaterial
          color="#FFFFFF"
          emissive="#7A7A7A"
        />
      </mesh>

      <pointLight position={[10, 10, 10]} intensity={0.5} color="#FFFFFF" />
      <pointLight position={[-10, -10, 10]} intensity={0.3} color="#5A5A5A" />
      <ambientLight intensity={0.2} />
    </group>
  );
}

export function BiometricSphere() {
  return (
    <div className="w-full h-full bg-gradient-dark">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
        <RotatingBiometricSphere />
      </Canvas>
    </div>
  );
}

export function HolographicPanel() {
  return (
    <div className="relative p-6 bg-gradient-metallic border border-silver-500 rounded-lg backdrop-blur-md shadow-2xl">
      <div className="absolute inset-0 bg-gradient-glow rounded-lg opacity-30 pointer-events-none" />
      <div className="relative z-10">
        {/* Content goes here */}
      </div>
    </div>
  );
}
