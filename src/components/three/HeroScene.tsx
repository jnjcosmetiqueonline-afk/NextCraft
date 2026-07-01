'use client'
import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function FloatingOrb({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3
  })
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial color={color} roughness={0.1} metalness={0.8} distort={0.3} speed={2} transparent opacity={0.75} />
      </mesh>
    </Float>
  )
}

function Scene() {
  const { mouse } = useThree()
  const groupRef = useRef<THREE.Group>(null)
  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouse.y * 0.15, 0.05)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.25, 0.05)
  })
  return (
    <group ref={groupRef}>
      <FloatingOrb position={[0, 0, 0]} color="#6366f1" speed={1} />
      <FloatingOrb position={[3, 1, -2]} color="#8b5cf6" speed={0.7} />
      <FloatingOrb position={[-3, -1, -1]} color="#06b6d4" speed={1.3} />
      <Sparkles count={100} scale={8} size={1} speed={0.3} color="#6366f1" opacity={0.5} />
      <Sparkles count={50} scale={6} size={0.5} speed={0.2} color="#8b5cf6" opacity={0.3} />
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#6366f1" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8b5cf6" />
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
      <Scene />
    </Canvas>
  )
}
