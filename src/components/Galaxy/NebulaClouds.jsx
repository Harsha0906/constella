import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Soft billboard cloud using a canvas glow texture
function createNebulaTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  g.addColorStop(0,   'rgba(255,255,255,0.25)')
  g.addColorStop(0.4, 'rgba(255,255,255,0.08)')
  g.addColorStop(1,   'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(canvas)
}

const NEBULA_COLORS = ['#4c1d95', '#0e7490', '#7c3aed', '#1e3a5f', '#312e81']

export default function NebulaClouds() {
  const groupRef = useRef()

  const texture = useMemo(() => createNebulaTexture(), [])

  const clouds = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2
      const radius = 60 + Math.random() * 80
      return {
        x: Math.cos(angle) * radius + (Math.random() - 0.5) * 40,
        y: (Math.random() - 0.5) * 50,
        z: Math.sin(angle) * radius + (Math.random() - 0.5) * 40,
        scale: 20 + Math.random() * 40,
        color: NEBULA_COLORS[i % NEBULA_COLORS.length],
        speed: 0.03 + Math.random() * 0.04,
        phase: Math.random() * Math.PI * 2,
      }
    })
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.012
    }
  })

  return (
    <group ref={groupRef}>
      {clouds.map((c, i) => (
        <sprite
          key={i}
          position={[c.x, c.y, c.z]}
          scale={[c.scale, c.scale, 1]}
        >
          <spriteMaterial
            map={texture}
            color={c.color}
            transparent
            opacity={0.18}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  )
}
