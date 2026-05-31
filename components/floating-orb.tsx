"use client"

import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment, Sphere } from '@react-three/drei'
import * as THREE from 'three'

function InnerCore() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = t * 0.3
    meshRef.current.rotation.y = t * 0.2
  })
  
  return (
    <mesh ref={meshRef} scale={0.35}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} wireframe />
    </mesh>
  )
}

function OrbitalRing({ radius, speed, opacity }: { radius: number; speed: number; opacity: number }) {
  const ringRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (!ringRef.current) return
    const t = state.clock.getElapsedTime()
    ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * speed * 0.5) * 0.2
    ringRef.current.rotation.z = t * speed
  })
  
  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, 0.008, 16, 100]} />
      <meshBasicMaterial color="#00d4ff" transparent opacity={opacity} />
    </mesh>
  )
}

function FloatingParticles() {
  const count = 50
  const particlesRef = useRef<THREE.Points>(null)
  
  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const size = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      const r = 1.5 + Math.random() * 1
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      
      size[i] = Math.random() * 0.02 + 0.005
    }
    
    return [pos, size]
  }, [])
  
  useFrame((state) => {
    if (!particlesRef.current) return
    const t = state.clock.getElapsedTime()
    particlesRef.current.rotation.y = t * 0.05
    particlesRef.current.rotation.x = Math.sin(t * 0.1) * 0.1
  })
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#00d4ff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  )
}

function GlassOrb() {
  const meshRef = useRef<THREE.Mesh>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const { viewport } = useThree()
  
  useMemo(() => {
    if (typeof window !== 'undefined') {
      const handleMouseMove = (e: MouseEvent) => {
        mouseRef.current = {
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: -(e.clientY / window.innerHeight) * 2 + 1,
        }
      }
      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])
  
  useFrame((state) => {
    if (!meshRef.current) return
    
    const t = state.clock.getElapsedTime()
    
    // Smooth mouse following with spring-like motion
    meshRef.current.rotation.x += (mouseRef.current.y * 0.3 - meshRef.current.rotation.x) * 0.05
    meshRef.current.rotation.y += (mouseRef.current.x * 0.3 + t * 0.1 - meshRef.current.rotation.y) * 0.05
    
    // Breathing scale
    const breathe = 1 + Math.sin(t * 0.6) * 0.015
    meshRef.current.scale.setScalar(breathe)
  })
  
  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group>
        {/* Main glass sphere */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1, 32]} />
          <MeshTransmissionMaterial
            backside
            samples={16}
            thickness={0.4}
            chromaticAberration={0.15}
            anisotropy={0.5}
            distortion={0.3}
            distortionScale={0.4}
            temporalDistortion={0.2}
            iridescence={1}
            iridescenceIOR={1.2}
            iridescenceThicknessRange={[100, 1000]}
            color="#0af"
            roughness={0.05}
            transmission={1}
            ior={1.4}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
        
        {/* Inner glowing core */}
        <InnerCore />
        
        {/* Orbital rings */}
        <OrbitalRing radius={1.15} speed={0.4} opacity={0.2} />
        <OrbitalRing radius={1.25} speed={-0.3} opacity={0.15} />
        <OrbitalRing radius={1.35} speed={0.2} opacity={0.1} />
        
        {/* Floating particles */}
        <FloatingParticles />
        
        {/* Ambient glow sphere */}
        <Sphere args={[1.6, 32, 32]}>
          <meshBasicMaterial color="#0af" transparent opacity={0.02} side={THREE.BackSide} />
        </Sphere>
      </group>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#6366f1" />
      <pointLight position={[0, 10, -10]} intensity={0.3} color="#00ffaa" />
      <GlassOrb />
      <Environment preset="night" />
    </>
  )
}

export function FloatingOrb() {
  return (
    <div className="w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 mx-auto">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        style={{ background: 'transparent' }}
        gl={{ 
          alpha: true, 
          antialias: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
